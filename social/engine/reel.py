"""Hype reels in the Build Ventures brand, 1080x1920, silent (the song is added in Instagram).

Two layers:
1. Base video (ffmpeg): footage cut to a tempo grid, graded black and white (the site's
   photography rule), framed on white or carbon or full-bleed; solid grounds for title cards;
   2-frame hi-vis orange hits on the big cuts.
2. Brand layer (headless Chrome, one PNG per frame): Zuume Edge titles whose outlined words
   scramble in like the site's titles, B&W photo walls that blink in
   tile by tile like the home page hero, the BUILD wordmark, Archivo labels and a running
   timecode, and the end card.

Script: {"bpm": 126, "segments": [{"clip": id | None | "flash" | "wall", "beats": 2,
          "mode": "bleed"|"square"|"wide", "ground": "white"|"ink"|"signal",
          "text": "CALLING ALL *BUILDERS.*", "pos": "center"|"low"|"high", "tiles": [paths]}],
         "endcard": {"line": "IT'S TIME TO *BUILD.*", "beats": 4}}
"""
import hashlib, json, os, pathlib, subprocess, tempfile
from html_render import CACHE, Renderer, rich, img_uri, INK, WHITE, SIGNAL

FPS = 30
W, HGT = 1080, 1920
DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
LIB = json.load(open(DATA / "clips.json"))
for _c in LIB:
    _c["file"] = str(CACHE / "clips" / f"{_c['id']}.mp4"); _c["dur"] = round(_c["end"] - _c["start"], 2)
BYID = {c["id"]: c for c in LIB}
LIB = [c for c in LIB if os.path.exists(c["file"])]  # skip anything the library couldn't fetch

GROUND = {"white": WHITE, "ink": INK, "signal": SIGNAL}

def label_for(c):
    u = c["url"]
    for k, v in [("Steel", "STEEL, 1936"), ("AmericanCowb", "AMERICAN COWBOY, 1950"), ("Tunney", "SOLDIER FIELD, 1927"),
                 ("Master_Hands", "MASTER HANDS, 1936"), ("skyscraper", "EMPIRE STATE, 1930"), ("Artemis", "ARTEMIS I, 2022"),
                 ("Crew_2", "FALCON 9, 2021"), ("Crew_4", "CREW-4, 2022"), ("Michoud", "MICHOUD, APOLLO ERA")]:
        if k in u:
            return v
    return c["credit"].upper()

GRADE = "hue=s=0,eq=contrast=1.11:brightness=0.01:gamma=1.05"

def _enc(out):
    return ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", "-y", out]

def segment(seg, frames, out):
    cid = seg.get("clip"); d = frames / FPS
    ground = GROUND[seg.get("ground", "white")]
    if cid == "flash":
        cmd = ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", f"color=c={SIGNAL.replace('#', '0x')}:s={W}x{HGT}:r={FPS}:d={d}", "-frames:v", str(frames)]
    elif cid in (None, "wall", "end"):
        cmd = ["ffmpeg", "-v", "error", "-f", "lavfi", "-i", f"color=c={ground.replace('#', '0x')}:s={W}x{HGT}:r={FPS}:d={d}", "-frames:v", str(frames)]
    else:
        c = BYID[cid]; speed = seg.get("speed", 1.0); need = d * speed
        start = max(0.0, (c["dur"] - need) / 2) if c["dur"] > need else 0
        mode = seg.get("mode") or ("bleed" if c["w"] >= 1280 else "square")
        g = ground.replace("#", "0x")
        if mode == "bleed":
            fr = f"scale={W}:{HGT}:force_original_aspect_ratio=increase,crop={W}:{HGT},noise=alls=3:allf=t"
        elif mode == "portrait":
            fr = (f"scale=960:1200:force_original_aspect_ratio=increase,crop=960:1200,"
                  f"noise=alls=3:allf=t,pad={W}:{HGT}:60:280:color={g}")
        elif mode == "wide":
            fr = f"scale={W - 120}:-2:flags=lanczos,noise=alls=3:allf=t,pad={W}:{HGT}:(ow-iw)/2:(oh-ih)/2-40:color={g}"
        else:  # square window, like a card on the project wall
            fr = (f"crop='min(iw,ih)':'min(iw,ih)',scale={W - 120}:{W - 120}:flags=lanczos,noise=alls=3:allf=t,"
                  f"pad={W}:{HGT}:(ow-iw)/2:(oh-ih)/2-60:color={g}")
        vf = f"setpts=PTS/{speed},fps={FPS},{GRADE},{fr},setsar=1"
        cmd = ["ffmpeg", "-v", "error", "-ss", f"{start:.3f}", "-stream_loop", "-1", "-i", c["file"], "-vf", vf]
    subprocess.run(cmd + ["-frames:v", str(frames)] + _enc(out), check=True)

