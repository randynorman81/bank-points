"""Generated 'play computer' questions for IST Unit 2 (Karel). Every right answer is computed by running the program in the lab's own engine (ist/karel/engine.js), never typed by hand."""
import json, random, subprocess, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RUN = os.path.join(ROOT, "tools", "guides", "karel_run.mjs")
DIRN = {"N": "North", "E": "East", "S": "South", "W": "West"}
def world(cols=6, rows=6, x=1, y=1, d="E", balls=None, walls=None): return dict(cols=cols, rows=rows, x=x, y=y, dir=d, balls=balls or [], walls=walls or [])
def run(code, w, opts=None):
    p = subprocess.run(["node", RUN], input=json.dumps(dict(code=code, world=w, options=opts or {})), capture_output=True, text=True); assert p.returncode == 0, p.stderr[-300:]
    return json.loads(p.stdout)
def Qc(t, s, c, w, e, code=None): return dict(t=t, s=s, c=c, w=w, e=e, code=code)
def corner(f): return "avenue %d, street %d" % (f["x"], f["y"])
def pick_wrong(rng, right, pool, n=3):
    out = []; 
    for x in rng.sample(pool, len(pool)):
        if x != right and x not in out: out.append(x)
        if len(out) == n: break
    return out
def corner_q(rng, t, code, w, opts=None, stem="Karel runs this program. On which corner does Karel finish?"):
    r = run(code, w, opts); assert r["ok"], (code, r["error"])
    f = r["final"]; right = corner(f); near = []
    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (2, 0), (0, 2), (-1, 1), (1, -1)]:
        nx, ny = f["x"] + dx, f["y"] + dy
        if 1 <= nx <= w["cols"] and 1 <= ny <= w["rows"]: near.append("avenue %d, street %d" % (nx, ny))
    wr = pick_wrong(rng, right, near)
    if len(wr) < 3: return None
    q = Qc(t, stem, right, wr, "Trace it one command at a time. Karel finishes on %s, facing %s." % (right, DIRN[f["dir"]]), code); q["world"] = w; q["opts"] = opts or {}; return q
def facing_q(rng, t, code, w, opts=None, stem="Karel runs this program. Which way is Karel facing at the end?"):
    r = run(code, w, opts); assert r["ok"], (code, r["error"])
    right = DIRN[r["final"]["dir"]]; wr = [d for d in ["North", "East", "South", "West"] if d != right]
    q = Qc(t, stem, right, wr, "Follow every turn. Each turnLeft() moves Karel one step around East, North, West, South. Karel ends facing %s." % right, code); q["world"] = w; q["opts"] = opts or {}; return q
def balls_q(rng, t, code, w, opts=None, stem="After this program runs, how many balls are on the whole world?"):
    r = run(code, w, opts); assert r["ok"], (code, r["error"])
    n = sum(r["final"]["balls"].values()); wr = [str(x) for x in sorted({max(0, n - 1), n + 1, max(0, n - 2), n + 2, n + 3} - {n})][:3]
    if len(wr) < 3: return None
    q = Qc(t, stem, str(n), wr, "Count the balls each command adds or takes away. There are %d at the end." % n, code); q["world"] = w; q["opts"] = opts or {}; return q
def outcome_q(rng, t, code, w, opts=None, stem="What happens when this program runs?"):
    r = run(code, w, opts)
    if r["ok"]: right = "Karel finishes on %s" % corner(r["final"])
    else:
        m = r["error"]["message"]
        right = "It stops with an error on line %d: %s" % (r["error"]["line"], m[:70].rstrip(".")) if "too long" not in m and "too many" not in m else "It never ends: Karel keeps going forever"
    return Qc(t, stem, right, [], "Trace it carefully; the result is: " + right + ".", code), r

