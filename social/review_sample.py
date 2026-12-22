"""Render a fixed proof with the actual social templates, without publishing."""
import random
from pathlib import Path

import generate as g


def render():
    out = Path(__file__).parent / "out" / "coast"
    out.mkdir(parents=True, exist_ok=True)
    rng = random.Random("coast")
    h = next(x for x in g.LINES["reel_hooks"] if x["id"] == "usa-coast")
    q = next(x for x in g.LINES["quotes"] if x["id"] == h["id"])
    song = g.SONGS["reel"][0]
    script = g.reel_script(h, song, rng, h["series"], set(), {})
    used = set()
    def photo(tag):
        return g.still_path(g.pick_still(tag, rng, used)["id"])

    with g.Renderer() as r:
        g.C.quote_type(r, out / "1.jpg", q["s1"], 1, 3,
                       tiles=[photo(t) for t in ("industry", "craft", "frontier")])
        g.C.quote_photo(r, out / "2.jpg", photo("frontier"), q["s2"], 2, 3)
        g.C.closer(r, out / "3.jpg", q["closer"], 3, 3)
        g.R.render(script, str(out / "coast.mp4"), r)
    credits = {g.STILLS[i]["credit"] for i in used}
    credits.update(g.R.BYID[s["clip"]]["credit"] for s in script["segments"])
    (out / "credits.txt").write_text(h["caption"] + "\n" + song["title"] + " — " +
                                     song["artist"] + "\n" + "\n".join(sorted(credits)))


if __name__ == "__main__":
    render()
