/* Notes for the v6 course, Unit 2: Electrical Foundations. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["2.1"] = {
    id: "2.1", lessonFile: "2-1.html", codehs: "Unit 2: Electrical Foundations",
    title: "Voltage: The Push That Moves Charge", tags: ["Lesson 2.1"],
    deck: "Voltage is the push that makes charge move. Batteries, USB ports, and wall outlets all supply different amounts of it.",
    sections: [
      { h: "What voltage is", b: [
        ["p", "Voltage is the difference in electrical energy between two points in a circuit. It is measured in volts (V). A higher voltage pushes charge harder, the way a higher water pressure pushes more water through a pipe."],
        ["p", "Voltage is always measured between two points. A battery has two terminals, and the voltage is the difference between them."]
      ]},
      { h: "Common voltages", b: [
        ["p", "A AA battery supplies about 1.5 V. A USB port supplies 5 V. A wall outlet in the United States supplies about 120 V. Many countries use about 230 V."],
        ["p", "The same device often needs a different plug in another country because the voltage is different. A device built for 120 V can be damaged by 230 V, which is why travel adapters change the plug but not the voltage."],
        ["hint", "Look at the label on a charger you own. What voltage does it output, and what voltage does it accept?"]
      ]}
    ]
  };

  D["2.2"] = {
    id: "2.2", lessonFile: "2-2.html", codehs: "Unit 2: Electrical Foundations",
    title: "Current: The Flow", tags: ["Lesson 2.2"],
    deck: "Current is how much charge flows each second. A small current can still hurt you, and a large one can start a fire.",
    sections: [
      { h: "What current is", b: [
        ["p", "Current is the flow of electric charge through a circuit. It is measured in amps (A). One amp means about 6.2 billion billion electrons pass a point each second."],
        ["p", "Current flows only when there is a complete loop from the source, through the device, and back to the source. If the loop is broken, current stops."]
      ]},
      { h: "Why small currents matter", b: [
        ["p", "A phone charger may supply less than 2 A. A household circuit may carry 15 A or 20 A. A few hundredths of an amp passing through the human body can stop the heart."],
        ["hint", "Current is what does the damage. Voltage is how hard the push is. Keep both in mind when you read a label."]
      ]}
    ]
  };

  D["2.3"] = {
    id: "2.3", lessonFile: "2-3.html", codehs: "Unit 2: Electrical Foundations",
    title: "Resistance and Ohm's Law", tags: ["Lesson 2.3"],
    deck: "Resistance slows current down. Ohm's law ties voltage, current, and resistance together in one equation.",
    sections: [
      { h: "Resistance", b: [
        ["p", "Resistance is how much a material opposes the flow of current. It is measured in ohms (the symbol is the Greek letter omega). A resistor is a part made to have a set amount of resistance."],
        ["p", "Resistors protect parts. An LED needs a resistor in series, or too much current will burn it out."]
      ]},
      { h: "Ohm's law", b: [
        ["p", "Ohm's law says V = I x R. Voltage equals current times resistance. If you know any two values, you can calculate the third."],
        ["p", "Example: a 9 V battery connected through a 300 ohm resistor pushes a current of 9 divided by 300, which is 0.03 A, or 30 mA."],
        ["hint", "Try it yourself: a 5 V supply connected through a 220 ohm resistor. What current flows?"]
      ]}
    ]
  };

  D["2.4"] = {
    id: "2.4", lessonFile: "2-4.html", codehs: "Unit 2: Electrical Foundations",
    title: "Power in Watts", tags: ["Lesson 2.4"],
    deck: "Power is how fast a device uses energy. The label on a device tells you its power, and that number explains a lot about it.",
    sections: [
      { h: "Power", b: [
        ["p", "Power is measured in watts (W). It is calculated as P = V x I: voltage times current. A device rated at 1,000 W uses 1,000 joules of energy every second."],
        ["p", "Power also tells you how fast a battery drains. A 5 W phone charger delivers less energy per second than a 1,000 W microwave."]
      ]},
      { h: "Reading a label", b: [
        ["p", "A phone charger might be labeled 5 V, 2 A. Its power is 5 x 2 = 10 W. A microwave might be labeled 120 V, 10 A. Its power is 1,200 W."],
        ["hint", "Why can a phone charger run for hours while a microwave runs for minutes? Use power and energy in your answer."]
      ]}
    ]
  };

  D["2.5"] = {
    id: "2.5", lessonFile: "2-5.html", codehs: "Unit 2: Electrical Foundations",
    title: "Series and Parallel Circuits", tags: ["Lesson 2.5"],
    deck: "Parts can be wired in a single path or in branches. The choice decides what happens when one part fails.",
    sections: [
      { h: "Series", b: [
        ["p", "In a series circuit, the parts sit on one path, so the same current flows through each part. If one part breaks, the whole circuit stops. Old holiday light strings worked this way."],
        ["p", "Resistances in series add together. Two 100 ohm resistors in series act like one 200 ohm resistor."]
      ]},
      { h: "Parallel", b: [
        ["p", "In a parallel circuit, each part has its own branch connected to the same voltage. If one branch breaks, the others keep working. Household outlets are wired in parallel."],
        ["p", "Current splits between branches. The total current from the source is the sum of the currents in each branch."],
        ["hint", "Which type would you use for a string of lights where one failure should not turn off the rest?"]
      ]}
    ]
  };

  D["2.6"] = {
    id: "2.6", lessonFile: "2-6.html", codehs: "Unit 2: Electrical Foundations",
    title: "Batteries and Runtime", tags: ["Lesson 2.6"],
    deck: "Battery capacity is the amount of charge a battery can store. Runtime is how long it lasts, and it depends on how much power the device uses.",
    sections: [
      { h: "Capacity", b: [
        ["p", "Battery capacity is often measured in milliamp-hours (mAh). A 3,000 mAh battery can supply 3,000 mA for one hour, or 300 mA for ten hours, in theory."],
        ["p", "Real batteries lose some capacity to heat and to age. Actual runtime is usually shorter than the calculation."]
      ]},
      { h: "Estimating runtime", b: [
        ["p", "Runtime in hours is about the battery capacity in mAh divided by the device current in mA. A 2,000 mAh battery powering a 200 mA sensor lasts about 10 hours."],
        ["hint", "Estimate how long a 1,000 mAh battery lasts with a 50 mA device, then with a 500 mA device. Which result surprises you?"]
      ]}
    ]
  };

  D["2.7"] = {
    id: "2.7", lessonFile: "2-7.html", codehs: "Unit 2: Electrical Foundations",
    title: "Electrical Safety", tags: ["Lesson 2.7"],
    deck: "Electricity can injure people and start fires. Fuses, grounding, and interlocks exist because someone learned the hard way.",
    sections: [
      { h: "Protection devices", b: [
        ["p", "A fuse melts when current gets too high, which breaks the circuit before wires overheat. A circuit breaker does the same job and can be reset."],
        ["p", "Grounding gives fault current a safe path to earth, so a short circuit trips the breaker instead of energizing a metal case."]
      ]},
      { h: "Interlocks", b: [
        ["p", "A microwave has interlock switches on the door. The magnetron cannot run unless the door is closed and latched. The interlock is an embedded system working as a safety device."],
        ["hint", "Why should a safety interlock fail safe? What should happen if its sensor breaks?"]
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
