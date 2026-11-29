"""Writes ist/unit-2/index.html in the same lesson-card layout as the other IST units (ist/unit-8/index.html is the template for the head, styles and footer).
usage: tools/guides/.venv/bin/python tools/istlab/mk_unit1_index.py"""
import os, re, glob, html
import fitz
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
tpl = open(os.path.join(ROOT, "ist", "unit-8", "index.html"), encoding="utf-8").read()
head = tpl[:tpl.index('<div style="max-width:none;margin:0 auto;padding:24px')]
head = head.replace("Unit 5: Intro to CSS | Intro to Software Technology", "Unit 2: Intro to Programming (Karel) | Intro to Software Technology")
LESSONS = [
 # (id, title, class lesson page, [(notes href, notes title)], extras, games, company)
 ("2.1", "Intro to Karel", "2-1-2-2-intro-to-programming-with-karel-more-about-karel.html", [("meet-karel.html", "Meet Karel"), ("../karel/intro-to-programming-with-karel.html", "Introduction to Programming with Karel"), ("../karel/more-basic-karel.html", "More Basic Karel")], [("karel-the-dog.html", "&#128021;", "Story", "Karel the Dog? Why Is She Alive?", "read")], [1], "Amazon warehouse robot"),
 ("2.3", "Karel Can't Turn Right", "2-3-karel-cant-turn-right.html", [("../karel/karel-cant-turn-right.html", "Karel Can't Turn Right")], [], [2], "iRobot navigation"),
 ("2.4", "Functions in Karel", "2-4-functions-in-karel.html", [("../karel/functions-in-karel.html", "Functions in Karel")], [], [3], "Domino's kitchen robot"),
 ("2.5", "The Main Function", "2-5-the-main-functiion.html", [("../karel/functions-in-karel.html", "The Main Function (in the Functions notes)")], [], [4], "FedEx sorting robot"),
 ("2.6", "Top Down Design and Decomposition", "2-6-top-down-decomposition-in-karel.html", [("../karel/top-down-design-and-decomposition.html", "Top Down Design and Decomposition")], [], [5], "LEGO build robot"),
 ("2.7", "Commenting Your Code and Abstraction", "2-7-2-8-commenting-your-code-abstraction.html", [("../karel/commenting-your-code.html", "Commenting Your Code"), ("../karel/abstraction.html", "Abstraction")], [], [6], "GitHub code review"),
 ("2.9", "Super Karel", "2-9-procedural-decomposition-2-7.html", [("../karel/super-karel.html", "Super Karel")], [], [7], "Tesla assembly line"),
 ("2.10", "For Loops", "2-10-for-loops.html", [("../karel/for-loops.html", "For Loops")], [], [8], "Minecraft builder"),
 ("2.11", "If and If/Else Statements", "2-11-2-12-if-ifelse-statements.html", [("../karel/if-statements-and-conditionals.html", "If Statements and Conditionals"), ("../karel/if-else-statements.html", "If / Else Statements")], [], [9], "Roomba cleaning robot"),
 ("2.13", "While Loops", "2-13-while-loops.html", [("../karel/while-loops.html", "While Loops")], [], [10], "DoorDash delivery robot"),
 ("2.14", "Debugging Strategies", "2-14-debugging-strategies.html", [("../karel/debugging-strategies.html", "Debugging Strategies")], [], [11], "Netflix QA"),
 ("2.15", "How to Indent Your Code", "2-15-how-to-indent-your-code.html", [("../karel/how-to-indent-your-code.html", "How to Indent Your Code")], [], [12], "Slack developer experience"),
 ("2.16", "Control Structures", "2-16-control-structures-review-of-ones-we-have-learned.html", [("../karel/control-structures-example.html", "Control Structures Example")], [("2-17-more-karel-examples.html", "&#128221;", "Lesson page", "2.17 More Karel Examples (Climbing Karel)", "open")], [13], "Waymo test track"),
]
GAME = {1: "Intro to Karel", 2: "Karel Can't Turn Right", 3: "Functions in Karel", 4: "The Main Function", 5: "Top Down Design", 6: "Comments and Abstraction", 7: "Super Karel", 8: "For Loops", 9: "If and If/Else", 10: "While Loops", 11: "Debugging", 12: "Indenting", 13: "Control Structures"}
def pdfinfo(cid):
    n = cid.split("."); f = sorted(glob.glob(os.path.join(ROOT, "ist", "downloads", "lessons", "IST-Lesson-%02d-%02d-*.pdf" % (int(n[0]), int(n[1])))))
    return (os.path.basename(f[0]), len(fitz.open(f[0]))) if f else (None, 0)
