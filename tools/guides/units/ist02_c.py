from ist_lib import *
from units.ist02_lib import *
from units.ist02_q import QS

JH = "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction jumpHurdle() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n  turnRight();\n  move();\n  turnLeft();\n}\n"
# =============================================================================== 2.11
C211 = L("2.11", "Make Karel decide with if and if/else, using Karel's conditions to look at the world.",
  [("condition", "a yes-or-no question that is true or false"), ("if statement", "runs its block only when the condition is true"), ("else", "the backup block that runs when the if condition is false"), ("frontIsClear()", "true when there is no wall directly in front of Karel"), ("ballsPresent()", "true when there is a ball on Karel's corner"), ("either/or", "exactly one of two blocks runs")],
  [("What is a condition?", """A **condition** is a yes-or-no question. In code the answer is `true` or `false` and nothing in between. Karel has several built-in questions about the world.

| Condition | The question it answers |
| `frontIsClear()` | Is there NOT a wall directly in front of Karel? |
| `frontIsBlocked()` | IS there a wall directly in front of Karel? |
| `leftIsClear()` and `rightIsClear()` | Is there no wall to Karel's left or right? |
| `ballsPresent()` | Is there a ball on Karel's current corner? |
| `noBallsPresent()` | Is Karel's current corner empty? |

A condition never moves Karel or changes anything. Asking `frontIsClear()` just checks."""),
   ("The if statement", """An **if statement** runs a block only when its condition is true. If the condition is false, the block is skipped entirely. Read `if (frontIsClear()) { move(); }` like a sentence: "if the front is clear, move." If there is a wall in front, `move();` never runs and the program carries on, with no crash.

Without if you would have to know in advance exactly what is in front of Karel every time. With it, Karel can react to what it actually finds.

!warn: `frontIsClear()` and `frontIsBlocked()` are opposites. Mixing them up flips your logic backward."""),
   ("If with a for loop", """Combine an if with a for loop to check every corner along a path: for each of 5 corners, if there is a ball take it, then move. Check first, then move, so the corner Karel starts on is checked too."""),
   ("If / else", """An if by itself handles only the true case. **Else** gives a backup plan for exactly the opposite case. In `if (ballsPresent()) { takeBall(); } else { putBall(); }`, Karel takes a ball if there is one, otherwise it drops one. **Exactly one** of the two blocks runs every time, never both and never neither.

The else block never has a condition of its own. It automatically means "in every other case." It must come right after the if block's closing brace.

| Just if | If / else |
| `if (frontIsClear()) { move(); } turnLeft();` Move only if clear, and always turn | `if (frontIsClear()) { move(); } else { turnLeft(); }` Move OR turn, never both |

If you want two separate checks that could both run, use two separate if statements instead."""),
  ],
  [KW("Pick up balls on the way", world(8, 3, 1, 1, "E", [[1, 1, 1], [3, 1, 1], [4, 1, 1], [7, 1, 1]]), "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}", cap="Karel walks 5 squares and takes a ball from each corner that has one."),
   KW("After the program", world(8, 3, 1, 1, "E", [[1, 1, 1], [3, 1, 1], [4, 1, 1], [7, 1, 1]]), "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}", cap="The balls on avenues 1, 3 and 4 are gone. The ball on avenue 7 is untouched because Karel stopped on avenue 6.", end=True)],
  [KT("If without else", "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n}", world(6, 3, 1, 1, "E", [[2, 1, 1], [3, 1, 1]]), cap="On corners without a ball the takeBall() line is skipped and Karel just moves."),
   KT("If with else flips every corner", "function main() {\n  for (var i = 0; i < 4; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}", world(6, 3, 1, 1, "E", [[2, 1, 1], [3, 1, 1]]), cap="A corner with a ball ends up empty, and an empty corner ends up with a ball.")],
  [("Writing an if with no parentheses around the condition", "`if frontIsClear() {` is a syntax error.", "Write `if (frontIsClear()) {`."),
   ("Mixing up frontIsClear() and frontIsBlocked()", "Karel does the opposite of what you meant.", "They are opposites: read the condition aloud."),
   ("Expecting the if to run every time", "A false condition skips the block entirely.", "It is skipped, not delayed."),
   ("Putting a condition on else", "`else (ballsPresent()) {` is an error.", "Just write `else {`."),
   ("Two separate ifs when you wanted either/or", "Both blocks can run, and the second can undo the first.", "Use if / else for exactly one of two paths.")],
  [], QS(9), title="If and If/Else Statements", kick="Give Karel a way to look at the world and choose what to do.",
  site="<b>Notes:</b> If Statements and Conditionals, If/Else Statements &nbsp;·&nbsp; <b>Walkthrough:</b> 2.11 &nbsp;·&nbsp; <b>Assignment:</b> Dirty Square or Clean Square? &nbsp;·&nbsp; <b>Interactive:</b> If / Else: The Light Switch &nbsp;·&nbsp; <b>Quiz game:</b> 2.11", noonline=True)

