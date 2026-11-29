"""Rolls one IST unit over to the new lesson structure (as done for Unit 8):
  - writes assets/ist-assign-data.js from assign_data.py
  - puts the assignment card at the top of every notes page of the unit, and drops the old links to the lesson pages
  - turns each old lesson page into a small redirect to its notes page, and re-points the unit test sidebar and web guide
usage: python3 tools/istlab/newa/rollout.py 9 10"""
import os, re, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, HERE)
from assign_data import DATA
UNITS = {
 "7": dict(dir="unit-10", mode="project", notes={"10-1-homepage-your-first-website.html": "7.1"}, lessonpages={}, tests=[]),
 "3": dict(dir="unit-6", mode="web", notes={"html-intro-notes.html": "3.1", "style-attribute-notes.html": "3.2", "text-size-align-notes.html": "3.3", "editing-tags-notes.html": "3.4", "google-fonts-notes.html": "3.5", "borders-notes.html": "3.6", "images-notes.html": "3.7", "emojis-symbols-notes.html": "3.8", "links-notes.html": "3.9", "lists-notes.html": "3.10"},
   lessonpages={"6-1-intro-to-html-and-html-skeleton.html": "html-intro-notes.html", "6-2-creation-tags-inline-styling.html": "style-attribute-notes.html", "6-20-text-size-alignment-and-case.html": "text-size-align-notes.html", "6-21-movie-or-game-review.html": "text-size-align-notes.html", "6-22-band-or-artist-profile.html": "text-size-align-notes.html", "6-3-editing-tags-span-font-families.html": "editing-tags-notes.html", "6-35-google-fonts.html": "google-fonts-notes.html", "6-4-borders.html": "borders-notes.html", "6-5-lists.html": "lists-notes.html", "6-6-links.html": "links-notes.html", "6-7-images.html": "images-notes.html", "6-75-emojis-and-symbols.html": "emojis-symbols-notes.html"}, tests=["study-guide.html"]),
 "4": dict(dir="unit-7", mode="web", notes={"box-model-notes.html": "4.1", "colors-notes.html": "4.2", "display-notes.html": "4.3", "div-tag-notes.html": "4.4", "tables-notes.html": "4.5"},
   lessonpages={"7-1-box-model.html": "box-model-notes.html", "7-2-colors-names-colors-and-hex.html": "colors-notes.html", "7-3-display-block-vs-inline.html": "display-notes.html", "7-4-div-tag.html": "div-tag-notes.html", "7-5-tables.html": "tables-notes.html"}, tests=["7-6-unit-test.html", "study-guide.html"]),
 "5": dict(dir="unit-8", mode="web", notes={"external-css-notes.html": "5.1", "css-id-notes.html": "5.2", "specificity-notes.html": "5.3", "hover-notes.html": "5.4", "flexbox-notes.html": "5.5", "grid-notes.html": "5.6"},
   lessonpages={"8-1-intro-to-external-css-classes.html": "external-css-notes.html", "8-2-css-by-id.html": "css-id-notes.html", "8-3-selectors-and-specificity.html": "specificity-notes.html", "8-4-pseudo-classes-and-hover-effects.html": "hover-notes.html", "8-5-flexbox-basics.html": "flexbox-notes.html", "8-6-css-grid-basics.html": "grid-notes.html"}, tests=["8-7-unit-test.html", "study-guide.html"]),
 "6": dict(dir="unit-9", mode="bootstrap", notes={"9-1-setting-up-bootstrap.html": "6.1", "9-2-the-grid-system.html": "6.2", "9-3-typography-colors-and-buttons.html": "6.3", "9-4-navbar.html": "6.4", "9-5-cards.html": "6.5", "9-6-forms.html": "6.6"},
   lessonpages={}, tests=[]),
 "1": dict(dir="unit-1", notes={"1-1-notes.html": "1.1", "1-2-osint-guide.html": "1.2", "1-3-notes.html": "1.3", "caught-by-their-data.html": "1.4", "1-5-notes.html": "1.5", "whos-watching-you.html": "1.6", "copyright-case-file.html": "1.7", "hacking-ethics-briefing.html": "1.8", "the-front-door.html": "1.9"},
   lessonpages={"1-1-intro-to-ist-and-dig-footprint-cia-triad.html": "1-1-notes.html", "1-2-1-23-1-25-osint.html": "1-2-osint-guide.html", "1-3-4th-amendment-rights.html": "1-3-notes.html", "1-4-your-phones-invisible-footprint.html": "caught-by-their-data.html", "1-5-how-strong-is-your-password.html": "1-5-notes.html", "1-6-how-hackers-track-you-online.html": "whos-watching-you.html", "1-7-copyright-and-ethics.html": "copyright-case-file.html", "1-8-hacking-ethics.html": "hacking-ethics-briefing.html", "1-9-common-security-problems.html": "the-front-door.html"},
   tests=["unit-1-test.html", "study-guide.html", "unit-1-study-guide.html", "1-1-cia-sorter.html", "1-3-interrogation-room.html", "1-5-demobank-phish-demo.html", "game.html", "interactive.js"]),
 "9": dict(dir="unit-4", notes={"os-job-notes.html": "9.1", "os-compare-notes.html": "9.2", "mobile-os-notes.html": "9.3", "licenses-notes.html": "9.4"},
   lessonpages={"4-1-what-an-os-does.html": "os-job-notes.html", "4-2-windows-macos-linux.html": "os-compare-notes.html", "4-3-mobile-and-emerging-os.html": "mobile-os-notes.html", "4-4-software-licenses.html": "licenses-notes.html"}, tests=["4-5-unit-test.html", "study-guide.html"]),
 "10": dict(dir="unit-13", notes={"internet-path-notes.html": "10.1", "modem-router-notes.html": "10.2", "ip-nat-notes.html": "10.3", "dns-notes.html": "10.4", "dhcp-notes.html": "10.5", "bandwidth-notes.html": "10.6"},
   lessonpages={"13-1-how-internet-reaches-your-house.html": "internet-path-notes.html", "13-2-modems-and-routers.html": "modem-router-notes.html", "13-3-public-private-ip-nat.html": "ip-nat-notes.html", "13-4-dns.html": "dns-notes.html", "13-5-dhcp.html": "dhcp-notes.html", "13-6-bandwidth.html": "bandwidth-notes.html"}, tests=["13-7-unit-test.html", "study-guide.html"]),
}
def write_data():
    js = ("/* What the \"Your assignment\" card at the top of an IST notes page shows. One entry per lesson. GENERATED by tools/istlab/newa/rollout.py from assign_data.py: edit that file.\n"
          "   w = walkthrough lab id, a = assignment lab id (see ist/lab/data.js), play = the lesson's own interactive. */\nwindow.ISTASSIGN = " + json.dumps(DATA, indent=1, ensure_ascii=False) + ";\n")
    open(os.path.join(ROOT, "assets", "ist-assign-data.js"), "w", encoding="utf-8").write(js)
