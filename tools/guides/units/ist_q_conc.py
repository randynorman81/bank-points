"""Check-yourself questions for the concept-unit guides: the same fact-checked banks as the quiz games and practice tests (tools/comp8/bank*.py)."""
import os, sys, random, html
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "comp8"))
import importlib
def _e(s): return html.escape(s, quote=False)
def QS(mod, key, count=26, seed=0):
    qs = importlib.import_module(mod).B[key][2]
    test, game = qs[-8:], qs[:-8]
    pick = list(test); seen = {q["t"] for q in test}
    for q in game:
        if len(pick) >= count: break
        if q["t"] not in seen: pick.append(q); seen.add(q["t"])
    for q in game:
        if len(pick) >= count: break
        if q not in pick: pick.append(q)
    rng = random.Random(7500 + key * 3 + seed); rng.shuffle(pick)
    out = []; targets = [i % 4 for i in range(len(pick))]; rng.shuffle(targets)
    for q, t in zip(pick, targets):
        opts = [q["c"]] + list(q["w"])[:3]; rng.shuffle(opts); a = opts.index(q["c"]); opts[a], opts[t] = opts[t], opts[a]
        out.append(dict(s=_e(q["s"]), o=[_e(o) for o in opts], a=[t], e=_e(q["e"])))
    return out
