// Lesson 101.12: If / Else Statements (AP CSP Unit 1, lesson 1.12).  Notes: ist/karel/if-else-statements.html
const link = [{ label: "Open the If / Else Statements notes", href: "../karel/if-else-statements.html" }];
export default {
 id: "101.12",
 title: "If / Else Statements",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will go through the If / Else Statements notes, then write programs that choose between two paths. Your programs are also run on a second world with different balls, so they must really decide. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   {
    h: "The problem with if alone",
    links: link,
    read: "<p>Open the notes and read the top of the page and <b>00: The Problem With If Alone</b>.</p>",
    items: [
     { t: "mc", q: "What does an if statement by itself handle?", c: "Only what happens when its condition is true", w: ["Both the true and the false case", "Only what happens when its condition is false", "Only what happens at a wall"], hint: "The first sentence of part 00." },
     { t: "mc", q: "How many of the two blocks in an if/else run each time?", c: "Exactly one: never both, never neither", w: ["Both, one after the other", "Neither, until Karel moves", "Whichever block is longer"], hint: "The paragraph under the example." },
     { t: "karel", w: 3, q: "Karel starts at avenue 1, street 1, facing East. Use if and else so that if there is a ball on Karel's corner Karel takes it, and otherwise Karel puts one down. Your program is also tested on a world where the corner starts empty.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 4, rows: 3, x: 1, y: 1, dir: "E", balls: [[1, 1, 1]], walls: [] },
       hidden: [{ cols: 4, rows: 3, x: 1, y: 1, dir: "E", balls: [], walls: [] }],
       rules: { mustUse: ["if", "else"], requireMain: true },
       solution: "function main() {\n  if (ballsPresent()) {\n    takeBall();\n  } else {\n    putBall();\n  }\n}\n",
       wrong: ["function main() {\n  takeBall();\n}\n", "function main() {\n  putBall();\n}\n", "function main() {\n  if (ballsPresent()) {\n    takeBall();\n  }\n}\n"],
       hint: "if (ballsPresent()) { takeBall(); } else { putBall(); }" }
    ]
   },
   {
    h: "If versus if/else",
    links: link,
    read: "<p>Read <b>01: If vs. If/Else: Side by Side</b>.</p>",
    items: [
     { t: "mc", q: "In the notes' plain if example (frontIsClear then move, followed by turnLeft), what happens when Karel's way is clear?", c: "Karel moves and then still turns left", w: ["Karel moves and does not turn", "Karel turns left and does not move", "Karel does nothing"], hint: "The turnLeft(); is outside the if." },
     { t: "mc", q: "In the if/else example (move if the front is clear, otherwise turn left), what happens when there is a wall in front?", c: "Karel turns left and does not move", w: ["Karel moves and then turns left", "Karel moves and does not turn", "Karel does nothing"], hint: "The two blocks are alternatives." },
     { t: "match", q: "Match each statement to what it does.", pairs: [
       ["if alone", "One path: runs its block only when the condition is true"],
       ["if/else", "Two paths: exactly one of two blocks runs"],
       ["else", "Runs only when the if condition was false"]], hint: "Part 00 and part 01." }
    ]
   },
   {
    h: "A realistic example",
    links: link,
    read: "<p>Read <b>02: A Realistic Example</b>. Every corner gets flipped.</p>",
    items: [
     { t: "mc", q: "In the notes' example, what happens to a corner that has a ball?", c: "It ends up empty", w: ["It ends up with two balls", "It stays the same", "Karel skips it"], hint: "A corner with a ball ends up empty." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Four corners in a row (avenues 1 to 4) each need to be flipped: take the ball if there is one, otherwise put one. Karel flips the corner, then moves, four times. Your program is also tested on a world with different balls.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 6, rows: 2, x: 1, y: 1, dir: "E", balls: [[1, 1, 1], [3, 1, 1]], walls: [] },
       hidden: [{ cols: 6, rows: 2, x: 1, y: 1, dir: "E", balls: [[2, 1, 1], [4, 1, 1]], walls: [] }, { cols: 6, rows: 2, x: 1, y: 1, dir: "E", balls: [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 1, 1]], walls: [] }],
       rules: { mustUse: ["for", "if", "else"], requireMain: true },
       solution: "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}\n",
       wrong: ["function main() {\n  for (var i = 0; i < 4; i++) {\n    putBall();\n    move();\n  }\n}\n", "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}\n"],
       hint: "The if/else goes inside the loop, and move() comes after it." }
    ]
   },
   {
    h: "Common mistakes",
    links: link,
    read: "<p>Read <b>03: Common Mistakes</b>.</p>",
    items: [
     { t: "multi", q: "Which of these are the three mistakes the notes lists?", c: ["Putting a condition on else", "Putting code between if and else", "Expecting both blocks to run"], w: ["Using too many curly braces", "Calling move() inside a loop"], hint: "Mistake 1, 2 and 3." },
     { t: "mc", q: "If you want two separate checks that could both run, what do the notes say to use?", c: "Two separate if statements", w: ["An else with a condition", "One if/else", "Two else blocks"], hint: "Mistake 3." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Repeat 5 times: if the front is clear, move; otherwise put a ball. Use if and else inside a for loop. Your program is also tested on a longer world.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 4, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       hidden: [{ cols: 7, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [] }, { cols: 5, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [[3, 1, "E"]] }],
       rules: { mustUse: ["for", "if", "else"], requireMain: true },
       solution: "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      putBall();\n    }\n  }\n}\n",
       wrong: ["function main() {\n  for (var i = 0; i < 5; i++) {\n    if (frontIsClear()) {\n      move();\n    }\n  }\n}\n", "function main() {\n  for (var i = 0; i < 5; i++) {\n    move();\n  }\n}\n"],
       hint: "frontIsClear() is the condition; the else drops the ball." },
     { t: "write", q: "In your own words, explain how if/else is different from a plain if statement. (2 to 3 sentences)", min: 25, kw: [["else", "otherwise"], ["false", "not true", "other case", "opposite", "every other"], ["two", "both", "either", "one or the other", "exactly one"], ["true", "condition"]], need: 2, hint: "Plain if covers true; else covers everything else, so exactly one block runs." }
    ]
   }
  ]
 },
 a: {
  pts: 100,
  company: "Disney",
  color: "#1B3A8C",
  tagline: "A park robot that checks the lights and chooses what to do, one corner at a time.",
  from: "Lena Park, Parks Technology",
  subject: "Closing time: let the robot decide",
  email: "<p>At closing time our park robot walks the path and checks each spot. If a lantern (a ball) is lit, it turns it off. If a spot is dark, it lights one. At the end of the path it must stop and place a marker instead of walking off the map.</p><p>Program two decisions with if and else. This is a classroom simulation, so the park is made up.</p>",
  steps: [
   {
    h: "Job 1: Toggle the lantern",
    read: "<p>The robot stands on one spot and must choose.</p>",
    items: [
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. If there is a ball on this corner, take it; otherwise put one down. Then move one square. The program must work whether the lantern is lit or not.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 4, rows: 2, x: 1, y: 1, dir: "E", balls: [[1, 1, 1]], walls: [] },
       hidden: [{ cols: 4, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [] }],
       rules: { mustUse: ["if", "else"], requireMain: true },
       solution: "function main() {\n  if (ballsPresent()) {\n    takeBall();\n  } else {\n    putBall();\n  }\n  move();\n}\n",
       wrong: ["function main() {\n  takeBall();\n  move();\n}\n", "function main() {\n  putBall();\n  move();\n}\n", "function main() {\n  if (ballsPresent()) {\n    takeBall();\n  }\n  move();\n}\n"],
       why: "Only an if/else works on both worlds: one path takes the ball, the other puts one down." }
    ]
   },
   {
    h: "Job 2: Stop at the end of the path",
    read: "<p>The robot must not walk into the wall.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. Repeat 6 times: if the front is clear, move; otherwise put a ball down. Use a for loop with if and else. It also runs on a longer path and one with a wall.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 5, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       hidden: [{ cols: 8, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [] }, { cols: 6, rows: 2, x: 1, y: 1, dir: "E", balls: [], walls: [[3, 1, "E"]] }],
       rules: { mustUse: ["for", "if", "else"], requireMain: true },
       solution: "function main() {\n  for (var i = 0; i < 6; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      putBall();\n    }\n  }\n}\n",
       wrong: ["function main() {\n  for (var i = 0; i < 6; i++) {\n    if (frontIsClear()) {\n      move();\n    }\n  }\n}\n", "function main() {\n  for (var i = 0; i < 6; i++) {\n    move();\n  }\n}\n"],
       why: "Each pass asks the question again, so the robot moves while the way is clear and drops a marker when it is blocked." }
    ]
   },
   {
    h: "Job 3: Explain the choice",
    read: "<p>Answer for the training guide.</p>",
    items: [
     { t: "mc", q: "In an if/else, what runs when the if condition is false?", c: "The else block", w: ["Both blocks", "Neither block", "The if block again"], why: "Exactly one of the two blocks runs. The else block is for every case the if did not handle." },
     { t: "write", q: "Explain why Job 2 needs if/else instead of just move() repeated. Mention what frontIsClear() asks. (2 to 3 sentences)", min: 30, kw: [["wall", "blocked", "end", "edge", "crash", "stop"], ["clear", "frontIsClear", "front"], ["else", "otherwise", "different", "choose", "decide", "two"], ["condition", "question", "true", "false", "check"]], need: 3, why: "A strong answer says frontIsClear() asks whether there is no wall ahead, and if/else lets Karel move when it is true and do something else (drop a ball) when it is false, so it never crashes." }
    ]
   }
  ]
 }
};
