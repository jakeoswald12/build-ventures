"""Hype reel renderer: cuts library clips to a tempo grid, frames them 9:16,
stamps beat-timed titles, grades everything to one film look.

A reel is described by a script:
  {"bpm": 128, "segments": [{"clip": "space-0704", "beats": 2, "mode": "bleed",
                              "text": "IT'S TIME", "speed": 1.0}, ...],
   "endcard": {"line": "IT'S TIME TO BUILD."}}
Segments with clip None are black title cards; clip "flash" is a 2-frame white hit.
Output is silent: the song is added in Instagram, starting at the cue we give.
"""
import json, os, subprocess, tempfile, pathlib, html as H
from html_render import Renderer, img_uri, WORDMARK_WHITE

FPS = 30
W, HGT = 1080, 1920
from html_render import CACHE
DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
LIB = json.load(open(DATA / "clips.json"))
for _c in LIB:
    _c["file"] = str(CACHE / "clips" / f"{_c['id']}.mp4"); _c["dur"] = round(_c["end"] - _c["start"], 2)
BYID = {c["id"]: c for c in LIB}
LIB = [c for c in LIB if os.path.exists(c["file"])]  # skip anything the library couldn't fetch
BW_THEMES = {"industry", "craft", "construction", "fight"}

TITLE_CSS = """
.wrap{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.t{font-family:Anton;color:#fff;text-transform:uppercase;line-height:.92;letter-spacing:.01em;
   text-shadow:0 0 40px rgba(0,0,0,.55),0 4px 14px rgba(0,0,0,.6)}
.k{font-family:Inter;font-weight:600;color:#fff;letter-spacing:.32em;text-transform:uppercase;font-size:30px;opacity:.9;margin-bottom:22px}
.it{font-family:Instrument;font-style:italic;text-transform:none;letter-spacing:0;font-size:1.02em}
"""

def title_png(r, text, out, pos="center", size=168, kicker=None):
    top = {"center": "50%", "low": "81%", "high": "20%"}[pos]
    # *word* -> serif italic accent
    t = H.escape(text)
    parts = t.split("*")
    t = "".join(f"<span class='it'>{p}</span>" if i % 2 else p for i, p in enumerate(parts))
    k = f"<div class='k'>{H.escape(kicker)}</div>" if kicker else ""
    body = f"<div class='wrap' style='top:{top};transform:translateY(-50%)'>{k}<div class='t' style='font-size:{size}px;max-width:960px'>{t}</div></div>"
    return r.render(body, out, W, HGT, TITLE_CSS)

def endcard_png(r, line, out, url="build-ventures.com"):
    body = f"""<div style='position:absolute;inset:0;background:#0b0b0b;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px'>
      <div class='t' style='font-size:150px;max-width:940px;text-align:center'>{H.escape(line)}</div>
      <img src='{img_uri(WORDMARK_WHITE)}' style='width:560px'>
      <div class='k' style='letter-spacing:.28em;font-size:28px;opacity:.75'>{url}</div></div>"""
    return r.render(body, out, W, HGT, TITLE_CSS, transparent=False)

def grade(theme):
    if theme in BW_THEMES:
        return "hue=s=0,eq=contrast=1.22:brightness=-0.03:gamma=0.95,colorchannelmixer=rr=1.04:gg=1.0:bb=0.93"
    if theme == "frontier":
        return "eq=contrast=1.12:saturation=0.92:gamma=0.96,colorbalance=rs=0.04:gs=0.01:bs=-0.05:rh=0.03:bh=-0.03"
    return "eq=contrast=1.08:saturation=0.95,colorbalance=rs=0.02:bs=-0.02"

