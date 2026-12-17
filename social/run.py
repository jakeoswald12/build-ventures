"""What the scheduled workflow runs.

Every run: make any re-cuts Jake asked for on the desk.
Once a day (DAILY=1): make the nine options for tomorrow (America/Chicago), if not made yet.
"""
import datetime as dt, json, os, pathlib, subprocess, sys
from zoneinfo import ZoneInfo
from publish import offered_keys

ROOT = pathlib.Path(__file__).resolve().parent
PY = sys.executable

def sh(*a):
    print("+", " ".join(a), flush=True); subprocess.run(a, check=True)

def main():
    state = json.loads(subprocess.check_output([PY, str(ROOT / "publish.py"), "state"]))
    (ROOT / "history.json").write_text(json.dumps(state["history"]))
    for day, b in state.get("batches", {}).items():
        (ROOT / "out" / day).mkdir(parents=True, exist_ok=True)
        (ROOT / "out" / day / "batch.json").write_text(json.dumps(b))
    for r in state["recuts"]:
        try:
            sh(PY, str(ROOT / "generate.py"), r["day"], "--history", str(ROOT / "history.json"), "--only", r["id"])
            sh(PY, str(ROOT / "publish.py"), "upload", r["day"], "--recut", r["id"])
        except subprocess.CalledProcessError as e:
            print("re-cut failed:", r, e)
    if os.environ.get("DAY"):  # a specific day, asked for by hand
        days = [os.environ["DAY"]]
    elif os.environ.get("DAILY") == "1":
        today = dt.datetime.now(ZoneInfo("America/Chicago")).date()
        days = [(today + dt.timedelta(days=k)).isoformat() for k in range(1, int(os.environ.get("DAYS_AHEAD", "1")) + 1)]
    else:
        days = []
    if days:
        for day in days:
            if day in state.get("days", []) and not (os.environ.get("FORCE") or os.environ.get("DAY")):
                print("already have", day); continue
            sh(PY, str(ROOT / "generate.py"), day, "--history", str(ROOT / "history.json"))
            sh(PY, str(ROOT / "publish.py"), "upload", day)
            batch = json.loads((ROOT / "out" / day / "batch.json").read_text())
            offered = state["history"].setdefault("offered", {})
            offered.update(dict.fromkeys(offered_keys(batch), day))
            (ROOT / "history.json").write_text(json.dumps(state["history"]))

if __name__ == "__main__":
    main()
