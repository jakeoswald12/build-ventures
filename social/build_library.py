"""Builds the local media cache the renderers read from: fonts, footage clips, stills.

Everything comes from public-domain sources listed in data/clips.json and data/stills.json
(Internet Archive / Prelinger, NASA, Library of Congress). Safe to re-run: existing files are kept.
Usage: python social/build_library.py
"""
import json, os, pathlib, subprocess, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent
CACHE = pathlib.Path(os.environ.get("SOCIAL_CACHE", ROOT / ".cache"))
DATA = ROOT / "data"
UA = {"User-Agent": "build-ventures-social/1.0 (+https://build-ventures.com)"}

FONTS = {  # Google Fonts (OFL)
    "Archivo.ttf": "ofl/archivo/Archivo%5Bwdth,wght%5D.ttf",  # the site's label/body face
}

def fetch(url, out, tries=3):
    out = pathlib.Path(out)
    if out.exists() and out.stat().st_size > 0:
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    q = urllib.parse.quote(url, safe=":/~%?=&")
    for i in range(tries):
        try:
            req = urllib.request.Request(q, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as r, open(str(out) + ".part", "wb") as f:
                while chunk := r.read(1 << 20):
                    f.write(chunk)
            os.replace(str(out) + ".part", out)
            return out
        except Exception as e:
            print(f"  retry {i+1} {url}: {e}", file=sys.stderr)
            if i + 1 < tries: time.sleep(2 ** i)
    print(f"  SKIP (could not download) {url}", file=sys.stderr)
    return None

def src_path(url):
    return CACHE / "src" / (urllib.parse.unquote(url.rsplit("/", 1)[-1]).replace(" ", "_").replace("~", "_"))

def extract_clip(c):
    out = CACHE / "clips" / f"{c['id']}.mp4"
    if out.exists():
        return
    out.parent.mkdir(parents=True, exist_ok=True)
    if not src_path(c["url"]).exists():
        return
    tmp = out.with_suffix(".part.mp4")
    vf = []
    if c.get("crop") == "edge":
        vf.append("crop=iw*0.86:ih*0.86:iw*0.02:ih*0.02")  # trims a corner logo bug
    elif c.get("crop"):
        vf.append("crop=" + c["crop"])
    vf.append("scale='min(1920,iw)':-2")
    subprocess.run(["ffmpeg", "-v", "error", "-ss", str(c["start"]), "-i", str(src_path(c["url"])), "-t", str(round(c["end"] - c["start"], 2)),
                    "-an", "-vf", ",".join(vf), "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", "-y", str(tmp)], check=True)
    tmp.replace(out)

def film_still(s, clips):
    out = CACHE / "stills" / f"{s['id']}.jpg"
    if out.exists():
        return
    c = clips[s["clip"]]; t = (c["start"] + c["end"]) / 2
    src = s.get("url_4k") or str(src_path(c["url"]))
    vf = []
    if not s.get("url_4k") and c.get("crop") and c["crop"] != "edge":
        vf = ["-vf", "crop=" + c["crop"]]
    if s.get("url_4k"):
        vf = ["-vf", "scale=1600:-2"]
    try:
        subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", src, "-frames:v", "1", *vf, "-q:v", "2", "-y", str(out)], check=True, timeout=45)
    except Exception:
        if not src_path(c["url"]).exists():
            return  # 4K remote seek failed: fall back to the local 640px source
        subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", str(src_path(c["url"])), "-frames:v", "1", "-q:v", "2", "-y", str(out)], check=True)

def main():
    for name, path in FONTS.items():
        fetch("https://raw.githubusercontent.com/google/fonts/main/" + path, CACHE / "fonts" / name)
    clips = json.load(open(DATA / "clips.json")); byid = {c["id"]: c for c in clips}
    stills = json.load(open(DATA / "stills.json"))
    # Discard empty clips and interrupted JPEG downloads before planning repairs.
    for folder, suffix in (("clips","mp4"), ("stills","jpg")):
        directory = CACHE / folder
        directory.mkdir(parents=True, exist_ok=True)
        for path in directory.glob("*." + suffix):
            with path.open("rb") as stream:
                stream.seek(max(0, path.stat().st_size - 65536))
                tail = stream.read()
            if (suffix == "jpg" and not tail.endswith(b"\xff\xd9")) or (suffix == "mp4" and not tail):
                path.unlink()
    # Only download a source film if something still has to be cut from it: once the clips
    # and stills are cached, a run never touches the archives at all.
    need = {c["url"] for c in clips if not (CACHE / "clips" / f"{c['id']}.mp4").exists()}
    need |= {byid[s["clip"]]["url"] for s in stills if "clip" in s and not (CACHE / "stills" / f"{s['id']}.jpg").exists()}
    urls = sorted(need)
    print(f"sources to download: {len(urls)}")
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(lambda u: fetch(u, src_path(u)), urls))
    def safe_clip(c):
        try: extract_clip(c)
        except Exception as e: print(f"  SKIP clip {c['id']}: {e}", file=sys.stderr)
    with ThreadPoolExecutor(2) as ex:
        list(ex.map(safe_clip, clips))
    print(f"clips: {len(clips)}")
    def still(s):
        try:
            if "clip" in s:
                film_still(s, byid)
            else:
                fetch(s["url"], CACHE / "stills" / f"{s['id']}.jpg"); time.sleep(0.5)
        except Exception as e:
            print(f"  SKIP still {s['id']}: {e}", file=sys.stderr)
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(still, stills))
    print(f"stills: {len(stills)}")
    # sources are only needed to cut clips; drop them so the CI cache stays small
    if os.environ.get("SOCIAL_DROP_SOURCES"):
        for p in (CACHE / "src").glob("*"):
            p.unlink()

if __name__ == "__main__":
    main()
