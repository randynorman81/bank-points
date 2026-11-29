from ist_lib import *
from units.ist02_lib import *
from units.ist02_q import QS
import gl as _gl

W1 = world(6, 4)
# =============================================================================== 2.1
C21 = L("2.1", "Read Karel's world, use the four starter commands in the right order, and trace a program square by square.",
  [("Karel", "a robot that lives on a grid and does exactly what the program says, in order"), ("street", "a row of the grid; street 1 is the bottom row"), ("avenue", "a column of the grid; avenue 1 is the left column"), ("corner", "one square of the grid, named by its avenue and street"),
   ("command", "one instruction for Karel, like move();"), ("program", "a list of commands that run in order, top to bottom"), ("ball", "a tennis ball Karel can drop or pick up on a corner"), ("call", "to run a command by writing its name followed by ( )"), ("crash", "an error that stops the program, like running into a wall")],
  [("Karel's world", """Karel is a robot that lives on a grid of **streets** and **avenues**, like city blocks seen from above. **Streets** run left to right and are numbered from the bottom. **Avenues** run up and down and are numbered from the left. A square is called a **corner**, and it is named by its avenue and street: avenue 3, street 2 is three across and two up.

Karel always faces one of four directions: **North** (up), **East** (right), **South** (down) or **West** (left). Karel starts every program in a particular corner facing a particular way, unless the picture shows otherwise. The world can also hold **walls**, which Karel cannot walk through, and **balls** (tennis balls) that Karel can pick up and put down.

Karel was invented in the late 1970s by Richard Pattis at Stanford University and named after Karel Capek, the Czech author whose play *R.U.R.* brought the word "robot" to the world. Karel is simple on purpose: you can learn to think like a programmer without fighting a complicated language.

!key: Karel has no common sense. It cannot guess what you meant. It does exactly what the commands say, in exactly the order you wrote them, and nothing else."""),
   ("The four starter commands", """Every Karel program you write is built from these four commands.

| Command | What it does |
| `move();` | Moves Karel forward one square in the direction it is facing |
| `turnLeft();` | Turns Karel 90 degrees to the left without moving |
| `putBall();` | Drops a ball on the corner Karel is standing on |
| `takeBall();` | Picks up a ball from the corner Karel is standing on |

Two details every command has. It ends with a **semicolon** `;`, which is how Karel knows where one instruction ends and the next begins. And it has **parentheses** `()` after the name. The parentheses are what run the command, which is called **calling** it. The name by itself, like `move`, is just a name, the way saying "jump" out loud does not make you jump. Nothing goes inside the parentheses for these four commands, because "one square forward" is the whole instruction.

Commands are case-sensitive: `turnLeft();` works and `turnleft();` or `TurnLeft();` do not. Karel has no `turnRight();` yet. Lesson 2.3 shows why, and how you fix that."""),
   ("Your first program", """A program is a list of commands. Karel runs them from the top, one at a time, in order. Read it out loud like directions: *walk forward two squares, turn left, walk forward one more square, drop a ball.*

!ex: `move(); move(); turnLeft(); move(); putBall();`

Because Karel runs each line exactly in order, **the order is part of the answer.** `move(); turnLeft(); move();` walks forward, turns, then walks again in the new direction. `turnLeft(); move(); move();` turns first and then walks twice. They use the same three commands and put Karel on different corners."""),
   ("Reading a world before you type", """Before writing a single command, read the picture:

1. **Where is Karel?** Find the starting corner and which way the triangle points.
2. **What is in the way?** Thick lines are walls. `move();` into a wall is a crash.
3. **Where are the balls?** Note which corners hold balls and how many.
4. **What should the world look like at the end?**

Then trace the path with your finger or a pencil and count exactly how many moves and turns it takes. Then type it. Planning the steps before typing is a habit you will use all year.

!tip: Two `turnLeft();` calls in a row turn Karel a full 180 degrees: facing the exact opposite direction. You will use this pattern constantly."""),
   ("Crashes and testing", """Two things crash a Karel program and stop it with an error:

| Mistake | What happens |
| `move();` when a wall is directly in front of Karel | Karel runs into the wall and the program stops |
| `takeBall();` on a corner with no ball | There is nothing to take, and the program stops |

Both errors name the line that caused them. Read the message, because it tells you exactly where to look.

Karel also remembers nothing on its own. It does not know it has already visited a corner. If your plan depends on remembering something, the program has to do it.

!key: Test a few lines at a time. Finding out that line 3 was wrong is much easier than finding out something went wrong somewhere in 20 lines."""),
  ],
  [KW("The first program on a 6 by 4 world", W1, "move();\nmove();\nturnLeft();\nmove();\nputBall();", cap="The dashed pink line is Karel's path: two squares East, a left turn, one square North. Then Karel drops a ball."),
   KW("After the first program", W1, "move();\nmove();\nturnLeft();\nmove();\nputBall();", cap="Karel finished at avenue 3, street 2, now facing North, with one ball on that corner.", end=True)],
  [KT("The first program, line by line", "move();\nmove();\nturnLeft();\nmove();\nputBall();", W1, cap="Each row is one command. Karel ends at avenue 3, street 2, facing North, standing on one ball."),
   KT("Same commands, different order", "turnLeft();\nmove();\nmove();\nmove();", W1, cap="Turn first and Karel walks North instead of East. Order changes the result."),
   KT("A longer program (from the notes)", "move();\nmove();\nmove();\nturnLeft();\nmove();\nputBall();\nmove();\nturnLeft();\nturnLeft();\nmove();\ntakeBall();", world(6, 5), cap="Forward 3, turn left, forward 1, drop a ball, forward 1 more, turn around, forward 1 back onto the ball, pick it up. Karel ends on avenue 4, street 2, facing South, with no ball."),
   KT("A crash", "move();\nmove();\nmove();", world(2, 3), cap="The world is only two avenues wide. The second move() runs into the east wall.", expect_error=True)],
  [("Writing `move` without the parentheses", "The command does not run, so Karel does not move on that line.", "Always write `move();` with the parentheses and the semicolon."),
   ("Forgetting the semicolon", "Karel cannot tell where one instruction ends.", "End every command with `;`."),
   ("Miscounting squares", "One move too few or too many puts Karel on the wrong corner.", "Count the corners on the picture before typing."),
   ("Losing track of which way Karel faces", "A move goes the wrong way.", "Re-check the picture, or count your turns on your fingers."),
   ("Taking a ball that is not there", "The program crashes.", "Look at the world: only call `takeBall();` on a corner that has one."),
   ("Writing the whole program before testing any of it", "You do not know which line was wrong.", "Run a few lines at a time.")],
  [], QS(1), title="Intro to Karel", kick="A robot on a grid that does exactly what you tell it, in exactly the order you tell it.",
  site="<b>Notes:</b> Meet Karel, Intro to Karel and More Basic Karel &nbsp;·&nbsp; <b>Walkthrough:</b> 2.1 &nbsp;·&nbsp; <b>Assignment:</b> Prime Day Countdown &nbsp;·&nbsp; <b>Interactive:</b> Meet Karel: The Ball Move &nbsp;·&nbsp; <b>Quiz game:</b> 2.1", noonline=True)

