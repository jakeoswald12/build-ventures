"""Offline tests for the production planner. No Chromium, disk cache or network."""
import datetime as dt
import json
import pathlib
import random
import tempfile
import unittest
from unittest.mock import patch
import generate as g
from publish import offered_keys


class Planner(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = pathlib.Path(tmp.name)
        for mock in (patch.object(g, "HAVE", set(g.STILLS)),
                     patch.object(g, "CLIPS", list(g.R.BYID.values())),
                     patch.object(g, "Renderer"),
                     patch.object(g.C, "img_uri", return_value="data:,"),
                     patch.object(g.R, "render", return_value=("", 12))):
            mock.start()
            self.addCleanup(mock.stop)

    def test_year(self):
        history = {"offered": {}, "approved": {"hook:field-05":"2026-12-13"}}
        for offset in range(366):
            day = dt.date(2026,12,14) + dt.timedelta(days=offset)
            batch = g.build(day, history, self.root)
            posts = batch["posts"]
            self.assertEqual([len(p["media"]) for p in posts], [1]*3+[3]*3+[5]*3)
            self.assertEqual(len({p["song"]["title"] for p in posts}), 9)
            self.assertEqual(len({p["caption"] for p in posts}), 9)
            self.assertTrue(all(p["cue"] and p["credits"] for p in posts))
            if batch["events"]:
                self.assertTrue(any(p["event"] in batch["events"] for p in posts))
            if day.isoformat() == "2026-12-24":
                self.assertIn("feature:apollo8", [p["source"] for p in posts])
            shots = [s["clip"] for p in posts[:3] for s in p["script"]["segments"]]
            self.assertEqual(len(set(shots)), 27)
            self.assertEqual(sum(x.startswith("shot:") for x in offered_keys(batch)), 27)
            history["offered"].update(dict.fromkeys(offered_keys(batch), day.isoformat()))
        self.assertTrue(all("feature:"+key in history["offered"] for key in g.FEATURES))

    def test_partial_cache_and_recut(self):
        g.HAVE = {i for i in g.HAVE if i.startswith("film-")}
        day = dt.date(2027,5,30)
        batch = g.build(day, {}, self.root)
        self.assertTrue(any(p["event"] for p in batch["posts"]))
        again = g.build(day, {}, self.root, "reel-2", "new")
        self.assertEqual(again["posts"][1]["version"], 2)
        self.assertEqual(again["posts"][2:], batch["posts"][2:])

    def test_recut_preserves_siblings(self):
        for day in [dt.date(2026, 12, 20), dt.date(2026, 12, 24)]:
            batch = g.build(day, {}, self.root)
            for index, post in enumerate(batch["posts"]):
                updated = g.build(day, {}, self.root, post["id"], "review-" + post["id"])
                rows = updated["posts"]
                self.assertEqual(rows[:index] + rows[index+1:],
                                 batch["posts"][:index] + batch["posts"][index+1:])
                self.assertEqual(len({p["song"]["title"] for p in rows}), 9)
                self.assertEqual(len({p["caption"] for p in rows}), 9)
                self.assertEqual(len({s["clip"] for p in rows[:3] for s in p["script"]["segments"]}), 27)
                batch = updated

    def test_preference_and_cooldown(self):
        items = [dict(id="a",series="space"),dict(id="b",series="space"),dict(id="c",series="craft")]
        h = {"approved":{"hook:a":"2026-12-13"}, "offered":{"hook:a":"2026-12-13"}}
        self.assertEqual(g.rotate(items, "hook", h, random.Random(1), 1)[0]["id"], "b")

    def test_social_typography(self):
        import html_render as html
        from unittest.mock import Mock
        self.assertIn("font-family:'zuume-edge'", html.BASE_CSS)
        self.assertIn("font-family:'Archivo'", html.BASE_CSS)
        r = Mock()
        g.C.quote_type(r, "1.jpg", "Builders", 1, 3)
        g.C.quote_photo(r, "2.jpg", "test.jpg", "from sea to", 2, 3)
        g.C.closer(r, "3.jpg", "*shining sea.*", 3, 3)
        cues = [dict(kind="title", text="Made in *America.*", start=0, end=30),
                dict(kind="wall", text="*Try*", tiles=[], start=30, end=60),
                dict(kind="end", line="Build *Ventures.*", start=60, end=90)]
        reel = g.R._overlay_html(cues, ["dark"] * 90, 90, 1)
        for markup in [html.BASE_CSS, reel, *(c.args[0] for c in r.render.call_args_list)]:
            self.assertNotIn("class='cur'", markup)
            self.assertNotIn(".cur", markup)

    def test_data(self):
        for f in g.FEATURES.values():
            self.assertEqual(len(f["pages"]),3)
            for key in [f["cover"], *(p["img"] for p in f["pages"])]:
                self.assertIn(key, g.STILLS)
        for key in ("reel_hooks","quotes"):
            rows = g.LINES[key]
            self.assertEqual(len(rows),len({x["id"] for x in rows}))


if __name__ == "__main__":
    unittest.main()
