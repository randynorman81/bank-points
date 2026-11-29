from ist_lib import *
from units.ist02_lib import *
from units.ist02_q import QS

BT = "function buildTower() {\n  putBall();\n  putBall();\n  putBall();\n  putBall();\n}\n\nfunction moveToNextSpot() {\n  move();\n  move();\n}\n\nfunction main() {\n  buildTower();\n  moveToNextSpot();\n  buildTower();\n  moveToNextSpot();\n  buildTower();\n}"
# =============================================================================== 2.6
C26 = L("2.6", "Break a big Karel task into smaller functions before writing code, and write a main() that reads like a plan.",
  [("decomposition", "breaking a big task into smaller sub-tasks"), ("top down design", "starting with the big goal and working down into smaller pieces, one layer at a time"), ("helper function", "a small function that does one piece of the job"), ("plan", "the big steps in plain English before any code")],
  [("Two big words, one simple idea", """**Decomposition** means breaking a big task into smaller sub-tasks. **Top down design** is the process of starting with the big goal and working down into those smaller pieces, one layer at a time, *before* writing any code.

A non-Karel example: "clean my room" is really "make the bed" + "put away clothes" + "throw away trash" + "organize the desk." You did not think of all four at once. You broke the big, vague task into smaller, doable ones."""),
   ("Decomposing a Karel task", """Say the goal is "build a tower of 4 balls on this corner." Instead of writing four `putBall();` lines and hoping you stack them right, break the goal into a function first. Now `main()` reads like plain English: *build a tower.* All the messy detail is tucked inside `buildTower()`.

A bigger goal, **three towers in a row**, uses two helpers. `buildTower()` drops the balls and `moveToNextSpot()` walks two squares. Then `main()` is a short list of big steps: build, move, build, move, build, instead of a long list of every single `move();` and `putBall();`."""),
   ("The four planning steps", """| Step | What you do | Example |
| 1 | Say the big goal in one sentence | "Build 3 towers in a row." No commands yet |
| 2 | List the major steps | Build a tower. Move to the next spot. Repeat. Still plain English |
| 3 | Turn each step into a function | Write `buildTower()` and `moveToNextSpot()` as their own small functions |
| 4 | Call them in order inside main() | Put the big-picture plan together with the names you already wrote |

!key: Plan the big steps first. Turn each one into a function. Then call them in order."""),
   ("Naming your functions", """A function named `doStuff()` tells you nothing. `buildTower()` tells you exactly what it does. Name your functions like a sentence about the job. If a function does five unrelated things, you have not broken the problem down far enough yet."""),
  ],
  [KW("Three towers in a row", world(8, 3), BT, cap="Each tower is 4 balls. Karel builds, moves two squares, builds, moves two squares and builds."),
   KW("After the program", world(8, 3), BT, cap="Towers of 4 balls sit on avenues 1, 3 and 5. Karel finished on avenue 5.", end=True)],
  [KT("One tower, one function call", "function buildTower() {\n  putBall();\n  putBall();\n  putBall();\n  putBall();\n}\n\nfunction main() {\n  buildTower();\n}", world(5, 3), cap="main() is one line, and the four putBall() lines run inside buildTower(). The ball count goes 1, 2, 3, 4."),
   KT("Two towers", "function buildTower() {\n  putBall();\n  putBall();\n}\n\nfunction moveToNextSpot() {\n  move();\n  move();\n}\n\nfunction main() {\n  buildTower();\n  moveToNextSpot();\n  buildTower();\n}", world(6, 3), cap="Karel builds a tower of 2, moves two squares, and builds another tower of 2.")],
  [("Writing all the commands first, planning never", "The program turns into a confusing mess.", "Plan the big steps in plain English first."),
   ("Functions with unclear names", "doStuff() tells the reader nothing.", "Name it like a sentence: buildTower()."),
   ("One giant function that does everything", "It is a sign you have not broken the problem down far enough.", "Split it into smaller functions."),
   ("A main() that is a long list of move() and putBall()", "You cannot see the plan.", "Make main() a short list of function names.")],
  [], QS(5), title="Top Down Design and Decomposition", kick="Plan the big steps first, then turn each step into a function.",
  site="<b>Notes:</b> Top Down Design and Decomposition &nbsp;·&nbsp; <b>Walkthrough:</b> 2.6 &nbsp;·&nbsp; <b>Assignment:</b> Plan It Top-Down &nbsp;·&nbsp; <b>Interactive:</b> Top-Down: Fence the Garden &nbsp;·&nbsp; <b>Quiz game:</b> 2.6", noonline=True)

