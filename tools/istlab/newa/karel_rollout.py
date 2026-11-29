"""Rolls Unit 2 (Karel) over: card on every notes page (ist/karel + meet-karel), old lesson pages (ist/unit-2) become redirects, ist-assign-data.js rewritten.   python3 tools/istlab/newa/karel_rollout.py"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..")); sys.path.insert(0, HERE)
import rollout
NOTES = {"karel/intro-to-programming-with-karel.html": "2.1", "karel/more-basic-karel.html": "2.1", "unit-2/meet-karel.html": "2.1", "karel/karel-cant-turn-right.html": "2.3", "karel/functions-in-karel.html": "2.4 2.5", "karel/top-down-design-and-decomposition.html": "2.6",
  "karel/commenting-your-code.html": "2.7", "karel/abstraction.html": "2.7", "karel/super-karel.html": "2.9", "karel/for-loops.html": "2.10", "karel/if-statements-and-conditionals.html": "2.11", "karel/if-else-statements.html": "2.11",
  "karel/while-loops.html": "2.13", "karel/debugging-strategies.html": "2.14", "karel/how-to-indent-your-code.html": "2.15", "karel/control-structures-example.html": "2.16"}
LESSON_PAGES = {"2-1-2-2-intro-to-programming-with-karel-more-about-karel.html": "karel/intro-to-programming-with-karel.html", "2-3-karel-cant-turn-right.html": "karel/karel-cant-turn-right.html", "2-4-functions-in-karel.html": "karel/functions-in-karel.html",
  "2-5-the-main-functiion.html": "karel/functions-in-karel.html", "2-6-top-down-decomposition-in-karel.html": "karel/top-down-design-and-decomposition.html", "2-7-2-8-commenting-your-code-abstraction.html": "karel/commenting-your-code.html",
  "2-9-procedural-decomposition-2-7.html": "karel/super-karel.html", "2-10-for-loops.html": "karel/for-loops.html", "2-11-2-12-if-ifelse-statements.html": "karel/if-statements-and-conditionals.html", "2-13-while-loops.html": "karel/while-loops.html",
  "2-14-debugging-strategies.html": "karel/debugging-strategies.html", "2-15-how-to-indent-your-code.html": "karel/how-to-indent-your-code.html", "2-16-control-structures-review-of-ones-we-have-learned.html": "karel/control-structures-example.html"}
rollout.write_data()
for f, lesson in NOTES.items():
    p = os.path.join(ROOT, "ist", f); s = open(p, encoding="utf-8").read(); o = s
    if "ist-assign-root" not in s:
        m = re.search(r"</header>", s) or re.search(r"</h1>", s); i = m.end()
        s = s[:i] + '\n\n<div class="wrap"><div id="istassign" class="ist-assign-root" data-lesson="%s"></div></div>\n' % lesson + s[i:]
        j = s.rindex("</body>"); s = s[:j] + '<script src="../../assets/ist-assign-data.js"></script>\n<script src="../../assets/ist-assign.js"></script>\n' + s[j:]
    open(p, "w", encoding="utf-8").write(s); print(" ", f, "changed" if s != o else "same")
for old, new in LESSON_PAGES.items():
    nw = "../" + new
    open(os.path.join(ROOT, "ist", "unit-2", old), "w", encoding="utf-8").write(rollout.REDIR % ("2", nw, nw, nw, nw))
print("redirects:", len(LESSON_PAGES))
