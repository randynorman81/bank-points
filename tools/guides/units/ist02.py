"""IST Unit 2 (Intro to Programming with Karel) study guide: one chapter per lesson 2.1 - 2.16 (13 lessons). Every trace and picture comes from the lab's Karel engine."""
import os, re, json
from ist_lib import *
import ist_lib, gl
from units.ist02_a import C21, C23, C24, C25
from units.ist02_b import C26, C27, C29, C210
from units.ist02_c import C211, C213, C214, C215, C216
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
BRAND = dict(kicker="INTRO TO SOFTWARE TECHNOLOGY  ·  STUDY GUIDE", doctitle="IST", series="Intro to Software Technology Study Guide Series", site="schscomputerscience.com/ist",
             legal="Amazon, iRobot, Domino's, FedEx, LEGO, GitHub, Tesla, Minecraft, Roomba, DoorDash, Netflix, Slack and Waymo are trademarks of their owners, who were not involved in this guide and do not endorse it. They are used only to give realistic examples; the jobs described for them are made up for practice. Karel was created by Richard Pattis; CodeHS is a trademark of CodeHS.",
             trace_legend="Play computer: follow Karel one command at a time. Cover the table, predict where Karel is and which way it faces after each command, then check.",
             glance_legend="where the matching notes, walkthrough, assignment, and quiz game are on the site")
CHECK = {
 "2.1": ["Name Karel's four starter commands and what each one does", "Give a corner's address as avenue and street", "Say what the parentheses and the semicolon do", "Trace a program command by command", "Explain why the order of commands matters", "Name the two things that crash a Karel program"],
 "2.3": ["Say how many turnLeft() calls make a right turn, a U-turn and a full circle", "Trace Karel's direction through a series of turns", "Walk a rectangle clockwise with only turnLeft()", "Explain why there is no built-in turnRight()"],
 "2.4": ["Define a function and call it", "Name a function in camelCase", "Give three reasons to use functions", "Write turnRight() and turnAround() as functions", "Find a missing brace or missing parentheses"],
 "2.5": ["Say where every program starts", "Say what runs and what never runs", "Fix a command that is outside every function", "Write a main() that calls helper functions"],
 "2.6": ["Define decomposition and top-down design", "Follow the four planning steps", "Name functions like sentences", "Write a main() that reads like a plan"],
 "2.7": ["Write a // comment on its own line and at the end of a line", "Tell a useful comment from a useless one", "Explain abstraction with a Karel and a real-life example", "Hide a repeated block behind a function"],
 "2.9": ["Name the two commands Super Karel adds", "Write a program that uses turnRight() without defining it", "Explain why it is still abstraction underneath", "Say what Super Karel does not add"],
 "2.10": ["Read the three parts of a for loop's first line", "Say exactly how many times a loop runs", "Put several commands inside a loop", "Spot and fix an off-by-one error"],
 "2.11": ["Name Karel's conditions and what each asks", "Write an if statement and an if/else", "Say how many blocks of an if/else run", "Choose between two ifs and an if/else"],
 "2.13": ["Write a while loop that walks to a wall", "Choose between a for loop and a while loop", "Handle the last corner after a while loop", "Spot an infinite loop and fix it"],
 "2.14": ["List the four debugging steps in order", "Tell a crash from a wrong result", "Use the techniques: one function at a time, trace on paper, count braces", "Fix a bug by changing one thing"],
 "2.15": ["Say why indentation matters even though Karel does not need it", "Indent every line with 2 spaces per level", "Line up each closing brace with the line that opened it", "Indent an else correctly"],
 "2.16": ["Pick the right tool: function, for, while, if/else", "Say what the loop controls and what the if/else controls", "Write jumpHurdle() and a hurdle loop", "Combine structures in one program"],
}
_LAB = None
def _labdata():
    s = open(os.path.join(ROOT, "ist", "lab", "data.js"), encoding="utf-8").read()
    return json.loads(s[s.index("{"): s.rindex("}") + 1])["lessons"]
def _plain(h): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h)).strip()
def _more(cid):
    def build(ctx):
        L_ = _labdata()[cid]; out = ""
        rows = [["%d" % i, _plain(s["h"]), _plain(s.get("read", "")), "%d" % len(s["items"])] for i, s in enumerate(L_["w"]["steps"], 1)]
        out += sec("The walkthrough: what to do at each step", '<p class="lede">The walkthrough on the site makes you go through the notes and write real Karel programs that are graded on worlds you cannot see. This table is the same route on paper. You need 100%% to open the assignment. The site asks <b>%d questions and programs</b>.</p>%s' % (sum(len(s["items"]) for s in L_["w"]["steps"]), tbl(["Step", "Part", "What to read and do", "Items"], rows)), tag="WALKTHROUGH")
        a = L_["a"]
        out += sec("The assignment: %s" % a["company"], '<p class="lede">%s</p>%s<p class="lede">The assignment is worth %d points. It is a made-up job at a real company; nothing in it is a fact about the company.</p>' % (_plain(a["tagline"]), tbl(["Task", "What you do"], [["%d" % i, _plain(s["h"]) + ": " + _plain(s.get("read", ""))] for i, s in enumerate(a["steps"], 1)]), a["pts"]), tag="ASSIGNMENT")
        out += sec("I can...", chk(CHECK[cid]), tag="CHECKLIST")
        return out
    return build
CHS = [C21, C23, C24, C25, C26, C27, C29, C210, C211, C213, C214, C215, C216]
for _c in CHS: _c["more"] = _more(_c["id"]); _c["noonline"] = True; _c["trace_intro"] = "Play computer: follow Karel one command at a time. Cover the table, predict where Karel is and which way it faces after each command, then check your prediction."
if os.environ.get("IST2_ONLY"): CHS = [c for c in CHS if c["id"] in os.environ["IST2_ONLY"].split(",")]
UNIT = Unit(2, "Intro to Programming with Karel", "Your first steps into real programming logic: Karel the robot, functions, main, top-down design, comments and abstraction, for loops, if/else, while loops and debugging.",
    "Unit 2: Intro to Programming (Karel)", "#2563EB", "#1D4ED8", "#93C5FD", "#DBEAFE", "pixels",
    ["Read Karel's world and trace a program command by command", "Turn right and around using only turnLeft()", "Define and call functions, and start every program in main()", "Plan a program top down and name functions clearly", "Write useful comments and hide details behind abstraction", "Use Super Karel's built-in turnRight() and turnAround()", "Repeat with for loops and while loops, and choose between them", "Make decisions with if and if/else", "Debug with a repeatable process and indent code so people can read it"],
    CHS, glossary=[], brand=BRAND, seed=31)