# ---------------- the brand layer ----------------
OV_CSS = """
#hud{position:absolute;inset:0}
#wm{position:absolute;top:58px;left:50%;transform:translateX(-50%);font-size:68px}
.hl{position:absolute;left:60px;top:150px;font-size:30px}
.hr{position:absolute;right:60px;top:150px;font-size:30px;display:flex;gap:12px;align-items:center}
.hb{position:absolute;left:60px;right:60px;bottom:64px;display:flex;justify-content:space-between;font-size:30px}
.dot{width:16px;height:16px;background:#ff4f12;display:inline-block}
.title{position:absolute;left:70px;right:144px;display:none;--stroke:4px}
.title[data-fitted]::before{content:"";position:absolute;inset:-90px -144px -90px -70px;background:linear-gradient(transparent,rgba(14,14,12,.83) 22% 78%,transparent);z-index:-1}
.title{isolation:isolate}
#hud .hl,#hud .hr,#hud .hb{display:none}
#wm{top:210px;font-size:68px}
.meta{left:70px;right:145px;font-size:26px}
.meta{position:absolute;left:60px;right:60px;font-size:32px;display:none}
.wall{position:absolute;left:60px;right:60px;top:760px;height:860px;display:none;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:14px}
.wall div{background-size:cover;background-position:center;visibility:hidden;filter:grayscale(1) contrast(1.12)}
.endcard{position:absolute;inset:0;display:none}
"""

def _overlay_html(cues, seg_tone, total, seed):
    """cues: list of dicts with start/end frames. seg_tone: per-frame 'light' (dark text) or 'dark' (light text)."""
    parts = []
    js_cues = []
    for i, c in enumerate(cues):
        if c["kind"] == "title":
            top = {"high": "300px", "center": "50%", "low": "auto"}[c.get("pos", "center")]
            tr = "transform:translateY(-50%);" if c.get("pos", "center") == "center" else ""
            bottom = "bottom:405px;" if c.get("pos") == "low" else ""
            parts.append(f"<div class='title z' data-fit='530' data-min='86' id='c{i}' style='top:{top};{bottom}{tr}font-size:{c.get('size', 190)}px'>{rich(c['text'])}</div>")
        elif c["kind"] == "meta":
            parts.append(f"<div class='meta lab' id='c{i}' style='top:{c['y']}px'>{c['text']}</div>")
        elif c["kind"] == "wall":
            spots = [(1, 1), (3, 1), (4, 2), (2, 2), (1, 3), (3, 3), (4, 4), (2, 4), (4, 1), (1, 4), (3, 4), (2, 1)]
            tiles = "".join(f"<div style='grid-column:{a};grid-row:{b};background-image:url({img_uri(t)})'></div>"
                            for (a, b), t in zip(spots, c["tiles"]))
            parts.append(f"<div class='wall' id='c{i}'>{tiles}</div>")
            parts.append(f"<div class='title z' data-fit='530' data-min='86' id='c{i}t' style='top:300px;font-size:{c.get('size', 170)}px'>{rich(c['text'])}</div>")
        elif c["kind"] == "end":
            parts.append(
                f"<div class='endcard' id='c{i}'><div class='z' data-fit='640' data-min='86' style='position:absolute;left:72px;right:130px;top:480px;font-size:215px'>{rich(c['line'])}</div>"
                f"<div style='position:absolute;left:72px;right:130px;bottom:480px;border-top:6px solid {SIGNAL};padding-top:25px;display:flex;justify-content:space-between;align-items:center'>"
                f"<span class='wm' style='font-size:140px'>BUILD</span><span class='lab' style='font-size:40px'>build-ventures.com</span></div></div>")
        js_cues.append({k: v for k, v in c.items() if k in ("kind", "start", "end")})
    hud = "<div id='hud'><div id='wm' class='wm'>BUILD</div></div>"
    js = f"""
const CUES={json.dumps(js_cues)}, TONE={json.dumps(seg_tone)}, TOTAL={total}, SEED={seed};
const pad=n=>String(n).padStart(2,'0');
window.__frame=function(f){{
  const dark=TONE[f]==='dark', fg=dark?'#ffffff':'#0e0e0c';
  document.body.style.color=fg; document.body.style.setProperty('--fg',fg);
  document.body.style.textShadow=dark?'0 2px 18px rgba(0,0,0,.35)':'none';
  let endOn=false;
  CUES.forEach((c,i)=>{{
    const on=f>=c.start&&f<c.end, el=document.getElementById('c'+i);
    if(c.kind==='end'){{endOn=on;}}
    if(!el)return;
    if(c.kind==='wall'){{
      el.style.display=on?'grid':'none';
      const t=document.getElementById('c'+i+'t'); t.style.display=on?'block':'none';
      if(on){{[...el.children].forEach((d,k)=>d.style.visibility=(f-c.start)>=k*2?'visible':'hidden');
        const k=f-c.start-6; t.style.visibility=k>=0?'visible':'hidden';
        t.querySelectorAll('em').forEach((em,j)=>window.__scramble(em,(k)/14,f*3+j+SEED));
        }}
      return;}}
    if(c.kind==='end'){{el.style.display=on?'block':'none';
      if(on){{window.__fit(el.querySelector('[data-fit]'));const k=f-c.start; el.querySelectorAll('em').forEach((em,j)=>window.__scramble(em,k/9,f*5+j+SEED));
        }}
      return;}}
    el.style.display=on?'block':'none';
    if(on&&c.kind==='title'){{window.__fit(el);const k=f-c.start;
      el.querySelectorAll('em').forEach((em,j)=>window.__scramble(em,k/8,f*7+j+SEED));
      }}
  }});
  document.getElementById('hud').style.display=endOn?'none':'block';
 }};
"""
    return "".join(parts) + hud + f"<script>{js}</script>"

