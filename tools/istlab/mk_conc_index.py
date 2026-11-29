"""Writes the lesson-card index pages of Units 7, 8, 9 and 10 in the same lesson-card layout as the other IST units (ist/unit-8/index.html is the template for the head, styles and footer).
usage: tools/guides/.venv/bin/python tools/istlab/mk_unit1_index.py"""
import os, re, glob, html
import fitz
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
tpl = open(os.path.join(ROOT, "ist", "unit-8", "index.html"), encoding="utf-8").read()
head = tpl[:tpl.index('<div style="max-width:none;margin:0 auto;padding:24px')]
head = head.replace("Unit 5: Intro to CSS | Intro to Software Technology", "Unit 1: Digital Footprint | Intro to Software Technology")

UNITS = {
 8: dict(folder="unit-3", title="Unit 8: Computing Basics", h1="Unit 8 &mdash; Computing Basics", pdf="IST-Unit-08-Computing-Basics-Study-Guide.pdf", zip="IST-Unit-8-Study-Guides.zip",
   intro="What is inside a computer and how it all connects: internal components, ports, Bluetooth and NFC, software versus hardware, file and folder management and the birth of the internet. Every lesson has a study guide, notes, a walkthrough, an assignment and an interactive. Sign in with your school Google account to do the walkthroughs and assignments.",
   lessons=[("8.1","Internal Components","3-1-internal-components.html",[("internal-components-notes.html","Internal Components")],[],"28","Geek Squad: Saturday Rush (Best Buy)",True),
            ("8.2","Peripheral Devices","3-2-peripheral-devices.html",[("ports-bluetooth-nfc-notes.html","Ports, Bluetooth and NFC")],[],"29","The Genius Bar Cable Drawer (Apple)",True),
            ("8.3","Software vs Hardware","3-3-software-vs-hardware.html",[("hardware-vs-software-notes.html","Hardware vs. Software")],[],"30","Support Desk Showdown (Microsoft)",True),
            ("8.4","File and Folder Management","3-4-file-and-folder-management.html",[("file-folder-management-notes.html","File and Folder Management")],[],"31","Rescue the Missing Files (Dropbox)",True),
            ("8.5","The Birth of the Internet","3-5-impact-of-the-internet.html",[("tim-berners-lee-notes.html","Tim Berners-Lee"),("three-parts-of-the-internet-notes.html","The 3 Parts of the Internet"),("surface-web-notes.html","The Surface Web"),("deep-web-notes.html","The Deep Web"),("dark-web-notes.html","The Dark Web")],[],"32","What Can the Crawler See? (Google)",True),
            ("8.6","Future of Computing","3-6-future-of-computing.html",[("future-of-computing-notes.html","Future of Computing")],[],None,"Career Day with an AI Mentor (LinkedIn)",True)],
   nolesson=True,
   test=("3-7-unit-test.html","8.7 Unit Test","Covers all of Unit 8"), practice=("unit-8-practice-test.html","Unit 8 Practice Test (40 questions, lessons 8.1&ndash;8.5)"), games=("../unit-6/game.html","Quiz games (lessons 8.1&ndash;8.5)"), webguide="study-guide.html"),
 9: dict(folder="unit-4", title="Unit 9: Operating Systems and Software", h1="Unit 9 &mdash; Operating Systems and Software", pdf="IST-Unit-09-Operating-Systems-and-Software-Study-Guide.pdf", zip="IST-Unit-9-Study-Guides.zip",
   intro="Four lessons: how operating systems work, how they differ, what runs on phones and gadgets, and who owns software. Mapped to Georgia IT-IST standards 5.3, 6.1, 6.2 and 11.4&ndash;11.6. Every lesson has a study guide, notes, a walkthrough, an assignment and an interactive. Sign in with your school Google account to do the walkthroughs and assignments.",
   nolesson=True, review_extra=['<a class="resource-link" href="study-guide-original.html">&#128203; Original Unit 9 study guide page</a><br>'], lessons=[("9.1","What Does an Operating System Do?","4-1-what-an-os-does.html",[("os-job-notes.html","What Does an Operating System Actually Do?")],[("os-sandbox.html","&#128187;","Sandbox","OS Sandbox: try an operating system","play")],"33","Launch Week: The OS Is the Referee (Samsung)",True),
            ("9.2","Windows vs. macOS vs. Linux","4-2-windows-macos-linux.html",[("os-compare-notes.html","Windows vs. macOS vs. Linux")],[],"34","The Consultant's Showdown (Dell)",True),
            ("9.3","Operating Systems Beyond the Desktop","4-3-mobile-and-emerging-os.html",[("mobile-os-notes.html","Operating Systems Beyond the Desktop")],[],"35","What Is Running in There? (Roku)",True),
            ("9.4","Software Licenses and Piracy","4-4-software-licenses.html",[("licenses-notes.html","Who Owns Software?")],[],"36","Software Court Is in Session (Adobe)",True)],
   test=("4-5-unit-test.html","9.5 Unit Test","Covers all of Unit 9"), practice=("unit-9-practice-test.html","Unit 9 Practice Test (40 questions)"), games=("../unit-6/game.html","Quiz games (lessons 9.1&ndash;9.4)"), webguide="study-guide.html"),
 10: dict(folder="unit-13", title="Unit 10: Networking", h1="Unit 10 &mdash; Networking", pdf="IST-Unit-10-Networking-Study-Guide.pdf", zip="IST-Unit-10-Study-Guides.zip",
   intro="Six lessons on how your home internet connection actually works, from the ISP's wires to the device in your hand: how the signal gets to your house, modems and routers, public and private addresses and NAT, DNS, DHCP and bandwidth. Every lesson has a study guide, notes, a walkthrough, an assignment and an interactive. Sign in with your school Google account to do the walkthroughs and assignments.",
   lessons=[("10.1","How the Internet Reaches Your House","13-1-how-internet-reaches-your-house.html",[("internet-path-notes.html","How the Internet Reaches Your House")],[],"37","The Last-Mile Puzzle (Verizon)",True),
            ("10.2","Modems and Routers","13-2-modems-and-routers.html",[("modem-router-notes.html","Modems and Routers")],[],"38","Which Box Broke? (Netgear)",True),
            ("10.3","Public vs. Private IP Addresses + NAT","13-3-public-private-ip-nat.html",[("ip-nat-notes.html","Public vs. Private IP Addresses + NAT")],[],"39","One Address, Four Hundred Rooms (Cisco)",True),
            ("10.4","DNS","13-4-dns.html",[("dns-notes.html","DNS")],[],"40","INCIDENT: The Phonebook Is Down (Cloudflare)",True),
            ("10.5","DHCP","13-5-dhcp.html",[("dhcp-notes.html","DHCP")],[],"41","Five Hundred Phones, Three Hundred Addresses (Hilton)",True),
            ("10.6","Bandwidth","13-6-bandwidth.html",[("bandwidth-notes.html","Bandwidth")],[],"42","I Pay for 500 Mbps and My Call Still Freezes (Zoom)",True)],
   nolesson=True,
   test=("13-7-unit-test.html","10.7 Unit Test","Covers all of Unit 10"), practice=("unit-10-practice-test.html","Unit 10 Practice Test (48 questions, lessons 10.1&ndash;10.6)"), games=("../unit-6/game.html","Quiz games (lessons 10.1&ndash;10.6)"), webguide="study-guide.html"),
 7: dict(folder="unit-10", nolesson=True, title="Unit 7: Complete Website Project", h1="Unit 7 &mdash; Complete Website Project", pdf="IST-Unit-07-Complete-Website-Project-Study-Guide.pdf", zip="IST-Unit-7-Study-Guides.zip",
   intro="Put everything from the HTML, CSS and Bootstrap units together to build your own multi-page website, start to finish. This is a project: it has a study guide with the plan and requirements, and a checker you run before you submit in CodeHS.",
   lessons=[("7.1","Homepage: Your First Website","10-1-homepage-your-first-website.html",[("10-1-homepage-your-first-website.html","Capstone brief and notes")],[("project-check.html","&#9989;","Tool","Project Requirements Checker","check")],None,None,False)],
   test=None, practice=None, games=None, webguide="study-guide.html"),
}
PLAY = {"8.1": ("play-build-a-pc.html", "Break It, Fix It: Inside the PC"), "8.2": ("play-cable-drawer.html", "The Cable Drawer and the Signal Meter"), "8.3": ("play-hardware-or-software.html", "Hardware or Software? The Lightning Round"),
        "8.4": ("play-file-explorer.html", "File Explorer Rescue"), "8.5": ("play-the-web.html", "Send the Crawler"), "7.1": ("play-7-1-site-planner.html", "Plan Your Site"), "8.6": ("play-fact-check-the-ai.html", "Fact-Check the AI"),
        "9.1": ("play-os-referee.html", "Be the Referee: Inside an Operating System"), "9.2": ("play-os-consultant.html", "The Consultant's Desk"), "9.3": ("play-os-everywhere.html", "What Is Running in There?"), "9.4": ("play-software-court.html", "Software Court"),
        "10.1": ("play-follow-the-wire.html", "Follow the Wire"), "10.2": ("play-modem-or-router.html", "Which Box Broke?"), "10.3": ("play-nat-translator.html", "The NAT Translator"), "10.4": ("play-dns-lookup.html", "The DNS Lookup Lab"), "10.5": ("play-dhcp-pool.html", "The DHCP Pool"), "10.6": ("play-bandwidth-highway.html", "The Bandwidth Highway")}
