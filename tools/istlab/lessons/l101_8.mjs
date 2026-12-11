// Lesson 101.8: Abstraction (AP CSP Unit 1, lesson 1.8).  Notes: ist/karel/abstraction.html
const link = [{ label: "Open the Abstraction notes", href: "../karel/abstraction.html" }];
export default {
 id: "101.8",
 title: "Abstraction",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will go through the Abstraction notes, answer questions about hiding detail behind a name, and write functions that run on the page. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   {
    h: "What abstraction means",
    links: link,
    read: "<p>Open the notes and read the top of the page and <b>00: You Already Know Abstraction</b>.</p>",
    items: [
     { t: "mc", q: "What does abstraction mean, according to the notes?", c: "Hiding the messy details behind a simple name", w: ["Deleting the details so they are gone", "Making a program shorter no matter what", "Writing a comment on every line"], hint: "The sentence under the page title." },
     { t: "mc", q: "In the notes' example, what is hiding inside the name turnRight()?", c: "Three turnLeft(); calls", w: ["One move(); call", "A wall in the world", "Nothing at all"], hint: "Part 00 shows the function." },
     { t: "karel", w: 3, q: "Define a function called <code>putTwo</code> that puts two balls on the current corner. In main(), call putTwo(), move, call putTwo(), move, and call putTwo(). Karel starts at avenue 1, street 1, facing East.",
       starter: "// define putTwo here\n\nfunction main() {\n  // your program goes here\n}\n",
       world: { cols: 5, rows: 3, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       rules: { mustDefine: ["putTwo"], mustCall: ["putTwo"], requireMain: true },
       solution: "function putTwo() {\n  putBall();\n  putBall();\n}\n\nfunction main() {\n  putTwo();\n  move();\n  putTwo();\n  move();\n  putTwo();\n}\n",
       wrong: ["function putTwo() {\n  putBall();\n}\n\nfunction main() {\n  putTwo();\n  move();\n  putTwo();\n  move();\n  putTwo();\n}\n", "function main() {\n  putBall();\n  putBall();\n  move();\n  putBall();\n  putBall();\n  move();\n  putBall();\n  putBall();\n}\n"],
       hint: "Define putTwo with two putBall(); calls, then use the name three times." }
    ]
   },
   {
    h: "Abstraction outside of code",
    links: link,
    read: "<p>Read <b>01: Real-Life Abstraction</b>.</p>",
    items: [
     { t: "match", q: "Match each real-life example to the detail it hides.", pairs: [
       ["A car's gas pedal", "How fuel injection and the engine work"],
       ["A TV remote's power button", "The circuits inside turning on"],
       ["Ordering one burger at a counter", "Every step the kitchen takes to make it"]], hint: "The three examples in part 01." },
     { t: "mc", q: "Which of these is the best example of abstraction?", c: "Saying \"get ready for school\" instead of listing every small step", w: ["Typing the same command ten times", "Deleting a part of the program you do not like", "Guessing what a program will do"], hint: "A simple name hides many steps." }
    ]
   },
   {
    h: "Why abstraction matters",
    links: link,
    read: "<p>Read <b>02: Why Abstraction Matters in Programming</b>.</p>",
    items: [
     { t: "multi", q: "Which are reasons the notes gives for why abstraction matters?", c: ["You can think at a higher level", "You can trust it and move on"], w: ["It makes Karel move faster", "It removes the need for main()"], hint: "The two cards in part 02." },
     { t: "mc", q: "According to the notes, top-down design is really what?", c: "Abstraction in action: main() is written with function names", w: ["A way to avoid writing functions", "A kind of wall in Karel's world", "The same thing as a comment"], hint: "The connection to Lesson 5." },
     { t: "karel", w: 4, q: "Define <code>buildTower</code>, which puts a ball, moves, puts a ball, moves, and puts a ball, and define <code>turnAround</code>. Karel starts at avenue 1, street 1, facing North. In main(): buildTower(), turnAround, move 2 squares, turn left, move 2 squares, turn left, and buildTower() again.",
       starter: "// define buildTower and turnAround here\n\nfunction main() {\n  // your program goes here\n}\n",
       world: { cols: 5, rows: 5, x: 1, y: 1, dir: "N", balls: [], walls: [] },
       rules: { mustDefine: ["buildTower", "turnAround"], mustCall: ["buildTower", "turnAround"], requireMain: true },
       solution: "function buildTower() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n}\nfunction turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  buildTower();\n  turnAround();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  turnLeft();\n  buildTower();\n}\n",
       wrong: ["function buildTower() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n}\nfunction turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  buildTower();\n  turnAround();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  turnLeft();\n}\n", "function main() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  turnLeft();\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n}\n"],
       hint: "Both towers come from the same function. Remember the second tower starts at avenue 3, street 1." }
    ]
   },
   {
    h: "Common mix-ups and trusting the name",
    links: link,
    read: "<p>Read <b>03: Common Mix-Ups</b>.</p>",
    items: [
     { t: "mc", q: "When turnRight() hides three turnLeft(); calls, what happens to those three calls?", c: "They are still there and still run, just hidden behind the name", w: ["They are deleted from the program", "They only run the first time", "They run only when main() is empty"], hint: "Mix-up 2." },
     { t: "mc", q: "Which function name is the best abstraction for a function that puts balls on three corners in a row?", c: "putThreeInARow", w: ["doStuff", "x", "thing2"], hint: "A name should tell you what the function does." },
     { t: "karel", w: 3, q: "Define a function called <code>placeAndMove</code> that puts a ball and then moves. In main(), call it 4 times. Karel starts at avenue 1, street 1, facing East. Your program also runs on a second, bigger world, so do not count on the first world's size.",
       starter: "// define placeAndMove here\n\nfunction main() {\n  // your program goes here\n}\n",
       world: { cols: 6, rows: 3, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       hidden: [{ cols: 8, rows: 4, x: 2, y: 3, dir: "E", balls: [], walls: [] }],
       rules: { mustDefine: ["placeAndMove"], mustCall: ["placeAndMove"], requireMain: true },
       solution: "function placeAndMove() {\n  putBall();\n  move();\n}\n\nfunction main() {\n  placeAndMove();\n  placeAndMove();\n  placeAndMove();\n  placeAndMove();\n}\n",
       wrong: ["function placeAndMove() {\n  move();\n}\n\nfunction main() {\n  placeAndMove();\n  placeAndMove();\n  placeAndMove();\n  placeAndMove();\n}\n", "function placeAndMove() {\n  putBall();\n  move();\n}\n\nfunction main() {\n  placeAndMove();\n  placeAndMove();\n  placeAndMove();\n}\n"],
       hint: "The function holds two commands; main() calls it four times." },
     { t: "write", q: "In your own words, explain what abstraction is and give one example from Karel or from real life. (2 to 3 sentences)", min: 25, kw: [["hide", "hides", "hiding", "hidden"], ["name", "names", "simple"], ["detail", "details", "steps", "complicated"], ["turnRight", "gas pedal", "remote", "function", "burger", "button"]], need: 3, hint: "Hiding messy details behind a simple name, like turnRight() or a gas pedal." }
    ]
   }
  ]
 },
 a: {
  pts: 100,
  company: "Amazon",
  color: "#FF9900",
  tagline: "Package a messy routine behind one name and let the warehouse robot reuse it.",
  from: "Priya Nair, Warehouse Robotics",
  subject: "One name, many packages",
  email: "<p>Our warehouse robot does the same routine over and over: put down a package, step forward. Writing every command each time is slow, and a change has to be made in many places. If the routine has a name, the rest of the program only needs to say the name.</p><p>Build the routines and use them on three jobs. This is a classroom simulation, so the warehouse is made up.</p>",
  steps: [
   {
    h: "Job 1: A reusable routine",
    read: "<p>Hide two commands behind one name.</p>",
    items: [
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Define a function called <code>dropAndStep</code> that puts a ball and then moves. In main(), use it to drop a package on 3 corners in a row.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 6, rows: 3, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       hidden: [{ cols: 7, rows: 4, x: 2, y: 2, dir: "E", balls: [], walls: [] }],
       rules: { mustDefine: ["dropAndStep"], mustCall: ["dropAndStep"], requireMain: true },
       solution: "function dropAndStep() {\n  putBall();\n  move();\n}\n\nfunction main() {\n  dropAndStep();\n  dropAndStep();\n  dropAndStep();\n}\n",
       wrong: ["function dropAndStep() {\n  putBall();\n}\n\nfunction main() {\n  dropAndStep();\n  dropAndStep();\n  dropAndStep();\n}\n", "function main() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n  move();\n}\n"],
       why: "The function holds the two commands, and main() just uses the name three times." }
    ]
   },
   {
    h: "Job 2: Two shelves",
    read: "<p>Reuse a routine in two places.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing North. Define <code>stackShelf</code> (put a package, move, put a package, move, put a package) and <code>turnAround</code>. In main(): stackShelf(), turnAround, move 2, turn left, move 3, turn left, and stackShelf() again. Karel ends at avenue 4, street 3, facing North.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 6, rows: 5, x: 1, y: 1, dir: "N", balls: [], walls: [] },
       rules: { mustDefine: ["stackShelf", "turnAround"], mustCall: ["stackShelf", "turnAround"], requireMain: true },
       solution: "function stackShelf() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n}\nfunction turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  stackShelf();\n  turnAround();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  move();\n  turnLeft();\n  stackShelf();\n}\n",
       wrong: ["function stackShelf() {\n  putBall();\n  move();\n  putBall();\n  move();\n  putBall();\n}\nfunction turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  stackShelf();\n  turnAround();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  move();\n  turnLeft();\n}\n"],
       why: "stackShelf() is written once and used twice, and turnAround() hides two turnLeft() calls." }
    ]
   },
   {
    h: "Job 3: Explain it to the team",
    read: "<p>Write a short note for the training guide.</p>",
    items: [
     { t: "mc", q: "The team changes stackShelf() so it puts four packages instead of three. What must the programmer do?", c: "Change the function in one place, and every call uses the new version", w: ["Change every call to stackShelf() one by one", "Delete main() and start over", "Nothing, the change cannot affect the calls"], why: "A function is written once, so one change reaches every call." },
     { t: "write", q: "Explain abstraction and why it helps the warehouse team. Use dropAndStep() or stackShelf() as your example. (2 to 3 sentences)", min: 30, kw: [["hide", "hides", "hiding", "hidden"], ["name", "names"], ["detail", "details", "steps", "commands"], ["one place", "reuse", "once", "complex", "complicated", "big picture", "easier"], ["dropAndStep", "stackShelf", "turnAround"]], need: 3, why: "A strong answer says abstraction hides details behind a name so the team can think at a higher level, and gives the function as the example." }
    ]
   }
  ]
 }
};
