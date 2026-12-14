"""Daily batch: nine post options for one day (3 hype reels, 3 quote carousels, 3 builder features).

Usage: python social/generate.py 2026-12-16 [--history history.json] [--only reel-2]
Writes social/out/<day>/batch.json plus media. Rotation avoids repeating what was offered
recently (history = {"offered": {id: "YYYY-MM-DD"}} from the review desk). On an event day,
at least one option is about the event.
"""
import argparse, datetime as dt, json, pathlib, random, sys

ROOT = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "engine"))
from html_render import Renderer, CACHE  # noqa: E402
import carousel as C  # noqa: E402
import reel as R  # noqa: E402

DATA = ROOT / "data"
LINES = json.load(open(DATA / "lines.json"))
FEATURES = {f["id"]: f for f in json.load(open(DATA / "features.json"))["features"]}
EVENTS = json.load(open(DATA / "calendar.json"))["events"]
SONGS = json.load(open(DATA / "songs.json"))
STILLS = {s["id"]: s for s in json.load(open(DATA / "stills.json"))}
HAVE = {sid for sid in STILLS if (CACHE / "stills" / f"{sid}.jpg").exists()}
CLIPS = R.LIB
TAGS = "#buildventures #itstimetobuild #builders"

# quote image tags -> stills
TAGMAP = {"launch": ["launch"], "hardtech": ["engine", "hardtech"], "space": ["space"], "apollo": ["apollo"], "earth": ["earth"],
          "wright": ["wright"], "frontier": ["frontier"], "craft": ["craft"], "industry": ["industry"], "construction": ["construction"], "fight": ["fight"]}

def sentence(t):
    t = t.replace("*", "").replace("\n", " ").replace("…", "").strip()
    t = " ".join(t.split()).lower()
    return t[:1].upper() + t[1:]

def still_path(sid): return str(CACHE / "stills" / f"{sid}.jpg")

def events_on(day):
    md = day.strftime("%m-%d"); full = day.isoformat()
    return [e for e in EVENTS if e["date"] in (md, full)]

def rotate(items, key, history, rng, k):
    """Least-recently-offered first, ties broken by the day's seed."""
    off = history.get("offered", {})
    items = list(items); rng.shuffle(items)
    items.sort(key=lambda x: off.get(f"{key}:{x['id']}", "0000"))
    return items[:k]

def pick_still(tag, rng, avoid):
    want = TAGMAP.get(tag, [tag])
    pool = [s for s in STILLS.values() if s["id"] in HAVE and set(want) & set(s["tags"]) and s["id"] not in avoid]
    if not pool: pool = [s for s in STILLS.values() if s["id"] in HAVE and s["id"] not in avoid]
    pool.sort(key=lambda s: ("hero" not in s["tags"], rng.random()))
    s = pool[0] if rng.random() < 0.6 else rng.choice(pool)
    avoid.add(s["id"]); return s

# ---------------- reels ----------------
PALETTES = [
    ["frontier", "industry", "craft", "space", "fight", "construction"],
    ["space", "industry", "craft", "space", "construction"],
    ["frontier", "fight", "construction", "craft", "industry"],
    ["frontier", "frontier", "craft", "space"],
]

def emph_end(line):
    """End-card line: outline the last word, the way the site titles end (IT'S TIME TO *BUILD.*)."""
    if "*" in line: return line
    words = line.split(" ")
    return " ".join(words[:-1] + ["*" + words[-1] + "*"]) if len(words) > 1 else line

