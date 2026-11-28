"""Dumps the verified Karel programs of the generated quiz questions (code + world + options) for the Parsons builder."""
import sys, json, random, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "comp8"))
import qgen_ist2 as g
out = {}
for k, f in g.GEN.items():
    qs = f(random.Random(900 + len(k)))
    out[k] = [dict(code=q["code"], world=q["world"], opts=q["opts"]) for q in qs if q.get("world") and q.get("code") and "\n" in q["code"] and not q["code"].lstrip().startswith("1  ")]
json.dump(out, open(os.path.join(os.path.dirname(__file__), "_karel_programs.json"), "w"))
print({k: len(v) for k, v in out.items()})