# =============================================================================== 2.7
C27 = L("2.7", "Write comments that explain why, and use abstraction to hide repeated details behind a clear function name.",
  [("comment", "a note in the code that the computer ignores"), ("//", "the two characters that start a comment"), ("abstraction", "hiding messy details behind a simple name"), ("detail", "the steps hidden inside a function"), ("derived", "built from simpler pieces")],
  [("What is a comment?", """A **comment** is a note in your code that the computer completely ignores. It is not for Karel. It is for you and anyone else who ever reads your program. In CodeHS's Karel, anything after two slashes `//` on a line is a comment. Karel skips right over it. It has zero effect on what the program does.

Think of a comment as a sticky note: a quick explanation right next to the code it talks about."""),
   ("Two ways to write a comment", """| Kind | Where it goes | Example |
| On its own line | Usually right above the code it explains | `// Move to the second tower spot` |
| At the end of a line | A short note about just that line | `move(); // walk past the first wall` |

A comment can also stretch over several lines between `/*` and `*/`. A comment that is commented-out code, like `// move();`, does nothing: the command does not run."""),
   ("Good comments and bad comments", """A comment should explain something that is not obvious from the code, usually the **why**, not only the what.

| Comment | Verdict |
| `// move forward` above `move();` | Not very useful: the code already says that |
| `// skip the 2nd corner, it already has a ball` above `move();` | Useful: it gives a reason a reader could not guess |

**When to comment:** label each function's job with one line above it, explain a tricky part, and skip restating the obvious. Write the comment for a function at the same time you write the function, not days later when you have forgotten what it does."""),
   ("Abstraction", """**Abstraction** means hiding messy details behind a simple name, so you can use something without thinking about how it works underneath. You have done it since lesson 2.4. When you call `turnRight();` you do not think about the three `turnLeft();` calls hiding inside it.

| Real life | What it hides |
| A car's gas pedal | How fuel injection and the engine work |
| A TV remote's power button | The circuits inside turning on |
| Ordering "one burger" | Every step the kitchen takes |

Abstraction is not deleting the detail. The three `turnLeft();` calls are still there and still running. They are just hidden behind the name."""),
   ("Why abstraction helps", """You can think at a higher level: once `turnRight()` and `buildTower()` exist, you can plan a whole program using those names. You can also trust it: once you know `turnRight()` works, you never need to re-check those three lines. And top-down design is really abstraction in action: `main()` is written entirely from function names, hiding the messy detail one layer below.

!key: Comments explain the why to a human. Abstraction hides the how behind a name. Both make your code easier to read six months from now."""),
  ],
  [A("A comment above each function", "// Stack 3 balls here\nfunction buildTower() {\n  putBall();\n  putBall();\n  putBall();\n}\n\n// Two towers, 2 squares apart\nfunction main() {\n  buildTower();\n  move(); // skip to the next spot\n  move();\n  buildTower();\n}", [(0, "//", "A comment on its own line, above the function."), (10, "move();", "Real code: it runs."), (10, "//", "An end-of-line comment: Karel ignores everything after //.")], cap="Karel ignores every comment.", check=False)],
  [KT("Comments do not run", "function main() {\n  move(); // go forward\n  // turnLeft();\n  move();\n  putBall();\n}", world(5, 4), cap="The turnLeft() line is commented out, so it never runs. Karel walks straight and drops a ball on avenue 3."),
   KT("Hiding repetition behind a name", "function dropAndStep() {\n  putBall();\n  move();\n  move();\n}\n\nfunction main() {\n  dropAndStep();\n  dropAndStep();\n  dropAndStep();\n}", world(8, 3), cap="Three calls replace nine lines of commands. The details still run, but main() reads as three steps.")],
  [("Commenting every single line", "It adds clutter, not information.", "Comment functions and tricky parts."),
   ("A comment that just repeats the code", "// move above move(); adds nothing.", "Explain why, not just what."),
   ("Expecting a comment to change what Karel does", "Karel ignores comments completely.", "Remember: it is for people."),
   ("Thinking abstraction deletes the detail", "The details still run, hidden behind a name.", "Abstraction hides, it does not remove."),
   ("Writing comments days later", "You forget what the code was for.", "Write the comment while you write the function.")],
  [], QS(6), title="Commenting Your Code and Abstraction", kick="Notes for people and names that hide the details.",
  site="<b>Notes:</b> Commenting Your Code and Abstraction &nbsp;·&nbsp; <b>Walkthrough:</b> 2.7 &nbsp;·&nbsp; <b>Assignment:</b> Code Review Day &nbsp;·&nbsp; <b>Interactive:</b> Comment Your Code &nbsp;·&nbsp; <b>Quiz game:</b> 2.7", noonline=True)

