/* Notes for the v6 course, Unit 13: Artificial Intelligence in Embedded Systems. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var SPLIT_SVG = '<svg viewBox="0 0 520 150" role="img" aria-label="Training happens on a large computer; the small trained model then runs on the device"><rect x="10" y="30" width="200" height="90" rx="10" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="110" y="62" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Training</text><text x="110" y="84" font-size="11" fill="#B7C3D4" text-anchor="middle">large computer, many examples</text><text x="110" y="104" font-size="11" fill="#B7C3D4" text-anchor="middle">slow, done once</text><path d="M215 75 H300" stroke="#8B9AAE" stroke-width="2.5"/><text x="258" y="66" font-size="11" fill="#EAEFF6" text-anchor="middle">model</text><rect x="310" y="30" width="200" height="90" rx="10" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="410" y="62" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Inference</text><text x="410" y="84" font-size="11" fill="#B7C3D4" text-anchor="middle">small microcontroller</text><text x="410" y="104" font-size="11" fill="#B7C3D4" text-anchor="middle">fast, runs many times</text></svg>';

  D["13.1"] = {
    id: "13.1", lessonFile: "13-1.html", codehs: "Unit 13: Artificial Intelligence in Embedded Systems",
    title: "AI on a Small Device", tags: ["Lesson 13.1"],
    deck: "Most AI is trained on large computers, then run on small ones. A microcontroller can run a small trained model, but it cannot learn new things on its own.",
    sections: [
      { h: "Training and inference", b: [
        ["p", "Training is the work of building a model from many examples. It needs a lot of memory and time, so it is usually done on a powerful computer. Inference is using the finished model to make a decision. Inference is fast enough for a small device."],
        ["svg", SPLIT_SVG, "Training happens once on a large computer. The small device runs inference, using the trained model, many times."],
        ["predict", { q: "A doorbell camera recognizes a person in under a second on a small chip. Which part is most likely happening on that chip?", code: "", lang: "py", opts: ["Training a new model", "Inference with a model trained earlier"], ans: 1, why: "Training needs far more power and memory than a small chip has. The chip runs a trained model, which is inference." }]
      ]},
      { h: "Why run it on the device", b: [
        ["p", "Running on the device keeps data private and works without a network connection. It also reduces delay, because the decision does not wait for a server."],
        ["p", "The limits are memory, speed, and power. A small model must fit in a few hundred kilobytes, which means it can do only simple tasks."],
        ["match", [["Training", "building a model from many examples"], ["Inference", "using a trained model to make a decision"], ["Model", "the trained result that inference uses"], ["Edge device", "a small device that runs inference near the sensor"]]]
      ]}
    ]
  };

  D["13.2"] = {
    id: "13.2", lessonFile: "13-2.html", codehs: "Unit 13: Artificial Intelligence in Embedded Systems",
    title: "Teaching a Machine by Example", tags: ["Lesson 13.2"],
    deck: "A classifier learns from labeled examples. It does not follow rules written by a programmer; it finds a pattern in the examples and uses it on new readings.",
    sections: [
      { h: "Labeled examples", b: [
        ["p", "Training data is a set of examples, each with a label. For a light sensor, the examples might be readings labeled on (light on) or off (light off)."],
        ["code", "py", "light_on = [800, 820, 790]\nlight_off = [100, 120, 90]\n\ndef average(xs):\n    return sum(xs) / len(xs)\n\ndef classify(x):\n    if abs(x - average(light_on)) < abs(x - average(light_off)):\n        return 'on'\n    return 'off'\n\nprint(classify(780))\nprint(classify(95))"],
        ["p", "This classifier finds the average of each group. A new reading goes to whichever average it is closer to. That is a simple nearest-average method."],
        ["predict", { q: "What does classify(780) print?", code: "print(classify(780))", lang: "py", opts: ["on", "off"], ans: 0, why: "The on average is about 803 and the off average is about 103. 780 is much closer to 803." }]
      ]},
      { h: "New readings", b: [
        ["p", "The classifier only knows the examples it was given. A reading that is far from every example may still get a label, and the label may be wrong. A good training set includes examples across the full range the device will see."],
        ["hint", "Try it: what does classify(450) return? Is that a reliable answer? What examples would you add to make it better?"]
      ]}
    ]
  };

  D["13.3"] = {
    id: "13.3", lessonFile: "13-3.html", codehs: "Unit 13: Artificial Intelligence in Embedded Systems",
    title: "Errors, Bias, and Confusion Matrices", tags: ["Lesson 13.3"],
    deck: "Every classifier makes mistakes. Counting the kinds of mistakes, and who they affect, is how engineers decide whether a system is safe enough to use.",
    sections: [
      { h: "Four outcomes", b: [
        ["p", "A classifier's results fall into four groups. A true positive is a correct alarm. A false positive is an alarm with nothing to alarm about. A false negative is a missed event. A true negative is a correct all-clear."],
        ["table", ["", "Actually positive", "Actually negative"], [["Predicted positive", "true positive (caught)", "false positive (false alarm)"], ["Predicted negative", "false negative (missed)", "true negative (correct)"]]],
        ["predict", { q: "A smoke alarm sounds when there is no smoke. Which kind of error is this?", code: "", lang: "py", opts: ["True positive", "False positive", "False negative"], ans: 1, why: "The alarm predicted smoke, and there was none. That is a false positive." }]
      ]},
      { h: "Which error is worse", b: [
        ["p", "The cost of each error depends on the job. A missed fire is a false negative and can be deadly. A false alarm is a false positive and is annoying but usually safer. A system should be tuned for the error that does more harm."],
        ["warn", "A high overall accuracy can hide a bad error rate. A test set that is 95% negative can reach 95% accuracy by always saying no."],
        ["hint", "For a classifier that detects a gas leak, which error must be rarest? Why?"]
      ]},
      { h: "Bias in the data", b: [
        ["p", "A classifier learns from its training data. If the examples leave out some conditions, the device will fail on them. A night-vision sensor trained only in daylight will fail at night."],
        ["match", [["Confusion matrix", "a table of correct and wrong predictions"], ["False positive", "a predicted event that did not happen"], ["False negative", "an event the system missed"], ["Bias", "a pattern in the data that makes the system wrong for some cases"]]]
      ]}
    ]
  };

  D["13.4"] = {
    id: "13.4", lessonFile: "13-4.html", codehs: "Unit 13: Artificial Intelligence in Embedded Systems",
    title: "Unit Check: Designing an On-Device Classifier", tags: ["Unit check"],
    deck: "This unit ends with a design. Pick a classifier for a small device, list its labels and training data, and decide which error matters most.",
    sections: [
      { h: "Design steps", b: [
        ["order", { q: "Put the design steps in order.", lines: ["Name the job the classifier must do", "List the labels and collect examples for each", "Check the examples cover the full range of conditions", "Count the four outcomes on a test set", "Decide which error must be rarest and tune for it"], why: "The job decides the labels, the labels decide the data, and the data decides which errors you can expect.", hint: "Do not tune the system before you know which error is most harmful." }],
        ["hint", "Your design must include: the job, the labels, the training examples and their coverage, a confusion matrix, and the error you must make rarest."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["Inference", "using a trained model to make a decision"], ["Labeled example", "a reading with its correct answer attached"], ["False negative", "a missed event"], ["Bias", "a gap in training data that makes errors for some cases"]]],
        ["p", "Explain why a classifier with 95% accuracy can still be unsafe for a smoke alarm."]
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
