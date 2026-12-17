/* Notes for the v6 course, Unit 11: Crime and Justice. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var TDOA_SVG = '<svg viewBox="0 0 520 210" role="img" aria-label="Three microphones hear one gunshot at slightly different times, which places the sound source"><circle cx="90" cy="40" r="14" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="90" y="24" font-size="12" fill="#EAEFF6" text-anchor="middle">Mic A</text><circle cx="430" cy="40" r="14" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="430" y="24" font-size="12" fill="#EAEFF6" text-anchor="middle">Mic B</text><circle cx="260" cy="180" r="14" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="206" font-size="12" fill="#EAEFF6" text-anchor="middle">Mic C</text><circle cx="230" cy="100" r="7" fill="#FCA5A5"/><text x="230" y="90" font-size="12" fill="#FCA5A5" text-anchor="middle">shot</text><path d="M230 100 L90 40" stroke="#8B9AAE" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M230 100 L430 40" stroke="#8B9AAE" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M230 100 L260 180" stroke="#8B9AAE" stroke-width="1.5" stroke-dasharray="5 4"/><text x="260" y="150" font-size="11" fill="#B7C3D4">Mic A hears it first, C next, B last. The time gaps place the shot.</text></svg>';

  var PLATE_SVG = '<svg viewBox="0 0 520 120" role="img" aria-label="A plate reader reads characters: one misread character sends the match to the wrong car"><rect x="20" y="30" width="200" height="60" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="120" y="68" font-size="24" font-weight="700" fill="#EAEFF6" text-anchor="middle">ABC 8D2</text><path d="M230 60 H270" stroke="#8B9AAE" stroke-width="2.5"/><rect x="280" y="30" width="220" height="60" rx="8" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="390" y="56" font-size="13" fill="#EAEFF6" text-anchor="middle">read as ABC 8B2</text><text x="390" y="76" font-size="11" fill="#FCA5A5" text-anchor="middle">one wrong letter, wrong car</text></svg>';

  D["11.1"] = {
    id: "11.1", lessonFile: "11-1.html", codehs: "Unit 11: Crime and Justice",
    title: "Sensors as Witnesses", tags: ["Lesson 11.1"],
    deck: "A device that records data can become evidence. Before evidence counts, someone has to show where it came from and that nobody changed it.",
    sections: [
      { h: "Data becomes evidence", b: [
        ["p", "Embedded devices record time, location, sound, and images. Courts and investigators use these records as evidence, but a record is only as good as the device and the process that handled it."],
        ["p", "The question is not only what the record says. It is whether the device's clock was right, whether the sensor worked, and whether anyone could have changed the data."],
        ["hint", "Name one device in your life that keeps a record of where you were or what you did. Who could ask for that record?"]
      ]},
      { h: "Chain of custody", b: [
        ["p", "Chain of custody is the written record of who handled a piece of evidence, when, and what they did with it. A break in the chain can make evidence unusable, even if it is accurate."],
        ["order", { q: "Put the steps in order for handling digital evidence from a device.", lines: ["Record the device, its serial number, and the time it was seized", "Copy the data without changing the original", "Label and store the copy and the original", "Record every person who accesses the copy", "Analyze the copy and report the results"], why: "The original must be preserved before anyone looks at it, and every handoff is written down.", hint: "Analysis is the last step, not the first." }]
      ]},
      { h: "Clocks and time", b: [
        ["warn", "A device clock can be wrong, drift, or reset. A time stamp is a claim, not a fact, until it is checked against another source."],
        ["predict", { q: "A camera's clock is 15 minutes slow. A recording shows a car at 10:05. When did the car actually pass?", code: "", lang: "py", opts: ["10:05", "10:20", "9:50"], ans: 1, why: "A clock 15 minutes slow shows a time earlier than the real time. The real time is 15 minutes later." }]
      ]}
    ]
  };

  D["11.2"] = {
    id: "11.2", lessonFile: "11-2.html", codehs: "Unit 11: Crime and Justice",
    title: "Gunshot Detection by Sound", tags: ["Lesson 11.2"],
    deck: "Some cities place microphones on buildings that listen for gunfire. The system finds a location by comparing when each microphone heard the sound.",
    sections: [
      { h: "Time difference of arrival", b: [
        ["p", "Sound travels at about 343 meters per second. A microphone that is closer hears a sound first. When several microphones hear the same sound, the time gaps between them place the sound source on a map."],
        ["svg", TDOA_SVG, "Three microphones hear one sound. The order and gaps of arrival locate the source."],
        ["predict", { q: "Mic A hears a shot at 0.000 s, Mic B at 0.003 s, and Mic C at 0.001 s. Which microphone is closest to the shot?", code: "", lang: "py", opts: ["Mic A", "Mic B", "Mic C"], ans: 0, why: "The first one to hear a sound is closest. Mic A hears it first, so it is the closest." }]
      ]},
      { h: "Accuracy limits", b: [
        ["p", "A fireworks show, a car backfire, or a construction tool can sound like a gunshot. Systems can report false alerts, and each alert must be checked by a person."],
        ["p", "Location accuracy depends on how many microphones hear the sound and how well the time gaps are measured. A small timing error can move the estimated location by many meters."],
        ["cards", [["Why is a false alert a problem?", "It can send police to the wrong place and make people trust the system less, even when it works in most cases."], ["What should a city publish?", "Its accuracy rates, how alerts are reviewed, and how long recordings are kept."]]]
      ]}
    ]
  };

  D["11.3"] = {
    id: "11.3", lessonFile: "11-3.html", codehs: "Unit 11: Crime and Justice",
    title: "License Plate Readers", tags: ["Lesson 11.3"],
    deck: "A plate reader camera reads every car that passes and checks each plate against a list. A single misread character can send the match to the wrong car.",
    sections: [
      { h: "How a reader works", b: [
        ["p", "A camera captures an image, a program finds the plate, and optical character recognition (OCR) turns the characters into text. The text is compared with a list of plates of interest."],
        ["svg", PLATE_SVG, "One misread character changes the plate, and the match goes to the wrong car."],
        ["p", "Readers record every plate they see, including plates with no match. The data is kept, sometimes for a long time, which is why retention rules matter."]
      ]},
      { h: "Errors and retention", b: [
        ["predict", { q: "A reader reads 8 where the plate has B. Which is the most likely result?", code: "", lang: "py", opts: ["A correct match", "A match to the wrong car", "The reader stops working"], ans: 1, why: "OCR can confuse similar characters. A wrong character can match a different plate." }],
        ["hint", "What checks would you require before an officer stops a car based on a plate reader match? Name two."]
      ]}
    ]
  };

  D["11.4"] = {
    id: "11.4", lessonFile: "11-4.html", codehs: "Unit 11: Crime and Justice",
    title: "Ankle Monitors and GPS Gaps", tags: ["Lesson 11.4"],
    deck: "A GPS ankle monitor records a location trail. The trail has gaps, and the gaps matter as much as the points.",
    sections: [
      { h: "What the monitor records", b: [
        ["p", "An ankle monitor uses GPS to record its location every few minutes. It also reports tampering and battery status. The data is a trail of points, joined into a route."],
        ["p", "GPS needs a clear view of the sky. Inside a building, near tall walls, or in a parking structure, the device may lose its signal and record no points."],
        ["order", { q: "Put these steps in order for what happens when a monitor loses GPS.", lines: ["The device cannot get a GPS fix", "No location points are recorded for that period", "The trail shows a gap", "Someone must decide whether the gap means a violation or a signal loss"], why: "A gap is not proof of anything. Someone has to check it against other data.", hint: "A gap is missing data, not a location." }]
      ]},
      { h: "Reading a trail", b: [
        ["predict", { q: "A monitor's trail goes silent for 40 minutes inside a building. What does the silence show?", code: "", lang: "py", opts: ["The person left the area", "The device lost its GPS signal, or it was not recording", "The person was in the same spot the whole time"], ans: 1, why: "Silence means no data. It does not prove where the person was, so the gap needs checking." }],
        ["warn", "Do not treat a gap as proof of a violation or of innocence. Check the device's logs, battery records, and fix quality before drawing a conclusion."]
      ]}
    ]
  };

  D["11.5"] = {
    id: "11.5", lessonFile: "11-5.html", codehs: "Unit 11: Crime and Justice",
    title: "Facial Recognition and Error Rates", tags: ["Lesson 11.5"],
    deck: "A face recognition system compares a new image to stored faces and gives a score. The score is not a yes or no, and the error rate can differ between groups of people.",
    sections: [
      { h: "A score, not an answer", b: [
        ["p", "A face system turns each face into a set of numbers and compares them. The result is a similarity score. A threshold decides when the score counts as a match."],
        ["p", "Raising the threshold makes false matches rarer, but misses more true matches. Lowering it does the opposite. Every setting is a tradeoff."],
        ["predict", { q: "A system raises its match threshold. What usually happens?", code: "", lang: "py", opts: ["More false matches", "Fewer false matches, but more missed true matches", "No change"], ans: 1, why: "A higher threshold needs a closer match, so it makes fewer false matches and misses some true ones." }]
      ]},
      { h: "Error rates differ", b: [
        ["p", "The U.S. National Institute of Standards and Technology (NIST) tests face systems and publishes error rates. Its 2019 study found that many systems had higher false match rates for some demographic groups than for others."],
        ["p", "A system that works well on average can still fail more often for some people. Ask for the error rates for each group, not only the average."],
        ["match", [["Threshold", "the score that counts as a match"], ["False match", "a match to someone who is not in the image"], ["Missed match", "a failure to match a person who is in the image"], ["Error rate", "how often a system is wrong, for a given group"]]]
      ]}
    ]
  };

  D["11.6"] = {
    id: "11.6", lessonFile: "11-6.html", codehs: "Unit 11: Crime and Justice",
    title: "Unit Check: Evidence Audit", tags: ["Unit check"],
    deck: "This unit ends with an audit of one device's evidence. Check the clock, the sensor, the chain of custody, and the error rate before you trust the record.",
    sections: [
      { h: "Audit steps", b: [
        ["order", { q: "Put the audit steps in order.", lines: ["Name the device and what it records", "Check the clock against another source", "Check the sensor's error rate or known failure modes", "Trace the chain of custody from collection to analysis", "State how confident you are in the record and why"], why: "The clock and sensor come before the custody trail, because a wrong clock or sensor makes the trail meaningless.", hint: "Your confidence statement should name the weakest link in the chain." }],
        ["hint", "Your audit must include: the device, the clock check, the error or failure mode, the custody steps, and a confidence statement."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["Chain of custody", "the written record of who handled evidence and when"], ["TDOA", "locating a sound by the time gaps between microphones"], ["OCR", "turning an image of characters into text"], ["GPS gap", "missing location data, not proof of a location"]]],
        ["p", "Explain why a record with a wrong clock can be worse than no record at all."]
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