def render(script, out, r):
    with tempfile.TemporaryDirectory(prefix="reel_") as tmp:
        return _render(script, out, r, tmp)

def _render(script, out, r, tmp):
    bpm = script["bpm"]
    segs = list(script["segments"])
    if script.get("endcard"):
        segs.append({"clip": "end", "ground": "white", "beats": script["endcard"].get("beats", 4), "line": script["endcard"]["line"]})
    files, cues, tone = [], [], []
    t_beats = 0.0; t_frames = 0
    reserved = {s.get("clip") for s in segs}
    for i, s in enumerate(segs):
        if s.get("clip") == "flash":
            frames = 2
        else:
            t_beats += s["beats"]; frames = round(t_beats * 60 / bpm * FPS) - t_frames
        start = t_frames; t_frames += frames
        f = f"{tmp}/s{i:03d}.mp4"
        try:
            segment(s, frames, f)
        except subprocess.CalledProcessError:
            # Keep the beat and the credit accurate when a cached clip fails to decode.
            failed = BYID.get(s.get("clip"))
            if not failed:
                raise
            spare = next((c for c in LIB if c["theme"] == failed["theme"]
                          and c["id"] not in reserved and c["dur"] >= frames / FPS), None)
            if not spare:
                raise
            print(f"Replacing unreadable {failed['id']} with {spare['id']}")
            reserved.add(spare["id"])
            s["clip"] = spare["id"]
            segment(s, frames, f)
        files.append(f)
        cid = s.get("clip")
        ground = s.get("ground", "white")
        if cid == "flash":
            tn = "light"
        elif cid in (None, "wall", "end"):
            tn = "dark" if ground in ("ink",) else "light"
        else:
            mode = s.get("mode") or ("bleed" if BYID[cid]["w"] >= 1280 else "square")
            tn = "dark" if mode == "bleed" or ground == "ink" else "light"
        tone += [tn] * frames
        if cid == "end":
            cues.append({"kind": "end", "start": start, "end": t_frames, "line": s["line"]})
        elif cid == "wall":
            cues.append({"kind": "wall", "start": start, "end": t_frames, "tiles": s["tiles"], "text": s.get("text", ""), "size": s.get("size", 170)})
        else:
            if s.get("text"):
                cues.append({"kind": "title", "start": start, "end": t_frames, "text": s["text"], "pos": s.get("pos", "center"), "size": s.get("size", 190)})
            if cid not in (None, "flash"):
                mode = s.get("mode") or ("bleed" if BYID[cid]["w"] >= 1280 else "square")
                y = 1430
                if mode in ("square", "wide") and not s.get("text"):
                    cues.append({"kind": "meta", "start": start, "end": t_frames, "y": y, "text": f"FIG. {i + 1:02d} — {label_for(BYID[cid])}"})
    lst = f"{tmp}/list.txt"
    pathlib.Path(lst).write_text("".join(f"file '{f}'\n" for f in files))
    base = f"{tmp}/base.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-y", base], check=True)
    # brand layer
    ov_html = _overlay_html(cues, tone, t_frames, int(hashlib.sha256(json.dumps(script).encode()).hexdigest()[:6], 16))
    pattern = r.frames(ov_html, f"{tmp}/ov", W, HGT, t_frames, OV_CSS, bg="transparent")
    subprocess.run(["ffmpeg", "-v", "error", "-reinit_filter", "0", "-i", base, "-framerate", str(FPS), "-i", pattern,
                    "-filter_complex", "[0:v]setpts=N/(30*TB)[v];[v][1:v]overlay=0:0:format=auto,format=yuv420p",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-r", str(FPS), "-frames:v", str(t_frames), "-movflags", "+faststart", "-an", "-y", out], check=True)
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-of", "json", out]))
    streams = info["streams"]
    if len(streams) != 1 or streams[0].get("codec_type") != "video":
        raise RuntimeError("Expected one silent video stream")
    video = streams[0]
    if (video["width"], video["height"], video["avg_frame_rate"], int(video["nb_frames"])) != (W, HGT, "30/1", t_frames):
        raise RuntimeError(f"Incorrect size, frame rate or frame count in {out}")
    return out, t_frames / FPS

if __name__ == "__main__":
    import sys
    with Renderer() as r:
        print(render(json.load(open(sys.argv[1])), sys.argv[2], r))
