"""Shared pieces for the concept (no-code) IST unit guides: the walkthrough roadmap, the assignment summary and the checklist, all read from the real lab data (ist/lab/data.js)."""
import os, re, json
from ist_lib import *
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
def labdata():
    s = open(os.path.join(ROOT, "ist", "lab", "data.js"), encoding="utf-8").read()
    return json.loads(s[s.index("{"): s.rindex("}") + 1])["lessons"]
def plain(h): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h)).strip()
def make_more(cid, check, has_lab=True):
    def build(ctx):
        out = ""
        if has_lab:
            L_ = labdata()[cid]
            rows = [["%d" % i, plain(s["h"]), plain(s.get("read", "")), "%d" % len(s["items"])] for i, s in enumerate(L_["w"]["steps"], 1)]
            out += sec("The walkthrough: what to do at each step", '<p class="lede">The walkthrough on the site makes you go through the notes, then answers only someone who read them can give. This table is the same route on paper. You need 100%% to open the assignment. The site asks <b>%d questions</b>.</p>%s' % (sum(len(s["items"]) for s in L_["w"]["steps"]), tbl(["Step", "Part", "What to read and do", "Questions"], rows)), tag="WALKTHROUGH")
            a = L_["a"]
            out += sec("The assignment: %s" % a["company"], '<p class="lede">%s</p>%s<p class="lede">The assignment is worth %d points. It is a made-up job at a real company; nothing in it is a fact about the company.</p>' % (plain(a["tagline"]), tbl(["Task", "What you do"], [["%d" % i, plain(s["h"]) + ": " + plain(s.get("read", ""))] for i, s in enumerate(a["steps"], 1)]), a["pts"]), tag="ASSIGNMENT")
        if has_lab:
            wr = [it["q"] for st in L_["w"]["steps"] + L_["a"]["steps"] for it in st["items"] if it["type"] == "write"]
            if wr: out += sec("On paper: explain it in your own words", '<p class="lede">Open-ended questions from the walkthrough and assignment. Write your answers in full sentences, then compare them with the notes. A good answer names the key idea, gives an example and says why it matters.</p><ol>%s</ol>' % "".join("<li>%s</li>" % plain(q) for q in wr), tag="WRITE")
        out += sec("I can...", chk(check), tag="CHECKLIST")
        return out
    return build
def brand(legal_names):
    return dict(kicker="INTRO TO SOFTWARE TECHNOLOGY  ·  STUDY GUIDE", doctitle="IST", series="Intro to Software Technology Study Guide Series", site="schscomputerscience.com/ist",
                legal=legal_names + " are trademarks of their owners, who were not involved in this guide and do not endorse it. They are used only to give realistic examples; the jobs described for them are made up for practice. All other names are the property of their owners.",
                trace_legend="Work through each example one step at a time. Cover the right-hand columns, answer first, then check.", glance_legend="where the matching notes, walkthrough, assignment, and quiz game are on the site")
TRACE_INTRO = "Work through each scenario one step at a time. Cover the right-hand columns, say what is happening and why, then check your answer."
from units import ist_diagrams  # noqa: diagrams for the concept units