OUTCOMES_WRONG = ["Karel runs into a wall and the program stops", "Karel tries to take a ball that is not there and the program stops", "The program never ends"]
def outcome(rng, t, code, w, opts=None, stem="What happens when this program runs?", why=None):
    r = run(code, w, opts)
    if r["ok"]: right = "Karel finishes on " + corner(r["final"]); kind = "ok"
    else:
        m = r["error"]["message"]
        if "wall" in m: right = OUTCOMES_WRONG[0]; kind = "wall"
        elif "no ball" in m: right = OUTCOMES_WRONG[1]; kind = "noball"
        elif "too long" in m or "too many" in m or "keeps calling" in m: right = OUTCOMES_WRONG[2]; kind = "loop"
        else: right = "The program reports an error on line %d" % r["error"]["line"]; kind = "err"
    wr = [x for x in OUTCOMES_WRONG if x != right]
    if kind != "ok":
        wx, wy = (r["final"]["x"] % w["cols"]) + 1, (r["final"]["y"] % w["rows"]) + 1
        wr = wr[:2] + ["Karel finishes on avenue %d, street %d" % (wx, wy)]
    else:
        wr = OUTCOMES_WRONG[:]
    return Qc(t, stem, right, wr, why or ("Run it in your head: " + right + "."), code)

def seqprog(rng, n, cmds=("move();", "turnLeft();", "putBall();"), w=None):
    """a random straight-line program that does not crash on world w"""
    w = w or world()
    for _ in range(200):
        code = "\n".join(rng.choice(cmds) for _ in range(n))
        if run(code, w, {"allowLoose": True})["ok"]: return code
    return "move();\nmove();"

def gen_21(rng):
    out = []; seen = set()
    for i in range(30):
        n = rng.randint(4, 7); code = seqprog(rng, n, ("move();", "move();", "turnLeft();", "putBall();"))
        for fn in (corner_q, facing_q, balls_q):
            if len(out) >= 14: break
            q = fn(rng, "Tracing", code, world(), {"allowLoose": True})
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

def gen_23(rng):
    out = []; seen = set()
    for i in range(30):
        parts = []
        for _ in range(rng.randint(2, 3)): parts += ["move();"] * rng.randint(1, 2) + ["turnLeft();"] * rng.choice([1, 2, 3, 3, 4])
        code = "\n".join(parts); w = world(7, 7, 2, 2)
        if not run(code, w, {"allowLoose": True})["ok"]: continue
        for fn in (facing_q, corner_q):
            if len(out) >= 14: break
            q = fn(rng, "Turning", code, w, {"allowLoose": True})
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

TR = "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n"
TA = "function turnAround() {\n  turnLeft();\n  turnLeft();\n}\n"
def gen_24(rng):
    out = []; seen = set()
    for i in range(40):
        body = []; 
        for _ in range(rng.randint(3, 5)): body.append(rng.choice(["move();", "turnRight();", "turnAround();", "turnLeft();", "putBall();"]))
        code = TR + TA + "\nfunction main() {\n" + "\n".join("  " + b for b in body) + "\n}"; w = world(7, 7, 3, 3)
        if not run(code, w)["ok"]: continue
        for fn in (corner_q, facing_q):
            if len(out) >= 14: break
            q = fn(rng, "Functions", code, w)
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

def gen_25(rng):
    out = []
    progs = [
     ("function main() {\n  move();\n  move();\n}\n\nfunction extra() {\n  putBall();\n}", "main never calls extra()"),
     ("function extra() {\n  putBall();\n}\n\nfunction main() {\n  move();\n  extra();\n}", "main calls extra()"),
     ("function main() {\n  move();\n}\n\nmove();", "a loose command outside every function"),
     ("function stepUp() {\n  turnLeft();\n  move();\n}\n\nfunction main() {\n  stepUp();\n  stepUp();\n}", "main calls stepUp() twice"),
     ("function main() {\n  move();\n  move();\n  move();\n  move();\n  move();\n  move();\n}", "six moves in a world six wide"),
     ("function walk() {\n  move();\n  move();\n}\n\nfunction main() {\n  walk();\n  walk();\n  walk();\n}", "main calls walk() three times"),
     ("function main() {\n  takeBall();\n}", "there is no ball on the starting corner"),
    ]
    stems = ["What happens when this program runs?", "Karel starts on avenue 1, street 1 facing East. What is the result of this program?"]
    for k, (code, why) in enumerate(progs):
        for w in (world(6, 4), world(4, 4), world(3, 3, 1, 1, "E", [[1, 1, 1]])):
            if len(out) >= 21: break
            out.append(outcome(rng, "main", code, w, None, stems[k % 2], "Only main() and the functions it calls run. In this program: " + why + "."))
    seen = set(); res = []
    for q in out:
        key = (q["s"], q["code"], q["c"])
        if key not in seen: seen.add(key); res.append(q)
    return res[:14]