def row(href, ic, kind, text, st, extra="", target=False, cls=""):
    a = ' href="%s"' % href if href else ""
    t = ' target="_blank" rel="noopener"' if target else ""
    return '<a class="lprow%s"%s%s%s><span class="ic">%s</span><span class="tx"><b>%s</b><span>%s</span></span><span class="st">%s</span></a>' % (cls, a, extra, t, ic, kind, text, st)
import sys as _s; _s.path.insert(0, os.path.join(ROOT, 'tools', 'istlab', 'newa'))
from assign_data import DATA
INTER = "".join('<a class="resource-link" href="%s">&#127918; Lesson %s: %s</a><br>' % (DATA[c]["play"]["href"].replace("../unit-2/", ""), c, html.escape(DATA[c]["play"]["title"])) for c in [l[0] for l in LESSONS])[:-4]
cards = ""
for cid, title, lesson, notes, extras, games, comp in LESSONS:
    pdf, pages = pdfinfo(cid); unit_pdf = "../downloads/lessons/" + (pdf or "")
    c = '<div class="lpcard"><div class="lpch"><span class="ln">%s</span><span class="lt">%s</span></div>' % (cid, html.escape(title))
    if pdf: c += '<div class="lprow sg"><span class="ic">&#128196;</span><span class="tx"><b>Study guide</b><span>%d-page PDF</span></span><span class="st"><a href="%s" target="_blank" rel="noopener">Open</a> &nbsp;|&nbsp; <a href="%s" download>Download</a></span></div>' % (pages, unit_pdf, unit_pdf)
    for href, nt in notes: c += row(href, "&#128214;", "Notes", html.escape(nt), "read")
    for href, ic, kind, text, st in extras: c += row(href, ic, kind, text, st)
    c += row("../lab/lab.html?lab=%sw" % cid, "&#128187;", "Walkthrough", "Go through the notes and write Karel programs", "auto-scored", ' data-lab="%sw"' % cid, cls=" lab")
    c += row("../lab/lab.html?lab=%sa" % cid, "&#128221;", "Assignment", "Assignment %s: %s (%s)" % (cid, DATA[cid]["title"], DATA[cid]["company"]), "auto-scored", ' data-lab="%sa"' % cid, cls=" lab")
    for g in games: c += row("game.html?l=%d" % g, "&#127918;", "Quiz game", "Game: %s" % GAME[g], "practice")
    cards += c + "</div>"
cards += '<div class="lpcard"><div class="lpch"><span class="ln">Test</span><span class="lt">Unit Test</span></div>' + row("unit-2-test-2-17.html", "&#128221;", "Unit test", "Covers all of Unit 2", "test", target=True) + "</div>"
zipn = "IST-Unit-2-Study-Guides.zip"; unit_pdf = "IST-Unit-02-Intro-to-Karel-Study-Guide.pdf"
upages = len(fitz.open(os.path.join(ROOT, "ist", "downloads", "units", unit_pdf))); usz = os.path.getsize(os.path.join(ROOT, "ist", "downloads", "units", unit_pdf)) / 1e6; zsz = os.path.getsize(os.path.join(ROOT, "ist", "downloads", zipn)) / 1e6
sg = ('<div class="sg" id="study-guide"><h2>Unit 2 Study Guide</h2><p>Printable PDFs for this unit: the whole guide, or one lesson at a time. Every lesson has the key ideas in plain words, tables you can study, real cases, '
      'common mistakes, and a glossary of the key words.</p><div class="btns3"><div class="b1"><a class="big alt" href="../downloads/%s" download>&#128230; Whole unit and every lesson (ZIP)</a><small>%.1f MB</small></div>'
      '<div class="b1"><a class="big" href="../downloads/units/%s" download>&#128196; Download Whole Unit 2 (PDF)</a><small>%d pages, %.1f MB</small></div>'
      '<div class="b1"><a class="big open" href="../downloads/units/%s" target="_blank" rel="noopener">&#128065; Open Unit 2 in browser</a><small>opens in a new tab</small></div></div></div>') % (zipn, zsz, unit_pdf, upages, usz, unit_pdf)
