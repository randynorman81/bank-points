/* Every fact on apcsp/midterm-study-guide.html, used by all the review games and the teacher dashboard.
   One row: [group, term, meaning, real-world example or analogy]. Wrong choices come from the same group,
   so each group needs at least 4 rows. Add new rows at the END of a lesson: the id is lesson + position. */
(function () {
"use strict";
var LESSONS = [
["1.1","Karel's world and commands",[
 ["karel","Street","A row in Karel's grid","The east-west rows of seats in a theater"],
 ["karel","Avenue","A column in Karel's grid","The aisles that run front to back in a store, counted left to right"],
 ["karel","move()","Moves Karel forward one corner","Taking exactly one step ahead on a board game"],
 ["karel","turn_left()","Turns Karel 90° counterclockwise","A soldier doing a left face"],
 ["karel","put_ball()","Puts down one ball on the current corner","Leaving one marker where you are standing"],
 ["karel","take_ball()","Picks up one ball from the current corner","Grabbing one egg during an egg hunt"],
 ["karel","turn_right()","A Super Karel command; basic Karel does it with turn_left() three times","Turning right by spinning left three quarter turns"],
 ["karel","turn_around()","A Super Karel command that makes Karel face the opposite direction","Making an about-face to head back the way you came"],
 ["karel","front_is_clear()","True if there is no wall in front of Karel","Looking ahead to see that the hallway is open before walking"],
 ["karel","ball_present()","True if there is a ball on Karel's corner","Checking whether there is a coin under your feet"],
 ["karel","no_ball_present()","True if there is no ball on Karel's corner","Noticing the parking space you are in front of is empty"],
 ["karel","Moving into a wall (Karel)","The program stops with an error","Walking face first into a closed door and ending the game"],
 ["robot","MOVE_FORWARD()","The AP robot moves one square ahead","A game piece advancing one space the way it faces"],
 ["robot","ROTATE_LEFT()","The AP robot turns 90° counterclockwise in place","Turning a steering knob a quarter turn to the left"],
 ["robot","ROTATE_RIGHT()","The AP robot turns 90° clockwise in place","Turning a jar lid a quarter turn the way a clock moves"],
 ["robot","CAN_MOVE(direction)","True if the AP robot has an open square left, right, forward or backward of it","Checking your mirrors before deciding which way you can go"],
 ["robot","AP robot hits a wall or leaves the grid","It stays where it is and the program ends","A toy that bumps the table edge guard and shuts off"]
]],
["1.2","Algorithms and building blocks",[
 ["block","Sequencing","Steps run one after another, in the order written","Putting on socks, then shoes"],
 ["block","Selection","A condition decides which code runs","Taking an umbrella only if it is raining"],
 ["block","Iteration","Steps repeat","Shooting free throws over and over in practice"],
 ["block","Algorithm","A finite set of step-by-step instructions that completes a task","A recipe for making brownies"],
 ["algfact","What every algorithm can be built from","Sequencing, selection and iteration","Three basic kinds of bricks that can build any house"],
 ["algfact","Ways to write an algorithm","Everyday language, pseudocode, a diagram or a programming language","The same directions given as words, a sketched map or a GPS route"],
 ["algfact","Two different algorithms","They can solve the same problem","Two different routes that both get you to school"],
 ["algfact","Algorithms that look alike","They can still give different results","Two nearly identical recipes where swapping two steps ruins the cake"],
 ["algfact","How new algorithms are often built","By combining or changing algorithms that already work","A coach making a new play out of two old ones"]
]],
["1.3","Functions, decomposition and abstraction",[
 ["func","Function (procedure)","A named group of instructions","A dance move with a name that everyone knows"],
 ["func","Defining a function","Describes what it does without running it","Writing a recipe on a card and not cooking yet"],
 ["func","Calling a function","Runs the function's instructions","Actually cooking the recipe"],
 ["func","A function that is never called","Its code never runs","A fire drill plan that sits in a drawer and is never used"],
 ["func","Parameter","The input name in a function definition","The blank labeled \"flavor\" on an order form"],
 ["func","Argument","The value passed in when a function is called","Writing \"vanilla\" in the flavor blank"],
 ["func","A good function name","Describes the action, such as put_three_balls()","A button labeled \"Start Wash\" instead of \"Button 2\""],
 ["func","Decomposition (top-down design)","Breaking a big task into smaller subtasks, each with its own function","Splitting a group project into research, slides and presenting"],
 ["func","Abstraction","Hiding details behind a simple name so you can use it without knowing how it works","Driving a car without knowing how the engine works"],
 ["func","Benefits of procedural abstraction","Less repeated code, easier to read, and the inside can be fixed in one place","Changing a shared slide template once and every slide updates"],
 ["func","Comment","A line starting with # that the computer ignores, written to explain code to people","A sticky note in a textbook margin"]
]],
["1.4","Loops and conditionals",[
 ["loop","for loop","Used when you know how many times to repeat","Doing exactly 10 push-ups"],
 ["loop","while loop","Repeats as long as its condition is True","Stirring while the sauce is still lumpy"],
 ["loop","REPEAT n TIMES","AP pseudocode that runs a block a set number of times","\"Rinse 3 times\""],
 ["loop","REPEAT UNTIL","AP pseudocode that repeats until its condition becomes True","Knocking until someone opens the door"],
 ["loop","REPEAT UNTIL when the condition is already True","The body runs zero times","Not filling a gas tank that is already full"],
 ["loop","Infinite loop","A loop where nothing inside ever changes the condition","A song stuck on repeat that no one can turn off"],
 ["loop","if statement","Runs its block only when the condition is True","A door that opens only if your badge is valid"],
 ["loop","if / else","Runs one block when True and the other block when False","Wearing shorts if it is hot, otherwise jeans"]
]],
["1.5","Errors and debugging",[
 ["error","Syntax error","Breaks the language rules, so the program will not run","A sentence so garbled the reader cannot even start, like a missing colon"],
 ["error","Runtime error","The program stops while it is running","A car that starts fine and then stalls on the road"],
 ["error","Logic error","Runs with no message but gives the wrong result","Following directions perfectly to the wrong address"],
 ["error","Overflow error","A number is too big or too small for the computer to store","An old odometer that cannot show any more miles"],
 ["debug","Test case","A chosen input with the result you expect","Weighing a 5 pound bag to see that the scale says 5"],
 ["debug","Hand tracing","Following the code line by line yourself and writing down the values","Walking through a play on paper one move at a time"],
 ["debug","Adding display statements","Showing values while the program runs to see where it goes wrong","Checking your map at each turn to see where you went off route"],
 ["debug","Debugger or visualization","A tool that lets you watch the program run step by step","Slow-motion replay of a play"],
 ["debug","Boundary values","Test inputs right at the edges, such as 59 and 60 for passing","Checking a ride's height rule with someone exactly at the line"],
 ["debug","What to know before running a test","The expected result","Knowing the right answer before you grade a quiz"]
]],
["3.1","Variables and data types",[
 ["var","Variable","A name that holds a value","A labeled jar you can put something in"],
 ["var","Assignment (= or ←)","Works out the right side, then stores it in the name on the left","Adding up your cash, then writing the total in your notebook"],
 ["var","Assigning a variable a new value","The new value replaces the old one","Erasing the score on the board and writing the new one"],
 ["var","Python variable name rules","Letters, numbers and _, no starting number, no spaces, no reserved words","Username rules a website makes you follow"],
 ["var","Case sensitive","Score and score are different names","A password where a capital letter matters"],
 ["var","Data abstraction","A name that stands for a value","Saving a phone number as \"Mom\""],
 ["var","a ← 5, b ← a, a ← 10: what is b?","5, because b kept the value it was given","A photocopy that does not change when the original is edited later"],
 ["var","Swapping two variables","Needs a third, temporary variable","Using an empty cup to switch the drinks in two glasses"],
 ["type","String (str)","Text in quotes, even digits","A jersey number printed as a label, not used for math"],
 ["type","Integer (int)","Whole numbers","The number of students in a room"],
 ["type","Float (float)","Decimal numbers","A price like 4.80"],
 ["type","Boolean (bool)","Only two values: True or False","A light switch"]
]],
["3.3","Input and joining text",[
 ["io","What input() returns","Always a string","A form that records everything you write as text"],
 ["io","int() and float()","Convert text to a number before doing math","Turning the written word on a check into an amount you can add"],
 ["io","Concatenation","Joining strings end to end: \"4\" + \"5\" is \"45\"","Snapping two train cars together"],
 ["io","\"I am \" + 15","A TypeError, because text and a number cannot be added","Trying to plug a round peg into a square hole"],
 ["io","str()","Turns a number into text so it can be joined","Writing a number on a name tag"],
 ["io","Spaces when concatenating","None are added; you type them yourself","Taping two words together with no gap"],
 ["io","f-string","f\"I am {age}\" fills in the value and converts it for you","A form letter that drops your name into the blank"],
 ["io","int(\"abc\")","A runtime error (ValueError)","Asking a vending machine to accept a button as money"],
 ["io","DISPLAY(x) on the AP Exam","Shows the value followed by a space, staying on the same line","Writing words one after another across a page"],
 ["io","Python print()","Starts a new line each time","Putting each item on its own line of a shopping list"],
 ["io","Input","Data sent into a program, such as typing, clicks or sensors","Speaking into a phone's microphone"],
 ["io","Output","What a program sends out","The sound coming out of a speaker"]
]],
["3.5","Indexing, slicing and finding text",[
 ["str","Index in Python","A character's position, starting at 0","A building where the ground floor is numbered 0"],
 ["str","Positions on the AP Exam","They start at 1","Places in a race: first is number 1"],
 ["robotword","len(\"ROBOT\")","5","Counting the letter tiles in the word"],
 ["robotword","\"ROBOT\"[0]","'R'","The first tile in the row"],
 ["robotword","\"ROBOT\"[-1]","'T'","The last person in line"],
 ["robotword","\"ROBOT\"[1:3]","'OB' (start included, stop left out)","Taking pages 1 up to, but not including, 3"],
 ["robotword","\"ROBOT\"[:2]","'RO'","Cutting off just the first two pieces"],
 ["robotword","\"ROBOT\"[2:]","'BOT'","Everything after skipping the first two"],
 ["robotword","\"ROBOT\"[5]","An error, because the last index is 4","Asking for a sixth seat in a five-seat car"],
 ["robotword","\"ROBOT\".find(\"O\")","1, the first place it appears","Pointing to the first red car in a line"],
 ["robotword","\"ROBOT\".find(\"Z\")","-1, meaning not found","A search that comes back with \"no match\""],
 ["str","String methods","Called with a dot, such as .upper(), and return a new value","A photo filter that makes a copy and leaves the original"],
 ["str",".lower() without storing the result","The original string does not change","Making a photocopy and then throwing the copy away"],
 ["str",".strip()","Returns the text without the spaces at the ends","Trimming the blank margins off a picture"],
 ["str","\"bo\" in \"robot\"","True, because the letters appear inside","Finding a small word hidden inside a bigger one"],
 ["str","find() on the AP Exam","Python only; it is not on the AP reference sheet","A tool in your own toolbox that the test does not hand you"]
]],
["3.8","Math and order of operations",[
 ["math","/ (division)","Always gives a float: 10 / 2 is 5.0","Splitting a bill and showing the cents"],
 ["math","// (floor division)","Divides and rounds down: 7 // 2 is 3","How many full teams of 2 you can make from 7 people"],
 ["math","% or MOD","The remainder: 7 % 2 is 1","The people left over after making teams"],
 ["math","** (exponent)","Raises to a power: 7 ** 2 is 49","The area of a 7 by 7 square floor"],
 ["math","Order of operations","Parentheses, exponents, then * / // % left to right, then + -","A rule for who goes first in line"],
 ["math","n % 2 == 0","Tests whether n is even","Seeing whether everyone can pair up with no one left"],
 ["math","n % 10","Gives the last digit of n","Reading only the final number on a ticket"],
 ["math","200 // 60 and 200 % 60","3 minutes and 20 seconds","Reading a microwave time given as total seconds"],
 ["math","score += 10","The same as score = score + 10","Adding ten more points onto the scoreboard"],
 ["math","3 MOD 8","3: when the first number is smaller, the answer is that number","Sharing 3 cookies among 8 plates of 8: all 3 are left over"],
 ["math","Priority of MOD","The same as * and /","Three equals who are served in the order they arrive"],
 ["math","How to trace code","A column for each variable and one for output, updated one line at a time","Keeping a score sheet during a game"]
]],
["4.1","Booleans and comparisons",[
 ["compare","= in AP pseudocode","Tests whether two values are equal","Asking \"are these the same?\""],
 ["compare","== in Python","Compares two values to see if they are the same","Holding two keys side by side to see if they match"],
 ["compare","= in Python","Assigns a value; it does not compare","Putting something in a box"],
 ["compare","≠ or !=","Not equal to","Spot the difference: these two do not match"],
 ["compare","≥ or >=","Greater than or equal to (at least)","\"You must be at least 16 to drive\""],
 ["compare","≤ or <=","Less than or equal to (at most)","\"No more than 8 people in the elevator\""],
 ["boolfact","Boolean expression","A comparison that produces True or False","A yes or no question"],
 ["boolfact","3 + 2 > 3 * 2","False: the math is done first, giving 5 > 6","Adding up both carts before deciding which costs more"],
 ["boolfact","\"Zebra\" < \"apple\"","True: capital letters come before lowercase","A filing system that puts every capitalized folder first"],
 ["boolfact","0 <= x <= 100 on the AP Exam","Written as (0 ≤ x) AND (x ≤ 100)","Checking both the lower fence and the upper fence"],
 ["boolfact","Comparing a number and a string with <","An error","Asking whether the color blue is taller than 6"]
]],
["4.2","Logical operators",[
 ["logic","AND","True only when both sides are True","You need a ticket and an ID to get in"],
 ["logic","OR","True when at least one side is True, including both","You may pay with cash or card"],
 ["logic","NOT","Flips True to False and False to True","The opposite switch: on becomes off"],
 ["logic","Order of logical operators","not first, then and, then or","Rules for which signs you obey first"],
 ["logicfact","age >= 13 and age <= 19","Correct: each side of and has a full comparison","Writing out both questions completely instead of half of one"],
 ["logicfact","answer == \"y\" or \"yes\"","Wrong: write answer == \"y\" or answer == \"yes\"","Saying \"is it Tuesday or Friday?\" without asking about both"],
 ["logicfact","NOT (x > 5)","x ≤ 5","\"Not over the limit\" means at the limit or under"],
 ["logicfact","NOT (A OR B)","(NOT A) AND (NOT B)","\"No cats or dogs\" means no cats and no dogs"],
 ["logicfact","NOT (A AND B)","(NOT A) OR (NOT B)","\"You don't have both\" means at least one is missing"],
 ["logicfact","Checking two expressions are equivalent","Test every True/False combination","Trying every position of two light switches"]
]],
["4.4","If, elif, else and nesting",[
 ["cond","Order conditions are checked","Top to bottom; only the first True branch runs","A bouncer who lets you through the first line you qualify for"],
 ["cond","elif","Another condition, checked only if the ones above were False","A backup plan you consider only if plan A fails"],
 ["cond","else","Has no condition and catches everything left over; it is optional","The \"all other items\" bin"],
 ["cond","Which case to test first","The highest or most specific one","Checking for a gold ticket before a regular one"],
 ["cond","Separate if statements","Each one is checked, so more than one can run","Several smoke alarms that can all go off"],
 ["cond","Nested conditional","An if inside an if, checked only when the outer one is True","Checking your seat number only after you get into the stadium"],
 ["cond","What Python needs after a condition","A colon and an indented block","A heading followed by an indented list"]
]],
["4.7","For loops",[
 ["range","range(5)","0, 1, 2, 3, 4","Counting five lockers starting from number zero"],
 ["range","range(2, 6)","2, 3, 4, 5","Grades two through five"],
 ["range","range(0, 10, 2)","0, 2, 4, 6, 8","Every other seat, starting at seat zero"],
 ["range","range(5, 0, -1)","5, 4, 3, 2, 1","A rocket countdown"],
 ["range","range(5, 0)","No values, so the loop runs 0 times","Trying to count upward from 5 to 0"],
 ["forloop","The stop number in range()","It is never included","\"Up to but not including\" the last house"],
 ["forloop","Off-by-one error","Repeating one time too many or too few","Building a fence and ending up one post short"],
 ["forloop","Accumulator","A total created before the loop, added to inside, displayed after","A tip jar that keeps growing all shift"],
 ["forloop","Creating the total inside the loop","It resets on every pass","Emptying the tip jar before every customer"],
 ["forloop","Counter","Starts at 0 and adds 1 when an if inside the loop is True","Clicking a hand counter each time a red car passes"],
 ["forloop","Nested loops","The inner loop runs completely for each pass of the outer loop","The minute hand going all the way around for every hour"],
 ["forloop","3 outer passes with 4 inner passes","The inner body runs 12 times","3 rows of 4 desks"]
]],
["4.8","For each loops",[
 ["each","for item in list","Gives each value in turn, not its position","Greeting each person in line by name, not by number"],
 ["each","FOR EACH item IN aList","AP pseudocode that visits every item in a list","A teacher handing back every paper in the stack"],
 ["each","for letter in \"cat\"","Gives c, then a, then t","Spelling a word out loud one letter at a time"],
 ["each","When to use range()","When you need a count or a position","Numbering the seats before assigning them"],
 ["each","When to use a for each loop","When you only need the values","Washing every dish without numbering them"]
]]
];
/* the terms that are real vocabulary (flash cards use only these) */
var VOCAB = ["Street","Avenue","move()","turn_left()","put_ball()","take_ball()","turn_right()","turn_around()","front_is_clear()","ball_present()","no_ball_present()","MOVE_FORWARD()","ROTATE_LEFT()","ROTATE_RIGHT()","CAN_MOVE(direction)","Sequencing","Selection","Iteration","Algorithm","Function (procedure)","Defining a function","Calling a function","Parameter","Argument","Decomposition (top-down design)","Abstraction","Comment","for loop","while loop","REPEAT n TIMES","REPEAT UNTIL","Infinite loop","if statement","if / else","Syntax error","Runtime error","Logic error","Overflow error","Test case","Hand tracing","Boundary values","Variable","Assignment (= or ←)","Case sensitive","Data abstraction","String (str)","Integer (int)","Float (float)","Boolean (bool)","int() and float()","Concatenation","str()","f-string","Input","Output","Index in Python","String methods",".strip()","/ (division)","// (floor division)","% or MOD","** (exponent)","Order of operations","= in AP pseudocode","== in Python","= in Python","≠ or !=","≥ or >=","≤ or <=","Boolean expression","AND","OR","NOT","elif","else","Nested conditional","Off-by-one error","Accumulator","Counter","Nested loops","for item in list","FOR EACH item IN aList"];
var CARDS = [], TITLES = {};
LESSONS.forEach(function (l) {
  TITLES[l[0]] = l[1];
  l[2].forEach(function (r, i) { CARDS.push({ id: l[0] + "-" + (i + 1), lesson: l[0], unit: l[0].charAt(0), group: r[0], term: r[1], mean: r[2], real: r[3], vocab: VOCAB.indexOf(r[1]) > -1 }); });
});
(typeof window !== "undefined" ? window : globalThis).APCSP_MID = { cards: CARDS, titles: TITLES, lessons: LESSONS.map(function (l) { return l[0]; }) };
})();