# =============================================================================== 2.9
C29 = L("2.9", "Use Super Karel's built-in turnRight() and turnAround(), and explain why you learned to build them first.",
  [("Super Karel", "Karel with turnRight() and turnAround() built in"), ("built in", "already part of the language; you do not write it"), ("shortcut", "a ready-made version of something you could build")],
  [("What is different about Super Karel?", """Super Karel is the exact same robot in the exact same kind of world. It just comes with a few extra built-in commands that regular Karel does not have, because they are common enough that CodeHS built them in.

| Command | Regular Karel | Super Karel |
| `move();` | Built in | Built in |
| `turnLeft();` | Built in | Built in |
| `putBall();` and `takeBall();` | Built in | Built in |
| `turnRight();` | No: you had to write it | Yes, built in |
| `turnAround();` | No: you had to write it | Yes, built in |

`turnRight();` and `turnAround();` are exactly the two functions you already built in lessons 2.3 and 2.4. Super Karel saves you from writing them again."""),
   ("Same idea, less setup", """The same program with regular Karel needs the `turnRight()` definition above `main()`. With Super Karel you skip that and just call it. Same result, less typing. Everything else works the same way, including your own functions, loops and if statements."""),
   ("Why learn to build it first?", """This is on purpose. If CodeHS had given you `turnRight();` on day one, you would never have learned what a function is or how to build your own. Now that you understand it, Super Karel is a reasonable shortcut, not a mystery.

This happens all the time in programming: you learn how something works by building a simple version, and later you are handed a ready-made, more powerful version, because by then you understand what it is doing."""),
   ("Common mix-ups", """| Mix-up | The truth |
| Assuming every extra command exists | Super Karel adds `turnRight();` and `turnAround();`, not an unlimited set. For anything else you still write your own function |
| Forgetting how turnRight() works | It is still doing three `turnLeft();` calls underneath, which is abstraction at work |"""),
  ],
  [KW("A Super Karel path", world(5, 4, 1, 3), "move();\nmove();\nturnRight();\nmove();\nmove();\nturnAround();\nmove();\nmove();", cap="Super Karel goes East, turns right, goes South, turns around and goes back North.", options={"superKarel": True})],
  [KT("Super Karel, no definitions", "function main() {\n  move();\n  move();\n  turnRight();\n  move();\n  move();\n  turnAround();\n  move();\n  move();\n}", world(5, 4, 1, 3), cap="turnRight() and turnAround() are built in, so the program is only main().", options={"superKarel": True}),
   KT("The staircase with Super Karel", "function main() {\n  putBall();\n  move();\n  turnLeft();\n  move();\n  turnRight();\n  putBall();\n  move();\n  turnLeft();\n  move();\n  turnRight();\n}", world(6, 6), cap="Two steps of the staircase. No turnRight() definition is needed.", options={"superKarel": True})],
  [("Defining turnRight() in Super Karel", "It is not needed, because it is already built in.", "Just call turnRight();."),
   ("Assuming Super Karel has every command", "Only turnRight and turnAround are added.", "Write your own function for anything else."),
   ("Calling turnRight() in regular Karel without defining it", "Regular Karel has no turnRight(); the program reports an error.", "Define it first, or use Super Karel.")],
  [], QS(7), title="Super Karel", kick="The same robot with the two functions you built already built in.",
  site="<b>Notes:</b> Super Karel &nbsp;·&nbsp; <b>Walkthrough:</b> 2.9 &nbsp;·&nbsp; <b>Assignment:</b> Speed Run: Super Karel &nbsp;·&nbsp; <b>Interactive:</b> Super Karel: The Free Upgrades &nbsp;·&nbsp; <b>Quiz game:</b> 2.9", noonline=True)