def reel_script(hook, song, rng):
    bpm = song["bpm"]; unit = 2 if bpm > 138 else 1   # fast songs: cut on every other beat
    pal = rng.choice(PALETTES); used = set()
    def clip(theme=None, hero=False):
        pool = [c for c in CLIPS if (theme is None or c["theme"] == theme) and c["id"] not in used and (c["hero"] or not hero)]
        if not pool: pool = [c for c in CLIPS if c["id"] not in used]
        c = rng.choice(pool); used.add(c["id"]); return c["id"]
    ground = lambda: rng.choice(["white", "white", "ink"])
    segs = [{"clip": None, "beats": 2 * unit, "ground": rng.choice(["white", "ink"]), "text": hook["a"], "size": 200}]
    for _ in range(3):
        segs.append({"clip": clip(rng.choice(pal)), "beats": 2 * unit, "ground": ground()})
    segs.append({"clip": "flash"})
    tiles = [still_path(x) for x in rng.sample(sorted(HAVE), min(10, len(HAVE)))]
    segs.append({"clip": "wall", "beats": 4 * unit, "ground": "white", "tiles": tiles, "text": rng.choice(LINES["formulas"]), "size": 150})
    for _ in range(rng.choice([4, 5, 6])):
        segs.append({"clip": clip(rng.choice(pal)), "beats": 1 * unit, "ground": ground()})
    segs.append({"clip": "flash"})
    payoff_theme = "space" if "space" in pal and rng.random() < 0.5 else rng.choice(pal)
    segs.append({"clip": clip(payoff_theme, hero=True), "beats": 4 * unit, "mode": "bleed", "text": hook["b"], "size": 210, "pos": "center"})
    return {"bpm": bpm, "segments": segs, "endcard": {"line": emph_end(hook["end"]), "beats": 4 * unit}}