REDIR = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moved | Unit %s</title><meta http-equiv="refresh" content="0; url=%s"><link rel="canonical" href="%s">
<style>body{margin:0;background:#0B0E14;color:#EAEFF6;font:16px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center}a{color:#9FE0FB}</style></head>
<body><p>This page moved. The assignment is now at the top of the notes page.<br><a href="%s">Go to the notes</a></p>
<script>location.replace("%s");</script></body></html>
'''
def card(s, lesson):
    s = re.sub(r'<div class="wrap"><div class="assign-root"></div></div>', '<div class="wrap"><div class="ist-assign-root" data-lesson="%s"></div></div>' % lesson, s)     # the old box that read the lesson page
    s = re.sub(r'<script src="\.\./\.\./assets/lesson-box\.js[^"]*"></script>', '<script src="../../assets/ist-assign-data.js"></script>\n<script src="../../assets/ist-assign.js"></script>', s)
    s = re.sub(r'<div class="bell-ringer">.*?</ol>\s*</div>', '<div class="ist-assign-root" data-lesson="%s"></div>' % lesson, s, count=1, flags=re.S)   # Bootstrap pages: the bell ringer becomes the card
    if "ist-assign-root" in s and "ist-assign.js" not in s:
        j = s.rindex("</body>"); s = s[:j] + '<script src="../../assets/ist-assign-data.js"></script>\n<script src="../../assets/ist-assign.js"></script>\n' + s[j:]
    if "ist-assign-root" not in s:
        m = re.search(r"</header>", s)
        if not m: print("  NO </header>"); return s
        i = m.end(); s = s[:i] + '\n\n<div class="wrap"><div class="ist-assign-root" data-lesson="%s"></div></div>\n' % lesson + s[i:]
        j = s.rindex("</body>"); s = s[:j] + '<script src="../../assets/ist-assign-data.js"></script>\n<script src="../../assets/ist-assign.js"></script>\n' + s[j:]
    return s
def run(u):
    C = UNITS[u]; d = os.path.join(ROOT, "ist", C["dir"]); lessonre = "|".join(re.escape(x) for x in C["lessonpages"])
    for f, lesson in C["notes"].items():
        p = os.path.join(d, f); s = open(p, encoding="utf-8").read(); o = s
        s = card(s, lesson)
        s = re.sub(r'<a [^>]*href="(?:%s)"[^>]*>[^<]*</a>' % lessonre, "", s)          # links to the old lesson pages (pill nav and footer buttons)
        s = re.sub(r"Ready for the assignment\? Head back to (?:\d+\.\d+)\.", "Ready for the assignment? It is at the top of this page.", s)
        open(p, "w", encoding="utf-8").write(s); left = len(re.findall(lessonre, s)); print(" ", f, "changed" if s != o else "same", "| old links left:", left)
    for old, new in C["lessonpages"].items():
        open(os.path.join(d, old), "w", encoding="utf-8").write(REDIR % (u, new, new, new, new))
    for f in C["tests"]:
        p = os.path.join(d, f)
        if os.path.exists(p):
            s = open(p, encoding="utf-8").read(); n = 0
            for old, new in C["lessonpages"].items(): n += s.count(old); s = s.replace(old, new)
            open(p, "w", encoding="utf-8").write(s); print(" ", f, "re-pointed", n)
if __name__ == "__main__":
    write_data()
    for u in sys.argv[1:]: print("Unit", u); run(u)