pb = ('<div class="pbtns"><a class="pbtn" href="game.html"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#4F46E5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="3"/><path d="M8 10v5M5.5 12.5h5"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/></svg><span>Quiz games<small>one per lesson</small></span></a>'
      '<a class="pbtn" href="practice.html"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#4F46E5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3a1 1 0 0 0 1 -1v-1a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0 -1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-1a2 2 0 0 0 -4 0v1a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h1a2 2 0 0 0 0 -4h-1a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1"/></svg><span>Parsons puzzles<small>about 10 per lesson</small></span></a><a class="pbtn" href="meet-karel.html"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#4F46E5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg><span>Meet Karel<small>start here</small></span></a></div>')
body = '''<div style="max-width:none;margin:0 auto;padding:24px clamp(16px,3vw,56px) 0;">
  <div class="breadcrumb"><a href="../../index.html">CS Home</a><span class="sep">/</span><a href="../../ist/index.html">Intro to Software Technology</a><span class="sep">/</span>Unit 2: Intro to Programming (Karel)</div>
</div>

  <div class="lesson-layout">
    <aside class="lesson-sidebar" id="lesson-sidebar-root"></aside>

    <article class="lesson-content">
      <h1>Unit 2 &mdash; Intro to Programming (Karel)</h1>
      <p class="hint">Your first steps into real programming logic with Karel the robot: commands, functions, main, top-down design, comments and abstraction, for loops, if/else, while loops and debugging. Every lesson has a study guide, notes, a walkthrough, an assignment and a quiz game. Sign in with your school Google account to do the walkthroughs and assignments. The walkthroughs and assignments are graded by running your Karel programs, including on worlds you cannot see.</p>

''' + pb + sg + '''
      <h2>Lessons</h2>
      <p class="hint">Each lesson has its study guide, notes, walkthrough, assignment and quiz game. The interactives are at the bottom of this page. The walkthrough makes you go through the notes, and you need 100% on it to open the assignment. They open when your teacher opens them.</p>
      <div class="lpgrid">''' + cards + '''</div>

      <h2>Interactives</h2><p class="hint">One for every lesson: a real Karel puzzle you solve in the editor. Play them before the quiz.</p>''' + INTER + '''<h2>Review</h2><a class="resource-link" href="unit-2-practice-test.html">&#9989; Unit 2 Practice Test (78 questions, lessons 2.1&ndash;2.16)</a><br><a class="resource-link" href="unit-2-test-2-17.html">&#128221; Unit 2 Test</a><br><a class="resource-link" href="study-guide.html">&#128214; Unit 2 Study Guide, the web version</a><br><a class="resource-link" href="unit-2-study-guide.html">&#128203; Original Unit 2 study guide page (Karel Trace Lab)</a><br><a class="resource-link" href="calendar.html">&#128197; Unit 2 Calendar</a><br><a class="resource-link" href="../codehs-guide.html">&#128273; CodeHS Access Guide</a>
    </article>
  </div>

<footer class="site-footer">
  Social Circle High School &middot; Computer Science &middot; questions? see Mr. Norman
</footer>

<script src="../../assets/nav.js"></script>
<script>renderHeader();</script>
<script>
/* walkthrough and assignment rows are links only when the teacher has opened that lab (the list lives on the server: ist/lab/teacher.html); until then they show "opens soon" */
(function () {
  var rows = [].slice.call(document.querySelectorAll(".lprow.lab"));
  function closeRow(a) { a.removeAttribute("href"); a.classList.add("off"); a.querySelector(".st").textContent = "opens soon"; }
  rows.forEach(function (a) { a.setAttribute("data-href", a.getAttribute("href")); closeRow(a); });
  fetch("/api/istlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "open" }) }).then(function (r) { return r.json(); }).then(function (d) {
    var open = (d && d.open) || [];
    rows.forEach(function (a) { if (open.indexOf(a.getAttribute("data-lab")) > -1) { a.setAttribute("href", a.getAttribute("data-href")); a.classList.remove("off"); a.querySelector(".st").textContent = "auto-scored"; } });
  }).catch(function () {});
})();
</script>
</body>
</html>
'''
open(os.path.join(ROOT, "ist", "unit-2", "index.html"), "w", encoding="utf-8").write(head + body)
print("wrote ist/unit-2/index.html")