BT = "function buildTower() {\n  putBall();\n  putBall();\n  putBall();\n}\n\nfunction moveToNextSpot() {\n  move();\n  move();\n}\n"
def gen_26(rng):
    out = []; seen = set()
    for i in range(40):
        steps = [rng.choice(["buildTower();", "moveToNextSpot();"]) for _ in range(rng.randint(3, 6))]
        code = BT + "\nfunction main() {\n" + "\n".join("  " + s for s in steps) + "\n}"; w = world(12, 3)
        if not run(code, w)["ok"]: continue
        for fn in (balls_q, corner_q):
            if len(out) >= 14: break
            q = fn(rng, "Decomposition", code, w)
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

def gen_27(rng):
    out = []; seen = set()
    for i in range(40):
        lines = []
        for _ in range(rng.randint(4, 6)):
            cmd = rng.choice(["move();", "turnLeft();", "putBall();", "move();"])
            style = rng.choice(["plain", "plain", "line", "end"])
            if style == "line": lines.append("// " + cmd)
            elif style == "end": lines.append(cmd + " // does this run?")
            else: lines.append(cmd)
        code = "function main() {\n" + "\n".join("  " + l for l in lines) + "\n}"; w = world(7, 7, 2, 2)
        r = run(code, w)
        if not r["ok"] or not any(l.strip().startswith("//") for l in lines): continue
        for fn in (corner_q, facing_q):
            if len(out) >= 14: break
            q = fn(rng, "Reading code with comments", code, w, None, "Karel runs this program. Remember what a comment does. " + ("On which corner does Karel finish?" if fn is corner_q else "Which way is Karel facing at the end?"))
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

def gen_29(rng):
    out = []; seen = set()
    for i in range(40):
        body = [rng.choice(["move();", "turnRight();", "turnAround();", "turnLeft();", "putBall();"]) for _ in range(rng.randint(3, 5))]
        code = "function main() {\n" + "\n".join("  " + b for b in body) + "\n}"; w = world(7, 7, 3, 3)
        if not run(code, w, {"superKarel": True})["ok"]: continue
        for fn in (facing_q, corner_q):
            if len(out) >= 14: break
            q = fn(rng, "Super Karel", code, w, {"superKarel": True}, "This is Super Karel, so turnRight() and turnAround() are built in. " + ("Which way is Karel facing at the end?" if fn is facing_q else "On which corner does Karel finish?"))
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    return out[:14]

def gen_210(rng):
    out = []; seen = set()
    for i in range(60):
        n = rng.randint(2, 5); body = rng.choice([["move();"], ["move();", "putBall();"], ["putBall();", "move();"], ["move();", "move();"], ["move();", "turnLeft();"]])
        cmp = rng.choice(["<", "<", "<="]); code = "function main() {\n  for (var i = 0; i %s %d; i++) {\n%s\n  }\n}" % (cmp, n, "\n".join("    " + b for b in body)); w = world(10, 10, 1, 1)
        if not run(code, w)["ok"]: continue
        for fn in (corner_q, balls_q):
            if len(out) >= 14: break
            q = fn(rng, "For loops", code, w)
            if q and (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q); break
    # counting questions
    for n in (3, 5, 6):
        for cmp, extra in (("<", 0), ("<=", 1)):
            code = "for (var i = 0; i %s %d; i++) {\n  move();\n}" % (cmp, n)
            c = n + extra
            out.append(Qc("For loops", "How many times does move(); run in this loop?", str(c), [str(x) for x in (c - 1, c + 1, c + 2)], "The loop runs while i %s %d, starting from 0: i is 0 up to %d, so %d times." % (cmp, n, c - 1, c), code))
    seen2 = set(); res = []
    for q in out:
        key = (q["s"], q["code"])
        if key not in seen2: seen2.add(key); res.append(q)
    return res[:14]

