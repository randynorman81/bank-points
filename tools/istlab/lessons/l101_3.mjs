// Lesson 101.3: More Basic Karel (AP CSP Unit 1, lesson 1.3).  Notes: ist/karel/more-basic-karel.html
const L = "../karel/more-basic-karel.html";
const link = [{ label: "Open the More Basic Karel notes", href: L }];
export default {
 id: "101.3",
 title: "More Basic Karel",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will go through the More Basic Karel notes, answer questions about Karel's world, and write short programs that run on the page. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   {
    h: "Reading a Karel world",
    links: link,
    read: "<p>Open the notes and read the top of the page and <b>00: Reading a Karel World</b>.</p>",
    items: [
     { t: "mc", q: "What should you find first, every single time, before writing any commands?", c: "Where Karel starts and which way it is facing", w: ["How many commands the program will need", "The name of the function to write", "Which color the balls are"], hint: "The \"Where is Karel?\" box in part 00." },
     { t: "mc", q: "What do the thick lines between corners in a Karel world mean?", c: "Walls that Karel cannot walk through", w: ["Corners where balls must be dropped", "Places where Karel turns automatically", "The edge of the screen"], hint: "The \"What's in the way?\" box." },
     { t: "text", q: "What command do the notes say a wall blocks? Type just the command name, without the parentheses.", a: ["move"], ph: "One word", hint: "\"Walls block ___();\"" }
    ]
   },
   {
    h: "Combining commands",
    links: link,
    read: "<p>Read <b>01: Combining Commands: A Full Example</b>.</p>",
    items: [
     { t: "mc", q: "In the notes, two turnLeft(); calls in a row turn Karel how far?", c: "A full 180 degrees, facing the opposite direction", w: ["A quarter turn to the right", "Back to the starting direction", "Nowhere, the turns cancel out"], hint: "The Reading tip box." },
     { t: "order", q: "Put these commands from the notes' example program in the order they run.", items: ["move three times", "turnLeft", "move once", "putBall", "move once more"], hint: "The example goes forward 3, turn left, forward 1, drop a ball, forward 1 more." },
     { t: "karel", w: 3, q: "Karel starts at avenue 1, street 1, facing East. Move 3 squares East, turn left, move 2 squares North, and drop a ball.",
       world: { cols: 6, rows: 4, x: 1, y: 1, dir: "E", balls: [], walls: [] },
       rules: { requireMain: true },
       solution: "function main() {\n  move();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  putBall();\n}\n",
       wrong: ["function main() {\n  move();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n}\n", "function main() {\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  putBall();\n}\n"],
       hint: "Three moves, one turnLeft, two moves, then putBall." }
    ]
   },
   {
    h: "Karel only knows what it is told",
    links: link,
    read: "<p>Read <b>02: Karel Can Only Carry So Much Information at Once</b>.</p>",
    items: [
     { t: "mc", q: "If your plan depends on Karel remembering something, what do the notes say you must do?", c: "Write it into the commands yourself", w: ["Nothing, Karel remembers on its own", "Add more walls to the world", "Move Karel back to the start"], hint: "Karel won't figure it out on its own." },
     { t: "karel", w: 3, q: "A ball is at avenue 3, street 2. Karel starts at avenue 1, street 2, facing East. Move to the ball, pick it up, turn left, move 2 squares North, and drop the ball.",
       world: { cols: 6, rows: 5, x: 1, y: 2, dir: "E", balls: [[3, 2, 1]], walls: [] },
       rules: { requireMain: true },
       solution: "function main() {\n  move();\n  move();\n  takeBall();\n  turnLeft();\n  move();\n  move();\n  putBall();\n}\n",
       wrong: ["function main() {\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  putBall();\n}\n", "function main() {\n  move();\n  move();\n  takeBall();\n  move();\n  move();\n  putBall();\n}\n"],
       hint: "takeBall() goes after you reach the ball, before you move it." }
    ]
   },
   {
    h: "Common mistakes",
    links: link,
    read: "<p>Read <b>03: Common Mistakes</b>.</p>",
    items: [
     { t: "multi", q: "Which of these are the three common mistakes the notes lists?", c: ["Trying to take a ball that isn't there", "Losing track of which way Karel faces", "Writing the whole program before testing any of it"], w: ["Using too many balls", "Starting in the middle of the world"], hint: "Mistake 1, 2 and 3." },
     { t: "mc", q: "What happens if you call takeBall(); on a corner with no ball?", c: "The program crashes, like running into a wall", w: ["Karel ignores it and keeps going", "Karel makes a ball", "Karel turns around"], hint: "Mistake 1." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. A wall stands on the East side of avenue 3, street 1. Go around it: move 2 squares East, turn left, move 1 square North, turn right, move 2 squares East, and drop a ball.",
       world: { cols: 6, rows: 3, x: 1, y: 1, dir: "E", balls: [], walls: [[3, 1, "E"]] },
       rules: { requireMain: true },
       solution: "function main() {\n  move();\n  move();\n  turnLeft();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  putBall();\n}\n",
       wrong: ["function main() {\n  move();\n  move();\n  move();\n  putBall();\n}\n", "function main() {\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n"],
       hint: "There is no turnRight yet: three turnLeft(); calls turn Karel right." },
     { t: "write", q: "In your own words, why do the notes say to trace a path with your finger before you type any commands? (2 to 3 sentences)", min: 25, kw: [["count", "counting", "moves", "turns"], ["mistake", "mistakes", "bug", "bugs", "wrong"], ["plan", "planning", "before", "first"], ["test", "check", "easier"]], need: 2, hint: "Count the moves and turns first, then type." }
    ]
   }
  ]
 },
 a: {
  pts: 100,
  company: "Nintendo",
  color: "#E60012",
  tagline: "Move a character around a game level, one exact step at a time.",
  from: "Ken Ito, Level Design",
  subject: "Level 1-1 needs a path script",
  email: "<p>Our level designers script a character's path one command at a time: move, turn, drop an item. A path that is off by one square can drop a coin in the wrong place or walk into a wall.</p><p>Script two short paths for the practice level. This is a classroom simulation, so the game is made up.</p>",
  steps: [
   {
    h: "Path 1: Place a coin",
    read: "<p>Karel is the character.</p>",
    items: [
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 4, facing East. Move 4 squares East, turn left three times so Karel faces South, move 3 squares, and drop a ball. Karel ends at avenue 5, street 1, facing South.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 6, rows: 5, x: 1, y: 4, dir: "E", balls: [], walls: [] },
       rules: { requireMain: true },
       solution: "function main() {\n  move();\n  move();\n  move();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n",
       wrong: ["function main() {\n  move();\n  move();\n  move();\n  move();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n", "function main() {\n  move();\n  move();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n"],
       why: "Three left turns equal one right turn, so Karel faces South before the last moves." }
    ]
   },
   {
    h: "Path 2: Carry a coin past a wall",
    read: "<p>Pick up the coin and bring it around the wall.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. A coin (ball) is at avenue 2, street 1, and a wall stands on the East side of avenue 3, street 1. Pick up the coin, go around the wall to the other side by way of street 2, and drop the coin at avenue 5, street 1. Karel ends facing South.",
       starter: "function main() {\n  \n}\n",
       world: { cols: 6, rows: 3, x: 1, y: 1, dir: "E", balls: [[2, 1, 1]], walls: [[3, 1, "E"]] },
       rules: { requireMain: true },
       solution: "function main() {\n  move();\n  takeBall();\n  move();\n  turnLeft();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  putBall();\n}\n",
       wrong: ["function main() {\n  move();\n  move();\n  move();\n  putBall();\n}\n", "function main() {\n  move();\n  takeBall();\n  move();\n  turnLeft();\n  move();\n  turnLeft();\n  turnLeft();\n  turnLeft();\n  move();\n  move();\n  move();\n  putBall();\n}\n"],
       why: "Take the coin, step up around the wall, cross two squares, come back down one square, then drop it." }
    ]
   },
   {
    h: "Why plan first?",
    read: "<p>A designer asks you to explain your method.</p>",
    items: [
     { t: "mc", q: "Before scripting a path, which habit from the notes saves the most time?", c: "Trace the path on the picture and count the moves and turns first", w: ["Type the whole program, then fix it", "Skip checking which way Karel faces", "Ask Karel to remember the path"], why: "The notes say to trace the path first and count moves and turns, then type it." }
    ]
   }
  ]
 }
};
