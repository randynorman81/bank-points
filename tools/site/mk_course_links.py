"""Builds assets/course-links.js: for every unit in assets/nav.js, the unit page plus the games and practice links found on it.
The homepage course cards read this file. Re-run after adding units or games:  tools/guides/.venv/bin/python tools/site/mk_course_links.py"""
import re, os, json, posixpath
from bs4 import BeautifulSoup
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
nav = open(os.path.join(ROOT, "assets/nav.js"), encoding="utf-8").read()
def block(cid):
    s = nav.index('id: "%s"' % cid); e = nav.index("\n  }", s); return nav[s:e]
QUICK = {
 "ist": [("Class docs", "ist/class-docs.html"), ("Pacing guide", "ist/pacing-guide.html"), ("Next two weeks", "ist/next-two-weeks.html"), ("Previous week", "ist/previous-week.html"), ("Web Editor", "ist/unit-6/editor.html"), ("Quiz games (all lessons)", "ist/unit-6/game.html"), ("Tag Storm", "tools/tag-storm/index.html"), ("Quiz Arena", "tools/quiz-arena/index.html")],
 "apcsp": [("Class docs", "apcsp/class-docs.html"), ("Pacing calendar", "apcsp/calendar.html"), ("Next two weeks", "apcsp/next-two-weeks.html"), ("Previous week", "apcsp/previous-week.html"), ("Python Editor", "python/editor.html"), ("Study guides", "apcsp/study-guides.html"), ("Vocabulary", "apcsp/vocab.html"), ("Packet Quest", "apcsp/packet-quest/index.html"), ("Py Storm", "tools/py-storm/index.html"), ("Py Dash", "tools/py-dash/index.html"), ("Py Sprint", "tools/py-sprint/index.html"), ("Quiz Arena", "tools/quiz-arena/index.html")],
 "ec": [("Class docs", "ec/class-docs.html"), ("Pacing guide", "ec/pacing-guide.html"), ("Next two weeks", "ec/next-two-weeks.html"), ("Previous week", "ec/previous-week.html"), ("Arduino / Circuit Editor", "arduino/editor.html")],
}
def clean(t): return re.sub(r"\s+", " ", t).strip()
def rel(path, h):
    if h.startswith(("http", "#", "mailto", "/")) or ".pdf" in h or ".zip" in h or "${" in h: return None
    return posixpath.normpath(posixpath.join(posixpath.dirname(path), h))
def scan(path):
    """Returns (lessons, unit_games, practice): lessons = [{n, t, u (notes), g: games for that lesson}]."""
    f = os.path.join(ROOT, path)
    if not os.path.exists(f): return [], [], []
    soup = BeautifulSoup(open(f, encoding="utf-8").read(), "html.parser")
    lessons, seen = [], set()
    for c in soup.select(".lpcard"):
        n = clean(c.select_one(".ln").get_text()); lt = clean(c.select_one(".lt").get_text()); notes = None; g = []
        for r in c.select("a.lprow"):
            u = rel(path, r["href"]); b = r.find("b"); kind = clean(b.get_text()) if b else ""
            if not u: continue
            sp = r.select_one(".tx")
            title = clean(sp.find_all("span")[-1].get_text()) if sp and sp.find_all("span") else clean(r.get_text())
            if kind == "Notes" and not notes: notes = u
            elif kind in ("Quiz game", "Bonus game", "Interactive", "Lab", "Game"): g.append({"t": title, "u": u}); seen.add(u)
        lessons.append({"n": n, "t": lt, "u": notes or path, "g": g})
    unit_games, practice = [], []
    for a in soup.find_all("a", href=True):
        u = rel(path, a["href"])
        if not u or u in seen or u.endswith("index.html") or u == path: continue
        b = a.find("b"); kind = clean(b.get_text()) if b else ""; full = clean(a.get_text()); cls = a.get("class") or []
        if "lprow" in cls and kind not in ("Unit test", "Quiz games"): continue
        if full.startswith("\U0001F3AE") and "lprow" not in cls:
            m = re.match(r"\U0001F3AE\s*Lesson ([\d.]+[a-z]?):\s*(.*)", full)
            tgt = next((l for l in lessons if m and l["n"] == m.group(1)), None)
            (tgt["g"] if tgt else unit_games).append({"t": ("Interactive: " + m.group(2)) if m else re.sub(r"^\U0001F3AE\s*", "", full), "u": u}); seen.add(u)
        elif kind == "Quiz games": unit_games.append({"t": "All quiz games for this unit", "u": u}); seen.add(u)
        elif kind == "Unit test" or re.search(r"Practice Test|Unit \d+ Test|Unit Test", full):
            practice.append({"t": "Unit test" if kind else clean(re.sub(r"^[^\w]*", "", re.sub(r"\(.*?\)", "", full))), "u": u}); seen.add(u)
        elif re.match(r"(Parsons|Code tracing)", full):
            practice.append({"t": "Parsons problems" if full.startswith("Parsons") else "Code tracing", "u": u}); seen.add(u)
    return lessons, unit_games, practice
out = {}
for cid in ("ist", "apcsp", "ec"):
    units = []
    for m in re.finditer(r"\{ ([^{}]*?path: \"([^\"]+)\"[^{}]*?) \}", block(cid)):
        body, path = m.group(1), m.group(2)
        title = re.search(r'title: "([^"]+)"', body).group(1)
        lab = re.search(r'label: "([^"]+)"', body); n = re.search(r"\bn: (\d+)", body)
        label = (lab.group(1).split(" · ")[0] if lab else ("Unit %s" % n.group(1)) if n else "")
        if not n: continue
        ls, g, p = scan(path); units.append({"l": label, "t": title, "u": path, "ls": ls, "g": g, "p": p})
    out[cid] = {"quick": [{"t": t, "u": u} for t, u in QUICK[cid] if os.path.exists(os.path.join(ROOT, u))], "units": units}
js = "/* Generated by tools/site/mk_course_links.py. Do not edit by hand. */\nwindow.COURSE_LINKS = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(os.path.join(ROOT, "assets/course-links.js"), "w", encoding="utf-8").write(js)
for c, d in out.items(): print(c, len(d["units"]), "units,", sum(len(u["g"]) + sum(len(l["g"]) for l in u["ls"]) for u in d["units"]), "game links,", sum(len(u["p"]) for u in d["units"]), "practice links; quick:", len(d["quick"]))
