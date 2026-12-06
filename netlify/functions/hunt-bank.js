// DAILY SCAVENGER HUNT library. One hunt is chosen each day (see hunt.js).
//   page   the site page where the golden chip hides that day (the lesson page that teaches the topic)
//   clue   what students are told about where to look (names the course, unit and lesson, never the address)
//   brief  the mini-lesson cards shown on the hunt page (teaches the idea before the questions)
//   qs     three questions; a = the right answer, w = three wrong answers (the server shuffles them)
// Teachers can add their own hunts on the hunt page; those are kept in the database, not here.
export const HUNTS = [
  { id: "ist-html-intro", course: "ist", unit: "IST Unit 6", lesson: "HTML Intro", title: "Tags, head and body",
    page: "/ist/unit-6/html-intro-notes.html",
    clue: "The chip is hiding on the notes page called HTML Intro (IST, Unit 6). Open the unit, read the notes, and keep your eyes open.",
    brief: [
      { h: "Tags come in pairs", p: "Most HTML tags have an opening tag and a closing tag. The closing tag has a slash. The words between them are the content.", code: "<p>Hello class</p>" },
      { h: "Every page has two parts", p: "The <head> holds information about the page, like its <title>. The <body> holds everything people actually see in the window." },
      { h: "The title shows on the tab", p: "Text inside <title> is not shown on the page. It appears on the browser tab and in bookmarks." } ],
    qs: [
      { q: "Which tag closes a paragraph?", a: "</p>", w: ["<p/>", "<\\p>", "</paragraph>"] },
      { q: "Which part of the page holds the content you see in the browser window?", a: "<body>", w: ["<head>", "<title>", "<html>"] },
      { q: "Where does the <title> tag go, and where does its text show up?", a: "Inside <head>; it shows on the browser tab", w: ["Inside <body>; it shows as a big heading", "Inside <body>; it shows at the bottom of the page", "Inside <head>; it shows as a heading on the page"] } ] },

  { id: "ist-links", course: "ist", unit: "IST Unit 6", lesson: "Links", title: "Make a link",
    page: "/ist/unit-6/links-notes.html",
    clue: "The chip is hiding on the notes page about Links (IST, Unit 6). Find the lesson, read it, and look for something that does not belong.",
    brief: [
      { h: "The anchor tag", p: "A link is made with the <a> tag (the \"a\" stands for anchor). The words between the tags are what people click.", code: "<a href=\"https://example.com\">Visit the site</a>" },
      { h: "href is the destination", p: "The href attribute holds the address the link goes to. Without it, the text is not a working link." },
      { h: "Open in a new tab", p: "Add target=\"_blank\" inside the opening tag to open the link in a new tab." } ],
    qs: [
      { q: "Which attribute holds the address a link goes to?", a: "href", w: ["src", "link", "url"] },
      { q: "A visitor sees the link below. What do they click?", code: "<a href=\"https://example.com\">Visit</a>", a: "The word Visit", w: ["The words https://example.com", "The letter a", "The word href"] },
      { q: "Which attribute makes a link open in a new tab?", a: "target=\"_blank\"", w: ["new=\"tab\"", "open=\"blank\"", "href=\"_blank\""] } ] },

  { id: "ist-images", course: "ist", unit: "IST Unit 6", lesson: "Images", title: "Pictures and alt text",
    page: "/ist/unit-6/images-notes.html",
    clue: "The chip is hiding on the notes page about Images (IST, Unit 6). Look closely at the page while you read.",
    brief: [
      { h: "The image tag", p: "The <img> tag puts a picture on the page. It has no closing tag, because there is no content between a start and an end.", code: "<img src=\"dog.png\" alt=\"A brown dog\">" },
      { h: "src is the file", p: "The src attribute tells the browser which picture file to load." },
      { h: "alt describes the picture", p: "The alt attribute is a short written description. Screen readers read it aloud, and it appears if the picture cannot load." } ],
    qs: [
      { q: "Which attribute tells the browser which picture file to show?", a: "src", w: ["href", "alt", "link"] },
      { q: "What is the alt attribute for?", a: "A written description for screen readers or when the picture will not load", w: ["The width of the picture", "The address the picture links to", "The border around the picture"] },
      { q: "Which is a complete, correct image tag?", a: "<img src=\"dog.png\" alt=\"A dog\">", w: ["<img href=\"dog.png\">", "<image src=\"dog.png\">", "<img>dog.png</img>"] } ] },

  { id: "ist-lists", course: "ist", unit: "IST Unit 6", lesson: "Lists", title: "Bullets and numbers",
    page: "/ist/unit-6/lists-notes.html",
    clue: "The chip is hiding on the notes page about Lists (IST, Unit 6). Read the lesson and watch the margins.",
    brief: [
      { h: "Two kinds of list", p: "<ul> makes an unordered list with bullet points. <ol> makes an ordered list with numbers." },
      { h: "Items use li", p: "Each item in either kind of list goes in its own <li> tag, inside the <ul> or <ol>.", code: "<ul>\n  <li>Apples</li>\n  <li>Pears</li>\n</ul>" } ],
    qs: [
      { q: "Which tag makes a numbered list?", a: "<ol>", w: ["<ul>", "<li>", "<nl>"] },
      { q: "Which tag holds one item inside a list?", a: "<li>", w: ["<item>", "<ul>", "<list>"] },
      { q: "What does <ul><li>A</li><li>B</li></ul> show?", a: "Two bullet points, A and B", w: ["Two numbered items, 1 and 2", "One line that says AB", "A heading that says A"] } ] },

  { id: "ist-box-model", course: "ist", unit: "IST Unit 7", lesson: "The Box Model", title: "Every element is a box",
    page: "/ist/unit-7/box-model-notes.html",
    clue: "The chip is hiding on the notes page about the Box Model (IST, Unit 7). Find the lesson, read it, then hunt.",
    brief: [
      { h: "Four layers", p: "Every element is a box. From the inside out the layers are content, padding, border, and margin." },
      { h: "Padding is inside", p: "Padding is the space between the content and the border. The background color fills it." },
      { h: "Margin is outside", p: "Margin is the space outside the border that pushes other elements away." } ],
    qs: [
      { q: "What is the order of the box model layers from the inside out?", a: "content, padding, border, margin", w: ["content, margin, border, padding", "margin, border, padding, content", "content, border, padding, margin"] },
      { q: "Which property adds space between an element's border and the elements next to it?", a: "margin", w: ["padding", "border", "content"] },
      { q: "What does padding: 10px do?", a: "Adds 10px of space between the content and the border", w: ["Adds 10px of space outside the border", "Makes the border 10px thick", "Makes the page 10px wide"] } ] },

  { id: "ist-flexbox", course: "ist", unit: "IST Unit 8", lesson: "Flexbox", title: "Line things up with flex",
    page: "/ist/unit-8/flexbox-notes.html",
    clue: "The chip is hiding on the notes page about Flexbox (IST, Unit 8). Read it through; the chip rewards careful readers.",
    brief: [
      { h: "Turn it on at the parent", p: "Put display: flex on the container (the parent). Its children become flex items and line up in a row.", code: ".row {\n  display: flex;\n}" },
      { h: "Two directions", p: "justify-content spreads items along the main direction (left to right for a row). align-items lines them up the other way (top to bottom for a row)." },
      { h: "Change the direction", p: "flex-direction: column stacks the items top to bottom instead." } ],
    qs: [
      { q: "Which element do you give display: flex to?", a: "The parent container that holds the items", w: ["Each child item", "The <head>", "The <title>"] },
      { q: "In a normal flex row, what does justify-content: center do?", a: "Centers the items from left to right", w: ["Centers the items from top to bottom", "Makes the items wrap", "Stretches the items to full height"] },
      { q: "What does flex-direction: column do?", a: "Stacks the items from top to bottom", w: ["Puts the items side by side", "Adds a column of text", "Hides the items"] } ] },

  { id: "ist-specificity", course: "ist", unit: "IST Unit 8", lesson: "Specificity", title: "Which CSS rule wins?",
    page: "/ist/unit-8/specificity-notes.html",
    clue: "The chip is hiding on the notes page about Specificity (IST, Unit 8). Read the lesson and see who wins.",
    brief: [
      { h: "Conflicts happen", p: "When two CSS rules style the same element in different ways, the browser picks a winner." },
      { h: "The ranking", p: "From strongest to weakest: an inline style attribute, then an id (#name), then a class (.name), then a plain element name like p." },
      { h: "A tie goes to the last rule", p: "If two rules are equally specific, the one written later in the file wins." } ],
    qs: [
      { q: "What color is the paragraph text?", code: "p { color: red; }\n.note { color: blue; }\n\n<p class=\"note\">Hi</p>", a: "Blue", w: ["Red", "Purple", "Black"] },
      { q: "An id rule and a class rule both set the color of one element. Which wins?", a: "The id rule", w: ["The class rule", "The one with more letters", "Neither; the browser shows an error"] },
      { q: "Two rules are equally specific. Which one wins?", a: "The one that comes later in the CSS", w: ["The one that comes first", "The shorter one", "The one with the bigger number"] } ] },

  { id: "ist-bootstrap-grid", course: "ist", unit: "IST Unit 9", lesson: "The Grid System", title: "Bootstrap's 12 columns",
    page: "/ist/unit-9/9-2-the-grid-system.html",
    clue: "The chip is hiding on lesson 9.2, The Grid System (IST, Unit 9, Bootstrap). Work through the lesson, then look around.",
    brief: [
      { h: "Twelve columns", p: "Bootstrap divides every row into 12 equal columns. A column says how many of the 12 it takes up.", code: "<div class=\"row\">\n  <div class=\"col-md-6\">Half</div>\n  <div class=\"col-md-6\">Half</div>\n</div>" },
      { h: "The nesting order", p: "Columns go inside a row, and rows go inside a container: container, then row, then col." } ],
    qs: [
      { q: "How many columns does each Bootstrap row have?", a: "12", w: ["6", "10", "16"] },
      { q: "Three columns marked col-md-4 sit in one row. How wide is each?", a: "One third of the row", w: ["One quarter of the row", "Half of the row", "The full row"] },
      { q: "What is the correct nesting order?", a: "container, then row, then col", w: ["col, then row, then container", "row, then container, then col", "container, then col, then row"] } ] },

  { id: "apcsp-concatenation", course: "apcsp", unit: "AP CSP", lesson: "Concatenation", title: "Joining strings",
    page: "/apcsp/concatenation.html",
    clue: "The chip is hiding on the AP CSP notes page about Concatenation. Find it in the course lessons, read it, and look around.",
    brief: [
      { h: "+ joins strings", p: "Concatenation means joining strings end to end with +. Python does not add a space for you.", code: "print(\"Hi\" + \"Sam\")   # HiSam" },
      { h: "Numbers need str()", p: "You cannot join a string and a number directly. Convert the number first with str().", code: "age = 15\nprint(\"Age: \" + str(age))   # Age: 15" } ],
    qs: [
      { q: "What does this print?", code: "print(\"Hi\" + \"Sam\")", a: "HiSam", w: ["Hi Sam", "Hi+Sam", "An error"] },
      { q: "What happens when this runs?", code: "age = 15\nprint(\"Age: \" + age)", a: "An error, because a string and a number cannot be joined with +", w: ["It prints Age: 15", "It prints Age: ", "It prints 15"] },
      { q: "Which line fixes the problem in the code above?", a: "print(\"Age: \" + str(age))", w: ["print(\"Age: \" + int(age))", "print(\"Age: \" - age)", "print(Age: + age)"] } ] },

  { id: "apcsp-if", course: "apcsp", unit: "AP CSP", lesson: "If Statements", title: "Making decisions",
    page: "/apcsp/if-statements.html",
    clue: "The chip is hiding on the AP CSP notes page about If Statements. Read the lesson and keep looking.",
    brief: [
      { h: "A condition decides", p: "An if statement checks a condition. If it is True, the indented lines under it run. If not, they are skipped.", code: "x = 7\nif x > 5:\n    print(\"big\")" },
      { h: "Colon and indent", p: "The colon ends the if line, and the indented lines are the ones that belong to the if. Unindented lines always run." } ],
    qs: [
      { q: "What does this print?", code: "x = 7\nif x > 5:\n    print(\"big\")\nprint(\"done\")", a: "big, then done", w: ["Only big", "Only done", "Nothing"] },
      { q: "What does this print?", code: "x = 3\nif x > 5:\n    print(\"big\")\nprint(\"end\")", a: "Only end", w: ["big, then end", "Only big", "Nothing"] },
      { q: "What do the colon and the indented lines mean in an if statement?", a: "The indented lines run only when the condition is True", w: ["The indented lines always run", "The indented lines run only when the condition is False", "The colon prints the condition"] } ] },

  { id: "apcsp-for", course: "apcsp", unit: "AP CSP", lesson: "For Loops", title: "Counting with range",
    page: "/apcsp/for-loops.html",
    clue: "The chip is hiding on the AP CSP notes page about For Loops. Find the lesson, read it, then search.",
    brief: [
      { h: "range counts from 0", p: "range(4) makes the numbers 0, 1, 2, 3. It starts at 0 and stops before 4.", code: "for i in range(4):\n    print(i)" },
      { h: "The loop repeats", p: "The indented lines run once for each number, so range(3) repeats the body 3 times." },
      { h: "Start and stop", p: "range(1, 4) starts at 1 and stops before 4, so it makes 1, 2, 3." } ],
    qs: [
      { q: "Which numbers does range(4) make?", a: "0, 1, 2, 3", w: ["1, 2, 3, 4", "0, 1, 2, 3, 4", "4"] },
      { q: "How many times does Hi print?", code: "for i in range(3):\n    print(\"Hi\")", a: "3 times", w: ["2 times", "4 times", "Once"] },
      { q: "What does this print?", code: "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)", a: "6", w: ["10", "3", "4"] } ] },

  { id: "apcsp-functions", course: "apcsp", unit: "AP CSP", lesson: "Functions and Parameters", title: "Write a function",
    page: "/apcsp/functions-parameters.html",
    clue: "The chip is hiding on the AP CSP notes page about Functions and Parameters. Read the lesson, then look for it.",
    brief: [
      { h: "def makes a function", p: "def gives a block of code a name. The code does not run until you call the function.", code: "def greet(name):\n    print(\"Hi \" + name)\n\ngreet(\"Ana\")" },
      { h: "Parameters are inputs", p: "The names in the parentheses of the def line (like name) are parameters. The values you pass in the call (like \"Ana\") are arguments." } ],
    qs: [
      { q: "What does this print?", code: "def greet(name):\n    print(\"Hi \" + name)\n\ngreet(\"Ana\")", a: "Hi Ana", w: ["Hi name", "greet", "Nothing"] },
      { q: "In def area(w, h):, what are w and h called?", a: "Parameters", w: ["Arguments", "Functions", "Strings"] },
      { q: "A program has a def line and a body but never calls the function. What happens?", a: "Nothing from the function runs", w: ["The function runs once", "The function runs forever", "Python shows an error"] } ] },

  { id: "apcsp-lists-indexing", course: "apcsp", unit: "AP CSP", lesson: "Lists and Indexing", title: "Position in a list",
    page: "/apcsp/lists-indexing.html",
    clue: "The chip is hiding on the AP CSP notes page about Lists and Indexing. Find it in the lessons, read it, and keep looking.",
    brief: [
      { h: "Index starts at 0", p: "The first item in a list is at index 0, the next at index 1, and so on.", code: "nums = [10, 20, 30, 40]\nprint(nums[0])   # 10" },
      { h: "Negative indexes", p: "An index of -1 means the last item, -2 the second to last." },
      { h: "len counts items", p: "len(nums) gives how many items the list has. The last index is len(nums) - 1." } ],
    qs: [
      { q: "With nums = [10, 20, 30, 40], what is nums[0]?", a: "10", w: ["20", "40", "0"] },
      { q: "With nums = [10, 20, 30, 40], what is nums[-1]?", a: "40", w: ["10", "30", "An error"] },
      { q: "With nums = [10, 20, 30, 40], what is len(nums)?", a: "4", w: ["3", "40", "10"] } ] },

  { id: "apcsp-while", course: "apcsp", unit: "AP CSP", lesson: "While Loops", title: "Loop until it's false",
    page: "/apcsp/while-loops.html",
    clue: "The chip is hiding on the AP CSP notes page about While Loops. Find the lesson, read it, then search.",
    brief: [
      { h: "Repeat while True", p: "A while loop checks its condition before every pass and keeps repeating while it is True.", code: "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1" },
      { h: "Change something", p: "Something inside the loop must change the thing the condition checks. If nothing does, the loop never ends." } ],
    qs: [
      { q: "What does this print?", code: "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1", a: "3, 2, 1", w: ["0, 1, 2", "1, 2, 3", "3, 2, 1, 0"] },
      { q: "A while loop never stops. What is the most likely cause?", a: "Nothing in the loop changes the variable the condition checks", w: ["The loop has too many lines", "The condition is spelled with capital letters", "Python only allows ten passes"] },
      { q: "When does a while loop run its body again?", a: "While its condition is True", w: ["While its condition is False", "Exactly three times", "Only once"] } ] },

  { id: "apcsp-return", course: "apcsp", unit: "AP CSP", lesson: "Return Values", title: "Return vs print",
    page: "/apcsp/return-values.html",
    clue: "The chip is hiding on the AP CSP notes page about Return Values. Read the lesson and look around.",
    brief: [
      { h: "return sends a value back", p: "return hands a value back to the code that called the function, so it can be stored or used.", code: "def double(n):\n    return n * 2\n\nprint(double(4))   # 8" },
      { h: "print only shows", p: "print shows text on the screen but does not give the value back. A function with no return gives back None." } ],
    qs: [
      { q: "What does this print?", code: "def double(n):\n    return n * 2\n\nprint(double(4))", a: "8", w: ["4", "double", "None"] },
      { q: "What is the difference between return and print?", a: "return gives a value back to the caller; print only shows it on the screen", w: ["They are exactly the same", "print gives a value back; return only shows it", "return makes the function run twice"] },
      { q: "What does this print?", code: "def f(x):\n    x + 1\n\ny = f(2)\nprint(y)", a: "None", w: ["3", "2", "An error"] } ] },

  { id: "apcsp-comparison", course: "apcsp", unit: "AP CSP", lesson: "Comparison Operators", title: "Equal or not?",
    page: "/apcsp/comparison-operators.html",
    clue: "The chip is hiding on the AP CSP notes page about Comparison Operators. Read it through and look carefully.",
    brief: [
      { h: "= stores, == compares", p: "One equals sign stores a value in a variable. Two equals signs ask whether two values are equal and give True or False.", code: "x = 5\nprint(x == 5)   # True" },
      { h: "The others", p: "!= means not equal. >= means greater than or equal. <= means less than or equal." } ],
    qs: [
      { q: "Which one asks whether x is equal to 5?", a: "x == 5", w: ["x = 5", "x => 5", "x === 5"] },
      { q: "What does print(5 != 3) show?", a: "True", w: ["False", "5", "An error"] },
      { q: "What does print(10 >= 10) show?", a: "True", w: ["False", "10", "An error"] } ] }
];
