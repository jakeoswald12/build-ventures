"""Talks to the desk (build-ventures.com/api/social/ingest) from GitHub Actions.

  python social/publish.py state > state.json        # history + re-cut requests
  python social/publish.py upload 2026-12-16 [--recut reel-2 ...]

Auth is GitHub's OIDC token for this workflow (no stored secrets): the workflow needs
`permissions: id-token: write`.
"""
import json, os, pathlib, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
SITE = os.environ.get("SOCIAL_SITE", "https://www.build-ventures.com")
AUDIENCE = "build-ventures-social"

def oidc():
    url = os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=" + AUDIENCE
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]})
    return json.load(urllib.request.urlopen(req))["value"]

def api(method, body=None):
    req = urllib.request.Request(SITE + "/api/social/ingest", method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + oidc(), "Content-Type": "application/json", "User-Agent": "build-social"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)

def put(url, path):
    ctype = "video/mp4" if str(path).endswith(".mp4") else "image/jpeg"
    req = urllib.request.Request(url, method="PUT", data=open(path, "rb").read(), headers={"Content-Type": ctype, "x-upsert": "true"})
    urllib.request.urlopen(req, timeout=300).read()

def offered_keys(batch):
    keys = []
    for p in batch["posts"]:
        for segment in p.get("script", {}).get("segments", []):
            if segment.get("clip") not in (None, "wall", "flash", "end"):
                keys.append("shot:" + segment["clip"])
        if p.get("source"):
            keys.append(p["source"])
        keys.append(("song:" if p["format"] == "reel" else "csong:") + p["song"]["title"])
    return keys

def upload(day, recut=()):
    out = ROOT / "out" / day
    batch = json.load(open(out / "batch.json"))
    posts = [p for p in batch["posts"] if not recut or p["id"] in recut]
    files = {f"days/{day}/{p['id']}/v{p.get('version', 1)}/{m}": out / p["id"] / m for p in posts for m in p["media"]}
    urls = api("POST", {"action": "begin", "paths": list(files)})["urls"]
    for key, path in files.items():
        put(urls[key], path)
    keys = offered_keys(batch)
    for p in batch["posts"]:
        p.pop("script", None)
    api("POST", {"action": "commit", "batch": batch, "offered": [] if recut else keys, "recut": list(recut)})
    print(f"uploaded {len(files)} files for {day}")

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "state":
        print(json.dumps(api("GET")))
    elif cmd == "upload":
        rec = sys.argv[sys.argv.index("--recut") + 1:] if "--recut" in sys.argv else []
        upload(sys.argv[2], rec)
