"""Writes lesson interactive pages from a small config, so every page shares the same head, nav and tabs.
usage: python3 tools/istlab/newa/mkplay.py            (writes every page defined in play_u*.py next to this file)
Each play_uN.py defines PAGES = [dict(dir, file, title, lesson, deck, notes=[(href,label)], panes=[(id,label,html)], css, js)]"""
import os, sys, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s | Unit %(unit)s</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Manrope:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<link rel="icon" href="../../assets/logo.png">
<link rel="stylesheet" href="../play/play.css">
<style>
%(css)s
</style>
</head>
<body>
<nav class="top"><a href="index.html">&larr; Unit %(unit)s: %(unitname)s</a>%(notes)s</nav>
<div class="wrap">
  <div class="kick">Lesson %(lesson)s &nbsp;/&nbsp; Interactive</div>
  <h1>%(title)s</h1>
  <p class="deck">%(deck)s</p>
  <div class="tabs" id="tabs"></div>
%(panes)s
</div>
%(scripts)s<script src="../play/play.js"></script>
<script>
(function () {
  var P = Play, T = P.tabs(P.$("#tabs"), %(tabs)s);
%(js)s
})();
</script>
</body>
</html>
"""
UNITNAME = {"1": "Digital Footprint", "2": "Intro to Karel", "3": "Web Design (HTML)", "4": "Advanced HTML", "5": "Intro to CSS", "6": "Bootstrap", "7": "Complete Website Project", "8": "Computing Basics", "9": "Operating Systems and Software", "10": "Networking"}
def write(p):
    unit = p["lesson"].split(".")[0]
    panes = "".join('  <div class="panel" data-pane="%s">\n%s\n  </div>\n' % (pid, html) for pid, label, html in p["panes"])
    tabs = "[" + ", ".join('{ id: "%s", label: "%s" }' % (pid, label) for pid, label, _ in p["panes"]) + "]"
    notes = "".join('<a href="%s">%s</a>' % (h, l) for h, l in p.get("notes", []))
    out = HEAD % dict(title=p["title"], unit=unit, unitname=UNITNAME[unit], css=p.get("css", ""), notes=notes, lesson=p["lesson"], deck=p["deck"], panes=panes, tabs=tabs, js=p["js"], scripts="".join('<script src="%s"></script>\n' % x for x in p.get("scripts", [])))
    path = os.path.join(ROOT, "ist", p["dir"], p["file"]); open(path, "w", encoding="utf-8").write(out); print("wrote", os.path.relpath(path, ROOT))
if __name__ == "__main__":
    only = sys.argv[1:]
    for f in sorted(os.listdir(HERE)):
        if f.startswith("play_u") and f.endswith(".py") and (not only or f[5:-3] in only):
            spec = importlib.util.spec_from_file_location(f[:-3], os.path.join(HERE, f)); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
            for p in m.PAGES: write(p)
