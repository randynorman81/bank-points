/* Notes for the v6 course, Unit 3: Signals and Sensors. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["3.1"] = {
    id: "3.1", lessonFile: "3-1.html", codehs: "Unit 3: Signals and Sensors",
    title: "Analog and Digital Signals", tags: ["Lesson 3.1"],
    deck: "The physical world is smooth and continuous. Computers only understand numbers. Everything an embedded system does depends on turning one into the other.",
    sections: [
      { h: "Two kinds of signal", b: [
        ["p", "An analog signal can take any value in a range. The voltage from a potentiometer turned to any position is analog. Temperature, sound, and light are analog in the real world."],
        ["p", "A digital signal has only a few allowed values. A pin that reads HIGH or LOW carries a digital signal. Most microcontroller pins treat anything near 0 V as LOW and anything near the supply voltage as HIGH."],
        ["svg", '<svg viewBox="0 0 540 170" role="img" aria-label="Analog wave is smooth; digital signal has only two levels"><text x="10" y="20" font-size="13" fill="#B7C3D4">Analog: any value</text><path d="M20 70 Q 60 20 100 70 T 180 70 T 260 70 T 340 70 T 420 70 T 500 70" fill="none" stroke="#5FD8DF" stroke-width="2.5"/><text x="10" y="110" font-size="13" fill="#B7C3D4">Digital: HIGH or LOW</text><path d="M20 150 H60 V130 H100 V150 H140 V130 H180 V150 H220 V130 H260 V150 H300 V130 H340 V150 H380 V130 H420 V150 H460 V130 H500" fill="none" stroke="#FDD877" stroke-width="2.5"/></svg>'],
        ["hint", "Name one signal in your home that is analog and one that is digital."]
      ]},
      { h: "Why it matters", b: [
        ["p", "A thermostat reads an analog temperature, but its program works with numbers. Before a program can use a signal, the signal must become a number. That conversion is the job of the analog-to-digital converter in Lesson 3.2."]
      ]}
    ]
  };

  D["3.2"] = {
    id: "3.2", lessonFile: "3-2.html", codehs: "Unit 3: Signals and Sensors",
    title: "Sampling and the ADC", tags: ["Lesson 3.2"],
    deck: "An analog-to-digital converter (ADC) measures a voltage many times a second and stores each measurement as a number. How often it samples and how many steps it uses decide how much detail survives.",
    sections: [
      { h: "How an ADC works", b: [
        ["p", "An ADC compares the input voltage to a reference voltage and reports a number. A 10-bit ADC has 1,024 possible values, from 0 to 1,023. A 12-bit ADC has 4,096."],
        ["p", "The Raspberry Pi Pico's ADC is 12-bit, but MicroPython reports the result scaled to 0 through 65,535. Reading it in Unit 4 will show you this."],
        ["svg", '<svg viewBox="0 0 540 160" role="img" aria-label="Samples taken at regular times along a wave"><path d="M20 90 Q 80 20 140 90 T 260 90 T 380 90 T 500 90" fill="none" stroke="#5FD8DF" stroke-width="2"/><g fill="#FDD877"><circle cx="20" cy="90" r="5"/><circle cx="80" cy="36" r="5"/><circle cx="140" cy="90" r="5"/><circle cx="200" cy="144" r="5"/><circle cx="260" cy="90" r="5"/><circle cx="320" cy="36" r="5"/><circle cx="380" cy="90" r="5"/><circle cx="440" cy="144" r="5"/><circle cx="500" cy="90" r="5"/></g><text x="20" y="158" font-size="12" fill="#B7C3D4">each dot is one sample</text></svg>'],
        ["hint", "If the wave has a rise and fall every 10 ms, how often must you sample to see the shape? Think about the answer in terms of how many samples per rise and fall."]
      ]},
      { h: "Sampling rate", b: [
        ["p", "The sampling rate is how many measurements are taken each second. If you sample too slowly, you miss changes. This is aliasing: a fast change can look like a slow one."],
        ["p", "Rule of thumb: sample at least twice as fast as the fastest change you want to see. A sound at 1,000 Hz needs at least 2,000 samples per second."]
      ]}
    ]
  };

  D["3.3"] = {
    id: "3.3", lessonFile: "3-3.html", codehs: "Unit 3: Signals and Sensors",
    title: "Light and Distance Sensors", tags: ["Lesson 3.3"],
    deck: "Light sensors and distance sensors appear in phones, parking garages, and robot vacuums. Each one converts a physical quantity into a voltage the ADC can read.",
    sections: [
      { h: "Light", b: [
        ["p", "A photoresistor (LDR) changes resistance when light changes. More light means lower resistance. A voltage divider turns that resistance change into a voltage the ADC can read."],
        ["p", "Automatic streetlights and phone screens use light sensors to decide when to turn on or dim."]
      ]},
      { h: "Distance", b: [
        ["p", "An ultrasonic sensor sends a sound pulse and measures how long the echo takes. Distance is about the echo time times the speed of sound, divided by two because the sound travels out and back."],
        ["p", "Parking sensors and robot vacuums use this method. An infrared sensor works differently: it measures how much reflected light returns, which is less accurate for long distances."],
        ["hint", "A sound echo takes 6 ms to return. The speed of sound is about 343 m/s. About how far away is the object? (Remember to divide by two.)"]
      ]}
    ]
  };

  D["3.4"] = {
    id: "3.4", lessonFile: "3-4.html", codehs: "Unit 3: Signals and Sensors",
    title: "Temperature and Calibration", tags: ["Lesson 3.4"],
    deck: "A sensor's raw number is not a temperature until you convert it. Calibration is how you find the conversion and check it.",
    sections: [
      { h: "Temperature sensors", b: [
        ["p", "A thermistor is a resistor whose resistance changes with temperature. Many are negative temperature coefficient (NTC): as temperature rises, resistance falls."],
        ["p", "Digital sensors, such as the DHT11 or DS18B20, do the conversion inside the chip and send a digital value over a bus."]
      ]},
      { h: "Calibration", b: [
        ["p", "Calibration compares a sensor to a known reference and builds a formula that turns raw readings into correct values. If the sensor reads 2 degrees high at every temperature, the offset is -2."],
        ["p", "Accuracy is how close a reading is to the true value. Precision is how close repeated readings are to each other. A sensor can be precise and still inaccurate."],
        ["hint", "A sensor reads 102 when the true temperature is 100, and reads 52 when the true value is 50. Is the error a fixed offset or a scale error?"]
      ]}
    ]
  };

  D["3.5"] = {
    id: "3.5", lessonFile: "3-5.html", codehs: "Unit 3: Signals and Sensors",
    title: "Noise and Filtering", tags: ["Lesson 3.5"],
    deck: "Every sensor reading jitters a little. Noise is the random error. Averaging readings is the simplest way to smooth it out.",
    sections: [
      { h: "Where noise comes from", b: [
        ["p", "Electrical noise comes from nearby motors, wires, and power supply ripple. A long wire can pick up interference like an antenna."],
        ["p", "Noise makes a steady value look like it is wandering. A light sensor in a steady room may read 512, 515, 509, 511 in quick succession."]
      ]},
      { h: "Averaging", b: [
        ["p", "A moving average adds the last several readings and divides by how many there are. Averaging 8 readings reduces random noise by about the square root of 8, roughly three times."],
        ["p", "Averaging is slow. If the true value changes quickly, the average lags behind. A good filter balances smoothing against response time."],
        ["hint", "Would you average more readings or fewer readings for a slow-changing temperature? For a button press that needs fast response? Why?"]
      ]}
    ]
  };

  D["3.6"] = {
    id: "3.6", lessonFile: "3-6.html", codehs: "Unit 3: Signals and Sensors",
    title: "Unit Check: Build a Sensor Log", tags: ["Unit check"],
    deck: "This unit ends with a plan: pick a sensor, calibrate it, and log readings you can trust.",
    sections: [
      { h: "Sensor log plan", b: [
        ["p", "Pick one sensor from Lessons 3.3 or 3.4. Write down the physical quantity it measures, the output type (analog or digital), the range, and the sampling rate you would use."],
        ["p", "Calibrate it against a known reference. Record three raw readings at three known values, and find the offset or scale that fits them."],
        ["hint", "Your plan must include: the sensor, what it measures, its output type, the sampling rate, and one noise-reduction step."]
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