NOWALK = {"8.6"}   # lessons that have an assignment but no walkthrough
def pdfinfo(cid):
    n = cid.split("."); f = sorted(glob.glob(os.path.join(ROOT, "ist", "downloads", "lessons", "IST-Lesson-%02d-%02d-*.pdf" % (int(n[0]), int(n[1])))))
    return (os.path.basename(f[0]), len(fitz.open(f[0]))) if f else (None, 0)
def row(href, ic, kind, text, st, extra="", target=False, cls=""):
    a = ' href="%s"' % href if href else ""
    t = ' target="_blank" rel="noopener"' if target else ""
    return '<a class="lprow%s"%s%s%s><span class="ic">%s</span><span class="tx"><b>%s</b><span>%s</span></span><span class="st">%s</span></a>' % (cls, a, extra, t, ic, kind, text, st)

tpl = open(os.path.join(ROOT, "ist", "unit-8", "index.html"), encoding="utf-8").read()
head_t = tpl[:tpl.index('<div style="max-width:none;margin:0 auto;padding:24px')]
for n, U in UNITS.items():
    folder = U["folder"]; hd = head_t.replace("Unit 5: Intro to CSS | Intro to Software Technology", U["title"] + " | Intro to Software Technology")
    cards = ""
    for cid, title, lesson, notes, extras, gid, comp, haslab in U["lessons"]:
        pdf, pages = pdfinfo(cid); lp = "../downloads/lessons/" + (pdf or "")
        c = '<div class="lpcard"><div class="lpch"><span class="ln">%s</span><span class="lt">%s</span></div>' % (cid, html.escape(title))
        if pdf: c += '<div class="lprow sg"><span class="ic">&#128196;</span><span class="tx"><b>Study guide</b><span>%d-page PDF</span></span><span class="st"><a href="%s" target="_blank" rel="noopener">Open</a> &nbsp;|&nbsp; <a href="%s" download>Download</a></span></div>' % (pages, lp, lp)
        if not U.get("nolesson"): c += row(lesson, "&#128203;", "Lesson page", "Bell ringer and the class assignment", "open")
        for href, nt in notes: c += row(href, "&#128214;", "Notes", html.escape(nt), "read")
        for href, ic, kind, text, st in extras: c += row(href, ic, kind, text, st)
        if haslab:
            if cid not in NOWALK: c += row("../lab/lab.html?lab=%sw" % cid, "&#128187;", "Walkthrough", "Go through the notes step by step", "auto-scored", ' data-lab="%sw"' % cid, cls=" lab")
            c += row("../lab/lab.html?lab=%sa" % cid, "&#128221;", "Assignment", "Assignment %s: %s" % (cid, comp), "auto-scored", ' data-lab="%sa"' % cid, cls=" lab")
        if gid: c += row("../unit-6/game.html?l=%s" % gid, "&#127918;", "Quiz game", "Game %s: %s" % (cid, html.escape(title)), "practice")
        cards += c + "</div>"
    if U["test"]: cards += '<div class="lpcard"><div class="lpch"><span class="ln">Test</span><span class="lt">Unit Test</span></div>' + row(U["test"][0], "&#128221;", "Unit test", U["test"][2], "test", target=True) + "</div>"
    upath = os.path.join(ROOT, "ist", "downloads", "units", U["pdf"]); upages = len(fitz.open(upath)); usz = os.path.getsize(upath) / 1e6; zsz = os.path.getsize(os.path.join(ROOT, "ist", "downloads", U["zip"])) / 1e6
    sg = ('<div class="sg" id="study-guide"><h2>%s Study Guide</h2><p>Printable PDFs for this unit: the whole guide, or one lesson at a time. Every lesson has the key ideas in plain words, tables you can study, worked scenarios, common mistakes, and a glossary of the key words.</p><div class="btns3"><div class="b1"><a class="big alt" href="../downloads/%s" download>&#128230; Whole unit and every lesson (ZIP)</a><small>%.1f MB</small></div>'
          '<div class="b1"><a class="big" href="../downloads/units/%s" download>&#128196; Download Whole Unit %d (PDF)</a><small>%d pages, %.1f MB</small></div>'
          '<div class="b1"><a class="big open" href="../downloads/units/%s" target="_blank" rel="noopener">&#128065; Open Unit %d in browser</a><small>opens in a new tab</small></div></div></div>') % ("Unit %d" % n, U["zip"], zsz, U["pdf"], n, upages, usz, U["pdf"], n)
    review = ""
    if U["practice"]: review += '<a class="resource-link" href="%s">&#9989; %s</a><br>' % U["practice"]
    if U["test"]: review += '<a class="resource-link" href="%s">&#128221; %s</a><br>' % (U["test"][0], U["test"][1])
    if U["games"]: review += '<a class="resource-link" href="%s">&#127918; %s</a><br>' % U["games"]
    if os.path.exists(os.path.join(ROOT, "ist", folder, U["webguide"])): review += '<a class="resource-link" href="%s">&#128214; Unit %d Study Guide, the web version</a><br>' % (U["webguide"], n)
    for extra in U.get("review_extra", []): review += extra
    body = '<div style="max-width:none;margin:0 auto;padding:24px clamp(16px,3vw,56px) 0;"><div class="breadcrumb"><a href="../../index.html">CS Home</a><span class="sep">/</span><a href="../../ist/index.html">Intro to Software Technology</a><span class="sep">/</span>%s</div></div>' % U["title"]
    body += '<div class="lesson-layout"><aside class="lesson-sidebar" id="lesson-sidebar-root"></aside><article class="lesson-content"><h1>%s</h1><p class="hint">%s</p>' % (U["h1"], U["intro"])
    body += sg + '<h2>Lessons</h2><p class="hint">' + ("Each lesson has its study guide, notes, walkthrough, assignment, interactive and quiz game where it has them." if U.get("nolesson") else "Each lesson has its study guide, class page, notes, walkthrough, assignment and quiz game where it has them.") + ' The walkthrough makes you go through the notes, and you need 100% on it to open the assignment. They open when your teacher opens them.</p><div class="lpgrid">' + cards + '</div>'
    inter = "".join('<a class="resource-link" href="%s">&#127918; %s %s: %s</a><br>' % (PLAY[l[0]][0], "Lesson", l[0], html.escape(PLAY[l[0]][1])) for l in U["lessons"] if l[0] in PLAY)
    if inter: body += '<h2>Interactives</h2><p class="hint">One for every lesson, built from what that lesson teaches. Play them before the quiz.</p>' + inter[:-4]
    if review: body += '<h2>Review</h2>' + review[:-4]
    body += '</article></div><footer class="site-footer">Social Circle High School &middot; Computer Science &middot; questions? see Mr. Norman</footer><script src="../../assets/nav.js"></script><script>renderHeader();</script>'
    body += """<script>
(function () {
  var rows = [].slice.call(document.querySelectorAll(".lprow.lab"));
  function closeRow(a) { a.removeAttribute("href"); a.classList.add("off"); a.querySelector(".st").textContent = "opens soon"; }
  rows.forEach(function (a) { a.setAttribute("data-href", a.getAttribute("href")); closeRow(a); });
  fetch("/api/istlab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "open" }) }).then(function (r) { return r.json(); }).then(function (d) {
    var open = (d && d.open) || [];
    rows.forEach(function (a) { if (open.indexOf(a.getAttribute("data-lab")) > -1) { a.setAttribute("href", a.getAttribute("data-href")); a.classList.remove("off"); a.querySelector(".st").textContent = "auto-scored"; } });
  }).catch(function () {});
})();
</script></body></html>"""
    open(os.path.join(ROOT, "ist", folder, "index.html"), "w", encoding="utf-8").write(hd + body); print("wrote ist/%s/index.html" % folder)
