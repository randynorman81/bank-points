/* Notes for the v6 course, Unit 10: When Systems Fail. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var FAILMODES_SVG = '<svg viewBox="0 0 520 160" role="img" aria-label="Four kinds of failure: hardware, software, power, and people"><g font-size="13" text-anchor="middle"><rect x="10" y="20" width="115" height="110" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="67" y="50" fill="#EAEFF6" font-weight="700">Hardware</text><text x="67" y="76" fill="#B7C3D4" font-size="11">a sensor or chip breaks</text><rect x="135" y="20" width="115" height="110" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="192" y="50" fill="#EAEFF6" font-weight="700">Software</text><text x="192" y="76" fill="#B7C3D4" font-size="11">a bug or race condition</text><rect x="260" y="20" width="115" height="110" rx="8" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="317" y="50" fill="#EAEFF6" font-weight="700">Power</text><text x="317" y="76" fill="#B7C3D4" font-size="11">voltage drops or spikes</text><rect x="385" y="20" width="125" height="110" rx="8" fill="#151A24" stroke="#34D399" stroke-width="2"/><text x="447" y="50" fill="#EAEFF6" font-weight="700">People</text><text x="447" y="76" fill="#B7C3D4" font-size="11">wrong input or assumption</text></g><text x="260" y="152" font-size="12" fill="#B7C3D4" text-anchor="middle">Most real failures combine two or more of these.</text></svg>';

  D["10.1"] = {
    id: "10.1", lessonFile: "10-1.html", codehs: "Unit 10: When Systems Fail",
    title: "How Systems Fail", tags: ["Lesson 10.1"],
    deck: "Every embedded system will fail eventually. Engineers plan for failure instead of hoping it will not happen.",
    sections: [
      { h: "Four kinds of failure", b: [
        ["p", "A hardware failure is a part that stops working or drifts out of spec, such as a sensor that sticks or a wire that breaks. A software failure is a bug, such as a wrong calculation or a race condition. A power failure is a voltage that drops (a brownout) or spikes. A people failure is a wrong input, a missing step, or a wrong assumption."],
        ["svg", FAILMODES_SVG, "Four kinds of failure. Most real failures combine more than one."],
        ["hint", "For a failure you know about (a phone that froze, a car warning light), name which kind it was."]
      ]},
      { h: "Failure is planned for", b: [
        ["p", "Engineers ask two questions: what is the worst thing this device could do when it fails, and what state should it be in when it fails? The answer to the second question is the safe state."],
        ["predict", { q: "A device loses power in the middle of a cycle. Which question should its designer have answered before it shipped?", code: "", lang: "py", opts: ["What color is the case?", "What is the safe state when power is lost?", "How fast can it sell?"], ans: 1, why: "The safe state decides what the device does when it cannot keep running normally." }]
      ]}
    ]
  };

  D["10.2"] = {
    id: "10.2", lessonFile: "10-2.html", codehs: "Unit 10: When Systems Fail",
    title: "Case: Therac-25", tags: ["Case file"],
    deck: "A radiation therapy machine gave patients massive overdoses in the mid-1980s. Software and missing hardware checks combined to cause the failures.",
    sections: [
      { h: "The case", b: [
        ["p", "The Therac-25 was a radiation therapy machine. Between 1985 and 1987, at least six patients received massive overdoses of radiation. Several died, and others were seriously injured."],
        ["p", "The earlier models had hardware interlocks that stopped the beam in an unsafe setup. The Therac-25 removed those hardware checks and relied on software to do the job."]
      ]},
      { h: "What went wrong", b: [
        ["p", "Investigators found a race condition: when an operator edited the treatment settings quickly, the software could fail to update the beam settings. The software also had a counter that could overflow and show the wrong state."],
        ["order", { q: "Put the failure causes in the order a safe design would fix them.", lines: ["Keep a hardware interlock that stops the beam in an unsafe setup", "Test the software for race conditions and edge cases", "Report and check any error before treatment continues", "Review the design so one bug cannot override every check"], why: "Hardware checks should not depend on software alone. Software needs testing for the cases operators actually do.", hint: "A check that depends only on the software that might be wrong is not a safety check." }],
        ["hint", "Connect this to Lesson 9.1: what would a lockout look like in a radiation machine?"]
      ]}
    ]
  };

  D["10.3"] = {
    id: "10.3", lessonFile: "10-3.html", codehs: "Unit 10: When Systems Fail",
    title: "Case: Ariane 5 and the Overflow", tags: ["Case file"],
    deck: "A rocket exploded 37 seconds after launch in 1996 because reused code converted a number that did not fit. The fix was a boundary test.",
    sections: [
      { h: "The case", b: [
        ["p", "On June 4, 1996, the Ariane 5 rocket veered off course and was destroyed about 37 seconds after launch. The cause was a software conversion. A 64-bit number was converted to a 16-bit integer, and the value was too large to fit."],
        ["p", "The code came from the Ariane 4 rocket, which flew a different path. The conversion was never tested with the values Ariane 5 produced."]
      ]},
      { h: "Range checks", b: [
        ["p", "A signed 16-bit integer holds values from -32768 to 32767. A value outside that range must be caught before it is converted."],
        ["code", "py", "def to_int16(value):\n    if value < -32768 or value > 32767:\n        return None\n    return int(value)"],
        ["predict", { q: "What does to_int16(40000) return?", code: "to_int16(40000)", lang: "py", opts: ["40000", "None", "-25536"], ans: 1, why: "40000 is above 32767, so it is rejected and the function returns None." }],
        ["predict", { q: "What does to_int16(-200) return?", code: "to_int16(-200)", lang: "py", opts: ["-200", "None"], ans: 0, why: "-200 is inside the allowed range, so it is converted and returned." }]
      ]},
      { h: "Test the edges", b: [
        ["p", "Boundary values are the edges of a range: the smallest and largest allowed values, and one past each edge. Test all of them, because bugs cluster at the edges."],
        ["order", { q: "Put the test values in order from the lowest to the highest.", lines: ["-32769", "-32768", "0", "32767", "32768"], why: "These are the boundaries: one below the minimum, the minimum, a middle value, the maximum, and one above the maximum.", hint: "Boundary tests go just outside the range too." }],
        ["hint", "Your test for to_int16 must include -32768, 32767, -32769, and 32768. Which of those should return None?"]
      ]}
    ]
  };

  D["10.4"] = {
    id: "10.4", lessonFile: "10-4.html", codehs: "Unit 10: When Systems Fail",
    title: "Fail-Safe and Fail-Secure", tags: ["Lesson 10.4"],
    deck: "When a system fails, it should move to a safe state. The safe state is not always the same. A fire exit must open, but a vault must stay closed.",
    sections: [
      { h: "Two kinds of safe state", b: [
        ["p", "A fail-safe design moves to the state that is safest for people when it fails. A fail-secure design keeps the system locked or protected when it fails."],
        ["table", ["Device", "Safe state when it fails", "Type"], [["Fire exit door", "unlocks and opens", "fail-safe"], ["Vault door", "stays locked", "fail-secure"], ["Train crossing gate", "goes down (closed to traffic)", "fail-safe"], ["Smart lock", "stays locked", "fail-secure"]]],
        ["p", "The right answer depends on who is affected. A door that might trap someone in a fire must fail open. A door that protects money must fail closed."],
        ["predict", { q: "A smart lock loses its network and cannot check a PIN. What is the right design?", code: "", lang: "py", opts: ["Unlock immediately", "Stay locked and wait for a local check"], ans: 1, why: "Fail-secure: the lock stays protected. Local checks or a manual key keep access available." }]
      ]},
      { h: "Write the rule", b: [
        ["code", "py", "def door_state(power_ok, sensor_ok, fire_alarm):\n    if fire_alarm:\n        return 'unlocked'   # fail-safe for people\n    if not power_ok or not sensor_ok:\n        return 'locked'     # fail-secure\n    return 'locked'"],
        ["hint", "Why does the fire alarm check come first? What would happen if it came last?"]
      ]}
    ]
  };

  D["10.5"] = {
    id: "10.5", lessonFile: "10-5.html", codehs: "Unit 10: When Systems Fail",
    title: "Watchdogs, Resets and Brownouts", tags: ["Lesson 10.5"],
    deck: "A program that freezes cannot fix itself. A watchdog timer resets the system unless the program proves it is still running.",
    sections: [
      { h: "The watchdog", b: [
        ["p", "A watchdog timer counts down on its own clock. The program must reset the timer, called kicking the watchdog, before it reaches zero. If the program freezes, the timer reaches zero and the device restarts."],
        ["table", ["Event", "What the watchdog does"], [["Program runs normally", "kicked before it expires, no reset"], ["Program freezes", "expires, device resets"], ["Brownout (voltage drops)", "device may reset or behave oddly"]]],
        ["predict", { q: "A watchdog is set to 2 seconds. The main loop takes 3 seconds and kicks only at the end. What happens?", code: "", lang: "py", opts: ["Nothing; it is fine", "It resets every time, because the kick comes too late"], ans: 1, why: "The timer expires before each kick, so the device keeps resetting. The kick must happen within the time limit." }]
      ]},
      { h: "Brownouts", b: [
        ["p", "A brownout is a drop in voltage that is not enough to turn the device off. A microcontroller can behave strangely during a brownout, so many include a brownout detector that holds the chip in reset until the voltage is stable."],
        ["warn", "Never assume a reset is harmless. A device that resets in the middle of an action can leave a door, valve, or motor in an unknown state."],
        ["hint", "Name one action that should be finished before a reset is allowed, and one that should be safe to stop at any moment."]
      ]}
    ]
  };

  D["10.6"] = {
    id: "10.6", lessonFile: "10-6.html", codehs: "Unit 10: When Systems Fail",
    title: "Redundancy and Voting", tags: ["Lesson 10.6"],
    deck: "One sensor can fail. Three sensors and a vote can keep working when one of them is wrong. The 737 MAX case shows what happens when a system depends on one sensor.",
    sections: [
      { h: "The case", b: [
        ["p", "In 2018 and 2019, two Boeing 737 MAX airplanes crashed. The flight software, called MCAS, pushed the nose down based on one angle-of-attack sensor. When that sensor gave a wrong reading, the software kept acting on it."],
        ["p", "The lesson is about single points of failure: one part whose failure stops the whole system or drives it into danger."]
      ]},
      { h: "Voting", b: [
        ["p", "Triple redundancy uses three sensors and takes the middle value. A median vote ignores one wrong sensor, because the other two agree."],
        ["code", "py", "def vote(a, b, c):\n    return sorted([a, b, c])[1]"],
        ["predict", { q: "Three sensors read 20, 21, and 999. What does vote(20, 21, 999) return?", code: "vote(20, 21, 999)", lang: "py", opts: ["999", "21", "20"], ans: 1, why: "Sorted, the values are 20, 21, 999. The middle one is 21, so the bad 999 reading is ignored." }],
        ["hint", "What if two sensors are wrong and agree? Can a median vote catch that? What would you add?"]
      ]}
    ]
  };

  D["10.7"] = {
    id: "10.7", lessonFile: "10-7.html", codehs: "Unit 10: When Systems Fail",
    title: "Unit Check: Failure Analysis Report", tags: ["Unit check"],
    deck: "This unit ends with a report. Pick one device, list how it can fail, decide its safe state, and say how you would find out it failed.",
    sections: [
      { h: "Report steps", b: [
        ["order", { q: "Put the report steps in order.", lines: ["Name the device and its main job", "List at least three ways it can fail, one per kind", "For each failure, decide the safe state", "Say how the device would detect the failure", "Name one test that would catch it"], why: "You must know how it fails before you can choose a safe state or a test.", hint: "Name a failure in each of the four kinds if you can: hardware, software, power, and people." }],
        ["hint", "Your report must include: the device, three failures, a safe state for each, a detection method, and one test."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["Watchdog", "a timer that resets the system unless the program proves it is running"], ["Brownout", "a voltage drop that is not enough to turn the device off"], ["Fail-safe", "moves to the state that is safest for people"], ["Redundancy", "extra sensors or parts that keep the system working"]]],
        ["p", "Explain why a single sensor is a risk, and how voting reduces it."]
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
