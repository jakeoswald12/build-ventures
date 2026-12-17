"""Silent 9:16 cuts. One film per story, one plate per line of copy."""
import html
import json
import pathlib
import subprocess
import tempfile

from html_render import CACHE, INK, WHITE, rich

FPS = 30
W, HGT = 1080, 1920
DATA = pathlib.Path(__file__).resolve().parents[1] / "data"
BYID = {c["id"]: c for c in json.loads((DATA / "clips.json").read_text())}


def clip_path(cid):
    return CACHE / "clips" / f"{cid}.mp4"


CSS = """
header{position:absolute;top:195px;left:64px;right:145px;display:flex;align-items:center;justify-content:space-between}
.wm{font-size:82px}
.lab{font-size:37px}
.copy{position:absolute;left:64px;right:148px;top:1180px;font-size:154px;line-height:.91}
.track{position:absolute;left:64px;right:148px;top:1132px;height:7px;background:#8886}
.track div{background:var(--signal);height:100%}
"""


def plate(r, path, label, text, step, paper):
    fg, bg = (INK, WHITE) if paper else (WHITE, INK)
    body = (f"<main style='color:{fg};--fg:{fg}'>"
            f"<header><b class='wm'>BUILD</b><span class='lab'>{html.escape(label)}</span></header>"
            f"<div class='track'><div style='width:{step * 100 / 3}%'></div></div>"
            f"<div class='copy z' data-fit='350' data-min='86'>{rich(text)}</div></main>")
    r.render(body, path, W, HGT, CSS, bg=bg)


def render(script, out, r):
    with tempfile.TemporaryDirectory(prefix="reel_") as tmp:
        root = pathlib.Path(tmp)
        inputs, filters, names = [], [], []
        beats = frames = 0
        for i, seg in enumerate(script["segments"]):
            cid = seg["clip"]
            clip = BYID[cid]
            beats += seg["beats"]
            end = round(beats * 60 / script["bpm"] * FPS)
            count = end - frames
            frames = end
            duration = count / FPS
            available = clip["end"] - clip["start"]
            rate = min(1, (available - .1) / duration)
            start = max(0, (available - duration) / 2)
            sheet = root / f"{seg['step']}.png"
            if not sheet.exists():
                plate(r, sheet, script["label"], seg["text"], seg["step"], script["paper"])
            inputs += ["-ss", f"{start:.3f}", "-i", str(clip_path(cid)),
                       "-loop", "1", "-framerate", str(FPS), "-i", str(sheet)]
            filters.append(
                f"[{i*2}:v]setpts=(PTS-STARTPTS)/{rate},fps={FPS},"
                f"scale=1080:810:force_original_aspect_ratio=increase:flags=lanczos,"
                f"crop=1080:810,setsar=1,hue=s=0,eq=contrast=1.06:gamma=1.04,"
                f"tpad=stop_mode=clone:stop_duration=0.12,trim=end_frame={count}[shot{i}];"
                f"[{i*2+1}:v]trim=end_frame={count},format=yuv420p[plate{i}];"
                f"[plate{i}][shot{i}]overlay=y=298:shortest=1[cut{i}]")
            names.append(f"[cut{i}]")
        filters.append("".join(names) + f"concat=n={len(names)}:v=1:a=0[v]")
        subprocess.run(["ffmpeg", "-v", "error", *inputs, "-filter_complex", ";".join(filters),
                        "-map", "[v]", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
                        "-pix_fmt", "yuv420p", "-r", str(FPS), "-movflags", "+faststart", "-y", str(out)],
                       check=True)
        streams = json.loads(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(out)]))["streams"]
        video = streams[0]
        if (len(streams), video["codec_type"], video["width"], video["height"],
                video["avg_frame_rate"], int(video["nb_frames"])) != (1, "video", W, HGT, "30/1", frames):
            raise RuntimeError(f"Expected {frames} frames of silent portrait video: {out}")
        return frames / FPS