# =============================================================================== 2.13
C213 = L("2.13", "Repeat until a condition changes with a while loop, choose between for and while, and avoid infinite loops and the last-corner mistake.",
  [("while loop", "repeats as long as its condition stays true"), ("infinite loop", "a loop whose condition never becomes false"), ("last corner", "the corner Karel stands on when the front becomes blocked"), ("loop test", "the condition checked before each pass")],
  [("When you do not know how many", """A for loop needs an exact count. But what if Karel should walk until it hits a wall, and you do not know how many squares that is? That is what a **while loop** is for.

`while (frontIsClear()) { move(); }` reads "while the front is clear, keep moving." Karel checks the condition, runs the body if it is true, and checks again, over and over, until the condition becomes false."""),
   ("For loop or while loop?", """| | for loop | while loop |
| Use it when | You know the exact number of repeats | You are repeating until something happens |
| Stops when | The counter reaches its limit | The condition becomes false |
| Karel example | "Move 4 times" | "Move until you hit a wall" |

**Rule of thumb:** if you can count exactly how many times before you run the program, use a for loop. If it depends on what Karel actually finds, use a while loop."""),
   ("Picking up every ball", """Walk forward, taking every ball until the wall: `while (frontIsClear()) { if (ballsPresent()) { takeBall(); } move(); }`. It works on a street of 3 squares or 30.

**The last-corner mistake.** The loop stops as soon as the front is blocked, and that happens while Karel is standing on the last corner. That corner has not been checked yet. Add the same check once after the loop, or a ball on the last corner is left behind."""),
   ("The danger: infinite loops", """If a while loop's condition never becomes false, the loop never stops and the program hangs. This is an **infinite loop**, and it is the most common while-loop bug. `while (frontIsClear()) { putBall(); }` never moves, so the front stays clear forever.

| Fix | What to do |
| Change the condition from inside | Every while loop needs something inside that eventually makes the condition false, like moving toward a wall |
| Trace by hand first | Walk through the first few passes on paper. If you cannot see how it stops, it probably will not |"""),
  ],
  [KW("Walk to the wall", world(6, 3), "function main() {\n  while (frontIsClear()) {\n    move();\n  }\n}", cap="The same program works on any street length."),
   KW("Walk to the wall, a longer street", world(9, 3), "function main() {\n  while (frontIsClear()) {\n    move();\n  }\n}", cap="Nine avenues wide: the loop simply runs more times.")],
  [KT("While loop to the wall", "function main() {\n  while (frontIsClear()) {\n    move();\n  }\n}", world(5, 3), cap="Four moves, then the front is blocked and the loop ends on avenue 5."),
   KT("Pick up along the way", "function main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    }\n    move();\n  }\n  if (ballsPresent()) {\n    takeBall();\n  }\n}", world(6, 3, 1, 1, "E", [[2, 1, 1], [6, 1, 1]]), cap="The final if takes the ball on the last corner, which the loop never checked."),
   KT("An infinite loop", "function main() {\n  while (frontIsClear()) {\n    putBall();\n  }\n}", world(5, 3), cap="Karel never moves, so the front stays clear. The balls pile up until the lab stops the program.", expect_error=True)],
  [("A while loop that never changes its condition", "The program never stops.", "Put something inside that makes the condition false, like move();."),
   ("Forgetting the last corner", "A ball or an action on the last corner is skipped.", "Repeat the check once after the loop."),
   ("Using a for loop when the length is unknown", "It crashes or stops short on other streets.", "Use while with frontIsClear()."),
   ("Mixing up frontIsClear() and frontIsBlocked()", "The loop stops immediately or never.", "while (frontIsClear()) means keep going while there is room."),
   ("Not tracing the first few passes", "Bugs hide until the program runs forever.", "Trace by hand on paper first.")],
  [], QS(10), title="While Loops", kick="Repeat until something happens, even when you do not know how many times.",
  site="<b>Notes:</b> While Loops &nbsp;·&nbsp; <b>Walkthrough:</b> 2.13 &nbsp;·&nbsp; <b>Assignment:</b> Any Street, Any Length &nbsp;·&nbsp; <b>Interactive:</b> While Loops: Run to the Wall &nbsp;·&nbsp; <b>Quiz game:</b> 2.13", noonline=True)