# =============================================================================== 2.3
C23 = L("2.3", "Explain why Karel cannot turn right, and turn right, turn around, and face the same way using only turnLeft().",
  [("turnLeft()", "the only turning command regular Karel has"), ("quarter-turn", "a turn of 90 degrees"), ("turn around", "face the opposite direction: two left turns"), ("clockwise", "the direction a clock's hands move, which is a right turn")],
  [("There is no turnRight()", """Karel only knows `turnLeft();`. There is no built-in `turnRight();`. This is on purpose: it sets up the biggest idea of the unit, building your own commands.

The trick is that **three left turns end up facing the same way as one right turn**. Picture a clock face: three quarter-turns counter-clockwise land in the same place as one quarter-turn clockwise.

!ex: `turnLeft(); turnLeft(); turnLeft(); // three lefts = one right`"""),
   ("How many turnLeft() calls?", """| What you want | turnLeft() calls | Why |
| Turn right | 3 | Three quarter-turns left equal one quarter-turn right |
| Turn around (face backward) | 2 | Two quarter-turns make a half-turn |
| Keep facing the same way | 4 (or 0) | Four quarter-turns make a full circle |

Try it standing up: turn left three times in a row and notice you end up facing right. Your body is doing exactly what Karel does."""),
   ("Facing each direction", """Starting from East, every turnLeft() moves Karel one step around this circle: **East, North, West, South, East, ...**

| Karel starts facing | After 1 left | After 2 lefts | After 3 lefts |
| East | North | West | South |
| North | West | South | East |
| West | South | East | North |
| South | East | North | West |

If Karel ends up facing the wrong way, count backward from where it should be facing. It is almost always a miscounted `turnLeft();`."""),
   ("Why does CodeHS do this on purpose?", """Typing three `turnLeft();` calls every time you need a right turn gets old fast, and it is easy to lose count. In the next lesson you wrap those three lines in your own new command, `turnRight();`, that you define once and then use as if it had been built in all along. That is your first taste of **functions**: giving a group of steps a name so you never repeat them."""),
  ],
  [KW("Turning right the long way", world(5, 4, 1, 3), "move();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();", cap="Karel walks East, turns right with three left turns, and walks South."),
   KW("After the right turn", world(5, 4, 1, 3), "move();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();", cap="Karel finished at avenue 3, street 1, facing South.", end=True)],
  [KT("Three lefts make a right", "move();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();", world(5, 4, 1, 3), cap="The facing column goes East, North, West, South. The three turns together are one right turn."),
   KT("Two lefts is a U-turn", "move();\nmove();\nmove();\nturnLeft();\nturnLeft();\nmove();\nmove();\nmove();", world(5, 3), cap="Karel walks to avenue 4, turns around, and walks back to avenue 1, now facing West."),
   KT("Walk a rectangle clockwise", "move();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();\nmove();\nturnLeft();\nturnLeft();\nturnLeft();", world(5, 4, 1, 3), cap="Four right turns and four sides bring Karel back to the start, facing East again."),
   KT("Four lefts do nothing", "turnLeft();\nturnLeft();\nturnLeft();\nturnLeft();\nmove();", W1, cap="A full circle: Karel ends up facing East again and moves East.")],
  [("Writing two `turnLeft();` calls for a right turn", "Two lefts turn Karel around, not right.", "A right turn needs three."),
   ("Losing count in a long program", "Karel ends up facing the wrong way.", "Count backward from where Karel should face; it is almost always a miscounted turn."),
   ("Typing `turnRight();` in regular Karel", "There is no such command yet, so the program reports an error.", "Use three turnLeft(); calls now, and define turnRight() in lesson 2.4.")],
  [], QS(2), title="Karel Can't Turn Right", kick="Three lefts make a right, and that clever trick is about to turn into your first function.",
  site="<b>Notes:</b> Karel Can't Turn Right &nbsp;·&nbsp; <b>Walkthrough:</b> 2.3 &nbsp;·&nbsp; <b>Assignment:</b> Demo Tomorrow: Left Turns Only &nbsp;·&nbsp; <b>Interactive:</b> Karel Can't Turn Right &nbsp;·&nbsp; <b>Quiz game:</b> 2.3", noonline=True)