# ---------------- main ----------------
def build(day, history, outdir, only=None, seed=None):
    rng = random.Random(seed or day.isoformat())
    evs = events_on(day)
    posts = []
    out = outdir / day.isoformat(); out.mkdir(parents=True, exist_ok=True)

    def new(pid, fmt, title, caption, song, why, event=None, source=None):
        p = dict(id=pid, format=fmt, title=title, caption=caption, song={"title": song["title"], "artist": song["artist"]},
                 cue=song["cue"], why=why, event=event, source=source, day=day.isoformat(), media=[], version=1)
        (out / pid).mkdir(exist_ok=True); posts.append(p); return p

    reel_songs = rotate([dict(s, id=s["title"]) for s in SONGS["reel"]], "song", history, rng, 3)
    car_songs = rotate([dict(s, id=s["title"]) for s in SONGS["carousel"]], "csong", history, rng, 6)

    # ---- choose content ----
    hooks = rotate(LINES["reel_hooks"], "hook", history, rng, 3)
    for e in evs:  # an event line becomes one reel's hook
        if e.get("line") and not any(h.get("event") for h in hooks):
            a, b = e["line"]
            hooks[-1] = {"id": "ev-" + e["id"], "a": a.upper().replace("\n", " "), "b": b, "end": "IT'S TIME TO BUILD.",
                         "caption": f"{a} {b}".replace("*", "").replace("\n", " ") + "\n\n" + e["name"] + ".", "event": e["name"], "tags": e.get("tags", "")}
    quotes = []
    for e in evs:
        if e.get("quote"):
            q = dict(e["quote"], id="ev-" + e["id"], caption=e.get("caption", e["name"]), event=e["name"], tags=e.get("tags", ""))
            quotes.append(q)
        elif e.get("line") and not e.get("feature"):
            a, b = e["line"]
            quotes.append({"id": "ev-" + e["id"], "s1": a, "s2": b, "closer": "It's time to\n*build.*", "img1": "frontier", "img2": "space",
                           "caption": f"{a} {b}".replace("*", "").replace("\n", " "), "event": e["name"], "tags": e.get("tags", "")})
    quotes = quotes[:1] + rotate([q for q in LINES["quotes"]], "quote", history, rng, 3 - len(quotes[:1]))
    ok = lambda f: f["cover"] in HAVE and all(pg["img"] in HAVE for pg in f["pages"])
    feats = [FEATURES[e["feature"]] | {"event": e["name"]} for e in evs if e.get("feature") and ok(FEATURES[e["feature"]])][:2]
    feats += rotate([f for f in FEATURES.values() if ok(f) and f["id"] not in {x["id"] for x in feats}], "feature", history, rng, 3 - len(feats))

    with Renderer() as r:
        # ---- reels ----
        for i, (h, song) in enumerate(zip(hooks, reel_songs), 1):
            pid = f"reel-{i}"
            if only and only != pid: continue
            s = reel_script(h, song, rng)
            p = new(pid, "reel", sentence(h["a"] + " " + h["b"]),
                    h["caption"] + "\n\n" + (h.get("tags", "") + " " + TAGS).strip(), song,
                    f"Hook '{h['id']}', cut to ~{song['bpm']} BPM.", event=h.get("event"), source="hook:" + h["id"])
            p["cue"] = song["cue"] + f" Cuts land on a ~{song['bpm']} BPM grid."
            _, dur = R.render(s, str(out / pid / "reel.mp4"), r)
            p["media"] = ["reel.mp4"]; p["duration"] = round(dur, 1); p["script"] = s
            p["credits"] = sorted({R.BYID[sg["clip"]]["credit"] for sg in s["segments"] if sg.get("clip") in R.BYID})

        # ---- quotes ----
        for i, (q, song) in enumerate(zip(quotes, car_songs[:3]), 1):
            pid = f"quote-{i}"
            if only and only != pid: continue
            p = new(pid, "quote", sentence(q["s1"]), q["caption"] + "\n\n" + (q.get("tags", "") + " " + TAGS).strip(),
                    song, "Event post." if q.get("event") else f"Quote '{q['id']}'.", event=q.get("event"), source="quote:" + q["id"])
            avoid = set(); d = out / pid
            st1 = pick_still(q["img1"], rng, avoid); st2 = pick_still(q["img2"], rng, avoid)
            tiles = [still_path(pick_still(t, rng, avoid)["id"]) for t in (q["img1"], q["img2"], "space", "craft", "frontier")]
            if rng.random() < 0.5:   # type slide first, photo second, or the other way round
                C.quote_type(r, str(d / "1.jpg"), q["s1"], 1, 3, tiles=tiles, sub=q.get("sub"), dark=rng.random() < 0.3)
                C.quote_photo(r, str(d / "2.jpg"), still_path(st2["id"]), q["s2"], 2, 3, pos=st2["pos"])
            else:
                C.quote_photo(r, str(d / "1.jpg"), still_path(st1["id"]), q["s1"], 1, 3, pos=st1["pos"])
                C.quote_type(r, str(d / "2.jpg"), q["s2"], 2, 3, tiles=tiles[:4], sub=q.get("sub"), dark=rng.random() < 0.3)
            C.closer(r, str(d / "3.jpg"), q["closer"], 3, 3)
            p["media"] = ["1.jpg", "2.jpg", "3.jpg"]; p["credits"] = sorted({st1["credit"], st2["credit"]})

        # ---- features ----
        for i, (f, song) in enumerate(zip(feats, car_songs[3:]), 1):
            pid = f"feature-{i}"
            if only and only != pid: continue
            p = new(pid, "feature", f["title"].replace("*", ""), f["caption"] + "\n\n" + (f.get("tags", "") + " " + TAGS).strip(), song,
                    "Event feature." if f.get("event") else f"Builder feature '{f['id']}'.", event=f.get("event"), source="feature:" + f["id"])
            d = out / pid; cov = STILLS[f["cover"]]; n = len(f["pages"]) + 2
            C.feature_cover(r, str(d / "1.jpg"), still_path(cov["id"]), emph_end(f["title"]), n, pos=cov["pos"], size=f.get("cover_size", 130))
            creds = {cov["credit"]}
            for j, pg in enumerate(f["pages"], 2):
                st = STILLS[pg["img"]]; creds.add(st["credit"])
                C.feature_page(r, str(d / f"{j}.jpg"), still_path(st["id"]), pg["text"], j, n, pos=st["pos"], caption=pg.get("caption", st["caption"]))
            C.feature_closer(r, str(d / f"{n}.jpg"), f["closer"], n)
            p["media"] = [f"{j}.jpg" for j in range(1, n + 1)]; p["credits"] = sorted(creds)

    batch = {"day": day.isoformat(), "generated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
             "events": [e["name"] for e in evs], "posts": posts}
    if only:  # merge a single re-cut into the existing batch
        old = json.load(open(out / "batch.json"))
        for k, p in enumerate(old["posts"]):
            if p["id"] == only:
                posts[0]["version"] = p.get("version", 1) + 1; old["posts"][k] = posts[0]
        batch = old
    json.dump(batch, open(out / "batch.json", "w"), indent=1)
    return batch

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("day"); ap.add_argument("--history"); ap.add_argument("--only"); ap.add_argument("--seed")
    a = ap.parse_args()
    hist = json.load(open(a.history)) if a.history else {}
    b = build(dt.date.fromisoformat(a.day), hist, ROOT / "out", a.only, a.seed or (a.day + (a.only or '') + dt.datetime.now().isoformat() if a.only else None))
    print(json.dumps({"day": b["day"], "events": b["events"], "posts": [p["id"] + ": " + p["title"] for p in b["posts"]]}, indent=1))
