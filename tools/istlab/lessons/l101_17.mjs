// Lesson 101.17: Ultra Karel (AP CSP Unit 1).  Notes: ist/karel/super-karel.html and ist/karel/control-structures-example.html
const W = (cols, rows, x, y, dir, balls = [], walls = []) => ({ cols, rows, x, y, dir, balls, walls });
const SK = { superKarel: true, requireMain: true };
export default {
 id: "101.17",
 title: "Ultra Karel",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will use the Super Karel notes and the Control Structures notes to combine extra commands, loops and conditions in bigger Karel programs. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   { h: "The extra commands",
    links: [{ label: "Open the Super Karel notes", href: "../karel/super-karel.html" }],
    read: "<p>Open the notes and read <b>00: What's Different About Super Karel?</b> and <b>01: Same Idea, Less Setup</b>.</p>",
    items: [
     { t: "match", q: "Match each command with whether regular Karel has it built in.", pairs: [["move();", "Built into regular Karel"], ["turnLeft();", "Built into regular Karel"], ["turnRight();", "Only built into Super Karel"], ["turnAround();", "Only built into Super Karel"]], hint: "The table in part 00." },
     { t: "mc", q: "In Super Karel, what do you need to do before you can call turnRight();?", c: "Nothing, it is already built in", w: ["Define it with three turnLeft(); calls", "Import it from the world", "Put it inside a for loop"], hint: "Part 01 shows the same program with and without the setup." },
     { t: "mc", q: "Why did the course make you build turnRight() yourself first?", c: "So you learn what a function is before using the ready-made version", w: ["Because Super Karel is slower", "Because turnRight() is a comment", "Because regular Karel cannot turn at all"], hint: "Part 02." }
    ] },
   { h: "Use the shortcuts",
    links: [{ label: "Open the Super Karel notes", href: "../karel/super-karel.html" }],
    read: "<p>Now use turnRight(); and turnAround(); without defining them. Karel starts at avenue 1, street 4, facing East.</p>",
    items: [
     { t: "karel", w: 3, q: "Move 2 squares East, turn right, move 3 squares South, turn around, move 1 square back North and drop a ball. Karel starts at avenue 1, street 4, facing East.", starter: "function main() {\n  // your program goes here\n}\n", world: W(5, 5, 1, 4, "E"), rules: { ...SK, mustCall: ["turnRight", "turnAround"] }, solution: "function main() {\n  move();\n  move();\n  turnRight();\n  move();\n  move();\n  move();\n  turnAround();\n  move();\n  putBall();\n}\n", wrong: ["function main() {\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n"], hint: "Karel ends at avenue 3, street 2, facing North." },
     { t: "mc", q: "Which program is correct in Super Karel?", c: "function main() { move(); turnAround(); move(); }", w: ["function turnAround() { turnLeft(); } function main() { move(); turnAround(); move(); }", "function main() { move(); turnAround; move(); }", "function main() { move(); turnaround(); move(); }"], hint: "Spelling (camelCase) and the parentheses matter." }
    ] },
   { h: "Loops and conditions together",
    links: [{ label: "Open the Control Structures notes", href: "../karel/control-structures-example.html" }],
    read: "<p>Read <b>01: Breaking It Into Pieces</b> and <b>03: Every Control Structure From This Unit</b>.</p>",
    items: [
     { t: "mc", q: "Karel must keep walking until a wall is in front of it. Which structure fits best?", c: "A while loop checking frontIsClear()", w: ["A for loop with a fixed number", "An if statement with no loop", "A comment"], hint: "Use a while loop when you do not know how many." },
     { t: "mc", q: "Karel must pick up a ball only on squares that have one. Which structure fits best?", c: "An if statement checking ballsPresent()", w: ["A turnAround();", "A for loop with putBall();", "Nothing, takeBall(); is always safe"], hint: "takeBall(); crashes on an empty square." },
     { t: "karel", w: 3, q: "Karel starts at avenue 1, street 1, facing East. Fill every square of the row with one ball, all the way to the wall. It must work in a row of any length.", starter: "function main() {\n  // your program goes here\n}\n", world: W(6, 2, 1, 1, "E"), hidden: [W(4, 2, 1, 1, "E"), W(8, 2, 1, 1, "E")], rules: { ...SK, mustUse: ["while"] }, solution: "function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  for (var i = 0; i < 5; i++) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n"], hint: "Do not forget the last square." }
    ] },
   { h: "Bigger tasks",
    links: [{ label: "Open the Control Structures notes", href: "../karel/control-structures-example.html" }],
    read: "<p>Read <b>02: The Full Program</b> again, then combine everything.</p>",
    items: [
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Some squares in the row have a ball. Walk East to the wall picking up every ball, turn around, walk back to the start and drop one ball. It must work in other rows too.", starter: "function main() {\n  // your program goes here\n}\n", world: W(6, 2, 1, 1, "E", [[2, 1, 1], [5, 1, 1], [6, 1, 1]]), hidden: [W(4, 2, 1, 1, "E", [[1, 1, 1], [3, 1, 1]]), W(7, 2, 1, 1, "E", [[4, 1, 1]])], rules: { ...SK, mustUse: ["while", "if"], mustCall: ["turnAround"] }, solution: "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  if (ballsPresent()) {\n    takeBall();\n  }\n  turnAround();\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    takeBall();\n    move();\n  }\n  turnAround();\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n", "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  turnAround();\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n"], hint: "Check the last square after the loop ends." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Put a ball on every square that does <b>not</b> already have one, all the way to the wall. Squares that already have a ball must stay with exactly one ball.", starter: "function main() {\n  // your program goes here\n}\n", world: W(6, 2, 1, 1, "E", [[2, 1, 1], [4, 1, 1]]), hidden: [W(5, 2, 1, 1, "E", [[1, 1, 1], [5, 1, 1]]), W(7, 2, 1, 1, "E")], rules: { ...SK, mustUse: ["while", "if"] }, solution: "function main() {\n  while (frontIsClear()) {\n    if (noBallsPresent()) {\n      putBall();\n    }\n    move();\n  }\n  if (noBallsPresent()) {\n    putBall();\n  }\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n"], hint: "noBallsPresent() is the condition you want." }
    ] }
  ]
 },
 a: {
  pts: 100,
  company: "Nintendo",
  color: "#E60012",
  tagline: "A coin road, a level that must work at any length, and a robot with extra commands. Build the level checker.",
  from: "Ken Watanabe, Level Design Tools",
  subject: "Coin road checker for the new level",
  email: "<p>Our new platformer has a long coin road, and the length changes in every level. We need a helper robot that walks the road, collects coins and sets things up for the next player.</p><p>Use the extra commands (turnRight and turnAround are built in) together with loops and conditions. This is a classroom simulation, so the game is made up.</p>",
  steps: [
   { h: "Job 1: Light up the road",
    read: "<p>Every square of the road needs one coin, whatever the length.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. Put exactly one ball on every square all the way to the wall. Squares that already have a ball must end with exactly one. Karel ends on the last square.", starter: "function main() {\n  \n}\n", world: W(7, 2, 1, 1, "E", [[3, 1, 1], [7, 1, 1]]), hidden: [W(4, 2, 1, 1, "E", [[2, 1, 1]]), W(9, 2, 1, 1, "E")], rules: { ...SK, mustUse: ["while", "if"] }, solution: "function main() {\n  while (frontIsClear()) {\n    if (noBallsPresent()) {\n      putBall();\n    }\n    move();\n  }\n  if (noBallsPresent()) {\n    putBall();\n  }\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n"], why: "The condition protects squares that already have a coin." }
    ] },
   { h: "Job 2: Collect and return",
    read: "<p>The robot must collect every coin and come back.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. Walk to the wall, picking up every ball on the way (including the last square). Then turn around, return to avenue 1 and drop one ball there. It must work on roads you cannot see.", starter: "function main() {\n  \n}\n", world: W(7, 2, 1, 1, "E", [[2, 1, 1], [4, 1, 1], [7, 1, 1]]), hidden: [W(5, 2, 1, 1, "E", [[3, 1, 1]]), W(9, 2, 1, 1, "E", [[1, 1, 1], [8, 1, 1]])], rules: { ...SK, mustUse: ["while", "if"], mustCall: ["turnAround"] }, solution: "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  if (ballsPresent()) {\n    takeBall();\n  }\n  turnAround();\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  turnAround();\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n"], why: "The last square is checked after the loop because the loop stops with a wall in front." }
    ] },
   { h: "Job 3: Explain the design",
    read: "<p>Write a note for the next designer.</p>",
    items: [
     { t: "write", q: "Explain why your programs use a while loop and an if statement instead of a fixed count and plain commands. Mention a road of a different length. (2 to 3 sentences)", min: 35, kw: [["while", "loop", "until", "wall"], ["if", "condition", "ballsPresent", "noBallsPresent", "check"], ["length", "any", "different", "longer", "shorter", "size", "every"]], need: 3, why: "A strong answer says the loop works for any length and the condition handles squares differently." }
    ] }
  ]
 }
};