# =============================================================================== 2.4
C24 = L("2.4", "Define your own commands as functions, call them by name, and say why functions make programs shorter, safer and easier to read.",
  [("function", "a named group of commands you define once and can run as many times as you want"), ("define", "write a function: the word function, a name, ( ), and commands inside { }"), ("call", "run a function by writing its name and ( )"), ("curly braces", "the { } that mark where a function's commands start and end"), ("camelCase", "names with no spaces where each new word after the first is capitalized"), ("abstraction", "hiding details behind a name")],
  [("What is a function?", """A **function** is a named group of commands. You **define** it once and can **call** it as many times as you want, just by using its name.

The example below defines a brand new command called `turnRight();`. It does not exist in Karel by default, so you build it out of three `turnLeft();` calls. Once it is defined you can use `turnRight();` anywhere in your program and it will always do the same three turns."""),
   ("Defining and calling", """| Idea | What it looks like | What it means |
| Defining | `function turnRight() {` | The word `function` says "I am about to describe a new command." The name comes next |
| The body | the lines between `{` and `}` | Everything between the curly braces is what the command does |
| Calling | `turnRight();` | Using the name with `()` runs the whole body |

Function names use **camelCase**: no spaces, no underscores, and each new word capitalized after the first: `turnRight`, not `turn_right` or `TurnRight`. Stick to this every time you name your own function."""),
   ("Why bother with functions?", """| Reason | What it means |
| Less typing | Write the three `turnLeft();` calls once and use `turnRight();` a hundred times |
| Fewer mistakes | If `turnRight();` has a bug you fix it in exactly one place, not everywhere you copy and pasted |
| Easier to read | `turnRight();` reads like plain English. Three raw turnLeft calls make a reader stop and work out what they add up to |

A function is like a nickname for a routine. "Get ready for school" secretly means brush teeth, get dressed, eat breakfast, grab backpack. You do not re-explain the four steps every morning."""),
   ("Two functions together", """You can define as many functions as you like and call them from each other and from your program. `turnAround();` is two left turns. A program that goes around a corner and comes back can use both.

!tip: A function can be called as many times as you want, but it only exists once. If `turnRight();` is wrong, fixing the one definition fixes every call."""),
  ],
  [A("Define turnRight once", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}", [(0, "function", "The word function says a new command is coming."), (0, "turnRight", "The name, in camelCase."), (1, "turnLeft", "The commands in the body."), (4, "}", "The closing brace ends the function.")], cap="Defining a function does not run it. Calling it does.", check=False)],
  [KT("Calling turnRight twice", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  turnRight();\n  move();\n  turnRight();\n  move();\n}", world(5, 5, 1, 4), cap="Each turnRight() call runs three turnLeft() lines, and the trace shows the same lines again each time."),
   KT("A turnAround function", "function turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  move();\n  turnAround();\n  move();\n}", world(5, 3), cap="Karel goes forward two, turns around, and comes back one."),
   KT("Both functions", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction turnAround() {\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  move();\n  takeBall();\n  turnRight();\n  move();\n  putBall();\n  turnAround();\n  move();\n}", world(5, 4, 1, 3, "E", [[3, 3, 1]]), cap="Karel takes the ball, goes around a corner, drops it, turns back and moves once.")],
  [("Forgetting the parentheses when calling", "`turnRight;` does not run the command.", "Always write `turnRight();`."),
   ("Writing commands outside any function", "Loose commands are reported as errors.", "Put every command inside main() or a function main() calls."),
   ("Forgetting a curly brace", "The program reports a problem that looks like it is on the wrong line.", "Count your braces: every { needs a matching }."),
   ("Using a different name when calling", "`turnright();` is not the same as `turnRight();`.", "Names are case-sensitive; copy the name exactly."),
   ("Defining a function but never calling it", "Nothing happens.", "Call the function from main().")],
  [], QS(3), title="Functions in Karel", kick="A name for a group of steps: write them once, use them anywhere.",
  site="<b>Notes:</b> Functions in Karel &nbsp;·&nbsp; <b>Walkthrough:</b> 2.4 &nbsp;·&nbsp; <b>Assignment:</b> Friday Rush: Build Two New Commands &nbsp;·&nbsp; <b>Interactive:</b> Teach Karel a New Word &nbsp;·&nbsp; <b>Quiz game:</b> 2.4", noonline=True)

# =============================================================================== 2.5
C25 = L("2.5", "Say what main() is, put a program's steps in the right functions, and fix a command that is outside every function.",
  [("main()", "the function where every program starts"), ("start button", "what main() acts like for your program"), ("loose command", "a command written outside every function"), ("call chain", "main calls a function, which can call another function")],
  [("main() is the start button", """Once you write your own functions, every program needs one special function that Karel always runs first: **main()**. Think of it as the start button. No matter how many other functions you wrote, Karel only begins by running what is inside `main()`.

In the example below, `turnRight()` is defined above `main()`, but it only runs when `main()` calls it. The file is read top to bottom to learn what functions exist, but nothing happens until the program reaches main."""),
   ("Everything lives in a function", """!warn: **Rule to remember:** if a command is not inside a function that `main()` eventually calls, it is not part of your program's steps, and a loose command outside every function is reported as an error.

| Where the command is | What happens |
| Inside `main()` | It runs when the program starts |
| Inside a function that main() calls | It runs when main() reaches that call |
| Inside a function nobody calls | It never runs |
| Outside every function | An error is reported |"""),
   ("Reading and writing main()", """When a program is planned well, `main()` is short and reads almost like English: *go to the first tower, build it, move on, build the next.* All the details live in the helper functions above it. That is the whole idea of the next lesson, top-down design."""),
  ],
  [A("A program that starts at main", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  turnRight();\n  move();\n  putBall();\n}", [(6, "main", "Karel starts here."), (7, "move", "First step."), (8, "turnRight", "Calls the function above, which runs its three lines."), (10, "putBall", "The last step.")], cap="Karel begins at main(), not at the first line of the file.", check=False)],
  [KT("main calls turnRight", "function turnRight() {\n  turnLeft();\n  turnLeft();\n  turnLeft();\n}\n\nfunction main() {\n  move();\n  turnRight();\n  move();\n  putBall();\n}", world(4, 4, 1, 3), cap="The first command to run is the one inside main, then the three lines of turnRight run when it is called."),
   KT("A loose command", "function main() {\n  move();\n}\n\nmove();", world(4, 3), cap="The loose move() outside main() is reported as an error.", options=None, expect_error=True)],
  [("Writing a command outside every function", "It is reported as an error.", "Move it inside main() or a function main() calls."),
   ("Defining main twice, or not at all", "Karel does not know where to start.", "Write exactly one `function main() { ... }`."),
   ("Defining a helper but never calling it from main", "The helper never runs.", "Call it from main()."),
   ("Putting main() at the very top and helpers below", "This still works, but it is easier to read with the helpers first.", "Define helpers above main, the way the notes show.")],
  [], QS(4), title="The Main Function", kick="Every program starts at main(), and only what main() calls ever runs.",
  site="<b>Notes:</b> Functions in Karel (the main function) &nbsp;·&nbsp; <b>Walkthrough:</b> 2.5 &nbsp;·&nbsp; <b>Assignment:</b> The Hub Is Waiting: main() First &nbsp;·&nbsp; <b>Interactive:</b> The Main Function: The Boss &nbsp;·&nbsp; <b>Quiz game:</b> 2.5", noonline=True)