# =============================================================================== 2.14
C214 = L("2.14", "Debug a Karel program with a repeatable process: say what should happen, say what does happen, find the line, change one thing.",
  [("bug", "when a program does something different from what you wanted"), ("crash", "an error that stops the program with a message"), ("wrong result", "the program finishes, but Karel ends up in the wrong place"), ("trace", "following the code by hand, line by line"), ("debugging", "finding and fixing bugs")],
  [("The debugging process", """A **bug** is when your program does something different from what you wanted. Debugging is not luck or guessing. It is a repeatable process:

| Step | What you do |
| 1 | Say what SHOULD happen. Be specific: "Karel should end up facing North on the corner with the ball" |
| 2 | Say what ACTUALLY happens. Run it and watch where it stops matching |
| 3 | Find the exact line. Compare your plan to your code, line by line, from where it first went wrong |
| 4 | Change ONE thing. Then run it again |

!warn: The number-one beginner mistake is randomly changing code and re-running it, hoping something works. If you change three things at once you will not know which one fixed it, and you may fix one bug while creating another."""),
   ("Two kinds of bugs", """| Kind | What it looks like | How to find it |
| Crash | Karel runs into a wall or takes a ball that is not there. The program stops and usually tells you which line | Read the message: it tells you where to look |
| Wrong result, no crash | The program finishes but Karel is in the wrong place or the balls are in the wrong pattern | Nothing points to the line, so trace your own logic |"""),
   ("Techniques that help", """| Technique | How |
| Run it one function at a time | If main() calls several functions, comment out or remove one call and test the rest, to narrow down the buggy one |
| Trace it on paper first | Walk through the code by hand and predict what Karel does at each step, then compare with what happens |
| Check braces, parentheses and semicolons | A huge number of bugs are a missing `{`, `}` or `;`. Count them before blaming the logic |
| Re-read the world | A lot of "bugs" are a misread map: a miscounted wall or the wrong starting direction |"""),
   ("Famous bugs in this unit", """| Bug | Cause | Fix |
| Karel crashes at the end of a for loop | `i <= 4` ran 5 times | Use `i < 4` |
| Karel faces the wrong way after turnRight() | Only two `turnLeft();` in the function | A right turn needs three |
| The program never ends | A while loop that never moves | Add `move();` inside |
| A ball is left on the last corner | The while loop stops before checking it | Check once more after the loop |"""),
  ],
  [KW("What should happen", world(5, 3), "function main() {\n  for (var i = 0; i < 4; i++) {\n    move();\n  }\n  putBall();\n}", cap="Goal: Karel moves four squares and drops a ball on avenue 5.")],
  [KT("The buggy version crashes", "function main() {\n  for (var i = 0; i <= 4; i++) {\n    move();\n  }\n  putBall();\n}", world(5, 3), cap="Step 2: what actually happens? The fifth move hits the wall. Step 3: the line is the for loop. Step 4: change <= to <.", expect_error=True),
   KT("The fixed version", "function main() {\n  for (var i = 0; i < 4; i++) {\n    move();\n  }\n  putBall();\n}", world(5, 3), cap="One change fixed it, and the program works."),
   KT("Wrong result with no crash", "function turnRight() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  turnRight();\n  move();\n}", world(5, 4, 1, 3), cap="Karel turned around instead of right, so it walked back West. Nothing crashed, which makes it harder to spot.")],
  [("Changing several things at once", "You cannot tell which change fixed it.", "Change one thing, then run again."),
   ("Re-running without a prediction", "You do not know what you are checking.", "Say what should happen first."),
   ("Assuming the logic is wrong when it is a brace", "You rewrite correct code.", "Count braces, parentheses and semicolons first."),
   ("Trusting your picture of the world", "A misread wall or direction looks like a bug.", "Re-read the world before changing code."),
   ("Ignoring the error message", "It names the line.", "Read it: it tells you where to look.")],
  [], QS(11), title="Debugging Strategies", kick="A repeatable process: should, actually, the line, one change.",
  site="<b>Notes:</b> Debugging Strategies &nbsp;·&nbsp; <b>Walkthrough:</b> 2.14 &nbsp;·&nbsp; <b>Assignment:</b> Bug Hunt Before the Premiere &nbsp;·&nbsp; <b>Interactive:</b> Debugging: Find the Bug &nbsp;·&nbsp; <b>Quiz game:</b> 2.14", noonline=True)

