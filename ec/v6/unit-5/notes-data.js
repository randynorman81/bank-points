/* Notes for the v6 course, Unit 5: Python II: Decisions, Sensors and State. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var STATE_SVG = '<svg viewBox="0 0 520 170" role="img" aria-label="State machine: OFF goes to ON when the button is pressed, and ON goes back to OFF when it is pressed again"><rect x="30" y="50" width="150" height="70" rx="12" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="105" y="80" font-size="15" font-weight="700" fill="#EAEFF6" text-anchor="middle">OFF</text><text x="105" y="102" font-size="12" fill="#B7C3D4" text-anchor="middle">LED off</text><rect x="340" y="50" width="150" height="70" rx="12" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="415" y="80" font-size="15" font-weight="700" fill="#EAEFF6" text-anchor="middle">ON</text><text x="415" y="102" font-size="12" fill="#B7C3D4" text-anchor="middle">LED on</text><path d="M184 66 H336" stroke="#8B9AAE" stroke-width="2.5" marker-end="url(#ah)"/><text x="260" y="58" font-size="12" fill="#EAEFF6" text-anchor="middle">press</text><path d="M336 104 H184" stroke="#8B9AAE" stroke-width="2.5" marker-end="url(#ah)"/><text x="260" y="128" font-size="12" fill="#EAEFF6" text-anchor="middle">press again</text><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#8B9AAE" stroke-width="1.8"/></marker></defs></svg>';

  D["5.1"] = {
    id: "5.1", lessonFile: "5-1.html", codehs: "Unit 5: Python II",
    title: "Making Decisions", tags: ["Lesson 5.1"],
    deck: "An embedded system acts differently depending on what it senses. if, elif, and else are how a program chooses.",
    sections: [
      { h: "if and else", b: [
        ["p", "An if statement runs its indented lines only when its condition is True. An else runs when the condition is False."],
        ["code", "py", "if raw > 32768:\n    print('bright')\nelse:\n    print('dark')"],
        ["p", "The condition is a comparison: > (greater than), < (less than), == (equal to), and != (not equal to). Use == for comparing, and a single = only for setting a variable."],
        ["predict", { q: "raw is 40000. What does this print?", code: "if raw > 32768:\n    print('bright')\nelse:\n    print('dark')", lang: "py", opts: ["bright", "dark", "nothing"], ans: 0, why: "40000 is greater than 32768, so the if branch runs." }]
      ]},
      { h: "elif for more choices", b: [
        ["code", "py", "if raw < 20000:\n    print('low')\nelif raw < 45000:\n    print('medium')\nelse:\n    print('high')"],
        ["p", "Python checks the conditions top to bottom and runs the first one that is True. The else is the catch-all for everything else. Order matters."],
        ["warn", "Common mistake: putting the broadest test first. If raw < 45000 came first, then 10000 would print medium, not low."],
        ["order", { q: "Put the lines in order so the program reports low, medium, or high.", lines: ["if raw < 20000:", "    print('low')", "elif raw < 45000:", "    print('medium')", "else:", "    print('high')"], why: "Test the lowest range first, then the middle, then everything else.", hint: "A test on a smaller range must come before a test on a larger range." }]
      ]},
      { h: "The dial controls the LED", b: [
        ["p", "Combine a potentiometer reading with an if. If the dial is above halfway, turn the LED on. Otherwise, turn it off."],
        ["hint", "Write the three-way version for the dial: off below one third, half-bright in the middle, full on at the top. Test each case with a different raw value."]
      ]}
    ]
  };

  D["5.2"] = {
    id: "5.2", lessonFile: "5-2.html", codehs: "Unit 5: Python II",
    title: "Comparisons and Logic", tags: ["Lesson 5.2"],
    deck: "Real devices check more than one thing at once. A car will not start unless the key is in and the door is closed. and, or, and not combine tests.",
    sections: [
      { h: "and, or, not", b: [
        ["p", "and is True only when both sides are True. or is True when at least one side is True. not flips True and False."],
        ["code", "py", "if button.value() == 0 and raw > 30000:\n    led.value(1)"],
        ["p", "The LED turns on only when the button is pressed and the dial is above a set point. Both tests must pass."],
        ["predict", { q: "The button is pressed (0) and raw is 10000. Does the LED turn on?", code: "if button.value() == 0 and raw > 30000:\n    led.value(1)", lang: "py", opts: ["Yes", "No"], ans: 1, why: "and needs both conditions. raw is not greater than 30000, so the whole test is False." }]
      ]},
      { h: "Truth tables", b: [
        ["table", ["A", "B", "A and B", "A or B"], [["False", "False", "False", "False"], ["False", "True", "False", "True"], ["True", "False", "False", "True"], ["True", "True", "True", "True"]]],
        ["p", "Read the table row by row. Each row is one combination of inputs. A table like this is how engineers check every case for a safety system."],
        ["hint", "Using A as the button and B as the door, which row would make an alarm go off with an or? With an and?"]
      ]},
      { h: "Checking a range", b: [
        ["p", "A range check uses two comparisons joined by and: low < raw and raw < high. Python also lets you write it as one line, 20000 < raw < 45000."],
        ["predict", { q: "raw is 45000. Is 20000 < raw < 45000 True?", code: "20000 < raw < 45000", lang: "py", opts: ["True", "False"], ans: 1, why: "The range stops below 45000, so 45000 itself is not inside it." }]
      ]}
    ]
  };

  D["5.3"] = {
    id: "5.3", lessonFile: "5-3.html", codehs: "Unit 5: Python II",
    title: "Functions", tags: ["Lesson 5.3"],
    deck: "A function is a named block of code you can use again. Writing a conversion once and calling it everywhere keeps programs short and correct.",
    sections: [
      { h: "Defining and calling", b: [
        ["p", "def starts a function. Its name is followed by parentheses and a colon. The indented lines are the body. return sends a value back to whoever called the function."],
        ["code", "py", "def to_volts(raw):\n    return raw * 3.3 / 65535\n\nv = to_volts(pot.read_u16())\nprint(v)"],
        ["p", "to_volts is the function. raw is its parameter. The call to_volts(...) gives back a voltage."]
      ]},
      { h: "Trace a function", b: [
        ["trace", { lang: "py", code: ["def double(x):", "    return x * 2", "", "n = 5", "m = double(n)", "print(m)"], steps: [[0, {}, "", "def stores the function. Nothing runs yet."], [3, { n: 5 }, "", "n is set to 5."], [4, { n: 5, x: 5 }, "", "double(n) starts. Its x is 5."], [1, { n: 5, x: 5 }, "", "return x * 2 gives 10."], [4, { n: 5, m: 10 }, "", "m gets the returned 10."], [5, { n: 5, m: 10 }, "10", "print shows 10."]] }],
        ["hint", "Step through the trace, then predict what changes if the function returns x * 3 instead."]
      ]},
      { h: "Why use functions", b: [
        ["p", "A function that reads the sensor is used in every mode of a device. If the sensor changes, you fix one function, not five copies."],
        ["order", { q: "Put the lines in order: define the function, then use it.", lines: ["def to_percent(raw):", "    return raw * 100 // 65535", "", "p = to_percent(pot.read_u16())", "print(p)"], why: "A function must be defined before it is called.", hint: "Python reads top to bottom. The name must exist before the call." }]
      ]}
    ]
  };

  D["5.4"] = {
    id: "5.4", lessonFile: "5-4.html", codehs: "Unit 5: Python II",
    title: "Lists, Tuples and Dictionaries", tags: ["Lesson 5.4"],
    deck: "A log of readings needs a list. A set of named limits needs a dictionary. Choosing the right container makes code easier to read and fix.",
    sections: [
      { h: "Lists", b: [
        ["p", "A list holds many values in order. Index numbers start at 0. readings[0] is the first value."],
        ["code", "py", "readings = [0, 0, 0]\nreadings[0] = 40000\nreadings.append(12000)\nprint(len(readings))"],
        ["predict", { q: "After the code above, what is readings[0]?", code: "readings = [0, 0, 0]\nreadings[0] = 40000", lang: "py", opts: ["0", "40000", "readings"], ans: 1, why: "Index 0 is the first item, which was set to 40000." }]
      ]},
      { h: "Tuples", b: [
        ["p", "A tuple is like a list that cannot be changed after it is made. Use one for fixed values, such as the pins a device uses."],
        ["code", "py", "PINS = (14, 15, 26)"],
        ["warn", "Trying to change a tuple, such as PINS[0] = 13, causes an error. If you need to change it, use a list."]
      ]},
      { h: "Dictionaries", b: [
        ["p", "A dictionary stores values under names, called keys. Use a key to look a value up."],
        ["code", "py", "limits = {'low': 20000, 'high': 45000}\nprint(limits['high'])"],
        ["table", ["Container", "Ordered?", "Can change?", "Looked up by"], [["list", "yes", "yes", "index number"], ["tuple", "yes", "no", "index number"], ["dict", "no (insertion order)", "yes", "key name"]]],
        ["hint", "For a set of sensor readings taken in order, which container would you use? For the names of the alarm limits?"]
      ]}
    ]
  };

  D["5.5"] = {
    id: "5.5", lessonFile: "5-5.html", codehs: "Unit 5: Python II",
    title: "State: Remembering Between Loops", tags: ["Lesson 5.5"],
    deck: "A device must remember what it is doing. A light that is on stays on until something changes it. That memory is called state.",
    sections: [
      { h: "A state machine", b: [
        ["p", "A state machine is a device that is in exactly one state at a time, and changes state when a condition happens. A toggle switch has two states, ON and OFF."],
        ["svg", STATE_SVG, "A two-state toggle. Each press moves the device to the other state."],
        ["p", "In code, the state is a variable. The loop reads inputs and changes the variable. Outputs follow the state."]
      ]},
      { h: "Toggle on press", b: [
        ["code", "py", "state = False\nlast = 1\n\nwhile True:\n    now = button.value()\n    if now == 0 and last == 1:\n        state = not state\n    last = now\n    led.value(1 if state else 0)\n    sleep(0.02)"],
        ["p", "last remembers the button reading from the previous loop. A press is a change from 1 to 0, called an edge. Checking for the edge means one press toggles once, even if the button is held down for a second."],
        ["predict", { q: "The button is held down for 1 second. How many times does state change?", code: "if now == 0 and last == 1:\n    state = not state", lang: "py", opts: ["Many times", "Once"], ans: 1, why: "The edge check fires only on the change from released to pressed, so holding the button changes state once." }]
      ]},
      { h: "What goes wrong without edges", b: [
        ["warn", "Without the last variable, the test is just now == 0. That is true for the whole time the button is held, so the light flickers on and off many times."],
        ["order", { q: "Put the lines in order for a toggle that changes only once per press.", lines: ["state = False", "last = 1", "while True:", "    now = button.value()", "    if now == 0 and last == 1:", "        state = not state", "    last = now", "    led.value(1 if state else 0)", "    sleep(0.02)"], why: "Set up the state and the last reading first, then read, check the edge, save the reading, and drive the LED.", hint: "last must be updated after it is compared, every loop." }]
      ]}
    ]
  };

  D["5.6"] = {
    id: "5.6", lessonFile: "5-6.html", codehs: "Unit 5: Python II",
    title: "Unit Check: Alarm Controller", tags: ["Unit check"],
    deck: "This unit ends with an alarm: a sensor sets the threshold, a state remembers the alarm, and a reset button clears it.",
    sections: [
      { h: "Design the alarm", b: [
        ["p", "The alarm has two states: SAFE and ALARM. In SAFE, the LED is off. When the dial reads above the threshold, the state changes to ALARM and the LED turns on."],
        ["p", "ALARM stays on even after the dial drops. Only a button press clears the alarm and returns to SAFE. This is called a latch."],
        ["hint", "Your program must include: a state variable, an if that checks the threshold, an edge check for the reset button, and a function for reading the dial in volts."]
      ]},
      { h: "Check yourself", b: [
        ["p", "Explain why the alarm state must be remembered between loops. Name the variable that holds it."],
        ["hint", "A strong answer says the state keeps the alarm on after the dial falls, and names the variable."]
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
