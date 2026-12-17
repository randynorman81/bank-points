/* Notes for the v6 course, Unit 1: What Embedded Systems Are and Why They Matter. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});
  var SVG_STYLE = 'font-family:Segoe UI,Arial,sans-serif';

  D["1.1"] = {
    id: "1.1", lessonFile: "1-1.html", codehs: "Unit 1: What Embedded Systems Are",
    title: "What Makes a Computer Embedded?", tags: ["Lesson 1.1"],
    deck: "Your laptop can run almost any app. The computer inside a microwave can only do one job. That difference is what makes a system embedded.",
    sections: [
      { h: "Two kinds of computers", b: [
        ["p", "A general-purpose computer, such as a laptop or phone, is built to run many different programs. You can install a game, a spreadsheet, or a web browser, and the same machine does all of them."],
        ["p", "An embedded system is a computer built into a larger product to do one specific job. The microwave's computer controls the timer and the magnetron. It does not run apps, and you cannot install a new one."],
        ["svg", '<svg viewBox="0 0 520 150" role="img" aria-label="General-purpose computer runs many apps; embedded system does one job"><rect x="10" y="10" width="240" height="130" rx="10" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="130" y="38" font-size="15" font-weight="700" fill="#EAEFF6" text-anchor="middle">General-purpose</text><text x="130" y="62" font-size="12.5" fill="#B7C3D4" text-anchor="middle">many apps</text><text x="130" y="100" font-size="12.5" fill="#8B9AAE" text-anchor="middle">laptop, phone</text><rect x="270" y="10" width="240" height="130" rx="10" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="390" y="38" font-size="15" font-weight="700" fill="#EAEFF6" text-anchor="middle">Embedded</text><text x="390" y="62" font-size="12.5" fill="#B7C3D4" text-anchor="middle">one job</text><text x="390" y="100" font-size="12.5" fill="#8B9AAE" text-anchor="middle">microwave, car brake</text></svg>'],
        ["hint", "Question to answer: which one would you need to change to play a new game?"]
      ]},
      { h: "Who decides what it does?", b: [
        ["p", "The program inside an embedded system was written by an engineer before the product was sold. The user does not choose the program. This is why a phone can change apps, but a microwave will always be a microwave."],
        ["p", "Key question for this unit: who decides what the system does, and what happens when that decision is wrong?"]
      ]}
    ]
  };

  D["1.2"] = {
    id: "1.2", lessonFile: "1-2.html", codehs: "Unit 1: What Embedded Systems Are",
    title: "Sense, Decide, Act", tags: ["Lesson 1.2"],
    deck: "Almost every embedded system runs the same loop: it senses something, decides what to do, and then acts.",
    sections: [
      { h: "The loop", b: [
        ["p", "Inputs come from sensors, which turn the physical world into numbers. The program is the decision. Outputs are the actions: motors, lights, screens, and speakers."],
        ["svg", '<svg viewBox="0 0 560 110" role="img" aria-label="Sensor, then Decision, then Output"><rect x="10" y="30" width="150" height="56" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="85" y="55" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Sense</text><text x="85" y="74" font-size="12" fill="#B7C3D4" text-anchor="middle">input</text><rect x="205" y="30" width="150" height="56" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="280" y="55" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Decide</text><text x="280" y="74" font-size="12" fill="#B7C3D4" text-anchor="middle">the program</text><rect x="400" y="30" width="150" height="56" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="475" y="55" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Act</text><text x="475" y="74" font-size="12" fill="#B7C3D4" text-anchor="middle">output</text><path d="M166 58 H196" stroke="#8B9AAE" stroke-width="2.5"/><path d="M361 58 H391" stroke="#8B9AAE" stroke-width="2.5"/></svg>']
      ]},
      { h: "A microwave, step by step", b: [
        ["p", "The door sensor reports closed. The program decides it is safe to cook. The magnetron turns on and the timer counts down. When the door opens, the program turns the magnetron off, which is the same loop running again."],
        ["hint", "Every embedded system you study in this course has this loop. When you analyze a device, name the sensor, the decision, and the output."]
      ]}
    ]
  };

  D["1.3"] = {
    id: "1.3", lessonFile: "1-3.html", codehs: "Unit 1: What Embedded Systems Are",
    title: "The Hardware Family", tags: ["Lesson 1.3"],
    deck: "Embedded systems use different kinds of chips. Choosing one means balancing cost, power, speed, and safety.",
    sections: [
      { h: "The chips", b: [
        ["p", "A microcontroller is a small computer on one chip, with its own memory and input and output pins. It is common in toys, appliances, and car parts."],
        ["p", "A microprocessor is the main chip in a computer. It runs an operating system and needs other chips around it for memory and input and output."],
        ["p", "A system on a chip (SoC) puts a processor, memory, and radios on one chip. Your phone uses one."],
        ["p", "A DSP (digital signal processor) is built to do fast math on signals, such as sound or radio. An FPGA is a chip you can wire into a custom circuit. An ASIC is a chip built for one job, such as a camera's image processor. A PLC (programmable logic controller) runs factory machines."],
        ["p", "A small computer such as a Raspberry Pi is a full computer on a small board. It runs an operating system, so it is more capable than a microcontroller but uses more power."]
      ]},
      { h: "How to choose", b: [
        ["p", "Engineers compare four things: cost per unit, how much power the device can use, how fast it must react, and what happens if it fails. A battery-powered sensor usually needs a microcontroller. A home security hub may need a small computer."],
        ["hint", "Pick one device from home, a car, or a store. Which chip would you guess it uses, and what reason would you give?"]
      ]}
    ]
  };

  D["1.4"] = {
    id: "1.4", lessonFile: "1-4.html", codehs: "Unit 1: What Embedded Systems Are",
    title: "A System Tour", tags: ["Lesson 1.4"],
    deck: "Embedded systems are everywhere, mostly without anyone noticing. A tour of one home, one car, and one store shows how many there are.",
    sections: [
      { h: "A home", b: [
        ["p", "A refrigerator controls its temperature with a sensor and a compressor. A thermostat reads the room and runs the furnace or air conditioner. A smoke alarm senses smoke and sounds a horn. A garage door opener reads a remote and drives a motor."]
      ]},
      { h: "A car", b: [
        ["p", "A modern car has dozens of embedded systems. The brake controller reads wheel speed sensors. The airbag controller decides in milliseconds whether to deploy. The engine controller reads the throttle and oxygen sensors and adjusts fuel."]
      ]},
      { h: "A store", b: [
        ["p", "A store has a card reader, a point-of-sale terminal, a receipt printer, and a barcode scanner. Each one senses something and acts on it. The point-of-sale terminal is a good example of an embedded system that connects to a network."],
        ["hint", "Label the sensors and actuators in one room of your home before the next class."]
      ]}
    ]
  };

  D["1.5"] = {
    id: "1.5", lessonFile: "1-5.html", codehs: "Unit 1: What Embedded Systems Are",
    title: "Unit Check and Glossary", tags: ["Unit check"],
    deck: "Use these words in every lesson this year. If you can define them, you are ready for Unit 2.",
    sections: [
      { h: "Glossary", b: [
        ["p", "Embedded system: a computer built into a product to do one job."],
        ["p", "Sensor: a part that turns something physical, such as heat or light, into a signal the computer can read."],
        ["p", "Actuator: a part that acts on the physical world, such as a motor, a light, or a speaker."],
        ["p", "Firmware: the program stored inside an embedded system. It is usually not changed by the user."],
        ["p", "Real time: a system that must respond within a set time limit, such as an airbag controller."]
      ]},
      { h: "Check yourself", b: [
        ["p", "Explain the sense, decide, act loop using a device you use every day. Name the sensor, the decision, and the output."],
        ["hint", "Your answer should name one real device, the sensor it uses, the decision it makes, and the action it takes."]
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
