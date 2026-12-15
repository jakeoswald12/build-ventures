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
TAGS = "#buildventures"

# quote image tags -> stills
TAGMAP = {"launch": ["launch"], "hardtech": ["engine", "hardtech"], "space": ["space"], "apollo": ["apollo"], "earth": ["earth"],
          "wright": ["wright"], "frontier": ["frontier"], "craft": ["craft"], "industry": ["industry"], "construction": ["construction"], "fight": ["fight"]}

def sentence(t):
    t = t.replace("*", "").replace("\n", " ").replace("…", "").strip()
    t = " ".join(t.split())
    if t.split()[0].isupper() and t.split()[0] not in ("I","LORD"): t = t.lower()
    return t[:1].upper() + t[1:]

def still_path(sid): return str(CACHE / "stills" / f"{sid}.jpg")

def events_on(day):
    md = day.strftime("%m-%d"); full = day.isoformat()
    return [e for e in EVENTS if e["date"] in (md, full)]

def family(item):
    return item.get("series") or item.get("img1") or item.get("cover", "").split("-")[0] or item["id"]

def rotate(items, key, history, rng, k, avoid=()):
    """Exhaust unseen items first. Prefer recently approved subjects within a week's ties."""
    items = list(items)
    offered = history.get("offered", {})
    approved = history.get("approved", {})
    def stamp(item):
        stamp = offered.get(f"{key}:{item['id']}", "")
        if key in ("hook", "quote"):
            # Both versions share the same idea and sometimes the same caption.
            other = "quote" if key == "hook" else "hook"
            stamp = max(stamp, offered.get(f"{other}:{item['id']}", ""))
        return stamp
    recent = sorted((x for x in items if f"{key}:{x['id']}" in approved),
                    key=lambda x: approved[f"{key}:{x['id']}"], reverse=True)
    likes = {family(x) for x in recent[:6]}
    rng.shuffle(items)
    chosen = []
    while items and len(chosen) < k:
        oldest = min(map(stamp, items))
        # A six-day preference window is too long for a short playlist.
        window = min(6, max(0, len(items) // max(1, k) - 5))
        limit = (dt.date.fromisoformat(oldest) + dt.timedelta(days=window)).isoformat() if oldest else ""
        pool = [x for x in items if stamp(x) <= limit]
        used = {family(x) for x in chosen}
        # Keep one discovery slot. Never let preferences override the cooldown.
        def score(x):
            return (x["id"] in avoid, family(x) in used,
                    len(chosen) == 0 and family(x) not in likes, stamp(x))
        pick = min(pool, key=score)
        chosen.append(pick)
        items.remove(pick)
    return chosen

def pick_still(tag, rng, avoid):
    want = TAGMAP.get(tag, [tag])
    pool = [s for s in STILLS.values() if s["id"] in HAVE and set(want) & set(s["tags"]) and s["id"] not in avoid]
    if not pool:
        pool = [s for s in STILLS.values() if s["id"] in HAVE and set(want) & set(s["tags"])]
    if not pool:
        pool = [s for s in STILLS.values() if s["id"] in HAVE and s["id"] not in avoid]
    if not pool:
        pool = [STILLS[i] for i in sorted(HAVE)]
    pool.sort(key=lambda s: ("hero" not in s["tags"], rng.random()))
    s = pool[0] if rng.random() < 0.6 else rng.choice(pool)
    avoid.add(s["id"]); return s

# ---------------- reels ----------------
# Each row follows one action from the first shot to the reveal. Numbers are
# the stable suffixes in clips.json. Keep low-res archive material framed.
CUTS = {
    "craft": [[501,452,436], [431,426,424], [432,433,428], [440,439,437],
              [464,453,456], [490,492,500], [514,517,521], [524,533,536], [548,549,544]],
    "frontier": [[325,326,176], [189,243,208], [205,207,201], [219,220,213],
                 [222,225,227], [305,308,310], [316,317,321], [179,313,252], [329,302,230]],
    "space": [[703,673,672], [712,709,720], [713,721,722], [676,679,680],
              [696,697,701], [681,682,684], [690,691,688], [671,705,714], [674,706,723]],
    "industry": [[62,54,13], [46,112,95], [48,47,49], [57,64,69],
                 [92,96,97], [99,100,101], [117,118,124], [128,134,143], [11,12,7]],
}

def emph_end(line):
    """End-card line: outline the last word, the way the site titles end (IT'S TIME TO *BUILD.*)."""
    if "*" in line: return line
    words = line.split(" ")
    return " ".join(words[:-1] + ["*" + words[-1] + "*"]) if len(words) > 1 else line

def reel_script(hook, song, rng, theme, used, history):
    bpm = song["bpm"]
    unit = 2 if bpm > 138 else 1
    # Hold the opener and the payoff, with a short acceleration in between.
    rhythm = rng.choice([(3,2,2,1,1,1,2,2,4), (4,2,1,1,2,1,1,2,4), (3,3,2,2,1,1,1,1,4)])
    segs = []
    offered = history.get("offered", {})
    for i, (choices, beats) in enumerate(zip(CUTS[theme], rhythm)):
        if i in (0, 8):
            words = len(hook["a" if i == 0 else "b"].split())
            beats = max(beats, round(words * bpm / (3.5 * 60 * unit)))
        available = [c for c in CLIPS if c["id"] not in used]
        if not available:
            available = CLIPS
        want = beats * unit * 60 / bpm
        def rank(c):
            return (c["theme"] != theme, c["dur"] < want,
                    int(c["id"].split("-")[-1]) not in choices,
                    offered.get("shot:" + c["id"], ""),
                    i in (0,8) and not c["hero"], rng.random())
        shot = min(available, key=rank)
        used.add(shot["id"])
        seg = dict(clip=shot["id"], beats=beats * unit, ground="ink",
                   mode="bleed" if shot["w"] >= 1280 and i in (0,7,8) else "square")
        if seg["mode"] == "square" and i in (0, 2, 5, 8):
            seg["mode"] = "portrait"
        if i in (0,8):
            seg.update(text=hook["a" if i == 0 else "b"], size=184,
                       pos="low")
        segs.append(seg)
    return {"bpm": bpm, "segments": segs,
            "endcard": {"line": emph_end(hook["end"]), "beats": 4 * unit}}

# ---------------- main ----------------
def build(day, history, outdir, only=None, seed=None):
    rng = random.Random(seed or day.isoformat())
    evs = events_on(day)
    blocked_tracks, blocked_shots, sibling_ids = set(), set(), set()
    if only:
        # A recut must not duplicate a sibling from the original batch.
        old = json.loads((outdir / day.isoformat() / "batch.json").read_text())
        offered = dict(history.get("offered", {}))
        for post in old["posts"]:
            offered[post.get("source")] = day.isoformat()
            blocked_tracks.add(post["song"]["title"])
            if post["id"] != only:
                sibling_ids.add(post.get("source", "").partition(":")[2])
                blocked_shots.update(s.get("clip") for s in post.get("script", {}).get("segments", []))
        history = dict(history, offered=offered)
    posts = []
    out = outdir / day.isoformat(); out.mkdir(parents=True, exist_ok=True)

    def new(pid, fmt, title, caption, song, why, event=None, source=None):
        p = dict(id=pid, format=fmt, title=title, caption=caption, song={"title": song["title"], "artist": song["artist"]},
                 cue=song["cue"], why=why, event=event, source=source, day=day.isoformat(), media=[], version=1)
        (out / pid).mkdir(exist_ok=True); posts.append(p); return p

    reel_songs = rotate([dict(s, id=s["title"]) for s in SONGS["reel"] if s["title"] not in blocked_tracks], "song", history, rng, 3)
    reel_titles = {s["title"] for s in reel_songs}
    car_songs = rotate([dict(s, id=s["title"]) for s in SONGS["carousel"] if s["title"] not in reel_titles | blocked_tracks], "csong", history, rng, 6)

    # ---- choose content ----
    hooks = rotate([h for h in LINES["reel_hooks"] if h["id"] not in sibling_ids], "hook", history, rng, 3)
    for e in evs:  # an event line becomes one reel's hook
        if e.get("line") and not any(h.get("event") for h in hooks):
            a, b = e["line"]
            hooks[-1] = {"id": "ev-" + e["id"], "a": a.upper().replace("\n", " "), "b": b, "end": e["end"],
                         "caption": f"{a} {b}".replace("*", "").replace("\n", " ") + "\n\n" + e["name"] + ".", "event": e["name"], "tags": e.get("tags", "")}
    quotes = []
    for e in evs:
        if e.get("quote"):
            q = dict(e["quote"], id="ev-" + e["id"], caption=e.get("caption", e["name"]), event=e["name"], tags=e.get("tags", ""))
            quotes.append(q)
        elif e.get("line") and not e.get("feature") and not any(h.get("event") == e["name"] for h in hooks):
            a, b = e["line"]
            quotes.append({"id": "ev-" + e["id"], "s1": a, "s2": b, "closer": e["end"], "img1": "frontier", "img2": "space",
                           "caption": f"{a} {b}".replace("*", "").replace("\n", " "), "event": e["name"], "tags": e.get("tags", "")})
    hook_ids = {h["id"] for h in hooks} | sibling_ids

    ok = lambda f: f["cover"] in HAVE and all(pg["img"] in HAVE for pg in f["pages"])
    feats = [FEATURES[e["feature"]] | {"event": e["name"]} for e in evs if e.get("feature") and ok(FEATURES[e["feature"]])][:2]
    feats += rotate([f for f in FEATURES.values() if ok(f) and f["id"] not in sibling_ids and f["id"] not in {x["id"] for x in feats}], "feature", history, rng, 3 - len(feats))

    if any(f["id"] == "apollo8" for f in feats):
        hook_ids.add("text-genesis")
    if any(f["id"] == "masterhands" for f in feats):
        hook_ids.update(("usa-hands", "usa-flint"))
    quotes = quotes[:1] + rotate([q for q in LINES["quotes"] if q["id"] not in hook_ids],
                                 "quote", history, rng, 3 - len(quotes[:1]))
    if evs and not any(x.get("event") for x in hooks + quotes + feats):
        event = evs[0]
        f = FEATURES[event["feature"]]
        quotes[0] = dict(id="ev-" + event["id"], event=event["name"], s1=f["title"],
                         s2=f["closer"], closer=event["name"], caption=f["caption"],
                         img1="fight" if f["id"] == "longcount" else "space", img2="craft")
    if len(feats) != 3 or not CLIPS:
        raise RuntimeError(f"Insufficient media: {len(CLIPS)} clips, {len(feats)} complete features")
    used = blocked_shots.copy()
    themes = list(CUTS)
    rng.shuffle(themes)
    avoid = {f["cover"] for f in feats}
    with Renderer() as r:
        # ---- reels ----
        for i, (h, song) in enumerate(zip(hooks, reel_songs), 1):
            pid = f"reel-{i}"
            theme = h.get("series")
            if theme not in themes:
                reserved = {x.get("series") for x in hooks[i:]}
                theme = next((t for t in themes if t not in reserved), themes[0])
            themes.remove(theme)
            if only and only != pid: continue
            s = reel_script(h, song, rng, theme, used, history)
            p = new(pid, "reel", sentence(h["a"] + " " + h["b"]),
                    h["caption"] + "\n\n" + TAGS, song,
                    f"Hook '{h['id']}', cut to ~{song['bpm']} BPM.", event=h.get("event"), source="hook:" + h["id"])
            p["cue"] = song["cue"] + f" Cuts land on a ~{song['bpm']} BPM grid."
            _, dur = R.render(s, str(out / pid / "reel.mp4"), r)
            p["media"] = ["reel.mp4"]; p["duration"] = round(dur, 1); p["script"] = s
            p["credits"] = sorted({R.BYID[sg["clip"]]["credit"] for sg in s["segments"] if sg.get("clip") in R.BYID})

        # ---- quotes ----
        for i, (q, song) in enumerate(zip(quotes, car_songs[:3]), 1):
            pid = f"quote-{i}"
            if only and only != pid: continue
            p = new(pid, "quote", sentence(q["s1"]), q["caption"] + "\n\n" + TAGS,
                    song, "Event post." if q.get("event") else f"Quote '{q['id']}'.", event=q.get("event"), source="quote:" + q["id"])
            d = out / pid
            type_first = i != 2 or bool(q.get("sub"))
            tag, other = (q["img2"], q["img1"]) if type_first else (q["img1"], q["img2"])
            photo = pick_still(tag, rng, avoid)
            tiles = [pick_still(t, rng, avoid) for t in (other, tag, other)]
            first, second = (1, 2) if type_first else (2, 1)
            C.quote_type(r, str(d / f"{first}.jpg"), q[f"s{first}"], first, 3,
                         tiles=[still_path(t["id"]) for t in tiles], sub=q.get("sub"),
                         dark=i == 3 or q.get("style") == "black")
            C.quote_photo(r, str(d / f"{second}.jpg"), still_path(photo["id"]),
                          q[f"s{second}"], second, 3, pos=photo["pos"])
            C.closer(r, str(d / "3.jpg"), q["closer"], 3, 3)
            p["media"] = ["1.jpg", "2.jpg", "3.jpg"]
            p["credits"] = sorted({t["credit"] for t in [photo, *tiles]})

        # ---- features ----
        for i, (f, song) in enumerate(zip(feats, car_songs[3:]), 1):
            pid = f"feature-{i}"
            if only and only != pid: continue
            p = new(pid, "feature", f["title"].replace("*", ""), f["caption"] + "\n\n" + TAGS, song,
                    "Event feature." if f.get("event") else f"Builder feature '{f['id']}'.", event=f.get("event"), source="feature:" + f["id"])
            d = out / pid; cov = STILLS[f["cover"]]; n = len(f["pages"]) + 2
            kicker = "Builders · Illustrative archive" if f.get("illustrative") else "Builders"
            C.feature_cover(r, str(d / "1.jpg"), still_path(cov["id"]), emph_end(f["title"]), n, kicker=kicker, pos=cov["pos"], size=f.get("cover_size", 130))
            creds = {cov["credit"]}
            for j, pg in enumerate(f["pages"], 2):
                st = STILLS[pg["img"]]; creds.add(st["credit"])
                C.feature_page(r, str(d / f"{j}.jpg"), still_path(st["id"]), pg["text"], j, n, pos=st["pos"], caption=("Illustration · " if f.get("illustrative") else "") + pg.get("caption", st["caption"]))
            C.feature_closer(r, str(d / f"{n}.jpg"), f["closer"], n)
            p["media"] = [f"{j}.jpg" for j in range(1, n + 1)]; p["credits"] = sorted(creds)

    if len(posts) != (1 if only else 9):
        raise RuntimeError("Incomplete batch")
    batch = {"day": day.isoformat(), "generated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
             "events": [e["name"] for e in evs], "posts": posts}
    if only:  # merge a single re-cut into the existing batch
        for k, p in enumerate(old["posts"]):
            if p["id"] == only:
                posts[0]["version"] = p.get("version", 1) + 1; old["posts"][k] = posts[0]
        batch = old
    tmp = out / "batch.json.tmp"
    tmp.write_text(json.dumps(batch, indent=1))
    tmp.replace(out / "batch.json")
    return batch

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("day"); ap.add_argument("--history"); ap.add_argument("--only"); ap.add_argument("--seed")
    a = ap.parse_args()
    hist = json.load(open(a.history)) if a.history else {}
    b = build(dt.date.fromisoformat(a.day), hist, ROOT / "out", a.only, a.seed or (a.day + (a.only or '') + dt.datetime.now().isoformat() if a.only else None))
    print(json.dumps({"day": b["day"], "events": b["events"], "posts": [p["id"] + ": " + p["title"] for p in b["posts"]]}, indent=1))
