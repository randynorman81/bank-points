"""Helpers for the Unit 2 (Karel) guide. Every trace table and every picture is produced by running the code in the lab's own engine (ist/karel/engine.js), so the guide cannot disagree with the lab."""
import os, sys, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "guides"))
from gl import trace, esc
from karel1 import karel_world
DIRN = {"N": "North", "E": "East", "S": "South", "W": "West"}
def world(cols, rows, x=1, y=1, dir="E", balls=None, walls=None): return dict(cols=cols, rows=rows, x=x, y=y, dir=dir, balls=balls or [], walls=walls or [])
def run(code, w, options=None):
    p = subprocess.run(["node", os.path.join(ROOT, "tools", "guides", "karel_run.mjs")], input=json.dumps(dict(code=code.strip("\n"), world=w, options=options or {})), capture_output=True, text=True)
    assert p.returncode == 0, p.stderr[-400:]
    return json.loads(p.stdout)
def _balls(final): return [(int(k.split(",")[0]), int(k.split(",")[1]), n) for k, n in sorted(final["balls"].items())]
def KW(title, w, code=None, cap=None, options=None, end=False):
    """A picture of Karel's world: the start (with a dashed path when code is given) or, with end=True, how it looks after the code runs"""
    path = None; kar = (w["x"], w["y"], w["dir"]); balls = [tuple(b) for b in w["balls"]]; walls = [tuple(x) for x in w["walls"]]
    if code:
        r = run(code, w, options); assert r["ok"], "%s: %s" % (title, r["error"])
        path = [(w["x"], w["y"])] + [(e["x"], e["y"]) for e in r["events"] if e["type"] == "move"]
        if len(path) < 2: path = None
        if end: kar = (r["final"]["x"], r["final"]["y"], r["final"]["dir"]); balls = _balls(r["final"]); path = None
    return karel_world(title, w["cols"], w["rows"], kar, balls=balls, walls=walls, path=path, caption=cap)
def KT(title, code, w, cap=None, options=None, expect_error=False):
    """A trace table: Karel's avenue, street, direction and the balls on the corner after every command that runs (loops show the same line again)"""
    code = code.strip("\n"); r = run(code, w, options)
    if expect_error: assert not r["ok"], title
    else: assert r["ok"], "%s: %s" % (title, r["error"])
    vars_ = ["avenue", "street", "facing", "balls here"]
    st = {"avenue": w["x"], "street": w["y"], "facing": DIRN[w["dir"]], "balls here": sum(n for b in w["balls"] if b[0] == w["x"] and b[1] == w["y"] for n in [b[2]])}
    rows = [(0, {k: str(v) for k, v in st.items()})]
    for e in r["events"]:
        cur = {"avenue": e["x"], "street": e["y"], "facing": DIRN[e["dir"]], "balls here": e["balls"]}
        rows.append((e["line"], {k: str(v) for k, v in cur.items() if cur[k] != st[k] or k in ("avenue",) and False})); st = cur
    out = None
    if r["error"]: out = "Error on line %d: %s" % (r["error"]["line"], r["error"]["message"])
    if len(rows) > 30:
        rows = rows[:13]; out = "...and so on. The program never ends: the lab stops it after too many steps."
    return trace(title, code, vars_, rows, cap, out)
def end_state(code, w, options=None):
    r = run(code, w, options); return r
