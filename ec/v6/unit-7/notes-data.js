/* Notes for the v6 course, Unit 7: Home and Consumer Electronics. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var HOME_SVG = '<svg viewBox="0 0 520 220" role="img" aria-label="A smart home hub connects sensors on the left to actuators on the right through a network"><rect x="190" y="70" width="140" height="80" rx="10" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="104" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Hub</text><text x="260" y="126" font-size="11" fill="#B7C3D4" text-anchor="middle">decides, logs, sends</text><rect x="10" y="20" width="140" height="44" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="80" y="47" font-size="12" fill="#EAEFF6" text-anchor="middle">door sensor</text><rect x="10" y="88" width="140" height="44" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="80" y="115" font-size="12" fill="#EAEFF6" text-anchor="middle">motion sensor</text><rect x="10" y="156" width="140" height="44" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="80" y="183" font-size="12" fill="#EAEFF6" text-anchor="middle">microphone</text><rect x="370" y="20" width="140" height="44" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="440" y="47" font-size="12" fill="#EAEFF6" text-anchor="middle">light</text><rect x="370" y="88" width="140" height="44" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="440" y="115" font-size="12" fill="#EAEFF6" text-anchor="middle">lock</text><rect x="370" y="156" width="140" height="44" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="440" y="183" font-size="12" fill="#EAEFF6" text-anchor="middle">speaker</text><path d="M150 42 L190 90" stroke="#8B9AAE" stroke-width="2"/><path d="M150 110 H190" stroke="#8B9AAE" stroke-width="2"/><path d="M150 178 L190 130" stroke="#8B9AAE" stroke-width="2"/><path d="M330 110 H370" stroke="#8B9AAE" stroke-width="2"/><path d="M330 90 L370 42" stroke="#8B9AAE" stroke-width="2"/><path d="M330 130 L370 178" stroke="#8B9AAE" stroke-width="2"/></svg>';

  var WASHER_SVG = '<svg viewBox="0 0 520 150" role="img" aria-label="Washer cycle states: Fill, Wash, Rinse, Spin, Done"><g font-size="13" text-anchor="middle"><rect x="10" y="50" width="90" height="46" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="55" y="78" fill="#EAEFF6">Fill</text><rect x="130" y="50" width="90" height="46" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="175" y="78" fill="#EAEFF6">Wash</text><rect x="250" y="50" width="90" height="46" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="295" y="78" fill="#EAEFF6">Rinse</text><rect x="370" y="50" width="90" height="46" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="415" y="78" fill="#EAEFF6">Spin</text></g><path d="M100 73 H130 M220 73 H250 M340 73 H370" stroke="#8B9AAE" stroke-width="2.5"/><text x="260" y="130" font-size="12" fill="#B7C3D4" text-anchor="middle">a door-open sensor can stop the machine in any state</text></svg>';

  D["7.1"] = {
    id: "7.1", lessonFile: "7-1.html", codehs: "Unit 7: Home and Consumer Electronics",
    title: "The Smart Home", tags: ["Lesson 7.1"],
    deck: "A smart home is a set of embedded systems that sense, decide, and act together through a network. Each device is simple. The system is what makes it powerful and risky.",
    sections: [
      { h: "A house that senses", b: [
        ["p", "A smart home connects sensors (doors, motion, temperature, microphones) and actuators (locks, lights, speakers) through a hub or a cloud service. Each device runs the same sense, decide, act loop you studied in Unit 1."],
        ["svg", HOME_SVG, "A smart home hub. Sensors send signals in, the hub decides, and actuators act. The hub can also send data to the cloud."],
        ["hint", "Pick one room in your home. Name one sensor, one decision, and one actuator that could work together."]
      ]},
      { h: "The network inside", b: [
        ["p", "Smart home devices connect with the wireless choices from Unit 6: Wi-Fi for cameras and speakers, Bluetooth Low Energy for locks and trackers, and Zigbee or Z-Wave for sensors and switches."],
        ["match", [["Hub", "receives sensor data and decides what to do"], ["Actuator", "a device that acts, such as a lock or light"], ["Cloud", "a server outside the house that stores data"], ["Mesh", "devices relay messages for each other"]]]
      ]},
      { h: "Why it matters", b: [
        ["p", "Every connection a device makes is a place where data can leave the house. A device that works without the cloud keeps data inside. A device that needs the cloud sends data out. Knowing which one you have is the first privacy question."]
      ]}
    ]
  };

  D["7.2"] = {
    id: "7.2", lessonFile: "7-2.html", codehs: "Unit 7: Home and Consumer Electronics",
    title: "Appliances as State Machines", tags: ["Lesson 7.2"],
    deck: "A washing machine moves through a fixed set of stages. Each stage is a state, and a sensor decides when to move on. The same design runs a microwave, a dishwasher, and a garage door.",
    sections: [
      { h: "Stages of a washer", b: [
        ["p", "A washer's controller is a state machine, like the one you built in Unit 5. It is in one state at a time: Fill, Wash, Rinse, Spin, or Done. A water level sensor and a timer decide when to move to the next state."],
        ["svg", WASHER_SVG, "The washer cycle as states. A door sensor can stop the machine in any state, which is a safety rule."]
      ]},
      { h: "Safety rules", b: [
        ["p", "Appliances use interlocks. A washer will not spin unless the door is locked. A microwave will not run unless the door is closed. These checks are written as conditions in the state machine, not as extra parts."],
        ["predict", { q: "The washer is in the Spin state and the door sensor reads open. What should the controller do?", code: "", lang: "py", opts: ["Keep spinning", "Stop and go to a safe state", "Skip to Done"], ans: 1, why: "A safety interlock must stop motion when the door opens, no matter which state the machine is in." }]
      ]},
      { h: "Order the cycle", b: [
        ["order", { q: "Put the washer states in the order a normal cycle uses them.", lines: ["Fill", "Wash", "Rinse", "Spin", "Done"], why: "Each state hands off to the next one when its sensor or timer says so.", hint: "Water comes in before anything is washed, and spinning removes water at the end." }]
      ]}
    ]
  };

  D["7.3"] = {
    id: "7.3", lessonFile: "7-3.html", codehs: "Unit 7: Home and Consumer Electronics",
    title: "Voice Assistants and the Microphone", tags: ["Case file"],
    deck: "A smart speaker listens for its wake word. What it does after that depends on where the processing happens, and on what the company keeps.",
    sections: [
      { h: "The case", b: [
        ["p", "In a 2015 murder case in Arkansas, prosecutors asked Amazon for recordings from an Echo smart speaker in the home. Amazon first refused, citing free-speech concerns. Later it handed over data after the defendant agreed to release it."],
        ["p", "The case shows the question every smart speaker raises: what does it hear, what does it keep, and who can ask for it?"]
      ]},
      { h: "How a wake word works", b: [
        ["p", "A speaker runs a small program that listens for the wake word, such as an assistant's name. It processes the sound on the device and does not send it out until the wake word is heard. Once it hears the word, it records the request and sends it to a cloud server for the answer."],
        ["order", { q: "Put the steps in order for a voice request.", lines: ["Listen on the device for the wake word", "Record the request after the wake word", "Send the recording to a cloud server", "The server returns an answer", "The speaker speaks the answer"], why: "Only the recording after the wake word leaves the device.", hint: "Nothing is sent before the wake word is heard." }]
      ]},
      { h: "Questions to ask", b: [
        ["cards", [["Where is the wake word checked?", "On the device, before anything leaves the house. That is the strongest privacy setting you can have."], ["Does the company keep recordings?", "Many do, for a set time, and you can usually delete them in the settings. Check the device's privacy page."], ["Can police ask for them?", "Yes, with a legal request. Companies publish how they respond, and many require a warrant for content."]]],
        ["hint", "For one smart speaker you use, answer all three questions from its settings or privacy page."]
      ]}
    ]
  };

  D["7.4"] = {
    id: "7.4", lessonFile: "7-4.html", codehs: "Unit 7: Home and Consumer Electronics",
    title: "Wearables and the Data They Keep", tags: ["Case file"],
    deck: "A fitness tracker records your heart rate, steps, and sleep all day. That data can tell a story about where you were and what happened.",
    sections: [
      { h: "The case", b: [
        ["p", "In 2015 in Connecticut, a man said he was at home when his wife was killed. Investigators used data from her Fitbit, which had recorded her activity that morning, as part of the evidence about what happened. The data was compared with the story he had told."],
        ["p", "A wearable is a sensor you wear all day. Its data is detailed, continuous, and personal."]
      ]},
      { h: "What it records", b: [
        ["p", "A wearable's accelerometer counts steps, its optical sensor reads heart rate, and its clock time-stamps each sample. Together, these can show when you were moving, resting, or asleep."],
        ["table", ["Sensor", "What it measures", "What it can reveal"], [["Accelerometer", "motion and steps", "when you were active"], ["Optical heart sensor", "pulse", "stress, sleep, illness"], ["GPS (some models)", "location", "where you went"]]],
        ["predict", { q: "A tracker shows no steps from 7 AM to 8 AM. What is the most likely meaning?", code: "", lang: "py", opts: ["You were not moving or wearing it", "The tracker counted too many steps", "The heart sensor is broken"], ans: 0, why: "No steps can mean rest, sleep, or that the device was not being worn. The data alone does not say which." }]
      ]},
      { h: "Time stamps", b: [
        ["warn", "A clock error or a device that is not worn can make the data look wrong. Investigators must check the device's clock and the company's records before trusting a timeline."],
        ["hint", "If a device's clock is 10 minutes slow, how would that change a timeline built from its data?"]
      ]}
    ]
  };

  D["7.5"] = {
    id: "7.5", lessonFile: "7-5.html", codehs: "Unit 7: Home and Consumer Electronics",
    title: "Unit Check: Smart Home Privacy Audit", tags: ["Unit check"],
    deck: "This unit ends with an audit. Pick one device in your home and find out what it senses, what it sends, and what it keeps.",
    sections: [
      { h: "Audit steps", b: [
        ["order", { q: "Put the audit steps in order.", lines: ["Name the device and its sensors", "Find out whether it works without the cloud", "Check what data it sends and how often", "Check how long the company keeps the data", "Write one change you would make"], why: "You need to know what the device collects before you can judge what it sends or keeps.", hint: "Start with what the device senses, then follow the data out of the house." }],
        ["hint", "Your audit should name the device, the data it collects, where the data goes, how long it is kept, and one setting you changed or would change."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["Wake word", "the phrase a speaker listens for on the device"], ["Interlock", "a safety check that stops a machine when a door is open"], ["Wearable", "a sensor worn all day, such as a fitness tracker"], ["Cloud", "a server outside the house that stores data"]]],
        ["p", "Explain why a washer that stops when its door opens is a state-machine rule, not an extra feature."]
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
