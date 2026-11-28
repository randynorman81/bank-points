"""Check-yourself questions for the Unit 2 guide: the same bank as the quiz games and the practice test (tools/comp8/bank_ist2.py); the code questions are answered by the Karel engine."""
import os, sys, random, html
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "comp8"))
import bank_ist2
def _e(s): return html.escape(s, quote=False)
def QS(n, count=16):
    _, _, qs = bank_ist2.B[n]
    test, game = qs[-6:], qs[:-6]
    pick = list(test); seen = {q["t"] for q in test}
    for q in game:
        if len(pick) >= count: break
        if q["t"] not in seen: pick.append(q); seen.add(q["t"])
    for q in game:
        if len(pick) >= count: break
        if q not in pick: pick.append(q)
    rng = random.Random(7300 + n); rng.shuffle(pick)
    out = []; targets = [i % 4 for i in range(len(pick))]; rng.shuffle(targets)
    for q, t in zip(pick, targets):
        opts = [q["c"]] + list(q["w"])[:3]; rng.shuffle(opts); a = opts.index(q["c"]); opts[a], opts[t] = opts[t], opts[a]
        d = dict(s=_e(q["s"]), o=[_e(o) for o in opts], a=[t], e=_e(q["e"]))
        if q.get("code"): d["c"] = q["code"]
        out.append(d)
    return out
