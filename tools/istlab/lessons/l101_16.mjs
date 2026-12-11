// Lesson 101.16: Algorithms (AP CSP Unit 1).  No notes page: the reading is in the walkthrough text (AP CSP study guide, lesson 1.16).
const W = (cols, rows, x, y, dir, balls = [], walls = []) => ({ cols, rows, x, y, dir, balls, walls });
export default {
 id: "101.16",
 title: "Algorithms",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "You will read short explanations of what an algorithm is, then answer questions and write two small Karel programs. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   { h: "What is an algorithm?",
    read: "<p>An <b>algorithm</b> is a finite set of clear instructions that accomplishes a specific task. A good algorithm is <b>precise</b> (no guessing), it <b>finishes</b>, and it is <b>correct</b> for every allowed input. Every Karel program you wrote is an algorithm.</p>",
    items: [
     { t: "mc", q: "Which sentence best describes an algorithm?", c: "A finite set of clear instructions that accomplishes a specific task", w: ["A programming language such as Karel", "A mistake in a program", "A computer that runs code"], hint: "The first sentence of the reading." },
     { t: "multi", q: "Which of these are qualities of a good algorithm?", c: ["It is precise", "It finishes", "It is correct for every allowed input"], w: ["It must be written in code", "It always uses a loop"], hint: "Look at the three bold words in the reading." },
     { t: "mc", q: "A recipe says \"cook until it looks done.\" What is wrong with this step as part of an algorithm?", c: "It is not precise; a computer cannot guess what \"looks done\" means", w: ["It is too short", "It uses a loop", "It is written in English"], hint: "Computers cannot guess." }
    ] },
   { h: "The three building blocks",
    read: "<p><b>Sequencing</b> (steps run in order), <b>selection</b> (choose with a condition, like if/else) and <b>iteration</b> (repeat, like for and while) are the building blocks of every algorithm.</p>",
    items: [
     { t: "match", q: "Match each building block with an example from Karel.", pairs: [["Sequencing", "move(); then turnLeft(); then putBall(); in that order"], ["Selection", "if (ballsPresent()) { takeBall(); }"], ["Iteration", "while (frontIsClear()) { move(); }"]], hint: "Sequence = order, selection = decide, iteration = repeat." },
     { t: "mc", q: "A phone alarm rings only if today is a weekday. Which building block decides this?", c: "Selection", w: ["Sequencing", "Iteration", "Decoration"], hint: "A condition chooses whether something happens." },
     { t: "mc", q: "A music app plays every song in a playlist, one after another, until the list ends. Which building block is this?", c: "Iteration", w: ["Selection", "Sequencing only", "Debugging"], hint: "Repeating a step again and again." }
    ] },
   { h: "Comparing algorithms",
    read: "<p>Two different algorithms can solve the same problem. Both can be correct, but one may use fewer steps. The one with fewer steps is more <b>efficient</b>. Shorter code is not always correct, so test it.</p>",
    items: [
     { t: "num", q: "Algorithm A moves Karel four squares by writing move(); four times. Algorithm B uses a loop that repeats move(); four times. How many squares does Karel move with Algorithm B?", a: 4, hint: "Both algorithms give the same result." },
     { t: "mc", q: "Two algorithms give the same correct result. One takes 10 steps and the other takes 100 steps. Which is more efficient?", c: "The one with 10 steps", w: ["The one with 100 steps", "Neither, because they have the same result", "The one with more comments"], hint: "Efficiency is about the number of steps." },
     { t: "mc", q: "A student says, \"My code is shorter, so it must be correct.\" What is the best reply?", c: "Shorter is not always correct; test it on different inputs", w: ["Shorter code is always correct", "Correctness only matters for loops", "You never need to test short code"], hint: "The last sentence of the reading." }
    ] },
   { h: "Writing precise steps",
    read: "<p>Plan in plain words first (this is called <b>pseudocode</b>), then write the code. The order of the steps matters.</p>",
    items: [
     { t: "order", q: "Put these plain-word steps for a Karel program in the right order.", items: ["Walk to the wall", "Turn around", "Walk back to the start", "Drop a ball"], hint: "Karel must reach the wall before turning around." },
     { t: "karel", w: 3, q: "Write Algorithm B from the reading. Use a <b>for loop</b> to move Karel 4 squares East, then drop a ball. Karel starts at avenue 1, street 1, facing East.", starter: "function main() {\n  // your program goes here\n}\n", world: W(6, 2, 1, 1, "E"), rules: { mustUse: ["for"], requireMain: true }, solution: "function main() {\n  for (var i = 0; i < 4; i++) {\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  move();\n  move();\n  move();\n  move();\n  putBall();\n}\n", "function main() {\n  for (var i = 0; i < 3; i++) {\n    move();\n  }\n  putBall();\n}\n"], hint: "for (var i = 0; i < 4; i++) { ... } repeats 4 times." },
     { t: "karel", w: 3, q: "Write an algorithm that works in a row of <b>any length</b>. Karel starts at avenue 1, street 1, facing East. Move until Karel reaches the wall, then drop a ball on the last square. Use a while loop.", starter: "function main() {\n  // your program goes here\n}\n", world: W(5, 2, 1, 1, "E"), hidden: [W(3, 2, 1, 1, "E"), W(8, 2, 1, 1, "E")], rules: { mustUse: ["while"], requireMain: true }, solution: "function main() {\n  while (frontIsClear()) {\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  for (var i = 0; i < 4; i++) {\n    move();\n  }\n  putBall();\n}\n"], hint: "while (frontIsClear()) { move(); } stops at the wall." }
    ] },
   { h: "Algorithms in everyday life",
    read: "<p>Algorithms are not only for computers. A recipe, a set of directions, a morning routine and the way a streaming app picks what to play next are all algorithms.</p>",
    items: [
     { t: "match", q: "Match each everyday task with the building block it uses most.", pairs: [["Follow a recipe step by step", "Sequencing"], ["If it is raining, take an umbrella", "Selection"], ["Stir until the sauce is thick", "Iteration"]], hint: "Order, decide, repeat." },
     { t: "write", q: "Describe an everyday algorithm (like making a sandwich or getting ready for school) in 3 to 4 sentences. Say which step is a decision (selection) or a repeat (iteration).", min: 40, kw: [["if", "decide", "choose", "depends", "whether"], ["repeat", "until", "again", "keep", "while", "every"], ["first", "then", "next", "after", "step"]], need: 2, hint: "Use words like first, then, if, repeat, until." }
    ] }
  ]
 },
 a: {
  pts: 100,
  company: "Spotify",
  color: "#1DB954",
  tagline: "Shuffle, search and an algorithm that has to work for every playlist. Show the team you can plan it and code it.",
  from: "Maya Ortiz, Playlist Engineering",
  subject: "Help us explain how the playlist algorithm works",
  email: "<p>Every playlist is run by an algorithm: a set of clear steps that must work on a playlist of 5 songs or 5,000. We are writing a short training note for new teammates and need your help.</p><p>Plan the steps, code one, and explain which version is better. This is a classroom simulation, so the team is made up.</p>",
  steps: [
   { h: "Plan the steps",
    read: "<p>Put the steps of a basic play-the-playlist algorithm in order.</p>",
    items: [
     { t: "order", q: "Put these steps in the right order for a player that plays a whole playlist.", items: ["Start at the first song", "Play the current song", "Move to the next song", "Stop when there are no more songs"], why: "The loop needs a start, a repeated action, a step forward and an end." }
    ] },
   { h: "Code an algorithm that works for any size",
    read: "<p>The row of squares is a playlist. Karel must work on a playlist of any length.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East at the first song. Walk to the last song and drop a ball on <b>every</b> song, including the last one. The program must work for a playlist of any length.", starter: "function main() {\n  \n}\n", world: W(6, 2, 1, 1, "E"), hidden: [W(3, 2, 1, 1, "E"), W(9, 2, 1, 1, "E")], rules: { mustUse: ["while"], requireMain: true }, solution: "function main() {\n  while (frontIsClear()) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n", wrong: ["function main() {\n  for (var i = 0; i < 5; i++) {\n    putBall();\n    move();\n  }\n  putBall();\n}\n"], why: "A while loop asks the world instead of using a fixed number, so it works for every length." }
    ] },
   { h: "Compare two algorithms",
    read: "<p>Two engineers each wrote a way to find a song.</p>",
    items: [
     { t: "write", q: "Algorithm 1 checks every song one by one from the top. Algorithm 2 jumps to the middle of an alphabetical list and keeps cutting the list in half. Both find the song. Which is more efficient on a huge playlist, and why? (2 to 3 sentences)", min: 35, kw: [["algorithm 2", "second", "halving", "half", "middle"], ["fewer", "faster", "less", "efficient", "quicker"], ["steps", "songs", "check", "list"]], need: 2, why: "A strong answer picks Algorithm 2 and explains it uses fewer steps because each check removes half of the list." }
    ] }
  ]
 }
};
