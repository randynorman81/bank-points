/* Notes for the v6 course, Unit 14: Careers and the Application Project. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var PHONE_SVG = '<svg viewBox="0 0 520 260" role="img" aria-label="App Inventor designer: a phone screen with a title label, a button, and a result label"><rect x="170" y="8" width="180" height="244" rx="22" fill="#0E1219" stroke="#5FD8DF" stroke-width="2"/><rect x="182" y="28" width="156" height="200" rx="6" fill="#151A24"/><text x="260" y="56" font-size="13" font-weight="700" fill="#EAEFF6" text-anchor="middle">Sensor Dashboard</text><rect x="200" y="78" width="120" height="34" rx="6" fill="#5FD8DF"/><text x="260" y="100" font-size="13" font-weight="700" fill="#05070B" text-anchor="middle">Refresh</text><text x="260" y="142" font-size="12" fill="#B7C3D4" text-anchor="middle">Reading:</text><text x="260" y="166" font-size="16" font-weight="700" fill="#FDD877" text-anchor="middle">512</text><text x="260" y="196" font-size="11" fill="#FCA5A5" text-anchor="middle">Warning: high</text><g font-size="12" fill="#B7C3D4"><text x="20" y="90">1. Components</text><text x="20" y="112">drag from the</text><text x="20" y="128">Palette to the</text><text x="20" y="144">Viewer</text><text x="380" y="90">2. Blocks</text><text x="380" y="112">snap events to</text><text x="380" y="128">the Blocks area</text></g></svg>';

  D["14.1"] = {
    id: "14.1", lessonFile: "14-1.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Careers in Embedded Systems", tags: ["Lesson 14.1"],
    deck: "Embedded systems need people who can sense, program, connect, and test. The skills in this course match many real jobs.",
    sections: [
      { h: "Where the jobs are", b: [
        ["p", "Embedded systems work happens in many industries: automotive, medical devices, home appliances, aerospace, robotics, and industrial automation. Job titles include embedded software engineer, firmware engineer, IoT technician, test engineer, and robotics technician."],
        ["match", [["Firmware engineer", "writes the program stored inside a device"], ["Test engineer", "checks that a device works and meets its requirements"], ["IoT technician", "installs and maintains connected devices"], ["Robotics technician", "builds and repairs robots and their sensors"]]],
        ["hint", "Pick one job from the list. Which unit of this course prepared you most for it, and why?"]
      ]},
      { h: "Skills that transfer", b: [
        ["p", "Employers look for the skills you have practiced all year: reading a wiring diagram, tracing a program, testing with edge cases, explaining a failure, and writing clear notes for the next person."],
        ["predict", { q: "Which skill from this course would a test engineer use most?", code: "", lang: "py", opts: ["Writing a web page", "Boundary testing and failure analysis", "Drawing diagrams by hand"], ans: 1, why: "Test engineers look for edge cases and failure modes, the same work done in Units 10 and 13." }]
      ]}
    ]
  };

  D["14.2"] = {
    id: "14.2", lessonFile: "14-2.html", codehs: "Unit 14: Careers and the Application Project",
    title: "App Inventor: Screens, Components, and Blocks", tags: ["Lesson 14.2"],
    deck: "App Inventor builds phone apps from two parts: a designer where you place components, and a blocks editor where you write what they do.",
    sections: [
      { h: "The designer", b: [
        ["p", "A screen holds components: labels that show text, buttons that respond to taps, and text boxes for typing. You place them in the Viewer and set their properties, such as Text and BackgroundColor, in the Properties panel."],
        ["svg", PHONE_SVG, "The designer and blocks split: components on the screen, and the logic in the blocks editor."],
        ["match", [["Component", "a piece of the screen, such as a Button or Label"], ["Property", "a setting of a component, such as its Text"], ["Viewer", "the area where you place components"], ["Blocks editor", "where you write what happens"]]]
      ]},
      { h: "Your first block", b: [
        ["p", "Blocks snap together. The most common starting block is an event: when Button1 is clicked, do something. Put the action inside the event block."],
        ["order", { q: "Put the blocks in order so tapping a button shows a message in a label.", lines: ["when Button1.Click do", "set Label1.Text to 'Hello'", "end"], why: "The event is the start of the handler. The set block goes inside it.", hint: "An action block with no event block around it never runs." }]
      ]}
    ]
  };

  D["14.3"] = {
    id: "14.3", lessonFile: "14-3.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Events and Properties", tags: ["Lesson 14.3"],
    deck: "Events are things that happen, such as a tap, a timer tick, or a message arriving. Properties are the settings you change in response.",
    sections: [
      { h: "Events and properties", b: [
        ["p", "Every component has events it can respond to. A Button has Click. A Clock has Timer. A Web component has GotText, which runs when data arrives from a web address."],
        ["p", "Properties are read and set with blocks such as set Label1.Text to ... or set Label1.BackgroundColor to ... . Setting a property changes what the user sees."],
        ["predict", { q: "A button's Click event sets Label1.Text to 'Ready'. What does the user see after one tap?", code: "when Button1.Click do\n  set Label1.Text to 'Ready'", lang: "py", opts: ["Nothing changes", "The label says Ready"], ans: 1, why: "The Click event runs its blocks, and the label's Text property is set to Ready." }]
      ]},
      { h: "Two buttons, two results", b: [
        ["order", { q: "Put these blocks in an order that makes Button1 show 'one' and Button2 show 'two'.", lines: ["when Button1.Click do", "set Label1.Text to 'one'", "when Button2.Click do", "set Label1.Text to 'two'"], why: "Each event is its own handler. The blocks can appear in any order as long as each set is inside its event.", hint: "Each set block must sit inside an event block, not after it." }],
        ["hint", "Your project for Lesson 14.3 has two buttons and one label. Test each button and write down what the label shows."]
      ]}
    ]
  };

  D["14.4"] = {
    id: "14.4", lessonFile: "14-4.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Variables and Math", tags: ["Lesson 14.4"],
    deck: "A variable holds a value the app remembers. A counter, a total, or a last reading is stored in a variable so the app can use it later.",
    sections: [
      { h: "Global variables", b: [
        ["p", "A global variable is set up with initialize global, and it can be read and changed by any event on the screen. Start it with a value, such as 0."],
        ["table", ["Block", "What it does"], [["initialize global count to 0", "creates the variable with 0"], ["set global count to (get global count + 1)", "adds one to the count"], ["get global count", "reads the current value"]]],
        ["predict", { q: "count starts at 0. Each tap adds 1. After three taps, what does the label show?", code: "initialize global count to 0\nwhen Button1.Click: set global count to count + 1, set Label1.Text to count", lang: "py", opts: ["0", "1", "3"], ans: 2, why: "The count goes 0, 1, 2, 3 across the taps. After three taps, it is 3." }]
      ]},
      { h: "Math blocks", b: [
        ["p", "Math blocks work like arithmetic. A reading in degrees Fahrenheit can be converted with (reading times 9 divided by 5) plus 32."],
        ["trace", { lang: "py", code: ["initialize global c to 20", "set global f to c times 9 / 5 + 32", "show f"], steps: [[0, { c: 20 }, "", "c starts at 20."], [1, { c: 20, f: 68 }, "", "20 times 9 divided by 5 is 36, plus 32 is 68."], [2, { c: 20, f: 68 }, "68", "The label shows 68."]] }],
        ["hint", "Change the starting value to 0. What Fahrenheit value does the app show? Check it with a thermometer or a calculator."]
      ]}
    ]
  };

  D["14.5"] = {
    id: "14.5", lessonFile: "14-5.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Making Decisions in Blocks", tags: ["Lesson 14.5"],
    deck: "An if block chooses what the app does. A warning label appears only when a reading is too high.",
    sections: [
      { h: "If, then, else", b: [
        ["p", "The if block checks a condition. If it is true, the then blocks run. If it is false, the else blocks run. Conditions use comparisons such as < , > , and = from Unit 5."],
        ["code", "py", "if get global reading > 500\n  then set Label2.Text to 'Warning: high'\n  else set Label2.Text to 'OK'"],
        ["predict", { q: "The reading is 512. What does Label2 show?", code: "if reading > 500 then 'Warning: high' else 'OK'", lang: "py", opts: ["OK", "Warning: high"], ans: 1, why: "512 is greater than 500, so the then branch runs." }]
      ]},
      { h: "Combine conditions", b: [
        ["p", "and and or blocks combine two conditions, as in Unit 5. A warning that needs both a high reading and a manual override uses and."],
        ["order", { q: "Put the blocks in order for a warning that shows only when a reading is high.", lines: ["when Button1.Click do", "set global reading to 512", "if get global reading > 500", "then set Label2.Text to 'Warning: high'", "else set Label2.Text to 'OK'"], why: "The reading must be set before the test uses it.", hint: "The test cannot use a value that has not been set yet." }]
      ]}
    ]
  };

  D["14.6"] = {
    id: "14.6", lessonFile: "14-6.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Reading Data from a Web Address", tags: ["Lesson 14.6"],
    deck: "An app can read data an embedded system has published to a web address. Students use a Web component to fetch that data and show it on their phone.",
    sections: [
      { h: "The Web component", b: [
        ["p", "A Web component fetches a web address. Set its Url property to the address, then call Web1.Get. When the data arrives, the GotText event runs, and its responseContent holds the text."],
        ["code", "py", "when Web1.GotText responseCode responseType responseContent do\n  set global reading to responseContent\n  set Label1.Text to responseContent"],
        ["p", "The address in this lesson returns one number as plain text. Your teacher will post it in Google Classroom. An embedded system uploads its reading to that address, and your app reads it."],
        ["predict", { q: "Web1.Get runs, and the server returns the text 512. What does GotText's responseContent hold?", code: "", lang: "py", opts: ["512 as text", "The app's screen", "Nothing"], ans: 0, why: "responseContent holds the text the server returned, here 512." }]
      ]},
      { h: "Check the connection", b: [
        ["warn", "If the app shows nothing, check the internet connection on the phone or Chromebook, then check that the Url is exactly the one in Classroom. A missing letter means no data."],
        ["hint", "How would you show the user that data is loading, and that the last reading may be old?"]
      ]}
    ]
  };

  D["14.7"] = {
    id: "14.7", lessonFile: "14-7.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Application Project: Sensor Dashboard", tags: ["Project"],
    deck: "The application project is a sensor dashboard. It fetches a reading, shows it, warns when it is high, and refreshes on command.",
    sections: [
      { h: "Requirements", b: [
        ["p", "Your dashboard must have: a title label, a Refresh button, a reading label, and a warning label. The Refresh button fetches the reading from the Web address. The warning label shows 'Warning: high' when the reading is above 500, and 'OK' otherwise."],
        ["svg", PHONE_SVG, "The finished dashboard: title, Refresh button, reading, and warning."],
        ["order", { q: "Put the parts of the dashboard in the order you should build them.", lines: ["Design the screen with the components", "Set the Refresh button to call the Web component", "Handle GotText to store and show the reading", "Add the if block that sets the warning", "Test with a high value and a low value"], why: "Build the screen first, then the data path, then the warning, then test.", hint: "Test the data path before adding the warning, so you know which part failed." }]
      ]}
    ]
  };

  D["14.8"] = {
    id: "14.8", lessonFile: "14-8.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Test and Debug the Dashboard", tags: ["Project"],
    deck: "A dashboard that works once is not finished. Test it with high, low, and missing data, and fix each problem you find.",
    sections: [
      { h: "Test cases", b: [
        ["table", ["Test", "Input", "Expected result"], [["Low reading", "200", "Label shows OK"], ["Boundary", "500", "Label shows OK (not greater than 500)"], ["High reading", "501", "Label shows Warning: high"], ["No data", "no network", "Label shows an error message, not a blank"]]],
        ["predict", { q: "The reading is exactly 500. What should the warning say?", code: "if reading > 500", lang: "py", opts: ["Warning: high", "OK"], ans: 1, why: "The test is > 500, so 500 is not high. Boundary tests like this catch off-by-one errors, as in Unit 10." }],
        ["hint", "Write one more test case of your own for the dashboard, and record the expected result before you run it."]
      ]},
      { h: "Debug one change at a time", b: [
        ["p", "Use the debugging steps from Unit 9: reproduce the problem, find the first wrong value, change one thing, and test again."],
        ["warn", "A common bug is a test that uses > when it should use >=, or a warning that is set before the reading arrives."]
      ]}
    ]
  };

  D["14.9"] = {
    id: "14.9", lessonFile: "14-9.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Your Portfolio", tags: ["Portfolio"],
    deck: "A portfolio is a collection of your work with notes on what it does and what you learned. It shows what you can do, in your own words.",
    sections: [
      { h: "What goes in", b: [
        ["p", "Your portfolio includes your best work from this course: a Wokwi project, the App Inventor dashboard, a failure analysis, a privacy audit, and a classifier design. Each item gets a short note: what it does, what you tested, and what you would change."],
        ["table", ["Item", "Unit", "What to write"], [["Wokwi project", "4 to 5", "what the code does and one bug you fixed"], ["Failure analysis", "10", "the failure, the safe state, and the test"], ["Privacy audit", "7", "the device and one setting you changed"], ["Dashboard", "14", "the test cases and the warning logic"]]],
        ["hint", "Pick the item you are proudest of. Write a two-sentence note that explains it to someone who has not taken this course."]
      ]},
      { h: "Explain your work", b: [
        ["p", "Employers and reviewers want to know how you worked, not only what you made. Include one problem you solved, and say how you solved it."]
      ]}
    ]
  };

  D["14.10"] = {
    id: "14.10", lessonFile: "14-10.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Student Organizations and Career Pathways", tags: ["Lesson 14.10"],
    deck: "Career and technical student organizations connect students with skills, competitions, and people in industry. Each one matches a part of this course.",
    sections: [
      { h: "Organizations", b: [
        ["p", "Three career and technical student organizations are closely related to this course: FBLA (Future Business Leaders of America), TSA (Technology Student Association), and SkillsUSA. Each offers competitions, leadership roles, and industry contacts."],
        ["table", ["Organization", "Focus", "Match to this course"], [["FBLA", "business, technology, leadership", "portfolio and presentation skills"], ["TSA", "technology and engineering", "design and testing skills"], ["SkillsUSA", "trades and technical skills", "hands-on build and repair"]]],
        ["hint", "Pick one organization. Name one competition it offers and one course unit that would help you prepare for it."]
      ]},
      { h: "Career pathways", b: [
        ["p", "A career pathway is a sequence of courses and experiences that lead to a job. Embedded systems pathways often continue with electronics, programming, networking, and robotics courses."],
        ["predict", { q: "Which organization would fit a student who wants to build and repair robots?", code: "", lang: "py", opts: ["SkillsUSA", "FBLA"], ans: 0, why: "SkillsUSA focuses on hands-on technical skills, including building and repair." }]
      ]}
    ]
  };

  D["14.11"] = {
    id: "14.11", lessonFile: "14-11.html", codehs: "Unit 14: Careers and the Application Project",
    title: "Final Presentation and Portfolio Review", tags: ["Final"],
    deck: "This course ends with a short presentation of your dashboard and your portfolio. You explain what you built, what you tested, and what you learned.",
    sections: [
      { h: "Presentation", b: [
        ["order", { q: "Put the parts of a five-minute presentation in order.", lines: ["Introduce the problem your dashboard solves", "Show the dashboard and its warning", "Explain one test case and the bug it caught", "Describe one career from Lesson 14.1 that uses these skills", "Name the one thing you would improve next"], why: "A good presentation moves from the problem, to the work, to the test, to what comes next.", hint: "Practice the test explanation most; it shows that you can find problems." }],
        ["hint", "Your presentation must include: the problem, the dashboard, one test and its result, one career, and one improvement."]
      ]},
      { h: "Course review", b: [
        ["match", [["Sense, decide, act", "the loop every embedded system runs"], ["Chain of custody", "the record of who handled evidence"], ["Fail-safe", "moves to the state that is safest for people"], ["Inference", "using a trained model to decide"]]],
        ["p", "Name one unit of this course that changed how you see everyday devices, and explain why."]
      ]}
    ]
  };

  /* End-of-lesson text and quiz, built from each lesson's predict blocks. */
  Object.keys(D).forEach(function (k) {
    var L = D[k];
    if (!L.end) L.end = ["Lesson complete", "Submit your answers in Google Classroom."];
    if (!L.quiz) {
      L.quiz = [];
      L.sections.forEach(function (s) {
        s.b.forEach(function (b) {
          if (b[0] === "predict") {
            var p = b[1], q = p.q;
            if (p.code) q += "<br><code>" + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</code>";
            L.quiz.push([q, p.opts, p.ans, p.why]);
          }
        });
      });
    }
  });
})();
