"""Generate nine desk options, or replace exactly one slot with --only."""
import argparse
import datetime as dt
import json
import math
import pathlib
import random
import sys

ROOT = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "engine"))
from html_render import Renderer, CACHE
import carousel as C
import reel as R


def load(name):
    return json.loads((ROOT / "data" / f"{name}.json").read_text())


LINES = load("lines")
EVENTS = load("calendar")["events"]
SONGS = load("songs")
STILLS = {s["id"]: s for s in load("stills")}
HAVE = {sid for sid in STILLS if (CACHE / "stills" / (sid + ".jpg")).is_file()}
CLIPS = {cid for cid in R.BYID if R.clip_path(cid).is_file()}
FEATURES = {f["id"]: f for f in load("features")["features"]}
BANKS = {"feature": list(FEATURES.values()), "hook": LINES["reel_hooks"], "quote": LINES["quotes"]}
SOURCES = {f"{key}:{x['id']}": x for key, bank in BANKS.items() for x in bank}


def events_on(day):
    return [e for e in EVENTS if e["date"] in (day.strftime("%m-%d"), day.isoformat())]


def photos(item):
    return {page["img"] for page in item.get("pages", []) if page.get("img")} | (
        {item["cover"]} if item.get("cover") else set())


def calendar_card(event, feature):
    if not feature:
        return event["card"]
    return dict(note=True, series=feature["series"], text=feature["title"], by=feature["label"],
                work=event["name"], focus="From the archive", context=feature["pages"][0]["text"],
                closer=feature["closer"], source=feature["sources"][0])