def gen_211(rng):
    out = []; seen = set()
    progs = [
     "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (noBallsPresent()) {\n      putBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (ballsPresent()) {\n      putBall();\n    }\n    move();\n  }\n}",
    ]
    for code in progs:
        for k in range(4):
            balls = [[x, 1, rng.randint(1, 2)] for x in rng.sample(range(1, 7), rng.randint(2, 3))]
            w = world(8, 3, 1, 1, "E", balls); 
            if not run(code, w)["ok"]: continue
            ballstr = ", ".join("avenue %d (%d)" % (b[0], b[2]) for b in sorted(balls))
            stem = "Karel starts on avenue 1, street 1, facing East. The world has balls on these corners of street 1: %s. After the program runs, how many balls are on the whole world?" % ballstr
            q = balls_q(rng, "If / else", code, w, None, stem)
            if q and (q["s"], q["code"]) not in seen and len(out) < 14: seen.add((q["s"], q["code"])); out.append(q)
    return out[:14]

def gen_213(rng):
    out = []; seen = set()
    progs = ["function main() {\n  while (frontIsClear()) {\n    move();\n  }\n}", "function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n}", "function main() {\n  while (frontIsClear()) {\n    move();\n  }\n  turnLeft();\n  while (frontIsClear()) {\n    move();\n  }\n}", "function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}"]
    for code in progs:
        for k in range(5):
            cols, rows = rng.randint(3, 8), rng.randint(2, 6); walls = []
            if rng.random() < .35: walls = [[rng.randint(2, cols - 1), 1, "E"]]
            w = world(cols, rows, 1, 1, "E", [], walls)
            stem = "Karel starts on avenue 1, street 1, facing East in a world %d avenues wide and %d streets tall%s. %s" % (cols, rows, (", with a wall on the east side of avenue %d on street 1" % walls[0][0]) if walls else "", "On which corner does Karel finish?")
            q = corner_q(rng, "While loops", code, w, None, stem)
            if q and (q["s"], q["code"], q["s"]) not in seen and len(out) < 10: seen.add((q["s"], q["code"], q["s"])); out.append(q)
        for k in range(3):
            cols = rng.randint(3, 8); w = world(cols, 3)
            q = balls_q(rng, "While loops", code, w, None, "Karel starts on avenue 1, street 1, facing East in a world %d avenues wide. How many balls are on the world after the program runs?" % cols)
            if q and (q["s"], q["code"], q["s"]) not in seen and len(out) < 14: seen.add((q["s"], q["code"], q["s"])); out.append(q)
    return out[:14]

def gen_214(rng):
    out = []
    progs = [
     ("function main() {\n  for (var i = 0; i <= %d; i++) {\n    move();\n  }\n}", "off-by-one"),
     ("function main() {\n  for (var i = 0; i < %d; i++) {\n    move();\n  }\n}", "ok"),
     ("function main() {\n  while (frontIsClear()) {\n    putBall();\n  }\n}", "never moves"),
     ("function main() {\n  move();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n}", "turn around then walk"),
     ("function main() {\n  takeBall();\n  move();\n}", "no ball"),
     ("function main() {\n  while (ballsPresent()) {\n    takeBall();\n  }\n  move();\n}", "takes all balls"),
    ]
    seen = set()
    for tmpl, why in progs:
        for k in range(5):
            cols = rng.randint(4, 7); n = cols - 1
            code = tmpl % n if "%d" in tmpl else tmpl
            w = world(cols, 3, 1 if "turnLeft" not in tmpl else 2, 1, "E", [[1, 1, 2]] if "ballsPresent" in tmpl else [])
            q = outcome(rng, "Debugging", code, w, None, "Karel starts on avenue %d, street 1, facing East in a world %d avenues wide%s. What happens when this program runs?" % (w["x"], cols, " with 2 balls on avenue 1" if "ballsPresent" in tmpl else ""), None)
            if (q["s"], q["code"]) not in seen and len(out) < 14: seen.add((q["s"], q["code"])); out.append(q)
    return out[:14]