# =============================================================================== 2.10
C210 = L("2.10", "Repeat commands a fixed number of times with a for loop, read its three parts, and avoid off-by-one errors.",
  [("for loop", "repeats a set of commands a fixed number of times"), ("iteration", "one trip through the loop's body"), ("counter", "a variable like i that counts the repeats"), ("condition", "the test that decides whether the loop keeps going"), ("off-by-one error", "a loop that runs one time too many or too few")],
  [("Why not copy and paste?", """You could write `move();` four times in a row to move Karel four squares. It works. But it is easy to miscount, hard to change later, and plain repetitive. A **for loop** says "do this exact thing, this many times" in one line. If you later need to change 4 to 10, you change it in one place."""),
   ("The three parts of the first line", """`for (var i = 0; i < 4; i++)` has three parts separated by **semicolons**:

| Part | What it means |
| `var i = 0` | Start counting at 0. `i` is a name for the counter |
| `i < 4` | Keep looping as long as this is true. Once `i` reaches 4, the loop stops |
| `i++` | After each pass through the loop, add 1 to `i` |

Walk through it: `i` starts at 0 (true, 0 < 4), then 1, 2 and 3. When `i` becomes 4 the test is false, so the loop stops. That is **4 trips**."""),
   ("Several commands in a loop", """Everything between the curly braces runs on every pass, not just one command. `for (var i = 0; i < 4; i++) { move(); putBall(); }` moves, drops a ball, moves, drops a ball, four times in all. It does not "move four times, then drop four balls." The two commands are grouped and repeated as a pair.

A for loop can also call your own functions, like `turnRight();`, exactly the way it calls built-in commands."""),
   ("Off-by-one errors", """`i < 4` runs 4 times. `i <= 4` runs **5** times, because `i` takes the values 0, 1, 2, 3 and 4. When a loop does one extra trip, Karel may walk straight into a wall.

| Written | Runs |
| `i < 4` | 4 times |
| `i <= 4` | 5 times |
| `i < 6` | 6 times |
| `i <= 6` | 7 times |

!tip: A loop does not check whether the repeated command is safe. If `move();` would crash on its own, it will crash inside a loop too."""),
  ],
  [KW("Four steps and four balls", world(7, 3), "for (var i = 0; i < 4; i++) {\n  move();\n  putBall();\n}", cap="One iteration is move then putBall. Four iterations leave balls on avenues 2, 3, 4 and 5.", options={"allowLoose": True})],
  [KT("A loop with two commands", "for (var i = 0; i < 4; i++) {\n  move();\n  putBall();\n}", world(7, 3), cap="The same two lines run four times, so the same line numbers appear again and again.", options={"allowLoose": True}),
   KT("A loop that calls your own function", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  for (var i = 0; i < 2; i++) {\n    move();\n    turnRight();\n  }\n}", world(5, 5, 1, 4), cap="Karel moves and turns right, twice: a staircase turn."),
   KT("The off-by-one bug", "function main() {\n  for (var i = 0; i <= 4; i++) {\n    move();\n  }\n}", world(5, 3), cap="In a world 5 avenues wide, i <= 4 runs 5 times, so the fifth move() hits the wall.", expect_error=True)],
  [("Writing `i <= 4` when you mean 4 repeats", "The loop runs 5 times.", "Use `i < 4` to repeat 4 times."),
   ("Commas between the three parts", "`for (var i = 0, i < 4, i++)` is a syntax error.", "Separate the parts with semicolons."),
   ("Putting a for loop around a move that will crash", "The loop crashes Karel at the wall.", "Count the squares first."),
   ("Forgetting the curly braces", "Only the first command would repeat, or the program reports an error.", "Always use { } around the body."),
   ("Changing the counter inside the loop", "The loop may skip or repeat unexpectedly.", "Let the third part count for you.")],
  [], QS(8), title="For Loops", kick="Repeat a fixed number of times, with the count written in exactly one place.",
  site="<b>Notes:</b> For Loops &nbsp;·&nbsp; <b>Walkthrough:</b> 2.10 &nbsp;·&nbsp; <b>Assignment:</b> A Hundred Blocks, Three Lines &nbsp;·&nbsp; <b>Interactive:</b> For Loops: The Fence Builder &nbsp;·&nbsp; <b>Quiz game:</b> 2.10", noonline=True)