# =============================================================================== 2.15
C215 = L("2.15", "Indent Karel code consistently so humans can read it: one more level after every opening brace, closing braces lined up with the line that opened them.",
  [("indentation", "spaces at the start of a line that show how deeply it is nested"), ("nesting level", "how many blocks deep a line is"), ("curly brace", "the { } that tell Karel which commands belong together"), ("consistent", "the same rule on every line")],
  [("Indentation is for humans", """In this version of Karel the curly braces `{ }` decide which commands belong to which function or loop, not the spacing. You could write everything against the left edge and it would still run. So why indent? Because "it still runs" is not the same as "it is readable." A wall of unindented code is nearly impossible for a human to follow, even though the computer does not care."""),
   ("Same code, two ways", """Both versions below do exactly the same thing, but in the properly indented one you can tell at a glance what is inside the loop, what is inside the if, and where each block ends, just from the shape of the code."""),
   ("The rule", """Every time you open a curly brace `{`, indent everything inside it **one more step** than the line that opened it. When you close that brace `}`, the closing brace lines back up with the line that opened it. In this course one step is **2 spaces** (4 also works if you use it everywhere).

| Nesting level | What is typically there |
| 0 (no indent) | `function main() {` and its closing `}` |
| 1 (indented once) | Commands directly inside main, like a for loop's first line |
| 2 (indented twice) | Commands inside that for loop, like an if's first line |
| 3 (indented three times) | Commands inside that if |

**Quick check:** if you cannot tell which closing `}` belongs to which opening `{` just by looking at the indentation, it is not consistent yet."""),
   ("What about else?", """A line like `} else {` closes one block and opens another. It lines up with the `if` that it belongs to, and the lines inside each block are one level deeper."""),
  ],
  [A("Properly indented", "function main() {\n  for (var i = 0; i < 5; i++) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n}", [(0, "function", "Level 0: main and its closing brace."), (1, "for", "Level 1: directly inside main."), (2, "if", "Level 2: inside the for loop."), (3, "takeBall", "Level 3: inside the if."), (4, "} else {", "Lines up with the if that opened it.")], cap="Two spaces for each level.", check=False)],
  [KT("The indented program runs the same", "function main() {\n  for (var i = 0; i < 3; i++) {\n    move();\n    putBall();\n  }\n}", world(6, 3), cap="Indentation does not change what Karel does. It only changes how easy the code is to read."),
   KT("Unindented, still the same", "function main() {\nfor (var i = 0; i < 3; i++) {\nmove();\nputBall();\n}\n}", world(6, 3), cap="Exactly the same trace. The braces decide the structure, not the spaces.")],
  [("Indenting inconsistently", "You cannot tell which brace closes what.", "Use the same step (2 spaces) everywhere."),
   ("Mixing tabs and spaces", "Lines look aligned in one editor and not in another.", "Use spaces."),
   ("Closing brace at the wrong level", "It does not line up with the line that opened the block.", "Line up } with its opening line."),
   ("Thinking indentation changes how Karel runs", "It does not. Braces do.", "Indent for the reader anyway."),
   ("Indenting the else block as a separate level", "`} else {` is not a new level.", "Line it up with the if.")],
  [], QS(12), title="How to Indent Your Code", kick="Spacing is for people: show the shape of your code.",
  site="<b>Notes:</b> How to Indent Your Code &nbsp;·&nbsp; <b>Walkthrough:</b> 2.15 &nbsp;·&nbsp; <b>Assignment:</b> Style Guide Enforcement &nbsp;·&nbsp; <b>Interactive:</b> Indent Your Code &nbsp;·&nbsp; <b>Quiz game:</b> 2.15", noonline=True)

