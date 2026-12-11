// Lesson 101.19: Introduction to Programming Quiz (AP CSP Unit 1 review).  Notes pages linked per step; algorithms from the AP CSP study guide.
const W = (cols, rows, x, y, dir, balls = [], walls = []) => ({ cols, rows, x, y, dir, balls, walls });
const SK = { superKarel: true, requireMain: true };
const code = (s) => "<pre><code>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</code></pre>";
export default {
 id: "101.19",
 title: "Introduction to Programming Quiz",
 back: "../../apcsp/unit-1/index.html",
 w: {
  pts: 50,
  intro: "This is a review of all of Unit 1: commands, sequencing, functions, decomposition, comments, abstraction, loops, conditions, debugging and algorithms. Use the linked notes if you need them. You need 100% to open the assignment, and you can check as many times as you like.",
  steps: [
   { h: "Commands and sequencing",
    links: [{ label: "Open the Intro to Programming with Karel notes", href: "../karel/intro-to-programming-with-karel.html" }],
    read: "<p>Review <b>Karel's Four Starter Commands</b> and <b>Order Matters</b>.</p>",
    items: [
     { t: "match", q: "Match each command with what it does.", pairs: [["move();", "Moves Karel one square forward"], ["turnLeft();", "Turns Karel a quarter turn to the left"], ["putBall();", "Drops a ball on Karel's square"], ["takeBall();", "Picks up a ball from Karel's square"]], hint: "Karel's four starter commands." },
     { t: "mc", q: "Karel is at avenue 2, street 3, facing North. What happens after the program move(); turnLeft(); move();", c: "Karel is at avenue 1, street 4, facing West", w: ["Karel is at avenue 3, street 4, facing East", "Karel is at avenue 2, street 5, facing North", "Karel is at avenue 1, street 3, facing West"], hint: "Move North to street 4, turn left to face West, then move to avenue 1." },
     { t: "mc", q: "Why does the order of commands matter?", c: "Commands run top to bottom, so a different order can give a different result", w: ["The computer picks the order at random", "Only the last command runs", "Order only matters inside loops"], hint: "That is sequencing." }
    ] },
   { h: "Functions, decomposition and abstraction",
    links: [{ label: "Open the Functions notes", href: "../karel/functions-in-karel.html" }, { label: "Open the Abstraction notes", href: "../karel/abstraction.html" }],
    read: "<p>Review <b>What Is a Function?</b>, <b>Decomposing a Karel Task</b> and <b>Abstraction</b>.</p>",
    items: [
     { t: "match", q: "Match each term with its meaning.", pairs: [["Define a function", "Write function name() { ... } to create the new command"], ["Call a function", "Use its name with () to run it"], ["Decomposition", "Splitting a big problem into smaller parts"], ["Abstraction", "Hiding the details behind a simple name"]], hint: "Functions, top-down design and abstraction notes." },
     { t: "mc", q: "A program defines function turnRight() but never calls it. What happens when it runs?", c: "The function does nothing, because defining it does not run it", w: ["Karel turns right once", "Karel turns right three times", "The program always crashes"], hint: "You must call a function to run it." },
     { t: "mc", q: "Why is a good function name like buildTower() helpful?", c: "A reader knows the job without reading the commands inside", w: ["The computer needs long names", "It makes the code run faster", "It stops bugs from happening"], hint: "That is abstraction: trust the name." },
     { t: "mc", q: "Which comment is the most useful?", c: "// Climb one step: up, then forward", w: ["// move", "// this is code", "// stuff"], hint: "A good comment says why or what the part does." }
    ] },
   { h: "Loops and conditions",
    links: [{ label: "Open the For Loops notes", href: "../karel/for-loops.html" }, { label: "Open the While Loops notes", href: "../karel/while-loops.html" }, { label: "Open the If/Else notes", href: "../karel/if-else-statements.html" }],
    read: "<p>Review <b>For Loops</b>, <b>While Loops</b> and <b>If / If-Else</b>.</p>",
    items: [
     { t: "num", q: "Karel starts at avenue 1 facing East. How many squares does Karel move in this loop?" + code("for (var i = 0; i < 5; i++) {\n  move();\n}"), a: 5, hint: "i is 0, 1, 2, 3 and 4." },
     { t: "mc", q: "When do you use a while loop instead of a for loop?", c: "When you do not know in advance how many times to repeat", w: ["When you always want exactly 10 repeats", "When you want Karel to turn", "When you want to add a comment"], hint: "The first section of the while loop notes." },
     { t: "mc", q: "Karel is in an empty square and runs: if (ballsPresent()) { takeBall(); } else { putBall(); } What is on the square after?", c: "One ball", w: ["No balls", "Two balls", "The program crashes"], hint: "The condition is false, so else runs." },
     { t: "mc", q: "What is the danger of a while loop whose condition never becomes false?", c: "It becomes an infinite loop", w: ["It runs only once", "It turns into an if statement", "It deletes the function"], hint: "The Danger: Infinite Loops." }
    ] },
   { h: "Debugging",
    links: [{ label: "Open the Debugging Strategies notes", href: "../karel/debugging-strategies.html" }],
    read: "<p>Review <b>Two Kinds of Bugs</b> and <b>Techniques That Actually Help</b>.</p>",
    items: [
     { t: "match", q: "Match each situation with the kind of problem.", pairs: [["Karel hits a wall and the program stops with a message", "A crash"], ["The program runs but Karel stops one square short", "A wrong result with no crash"], ["The code is missing a closing curly brace", "A syntax error"]], hint: "Two kinds of bugs, plus syntax." },
     { t: "mc", q: "What should you do first when your program does not work?", c: "Say what should happen, then what does happen, and find the exact line", w: ["Delete everything and start over", "Change five things at once", "Ignore the error message"], hint: "The summary line of the notes." },
     { t: "mc", q: "Why change only one thing at a time while debugging?", c: "You can tell which change fixed or broke the program", w: ["It is required by the computer", "It removes comments", "It makes loops faster"], hint: "Otherwise you cannot tell what worked." }
    ] },
   { h: "Algorithms and Karel code",
    read: "<p>An <b>algorithm</b> is a finite set of clear steps. Sequencing, selection and iteration are its building blocks, and two correct algorithms can differ in efficiency. Now put it together in code.</p>",
    items: [
     { t: "multi", q: "Which are the three building blocks of algorithms?", c: ["Sequencing", "Selection", "Iteration"], w: ["Decoration", "Compilation"], hint: "Order, decide, repeat." },
     { t: "mc", q: "Two algorithms both fill a row correctly. One uses 3 lines and one uses 30. What does \"more efficient\" mean?", c: "It uses fewer steps to get the same result", w: ["It has more comments", "It is always the longer one", "It never needs testing"], hint: "Efficiency is about the number of steps." },
     { t: "karel", w: 4, q: "Karel starts at avenue 1, street 1, facing East. Define <code>dropTwo</code> that drops two balls on Karel's square. Then in main() walk to the wall and call dropTwo() on <b>every</b> square including the last. It must work in any width.", starter: "// define dropTwo here\n\nfunction main() {\n  // your program goes here\n}\n", world: W(5, 2, 1, 1, "E"), hidden: [W(3, 2, 1, 1, "E"), W(7, 2, 1, 1, "E")], rules: { ...SK, mustDefine: ["dropTwo"], mustCall: ["dropTwo"], mustUse: ["while"] }, solution: "function dropTwo() {\n  putBall();\n  putBall();\n}\n\nfunction main() {\n  while (frontIsClear()) {\n    dropTwo();\n    move();\n  }\n  dropTwo();\n}\n", wrong: ["function dropTwo() {\n  putBall();\n  putBall();\n}\n\nfunction main() {\n  while (frontIsClear()) {\n    dropTwo();\n    move();\n  }\n}\n"], hint: "Check the last square after the loop." }
    ] }
  ]
 },
 a: {
  pts: 100,
  company: "Disney",
  color: "#113CCF",
  tagline: "A parade route, a castle of lights and a quiz-show finale. Show you can use every idea from Unit 1.",
  from: "Elena Brooks, Parks Technology",
  subject: "Parade route robot: final checkout",
  email: "<p>Before our parade-route robot opens for the season, it has to pass a final checkout. It uses everything from your first unit: functions, loops, conditions and good explanations.</p><p>Complete the two programs and a short write-up. This is a classroom simulation, so the park is made up.</p>",
  steps: [
   { h: "Part 1: Light the castle",
    read: "<p>A tower of lights is built with a function and a loop.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. Define <code>lightTower</code> that drops 3 balls on Karel's square. Use a for loop to build a tower on every 2nd square: avenues 1, 3 and 5 (move 2 squares between towers). Karel ends on avenue 5.", starter: "function main() {\n  \n}\n", world: W(6, 2, 1, 1, "E"), rules: { requireMain: true, mustDefine: ["lightTower"], mustCall: ["lightTower"], mustUse: ["for"], commentEachFunction: true }, solution: "// Drops three lights on this square\nfunction lightTower() {\n  putBall();\n  putBall();\n  putBall();\n}\n\n// Builds towers on avenues 1, 3 and 5\nfunction main() {\n  lightTower();\n  for (var i = 0; i < 2; i++) {\n    move();\n    move();\n    lightTower();\n  }\n}\n", wrong: ["function lightTower() {\n  putBall();\n  putBall();\n}\n\nfunction main() {\n  lightTower();\n  for (var i = 0; i < 2; i++) {\n    move();\n    move();\n    lightTower();\n  }\n}\n", "// Drops three lights\nfunction lightTower() {\n  putBall();\n  putBall();\n  putBall();\n}\n\n// Walks\nfunction main() {\n  lightTower();\n  move();\n  lightTower();\n  move();\n  lightTower();\n}\n"], why: "The function is defined once, commented, and the loop reuses it." }
    ] },
   { h: "Part 2: Flip the lanterns",
    read: "<p>Each square of the route either has a lantern (ball) or not. Flip every square.</p>",
    items: [
     { t: "karel", w: 5, q: "Karel starts at avenue 1, street 1, facing East. On every square all the way to the wall (including the last one), pick up the ball if there is one and drop a ball if there is not. It must work on routes of any length and any pattern.", starter: "function main() {\n  \n}\n", world: W(6, 2, 1, 1, "E", [[2, 1, 1], [3, 1, 1], [6, 1, 1]]), hidden: [W(4, 2, 1, 1, "E", [[1, 1, 1]]), W(8, 2, 1, 1, "E", [[2, 1, 1], [5, 1, 1], [8, 1, 1]])], rules: { requireMain: true, mustUse: ["while", "if", "else"] }, solution: "function flip() {\n  if (ballsPresent()) {\n    takeBall();\n  } else {\n    putBall();\n  }\n}\n\nfunction main() {\n  while (frontIsClear()) {\n    flip();\n    move();\n  }\n  flip();\n}\n", wrong: ["function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}\n"], why: "if / else covers both cases, and the last square is handled after the loop." }
    ] },
   { h: "Part 3: Explain your work",
    read: "<p>Write a short note for the next engineer.</p>",
    items: [
     { t: "write", q: "In 3 to 4 sentences, name two ideas from Unit 1 you used (such as functions, for loops, while loops, if/else, comments) and say why each one helped.", min: 45, kw: [["function", "decomposition", "abstraction"], ["loop", "for", "while", "repeat"], ["if", "else", "condition", "comment", "debug", "algorithm"], ["because", "helped", "so", "easier", "reuse", "any"]], need: 3, why: "A strong answer names two ideas and gives a reason for each." }
    ] }
  ]
 }
};