def gen_215(rng):
    out = []; seen = set()
    progs = [
     "function main() {\n  for (var i = 0; i < 4; i++) {\n    move();\n    putBall();\n  }\n}",
     "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  for (var i = 0; i < 3; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      turnLeft();\n    }\n  }\n}",
     "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  turnRight();\n  move();\n}",
    ]
    for code in progs:
        lines = code.split("\n"); depth = 0; levels = []
        for l in lines:
            t = l.strip()
            if not t: levels.append(None); continue
            closes = len(t) - len(t.lstrip("}")); d = max(0, depth - closes); levels.append(d); depth += t.count("{") - t.count("}")
        cand = [(i, l.strip(), levels[i]) for i, l in enumerate(lines) if levels[i] is not None and l.strip() not in ("}",)]
        for i, t, d in rng.sample(cand, min(len(cand), 4)):
            code_num = "\n".join("%d  %s" % (k + 1, l) for k, l in enumerate(lines))
            q = Qc("Indenting", "With 2 spaces per level, how many spaces of indentation should line %d (%s) have?" % (i + 1, t), str(2 * d), [str(2 * x) for x in range(0, 5) if x != d][:3], "Count the open braces above that line that are still not closed: %d, so %d spaces." % (d, 2 * d), code_num)
            if (q["s"], q["code"]) not in seen and len(out) < 14: seen.add((q["s"], q["code"])); out.append(q)
        # closing brace questions
        for i, l in enumerate(lines):
            if l.strip() == "}" and levels[i] is not None and len(out) < 14 and rng.random() < .5:
                q = Qc("Indenting", "With 2 spaces per level, how many spaces of indentation should the closing brace on line %d have?" % (i + 1), str(2 * levels[i]), [str(2 * x) for x in range(0, 5) if x != levels[i]][:3], "A closing brace lines up with the line that opened it: %d spaces." % (2 * levels[i]), "\n".join("%d  %s" % (k + 1, x) for k, x in enumerate(lines)))
                if (q["s"], q["code"]) not in seen: seen.add((q["s"], q["code"])); out.append(q)
    return out[:14]

JH = "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction jumpHurdle() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n  turnRight();\n  move();\n  turnLeft();\n}\n"
def gen_216(rng):
    out = []; seen = set()
    progs = [
     "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  while (frontIsClear()) {\n    if (noBallsPresent()) {\n      putBall();\n    }\n    move();\n  }\n}",
     "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (frontIsClear()) {\n      move();\n    }\n  }\n}",
    ]
    for code in progs:
        for k in range(4):
            cols = rng.randint(4, 8); balls = [[x, 1, 1] for x in rng.sample(range(1, cols + 1), rng.randint(1, 3))]
            w = world(cols, 3, 1, 1, "E", balls)
            stem = "Karel starts on avenue 1, street 1, facing East in a world %d avenues wide. Balls are on avenues %s of street 1 (one each). " % (cols, ", ".join(str(b[0]) for b in sorted(balls))) + "How many balls are on the world after the program runs?"
            q = balls_q(rng, "Control structures", code, w, None, stem)
            if q and (q["s"], q["code"], q["s"]) not in seen and len(out) < 9: seen.add((q["s"], q["code"], q["s"])); out.append(q)
    for k in range(6):
        cols = 8; hs = sorted(rng.sample(range(1, cols), rng.randint(1, 3))); walls = [[h, 1, "E"] for h in hs]
        code = JH + "\nfunction main() {\n  for (var i = 0; i < %d; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      jumpHurdle();\n    }\n  }\n}" % (cols - 1)
        w = world(cols, 4, 1, 1, "E", [], walls)
        q = corner_q(rng, "Control structures", code, w, None, "Karel starts on avenue 1, street 1, facing East in a world 8 avenues wide. There are hurdles (walls one square high) on street 1 between avenue %s and the next avenue. On which corner does Karel finish?" % " and between ".join(str(h) for h in hs))
        if q and (q["s"], q["code"], q["s"]) not in seen and len(out) < 14: seen.add((q["s"], q["code"], q["s"])); out.append(q)
    return out[:14]

GEN = {"2.1": gen_21, "2.3": gen_23, "2.4": gen_24, "2.5": gen_25, "2.6": gen_26, "2.7": gen_27, "2.9": gen_29, "2.10": gen_210, "2.11": gen_211, "2.13": gen_213, "2.14": gen_214, "2.15": gen_215, "2.16": gen_216}