def segment(seg, frames, out, overlay):
    cid = seg.get("clip")
    d = frames / FPS
    if cid == "flash":
        cmd = ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", f"color=c=white:s={W}x{HGT}:r={FPS}:d={d}", "-frames:v", str(frames)]
    elif cid is None:
        cmd = ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", f"color=c=0x0b0b0b:s={W}x{HGT}:r={FPS}:d={d}"]
    else:
        c = BYID[cid]; speed = seg.get("speed", 1.0)
        need = d * speed
        start = c.get("off", 0) + max(0.0, (c["dur"] - need) / 2) if c["dur"] > need else 0
        mode = seg.get("mode") or ("bleed" if c["w"] >= 1280 else "square")
        if mode == "bleed":
            fr = f"scale={W}:{HGT}:force_original_aspect_ratio=increase,crop={W}:{HGT}"
        elif mode == "wide":  # full frame, letterboxed
            fr = f"scale={W}:-2:flags=lanczos,pad={W}:{HGT}:(ow-iw)/2:(oh-ih)/2-{seg.get('lift',60)}:color=0x0b0b0b"
        else:  # square window on black: big enough to feel full, leaves room for titles
            sq = seg.get("sq", 1080)
            fr = (f"crop='min(iw,ih)':'min(iw,ih)',scale={sq}:{sq}:flags=lanczos,"
                  f"pad={W}:{HGT}:(ow-iw)/2:(oh-ih)/2-{seg.get('lift',80)}:color=0x0b0b0b")
        vf = f"setpts=PTS/{speed},fps={FPS},{grade(c['theme'])},{fr},setsar=1"
        cmd = ["ffmpeg", "-v", "error", "-ss", f"{start:.3f}", "-stream_loop", "-1", "-i", c["file"], "-vf", vf]
    if overlay:
        # re-run with overlay as second input
        base = cmd[:]
        vf_idx = base.index("-vf") if "-vf" in base else None
        chain = base[vf_idx + 1] if vf_idx else "null"
        if vf_idx: del base[vf_idx:vf_idx + 2]
        cmd = base + ["-i", overlay, "-filter_complex", f"[0:v]{chain}[b];[b][1:v]overlay=0:0:format=auto"]
    cmd += ["-frames:v", str(frames), "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", "-y", out]
    subprocess.run(cmd, check=True)

def render(script, out, r):
    bpm = script["bpm"]; tmp = tempfile.mkdtemp(prefix="reel_")
    files = []; t_beats = 0.0; t_frames = 0
    segs = list(script["segments"])
    if script.get("endcard"):
        segs.append({"endcard": script["endcard"], "beats": script["endcard"].get("beats", 8)})
    for i, s in enumerate(segs):
        if s.get("clip") == "flash":
            frames = 2
        else:
            t_beats += s["beats"]
            frames = round(t_beats * 60 / bpm * FPS) - t_frames
        t_frames += frames
        f = f"{tmp}/s{i:03d}.mp4"
        ov = None
        if "endcard" in s:
            png = endcard_png(r, s["endcard"]["line"], f"{tmp}/end.png")
            subprocess.run(["ffmpeg", "-v", "error", "-loop", "1", "-i", png, "-frames:v", str(frames), "-vf", f"fps={FPS},format=yuv420p",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-y", f], check=True)
        else:
            if s.get("text"):
                ov = title_png(r, s["text"], f"{tmp}/t{i:03d}.png", s.get("pos", "center"), s.get("size", 168), s.get("kicker"))
            segment(s, frames, f, ov)
        files.append(f)
    lst = f"{tmp}/list.txt"; open(lst, "w").write("".join(f"file '{f}'\n" for f in files))
    # one film look over everything: grain, gentle vignette, slight gate weave is skipped (cheap + clean)
    subprocess.run(["ffmpeg", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst,
                    "-vf", "noise=alls=9:allf=t+u,vignette=angle=PI/5.5,format=yuv420p",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-movflags", "+faststart", "-y", out], check=True)
    return out, t_frames / FPS

if __name__ == "__main__":
    import sys
    s = json.load(open(sys.argv[1]))
    with Renderer() as r:
        print(render(s, sys.argv[2], r))