# =============================================================================== 2.16
C216 = L("2.16", "Combine functions, for loops, while loops and if/else in one program, and choose the right tool for each part of a problem.",
  [("control structure", "a way to control what runs: functions, loops and conditions"), ("combine", "use several structures together in one program"), ("hurdle", "a wall one square high that Karel goes up, over and down"), ("review", "putting earlier ideas together")],
  [("The goal in plain English", """This lesson is a review: one real program that uses everything from the unit. The goal: Karel starts at one end of a street of unknown length. Walk forward, and for every corner, including the last: if there is a ball, pick it up; if there is not, leave one. When Karel hits the wall at the end, turn around and stop.

Notice the goal is written in plain English first, before any code. That is the top-down design habit from lesson 2.6."""),
   ("Breaking it into pieces", """| Plain English step | Control structure |
| Keep going until the wall | A while loop checking `frontIsClear()` |
| At each corner, check for a ball | An if / else checking `ballsPresent()` |
| Turn around at the end | Your own `turnAround()` function (or Super Karel's) |

The **while loop controls how long** this repeats. The **if/else controls which action** happens each time. They solve two different problems and work together. The loop stops before the last corner is checked, so the if/else appears once more after the loop."""),
   ("Every control structure in this unit", """| Structure | Use it to |
| A function | Give a group of commands a reusable name (and `main()` is a function) |
| A for loop | Repeat a fixed, known number of times |
| An if / else | Choose between two paths based on a condition |
| A while loop | Repeat until a condition becomes false, when the number of times is not known |

Nearly every real program combines several of these."""),
   ("Hurdles: a classic combination", """A hurdle is a wall one square high. Karel goes up, over and down, and the hurdles can be anywhere. Write `jumpHurdle()` once (turn left, move, turn right, move, turn right, move, turn left). Then loop once for every square to cross: if the front is clear move, else jump the hurdle. Each loop pass advances one square either way, so the loop runs one time fewer than the width of the world."""),
  ],
  [KW("Random hurdles", world(8, 4, 1, 1, "E", [], [[2, 1, "E"], [5, 1, "E"]]), JH + "\nfunction main() {\n  for (var i = 0; i < 7; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      jumpHurdle();\n    }\n  }\n}", cap="The thick lines are hurdles. The same program works wherever they are."),
   KW("After the hurdles", world(8, 4, 1, 1, "E", [], [[2, 1, "E"], [5, 1, "E"]]), JH + "\nfunction main() {\n  for (var i = 0; i < 7; i++) {\n    if (frontIsClear()) {\n      move();\n    } else {\n      jumpHurdle();\n    }\n  }\n}", cap="Karel finished on avenue 8, street 1.", end=True)],
  [KT("The full program on a short street", "function turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  while (frontIsClear()) {\n    if (ballsPresent()) {\n      takeBall();\n    } else {\n      putBall();\n    }\n    move();\n  }\n  if (ballsPresent()) {\n    takeBall();\n  } else {\n    putBall();\n  }\n  turnAround();\n}", world(4, 3, 1, 1, "E", [[2, 1, 1]]), cap="Every corner is flipped, including the last, and Karel turns around to face West."),
   KT("A hurdle jump", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction jumpHurdle() {\n  turnLeft();\n  move();\n  turnRight();\n  move();\n  turnRight();\n  move();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  jumpHurdle();\n}", world(4, 3, 1, 1, "E", [], [[2, 1, "E"]]), cap="Karel moves one square, then jumps the hurdle: up, over and down, ending facing East again.")],
  [("Using a for loop when the length is unknown", "It crashes or stops short on other streets.", "Use while when the count depends on the world."),
   ("Forgetting the last corner after a while loop", "The loop ends before that corner is checked.", "Repeat the if / else once after the loop."),
   ("Putting everything in main()", "main() becomes a long, unreadable list.", "Use helper functions like jumpHurdle()."),
   ("Choosing the tool by habit", "A for loop where while fits, or the reverse, causes bugs.", "Ask: do I know how many times, or does it depend on what Karel finds?"),
   ("Mixing up which structure controls what", "You put the take-or-put decision in the loop condition.", "The loop controls how long; the if/else controls which action.")],
  [], QS(13), title="Control Structures", kick="Functions, loops and conditions working together on problems you have not seen.",
  site="<b>Notes:</b> Control Structures Example &nbsp;·&nbsp; <b>Walkthrough:</b> 2.16 &nbsp;·&nbsp; <b>Assignment:</b> The Final Exam &nbsp;·&nbsp; <b>Interactive:</b> Control Structures: The Sweeper &nbsp;·&nbsp; <b>Quiz game:</b> 2.16", noonline=True)
