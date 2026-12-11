// Lesson 101.18: Karel Challenges (AP CSP Unit 1).  Notes: ist/karel/top-down-design-and-decomposition.html and ist/karel/control-structures-example.html
const W = (cols, rows, x, y, dir, balls = [], walls = []) => ({ cols, rows, x, y, dir, balls, walls });
const SK = { superKarel: true, requireMain: true };
const SWEEP = "function sweepRow() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  if (ballsPresent()) {\n    takeBall();\n  }\n}\n";
export default {
 id: "101.18",
 title: "Karel Challenges",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will read how to plan a big Karel challenge, then solve three challenges that combine functions, loops and conditions. Your programs are also tested on worlds you cannot see. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   { h: "A process for any challenge",
    links: [{ label: "Open the Top Down Design notes", href: "../karel/top-down-design-and-decomposition.html" }],
    read: "<p>Read <b>00: Two Big Words, One Simple Idea</b> and <b>03: How to Actually Plan This Way</b>. A challenge works best in this order: understand it, plan in plain words, split it into functions, write one function at a time, and test in other worlds.</p>",
    items: [
     { t: "order", q: "Put the steps of the challenge process in the best order.", items: ["Understand the problem and sketch the world", "Plan the steps in plain words", "Split the plan into functions", "Write and test one function at a time", "Test in other worlds"], hint: "Plan before you code, test at the end." },
     { t: "mc", q: "What does decomposition mean?", c: "Breaking a big problem into smaller pieces, each solved by its own function", w: ["Deleting code that does not work", "Adding comments to every line", "Making Karel move faster"], hint: "Part 00." },
     { t: "match", q: "Match each habit with the reason it helps.", pairs: [["Sketch the starting and finished world", "You see what must change"], ["Write one function at a time", "You can test each small piece"], ["Give functions clear names", "The main program reads like a plan"]], hint: "Part 03 and the guide's challenge process." }
    ] },
   { h: "Decompose: climb the stairs",
    links: [{ label: "Open the Top Down Design notes", href: "../karel/top-down-design-and-decomposition.html" }],
    read: "<p>Read <b>01: Decomposing a Karel Task</b>. A staircase is the same small job repeated, so it needs one small function used several times.</p>",
    items: [
     { t: "mc", q: "A staircase has 3 identical steps. Which design is best?", c: "One function that climbs a single step, called three times", w: ["One long main() with every command typed out", "Three different functions that each do the same thing", "A while loop with no function"], hint: "Reuse is the point of a function." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East at the bottom of a 3-step staircase (the walls are drawn in the world). Define <code>climbStep</code>, then use a for loop in main() to climb all 3 steps. Finish by dropping a ball on top.", starter: "// define climbStep here\n\nfunction main() {\n  // your program goes here\n}\n", world: W(6, 5, 1, 1, "E", [], [[1, 1, "E"], [2, 2, "E"], [3, 3, "E"]]), rules: { ...SK, mustDefine: ["climbStep"], mustCall: ["climbStep"], mustUse: ["for"], mustNotDefine: ["turnRight"] }, solution: "function climbStep() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n}\n\nfunction main() {\n  for (var i = 0; i < 3; i++) {\n    climbStep();\n  }\n  putBall();\n}\n", wrong: ["function climbStep() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n}\n\nfunction main() {\n  for (var i = 0; i < 2; i++) {\n    climbStep();\n  }\n  putBall();\n}\n", "function main() {\n  for (var i = 0; i < 3; i++) {\n    move();\n  }\n  putBall();\n}\n"], hint: "One step: turn left, move up, turn right, move forward." }
    ] },
   { h: "Generalize and edge cases",
    links: [{ label: "Open the Control Structures notes", href: "../karel/control-structures-example.html" }],
    read: "<p>Read <b>00: The Goal</b> and <b>01: Breaking It Into Pieces</b>. A good solution should not be written for exactly one world. An <b>edge case</b> is an unusual world, such as the smallest one.</p>",
    items: [
     { t: "mc", q: "Why is while (frontIsClear()) better than a fixed number when the world size can change?", c: "It adapts to any size because it asks the world", w: ["It is always shorter", "It makes Karel move twice as fast", "It removes the need to test"], hint: "A condition adapts; a fixed number does not." },
     { t: "mc", q: "Which is an edge case for a program that fills a row with balls?", c: "A row that is only one square long", w: ["A row of exactly six squares", "A program with comments", "A world with a wall in the picture"], hint: "Think smallest or most unusual." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Put a ball on <b>every other</b> square: avenues 1, 3, 5 and so on. The row is always an odd number of squares long, and Karel finishes on the last square. It must work on rows you cannot see.", starter: "function main() {\n  // your program goes here\n}\n", world: W(7, 2, 1, 1, "E"), hidden: [W(5, 2, 1, 1, "E"), W(9, 2, 1, 1, "E"), W(1, 2, 1, 1, "E")], rules: { requireMain: true, mustUse: ["while"] }, solution: "function main() {\n  putBall();\n  while (frontIsClear()) {\n    move();\n    move();\n    putBall();\n  }\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n", "function main() {\n  putBall();\n  move();\n  move();\n  putBall();\n  move();\n  move();\n  putBall();\n  move();\n  move();\n  putBall();\n}\n"], hint: "Put the first ball before the loop." }
    ] },
   { h: "Combine everything",
    links: [{ label: "Open the Control Structures notes", href: "../karel/control-structures-example.html" }],
    read: "<p>Read <b>02: The Full Program</b>. Big challenges combine a function, a while loop and an if statement.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East in a room 3 streets high. Balls are scattered over all three rows. Define <code>sweepRow</code> (walk to the wall, picking up every ball including the last square) and use it to clear all 3 rows: row 1 going East, row 2 coming back West, row 3 going East. Karel ends on the East side of street 3.", starter: "// define sweepRow here\n\nfunction main() {\n  // your program goes here\n}\n", world: W(5, 3, 1, 1, "E", [[2, 1, 1], [5, 1, 1], [1, 2, 1], [3, 2, 1], [4, 3, 1]]), hidden: [W(7, 3, 1, 1, "E", [[3, 1, 1], [6, 2, 1], [2, 3, 1], [7, 3, 1]]), W(4, 3, 1, 1, "E", [[1, 1, 1], [4, 1, 1], [2, 2, 1]])], rules: { ...SK, mustDefine: ["sweepRow"], mustCall: ["sweepRow"], mustUse: ["while", "if"] }, solution: SWEEP + "\nfunction main() {\n  sweepRow();\n  turnLeft();\n  move();\n  turnLeft();\n  sweepRow();\n  turnRight();\n  move();\n  turnRight();\n  sweepRow();\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}\n"], hint: "After row 1 Karel faces East: turn left, move, turn left to face West." },
     { t: "write", q: "In 2 to 3 sentences, explain how decomposition made the stairs or the sweep challenge easier to solve and test.", min: 35, kw: [["function", "piece", "part", "smaller", "decompos", "break"], ["test", "check", "one at a time", "debug"], ["reuse", "again", "repeat", "name", "read", "easier"]], need: 2, hint: "Mention smaller pieces, testing one function, or reusing a function." }
    ] }
  ]
 },
 a: {
  pts: 100,
  company: "Netflix",
  color: "#E50914",
  tagline: "A staircase of seasons and a messy catalog. Break each challenge into functions and make it work on every size.",
  from: "Priya Nair, Catalog Operations",
  subject: "Two challenges for the catalog robot",
  email: "<p>Our catalog robot has to climb the \"seasons staircase\" and then tidy the rows of the catalog room. Both jobs are bigger than one list of commands, so plan them, split them into functions and test them on other layouts.</p><p>This is a classroom simulation, so the catalog is made up.</p>",
  steps: [
   { h: "Challenge 1: The seasons staircase",
    read: "<p>A staircase of four steps. Reuse one small function.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East at the bottom of a 4-step staircase (walls are drawn in the world). Define a function that climbs one step and use a loop to climb all four. Drop a ball on the top step.", starter: "function main() {\n  \n}\n", world: W(7, 6, 1, 1, "E", [], [[1, 1, "E"], [2, 2, "E"], [3, 3, "E"], [4, 4, "E"]]), rules: { ...SK, mustUse: ["for"], mustNotDefine: ["turnRight", "turnAround"] }, solution: "function climbStep() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n}\n\nfunction main() {\n  for (var i = 0; i < 4; i++) {\n    climbStep();\n  }\n  putBall();\n}\n", wrong: ["function climbStep() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n}\n\nfunction main() {\n  for (var i = 0; i < 3; i++) {\n    climbStep();\n  }\n  putBall();\n}\n"], why: "One function for one step, called four times by a loop." }
    ] },
   { h: "Challenge 2: Tidy the catalog room",
    read: "<p>Two rows of shelves with scattered tapes (balls) must be cleared.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East in a room 2 streets high. Clear every ball from both rows: pick up balls on row 1 going East, move up, then clear row 2 coming back West. The room can be any width. Define your own helper function for clearing a row.", starter: "function main() {\n  \n}\n", world: W(6, 2, 1, 1, "E", [[2, 1, 1], [6, 1, 1], [1, 2, 1], [4, 2, 1]]), hidden: [W(4, 2, 1, 1, "E", [[1, 1, 1], [3, 2, 1]]), W(8, 2, 1, 1, "E", [[5, 1, 1], [8, 1, 1], [2, 2, 1], [7, 2, 1]])], rules: { ...SK, mustUse: ["while", "if"], mustNotDefine: ["turnRight", "turnAround"], maxLines: 40 }, solution: SWEEP + "\nfunction main() {\n  sweepRow();\n  turnLeft();\n  move();\n  turnLeft();\n  sweepRow();\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  turnLeft();\n  move();\n  turnLeft();\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}\n"], why: "The same row-clearing job is used twice, so it belongs in a function. The last square is checked after each loop." }
    ] }
  ]
 }
};