def script(hook, bpm, paper):
    segments = []
    for step, (line, shots) in enumerate(zip(hook["lines"], [[0], [1, 2], [3]]), 1):
        seconds = max(2.2, len(line.split()) / 3.3)
        beats = math.ceil(seconds * bpm / 60)
        for n, shot in enumerate(shots):
            hold = beats if len(shots) == 1 else (beats // 2 if n == 0 else beats - beats // 2)
            segments.append(dict(clip=hook["shots"][shot], text=line, step=step, beats=hold))
    return dict(bpm=bpm, segments=segments, label=hook["label"], paper=paper)


def plan(day, history, rng, old=None, only=None):
    offered = history.get("offered", {})
    upcoming = {e["feature"] for offset in range(1, 8) for e in events_on(day + dt.timedelta(days=offset))
                if "feature" in e}
    blocked, tracks, series, images, shots = set(), set(), set(), set(), set()
    chosen = {key: [] for key in BANKS}

    def reserve(item):
        series.add(item["series"])
        images.update(photos(item))
        shots.update(item.get("shots", []))

    events = events_on(day)
    if old:
        target = next(p for p in old["posts"] if p["id"] == only)
        events = [e for e in events if e["name"] == target.get("event") and target["format"] != "reel"]
        for post in old["posts"]:
            source = post.get("source")
            blocked.add(source)
            tracks.add(post["song"]["title"])
            if post["id"] != only and source in SOURCES:
                reserve(SOURCES[source])
    for event in events:
        item = FEATURES.get(event.get("feature"))
        use_feature = only.startswith("feature-") if only else item and photos(item) <= HAVE
        if use_feature:
            key = "feature"
            if not photos(item) <= HAVE:
                pages = [dict(text=p["text"], focus=p.get("focus", item["label"])) for p in item["pages"]]
                item = item | {"cover": None, "pages": pages}
        else:
            key, item = "quote", calendar_card(event, item) | {"id": "ev-" + event["id"]}
        chosen[key].append(item | {"event": event["name"]})
        blocked.add(f"{key}:{item['id']}")
        reserve(item)

    for key, bank in BANKS.items():
        fmt = "reel" if key == "hook" else key
        if only and not only.startswith(fmt + "-"):
            continue
        pool = [x for x in bank if f"{key}:{x['id']}" not in blocked
                and photos(x) <= HAVE and set(x.get("shots", [])) <= CLIPS]
        rng.shuffle(pool)
        while len(chosen[key]) < (1 if only else 3):
            if not pool:
                raise RuntimeError(f"Insufficient complete {fmt} stories in the media cache")
            themes = {R.BYID[c]["theme"] for c in shots}

            def rank(x):
                frames = set(x.get("shots", []))
                return (bool(frames & shots), bool(photos(x) & images),
                        key == "feature" and x["id"] in upcoming,
                        any(R.BYID[c]["theme"] in themes for c in frames),
                        x["series"] in {s["series"] for s in chosen[key]},
                        offered.get(f"{key}:{x['id']}", ""), x["series"] in series,
                        max((offered.get("shot:" + c, "") for c in frames), default=""))

            pick = min(pool, key=rank)
            chosen[key].append(pick)
            reserve(pick)
            pool.remove(pick)

    for key, fmt in (("hook", "reel"), ("quote", "quote"), ("feature", "feature")):
        playlist, prefix = ("reel", "song:") if fmt == "reel" else ("carousel", "csong:")
        songs = [s for s in SONGS[playlist] if s["title"] not in tracks]
        rng.shuffle(songs)
        songs.sort(key=lambda s: offered.get(prefix + s["title"], ""))
        for i, item in enumerate(chosen[key], 1):
            song = songs[i-1]
            tracks.add(song["title"])
            yield only or f"{fmt}-{i}", fmt, f"{key}:{item['id']}", item, song


def build(day, history, outdir, only=None, seed=None):
    out = outdir / day.isoformat()
    out.mkdir(parents=True, exist_ok=True)
    path = out / "batch.json"
    old = json.loads(path.read_text()) if only else None
    slots = {p["id"]: p for p in old["posts"]} if old else {}
    if only and only not in slots:
        raise ValueError(f"Unknown re-cut {only}")
    options = list(plan(day, history, random.Random(seed or day.isoformat()), old, only))
    with Renderer() as r:
        for pid, fmt, source, item, song in options:
            d = out / pid
            d.mkdir(exist_ok=True)
            version = slots.get(pid, {}).get("version", 0) + 1
            dark = (int(pid[-1]) + version) % 2 == 0
            notes = {}
            if fmt == "reel":
                title = item["lines"][0]
                caption = item["caption"]
                cut = script(item, song["bpm"], not dark)
                duration = R.render(cut, d / "reel.mp4", r)
                notes = dict(script=cut, duration=round(duration, 1))
                media = ["reel.mp4"]
                credits = {R.BYID[c]["credit"] for c in item["shots"]}
                caption += "\n\nFilm: " + "; ".join(sorted(credits))
                why = item["label"]
            elif fmt == "quote":
                C.quote(r, d, item, dark)
                title = item["text"]
                line = title if item.get("note") else f"“{title}”"
                caption = f"{line}\n{item['by']} · {item['work']}\n\n{item['context']}\n\n{item['closer']}"
                credits = set()
                why = f"{item['by']}, {item['work']}. Source: {item['source']}"
                media = ["1.jpg", "2.jpg", "3.jpg"]
            else:
                C.feature(r, d, item, STILLS, alternate=version % 2 == 0)
                title, caption = item["title"], item["caption"]
                credits = {STILLS[sid]["credit"] for sid in photos(item)}
                why = "Sources: " + " · ".join(item["sources"])
                media = [f"{j}.jpg" for j in range(1, 6)]
            slots[pid] = dict(id=pid, format=fmt, title=title.replace("*", "").replace("\n", " "),
                              caption=caption.replace("*", "") + "\n\n#buildventures", day=day.isoformat(),
                              song={"title": song["title"], "artist": song["artist"]}, cue=song["cue"],
                              source=source, why=why, event=item.get("event"), credits=sorted(credits),
                              media=media, version=version, **notes)
    if len(slots) != 9:
        raise RuntimeError("Incomplete batch")
    batch = old or dict(day=day.isoformat(), events=[e["name"] for e in events_on(day)],
                        generated=dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"))
    batch["posts"] = list(slots.values())
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(batch, indent=1))
    tmp.replace(path)
    return batch


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("day")
    ap.add_argument("--history")
    ap.add_argument("--only")
    ap.add_argument("--seed")
    args = ap.parse_args()
    hist = json.loads(pathlib.Path(args.history).read_text()) if args.history else {}
    seed = args.seed or (dt.datetime.now().isoformat() if args.only else None)
    b = build(dt.date.fromisoformat(args.day), hist, ROOT / "out", args.only, seed)
    print(json.dumps({"day": b["day"], "events": b["events"],
                      "posts": [p["id"] + ": " + p["title"] for p in b["posts"]]}, indent=1))
