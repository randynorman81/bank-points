#!/usr/bin/env python3
"""Writes ec/v6/unit-N/notes-data.js and assignments-data.js from tools/ec/uN.py.
Each uN.py defines NOTES (dict lesson id -> lesson dict) and ASSIGN (dict lesson id -> assignment dict),
plus UNIT_TITLE. Parsons data is not touched. Run from the repo root:  python3 tools/site/mk_ec_content.py 1"""
import importlib, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
V6 = ROOT / "ec" / "v6"

def build(n):
    mod = importlib.import_module(f"ec.u{n}")
    ud = V6 / f"unit-{n}"
    old = (ud / "notes-data.js").read_text()
    footer = old[old.index("  /* End-of-lesson text and quiz"):]
    out = [f"/* Notes for the v6 course, Unit {n}: {mod.UNIT_TITLE}. Rendered by ../../notes-engine.js.\n   Generated from tools/ec/u{n}.py by tools/site/mk_ec_content.py: edit that file, not this one. */",
           "(function () {", "  var D = (window.NOTES_DATA = window.NOTES_DATA || {});", ""]
    for lid, L in mod.NOTES.items():
        L = dict(L); L.setdefault("id", lid); L.setdefault("lessonFile", lid.replace(".", "-") + ".html")
        L.setdefault("codehs", f"Unit {n}: {mod.UNIT_TITLE}"); L.setdefault("tags", ["Lesson " + lid])
        out.append(f"  D[{json.dumps(lid)}] = " + json.dumps(L, ensure_ascii=False, indent=2).replace("\n", "\n  ") + ";\n")
    out.append(footer)
    (ud / "notes-data.js").write_text("\n".join(out))
    a = {"unit": str(n), "title": f"Unit {n}: {mod.UNIT_TITLE}", "lessons": mod.ASSIGN}
    (ud / "assignments-data.js").write_text(
        f"/* Unit {n} assignments. Generated from tools/ec/u{n}.py by tools/site/mk_ec_content.py: edit that file, not this one.\n"
        "   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */\n"
        "window.V6_ASSIGN = " + json.dumps(a, ensure_ascii=False, indent=2) + ";\n")
    words = 0
    for L in mod.NOTES.values():
        for s in L["sections"]:
            for b in s["b"]:
                if b[0] in ("p", "hint", "warn"): words += len(re.findall(r"\w+", re.sub("<[^>]+>", " ", b[1])))
                elif b[0] == "table":
                    for r in [b[1]] + b[2]: words += sum(len(re.findall(r"\w+", re.sub("<[^>]+>", " ", c))) for c in r)
                elif b[0] == "predict": words += len(re.findall(r"\w+", b[1]["q"] + " " + b[1]["why"] + " " + " ".join(b[1]["opts"])))
    return len(mod.NOTES), words

if __name__ == "__main__":
    for u in sys.argv[1:]:
        l, w = build(int(u)); print(f"unit {u}: {l} lessons, about {w} words of notes text ({w // max(l,1)} per lesson)")
