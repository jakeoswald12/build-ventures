"""Offline editorial and desk contract checks. Run: python social/test_social.py"""
import datetime as dt
import json
import pathlib
import random
import tempfile
import unittest
from unittest.mock import patch

import generate as g
from publish import offered_keys


class Social(unittest.TestCase):
    def setUp(self):
        self.root = pathlib.Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.object(g, "HAVE", set(g.STILLS)))
        self.enterContext(patch.object(g, "CLIPS", set(g.R.BYID)))
        self.enterContext(patch.object(g, "Renderer"))
        self.enterContext(patch.object(g.C, "img_uri", return_value="data:,"))
        self.enterContext(patch.object(g.R, "render", return_value=8))

    def test_banks(self):
        for bank in g.BANKS.values():
            self.assertEqual(len(bank), len({x["id"] for x in bank}))
        for hook in g.LINES["reel_hooks"]:
            self.assertEqual(len(hook["lines"]), 3)
            self.assertEqual(len(set(hook["shots"])), 4)
            self.assertEqual(len({g.R.BYID[c]["url"] for c in hook["shots"]}), 1)
            for song in g.SONGS["reel"]:
                cut = g.script(hook, song["bpm"], False)
                for i in (1, 2, 3):
                    beats = sum(s["beats"] for s in cut["segments"] if s["step"] == i)
                    self.assertGreaterEqual(beats * 60 / song["bpm"], 2.2)
        for item in g.LINES["quotes"]:
            self.assertTrue(all(item[k] for k in ("by", "work", "source", "text", "context", "closer")))
        for f in g.FEATURES.values():
            self.assertTrue(f["sources"])
            self.assertEqual(len(f["pages"]), 3)
            self.assertLessEqual(g.photos(f), set(g.STILLS))
            for p in f["pages"]:
                self.assertNotEqual("img" in p, "focus" in p)
        for event in g.EVENTS:
            if "feature" in event:
                self.assertIn(event["feature"], g.FEATURES)
            else:
                self.assertTrue(event["card"]["source"])

    def test_year_of_offers(self):
        history = {"offered": {}}
        for offset in range(366):
            day = dt.date(2026, 12, 15) + dt.timedelta(days=offset)
            batch = g.build(day, history, self.root)
            rows = batch["posts"]
            self.assertEqual([len(x["media"]) for x in rows], [1]*3 + [3]*3 + [5]*3)
            self.assertEqual(len({x["song"]["title"] for x in rows}), 9)
            self.assertEqual(len({x["caption"] for x in rows}), 9)
            self.assertEqual({x["event"] for x in rows if x["event"]}, set(batch["events"]))
            keys = offered_keys(batch)
            self.assertEqual(len({k for k in keys if k.startswith("shot:")}), 12)
            for p in rows:
                last = history["offered"].get(p["source"])
                if last:
                    self.assertGreaterEqual((day - dt.date.fromisoformat(last)).days, 7, p["source"])
            history["offered"].update(dict.fromkeys(keys, day.isoformat()))
        self.assertLessEqual(set(g.SOURCES), history["offered"].keys())

    def test_recut_from_published_batch(self):
        day = dt.date(2026, 12, 16)
        batch = g.build(day, {}, self.root)
        for i, original in enumerate(batch["posts"]):
            for p in batch["posts"]:
                p.pop("script", None)
            (self.root / day.isoformat() / "batch.json").write_text(json.dumps(batch))
            rows = g.build(day, {}, self.root, original["id"], "again")["posts"]
            self.assertNotEqual(rows[i]["source"], original["source"])
            self.assertEqual(rows[i]["version"], 2)
            self.assertEqual(len({p["song"]["title"] for p in rows}), 9)
            self.assertEqual(len({p["source"] for p in rows}), 9)
            self.assertEqual(rows[:i] + rows[i+1:], batch["posts"][:i] + batch["posts"][i+1:])
            batch["posts"] = rows

    def test_partial_cache_keeps_stories_intact(self):
        g.HAVE.clear()
        g.CLIPS = {c for c in g.CLIPS if c.startswith("craft-")}
        day = dt.date(2026, 12, 24)
        rows = g.build(day, {}, self.root)["posts"]
        self.assertTrue(any(p["event"] == "Christmas Eve" for p in rows))
        for p in rows[:3]:
            self.assertEqual([s["clip"] for s in p["script"]["segments"]], g.SOURCES[p["source"]]["shots"])
        g.CLIPS.clear()
        with self.assertRaisesRegex(RuntimeError, "Insufficient complete reel"):
            list(g.plan(day, {}, random.Random(0)))

    def test_event_recuts_keep_date_and_format_across_cache_changes(self):
        for day, initial, recut in ((24, True, True), (24, True, False), (24, False, True),
                                    (25, True, True), (15, True, True)):
            date = dt.date(2026, 12, day)
            g.HAVE = set(g.STILLS) if initial else set()
            before = g.build(date, {}, self.root)["posts"]
            g.HAVE = set(g.STILLS) if recut else set()
            for i, post in enumerate(before):
                if not post["event"]:
                    continue
                after = g.build(date, {}, self.root, post["id"], "again")["posts"]
                for key in ("event", "source", "format", "media"):
                    self.assertEqual(after[i][key], post[key])
                self.assertEqual(after[i]["version"], 2)
                self.assertNotEqual(after[i]["song"], post["song"])
                self.assertEqual(after[:i] + after[i+1:], before[:i] + before[i+1:])
                before = after


if __name__ == "__main__":
    unittest.main()
