/* Notes for the new Unit 4: Sensors (bridge lesson 4.0 to 4.9). Rendered by ../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});
  var C = { acc: "#5FD8DF", amb: "#FDD877", red: "#FCA5A5", soft: "#8B9AAE", ink: "#EAEFF6", bg: "#151A24", ok: "#34D399" };

  function t(x, y, s, size, fill, anchor) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (fill || C.ink) + '" text-anchor="' + (anchor || "middle") + '">' + s + "</text>"; }
  function box(x, y, w, h, col, title, sub) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + C.bg + '" stroke="' + col + '" stroke-width="2"/>' + t(x + w / 2, y + (sub ? h / 2 - 3 : h / 2 + 5), title, 14) + (sub ? t(x + w / 2, y + h / 2 + 17, sub, 11, C.soft) : ""); }
  function arr(x1, y1, x2, y2, col) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (col || C.soft) + '" stroke-width="2" marker-end="url(#nh)"/>'; }
  function svg(w, h, inner, label) { return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '"><defs><marker id="nh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#8B9AAE" stroke-width="1.8"/></marker></defs>' + inner + "</svg>"; }
  function fix(n, p) { return n.toFixed(p == null ? 1 : p); }
  function lesson(k, o) { o.id = "4." + k; o.lessonFile = "4-" + k + ".html"; o.codehs = "Unit 4: Sensors"; D[o.id] = o; }

  /* 10 k thermistor (B 3950) */
  function thermR(c) { return 10000 * Math.exp(3950 * (1 / (c + 273.15) - 1 / 298.15)); }

  function dividerSvg(top, bot, mid) {
    var o = t(150, 18, "5 V (power in)", 13, C.amb) + arr(150, 24, 150, 44) + box(90, 46, 120, 46, C.acc, top, "top resistor") +
      '<line x1="150" y1="92" x2="150" y2="128" stroke="#8B9AAE" stroke-width="2"/>' + box(90, 128, 120, 46, C.acc, bot, "bottom resistor") +
      arr(150, 174, 150, 196) + t(150, 214, "GND (0 V)", 13, C.soft) + arr(152, 110, 292, 110, C.amb) + '<circle cx="150" cy="110" r="5" fill="#FDD877"/>' +
      box(296, 86, 170, 48, C.amb, mid, "to an analog pin") + t(381, 156, "The middle point is what", 12, C.soft) + t(381, 173, "the Arduino measures", 12, C.soft);
    return svg(480, 225, o, "voltage divider with the output taken from the middle");
  }

  lesson(0, {
    title: "Voltage Dividers and Sensor Tables", tags: ["Bridge lesson"],
    deck: "How two resistors turn a change in resistance into a voltage the Arduino can read, and how to look a reading up in a table.",
    sections: [
      { h: "A Problem to Solve", story: "Many sensors are just resistors that change. Warm one, or shine light on it, and its resistance moves. The catch: an Arduino cannot measure resistance. It can only measure voltage. The voltage divider is the translator.",
        b: [["svg", dividerSvg("R1", "R2", "output voltage"), "Two resistors in series share the 5 volts. The arrow from the middle goes to the pin."],
          ["p", "<b>Output = 5 V &times; R2 &divide; (R1 + R2)</b>. In words: the bottom resistor gets its share of the total."]] },
      { h: "Try the Split", story: "R1 stays at 10 kilohms. Move the slider to change R2 and watch the voltage follow it.",
        b: [["slider", { label: "R2 (bottom resistor)", min: 1, max: 40, val: 10, unit: " k&Omega;", f: function (v) { var out = 5 * v / (10 + v); return "Output = 5 &times; " + v + " &divide; (10 + " + v + ") = <b>" + fix(out, 2) + " V</b>. The Arduino reads about <b>" + Math.round(out / 5 * 1023) + "</b>."; } }],
          ["predict", { q: "R1 and R2 are both 10 k&Omega;. What is the output?", opts: ["5 V", "2.5 V", "0 V"], ans: 1, why: "Equal resistors split the voltage in half." }]] },
      { h: "Reading a Sensor Table", story: "Sensor makers publish tables. You find the number you measured, then read across. If your number falls between two rows, the answer is between them too.",
        b: [["table", ["Temperature", "Thermistor resistance", "Voltage at the pin", "Arduino reading"], [0, 10, 25, 40].map(function (c) { var r = thermR(c), v = 5 * r / (10000 + r); return [c + " &deg;C", fix(r / 1000) + " k&Omega;", fix(v, 2) + " V", Math.round(v / 5 * 1023)]; })],
          ["hint", "This thermistor is the bottom resistor, with 10 k&Omega; on top. Notice that as it gets warmer, resistance goes down, so the reading goes down."]] }
    ],
    quiz: [["What can an Arduino pin measure?", ["Resistance", "Voltage", "Temperature"], 1, "That is why the divider is needed."],
      ["Two equal resistors split 5 V into", ["2.5 V at the middle", "5 V at the middle", "10 V"], 0, "Each takes half."],
      ["In the table, warmer means the reading", ["goes up", "goes down", "stays put"], 1, "Resistance falls, so voltage falls."]],
    end: ["Translator built", "A sensor changes resistance, the divider changes it into voltage, and a table turns the reading into a temperature."]
  });

  lesson(1, {
    title: "What a Sensor Does", tags: ["Sensors", "Case file"],
    deck: "Every sensor turns something in the world into an electrical signal. Meet the families, and a case where one sensor mattered in court.",
    sections: [
      { h: "From World to Number", story: "Your phone knows when you turn it sideways. A store door knows you are coming. Neither can think: each has a sensor that turns something physical into a signal a program can use.",
        b: [["svg", svg(760, 110, box(10, 25, 150, 60, C.amb, "The world", "heat, light, motion") + arr(162, 55, 196, 55) + box(200, 25, 150, 60, C.acc, "Sensor", "makes a signal") + arr(352, 55, 386, 55) + box(390, 25, 150, 60, C.acc, "Microcontroller", "reads a number") + arr(542, 55, 576, 55) + box(580, 25, 170, 60, C.red, "Action or record", "light, alarm, log"), "world to sensor to microcontroller to action"), "Follow the arrows: something happens, the sensor notices, the program decides."]] },
      { h: "Digital or Analog Sensors", story: "Some sensors only answer yes or no. Others answer how much. Flip the cards to sort them out.",
        b: [["cards", [["Door switch", "Digital: open or closed."], ["Thermistor", "Analog: any temperature in a range."], ["Motion detector", "Most give a digital signal: motion or no motion."], ["Light sensor", "Analog: dim to bright."], ["Volume knob (potentiometer)", "Analog: any position."], ["Push button", "Digital: pressed or not."]]]] },
      { h: "Case File: The Fitness Tracker", story: "In a Connecticut murder case, Richard Dabate told police that an intruder had killed Dabate's wife, Connie. Her Fitbit recorded movement about an hour after that story allowed. A jury convicted Dabate in 2022, and the state Supreme Court upheld the conviction in 2025.",
        b: [["predict", { q: "What can a step record show on its own?", opts: ["Who committed a crime", "That the tracker was moving at certain times", "Why someone was walking"], ans: 1, why: "A sensor records one physical thing. People have to interpret it alongside other evidence." }]] }
    ],
    quiz: [["A sensor turns something physical into", ["a signal", "a battery", "a program"], 0, "Then the microcontroller reads it."],
      ["Which is digital?", ["Thermistor", "Door switch", "Light sensor"], 1, "It has two states."],
      ["Which is analog?", ["Push button", "Door switch", "Volume knob"], 2, "It has many positions."]],
    end: ["World, signal, decision", "Ask of any sensor: what does it notice, and what can it not tell you?"]
  });

  lesson(2, {
    title: "Temperature, Light and Sound", tags: ["Thermistor", "Photoresistor", "Microphone"],
    deck: "Three sensors that answer how much: how warm, how bright, how loud.",
    sections: [
      { h: "How Each One Works", story: "A smart thermostat, a streetlight that turns on at dusk and a clap switch all run on the same trick: something in the world changes a part's electrical behavior.",
        b: [["svg", svg(720, 230, ["Heat|Thermistor|resistance changes", "Light|Photoresistor|resistance changes", "Sound|Microphone|voltage wiggles"].map(function (row, i) { var p = row.split("|"), y = 12 + i * 74; return box(10, y, 150, 56, C.amb, p[0], "what happens") + arr(163, y + 28, 247, y + 28) + box(250, y, 180, 56, C.acc, p[1], "the part") + arr(433, y + 28, 517, y + 28) + box(520, y, 190, 56, C.red, p[2], "what we measure"); }).join(""), "heat, light and sound each change a part"), "Left is the cause, middle is the part, right is what changes electrically."]] },
      { h: "Light Level Lab", story: "A photoresistor has LOW resistance in bright light and HIGH resistance in the dark. Drag the light level and see whether a night light would switch on.",
        b: [["slider", { label: "Light level", min: 0, max: 100, val: 70, unit: "%", f: function (v) { return "Resistance about <b>" + fix(1 + (100 - v) * 0.49) + " k&Omega;</b>. " + (v < 30 ? "<b style='color:#FDD877'>Night light ON.</b>" : "Night light off."); } }]] },
      { h: "Match the Job", story: "Pick the sensor each product needs.", b: [["match", [["Thermistor", "Stops a phone from overheating"], ["Photoresistor", "Turns on streetlights at dusk"], ["Microphone", "Wakes a smart speaker"]]]] }
    ],
    quiz: [["In bright light a photoresistor's resistance is", ["low", "high", "zero volts"], 0, "More light, less resistance."],
      ["Which sensor suits a fire alarm that checks heat?", ["Microphone", "Thermistor", "Button"], 1, "It responds to temperature."],
      ["A microphone senses", ["pressure waves in air", "color", "distance"], 0, "Sound is moving pressure."]],
    end: ["How warm, how bright, how loud", "Each one gives an amount, so each one is analog."]
  });

  lesson(3, {
    title: "Distance Sensors", tags: ["Ultrasonic", "Infrared"],
    deck: "How a device measures how far away something is by timing an echo.",
    sections: [
      { h: "Listening for an Echo", story: "Bats do it, and so does the beeper on a car backing up. Send out a sound too high to hear, wait for it to bounce back, and time the trip.",
        b: [["svg", svg(620, 170, box(10, 50, 130, 70, C.acc, "Sensor", "sends and listens") + box(480, 40, 130, 90, C.amb, "Object", "reflects sound") + arr(145, 65, 475, 65, C.amb) + t(310, 55, "1. ping goes out", 12, C.amb) + arr(475, 108, 145, 108, C.acc) + t(310, 128, "2. echo comes back", 12, C.acc) + t(310, 160, "The time covers BOTH trips, so divide by 2", 12, C.red), "ping travels out and echo returns"), "Two arrows, two trips: that is why the formula divides by 2."]] },
      { h: "Work the Math", story: "Sound travels about 0.0343 centimeters in one microsecond. Move the slider to change the echo time.",
        b: [["slider", { label: "Echo time", min: 100, max: 6000, step: 100, val: 1000, unit: " &micro;s", f: function (v) { var d = v * 0.0343 / 2; return "Distance = " + v + " &times; 0.0343 &divide; 2 = <b>" + fix(d) + " cm</b>. " + (d < 20 ? "<b style='color:#FCA5A5'>Too close: beep!</b>" : "Clear."); } }]] },
      { h: "When It Gets Fooled", story: "No sensor is perfect. Knowing how it fails is part of choosing it.",
        b: [["cards", [["Soft cloth", "Soaks up sound, so the echo may be too weak."], ["Angled wall", "Bounces the ping away from the sensor."], ["Infrared in sunlight", "Infrared distance sensors can be swamped by bright sun."], ["Very close objects", "The echo returns before the sensor is ready."]]]] }
    ],
    quiz: [["Why divide by 2?", ["The sound goes out and back", "There are two sensors", "Sound is slow"], 0, "You only want one way."],
      ["An echo takes 2000 &micro;s. The distance is about", ["68.6 cm", "34.3 cm", "17 cm"], 1, "2000 &times; 0.0343 &divide; 2."],
      ["What might fool it?", ["A flat wall facing it", "A thick curtain", "A metal sheet facing it"], 1, "Soft things absorb sound."]],
    end: ["Time becomes distance", "Ping, wait, halve."]
  });

  lesson(4, {
    title: "Touch, Contact and Pressure Sensors", tags: ["Switch", "Capacitive", "Force"],
    deck: "How devices know they are being touched, pushed or stood on.",
    sections: [
      { h: "Three Ways to Feel", story: "Pressing an elevator button, tapping a phone screen and stepping on a bathroom scale feel similar to you. Inside, they are three different ideas.",
        b: [["svg", svg(720, 150, ["Contact switch|metal touches metal|yes or no", "Capacitive touch|finger shifts charge|yes or no, and where", "Force or pressure|squeeze alters it|how hard"].map(function (row, i) { var p = row.split("|"), x = 10 + i * 238; return box(x, 10, 224, 50, C.acc, p[0], "") + arr(x + 112, 62, x + 112, 86) + box(x, 88, 224, 52, C.amb, p[1], "tells: " + p[2]); }).join(""), "three kinds of touch sensing"), "Each arrow points from the sensor to how it works and what it can tell you."]] },
      { h: "Squeeze It", story: "A force sensor's resistance drops as you press harder. Try a seat sensor: the car warns about the seat belt only when someone heavy enough sits down.",
        b: [["slider", { label: "Weight on the seat", min: 0, max: 100, val: 0, unit: " kg", f: function (v) { return v < 20 ? "Treated as empty (a backpack). No warning." : "<b style='color:#FDD877'>Person detected.</b> Buckle up chime."; } }]] },
      { h: "Sort the Products", story: "Match each product to its sensing method.", b: [["match", [["Contact switch", "Fridge light turns off when the door closes"], ["Capacitive", "Phone screen"], ["Force sensor", "Bathroom scale or smart insole"]]]] }
    ],
    quiz: [["A phone screen usually senses touch by", ["capacitance", "sound", "temperature"], 0, "Your finger changes the electric charge."],
      ["Which can tell how hard you press?", ["Contact switch", "Force sensor", "Neither"], 1, "Its resistance changes with force."],
      ["Why might a phone ignore a gloved finger?", ["Gloves block the change in charge", "The glove is too warm", "The battery is low"], 0, "Ordinary gloves insulate."]],
    end: ["Feel, tap, squeeze", "Choose by what you need to know: touched or not, where, or how hard."]
  });

  lesson(5, {
    title: "Position and Motion Sensors", tags: ["Potentiometer", "Encoder", "GPS", "Gyro", "Accelerometer"],
    deck: "How a device knows which way it is turned, how it is moving and where on Earth it is.",
    sections: [
      { h: "Turned How Far?", story: "A game controller stick and a car's volume wheel both report turning. One knows its exact angle. The other counts clicks.",
        b: [["cards", [["Potentiometer", "A knob that changes resistance. It knows its position, with end stops."], ["Encoder", "Counts steps as a shaft turns. It can spin forever and tracks how far and which way."], ["Gyroscope", "Measures how fast something is rotating."], ["Accelerometer", "Measures speeding up, slowing down and the pull of gravity."], ["GPS", "Finds location from the timing of signals from satellites."]]],
          ["slider", { label: "Encoder clicks (20 per full turn)", min: 0, max: 100, val: 20, f: function (v) { return v + " clicks = <b>" + fix(v / 20, 2) + " turns</b> = " + v * 18 + " degrees."; } }]] },
      { h: "Where Am I?", story: "Each GPS satellite broadcasts the time. Your receiver sees how late each signal arrives and works out its distance from each one. With four satellites it can fix a position and height.",
        b: [["svg", svg(600, 200, [60, 200, 400, 540].map(function (x, i) { return box(x - 50, 10, 100, 42, C.acc, "Satellite " + (i + 1), "") + arr(x, 54, 300, 142); }).join("") + box(220, 144, 160, 48, C.amb, "Your receiver", "compares arrival times"), "four satellites send signals to a receiver"), "Arrows point one way: the receiver only listens."]] },
      { h: "Which Sensor?", story: "Match each job to a sensor.", b: [["match", [["Accelerometer", "Counting steps"], ["Gyroscope", "Steadying a drone as it tips"], ["GPS", "Mapping a run through town"], ["Encoder", "Measuring how far a wheel has rolled"]]]] }
    ],
    quiz: [["Which counts a wheel's turns?", ["Encoder", "Thermistor", "GPS"], 0, "It counts steps of rotation."],
      ["GPS satellites mainly send", ["time signals", "your location", "pictures"], 0, "The receiver does the math."],
      ["Which measures rate of rotation?", ["Accelerometer", "Gyroscope", "Potentiometer"], 1, "Gyros sense spinning."]],
    end: ["Angle, motion, location", "Phones combine several of these to make a better guess than any one alone."]
  });

  lesson(6, {
    title: "Turning Readings into Real Units", tags: ["ADC", "Calibration"],
    deck: "A reading of 153 means nothing until you convert it. Convert, then check the sensor against something you already know.",
    sections: [
      { h: "Number, Volts, Meaning", story: "The Arduino reports a number from 0 to 1023. That number stands for 0 to 5 volts. The sensor's datasheet says what the volts mean.",
        b: [["svg", svg(720, 110, box(10, 25, 190, 60, C.acc, "Reading", "0 to 1023") + arr(203, 55, 263, 55) + t(233, 40, "step 1", 11, C.amb) + box(266, 25, 190, 60, C.acc, "Volts", "reading &times; 5 &divide; 1023") + arr(459, 55, 519, 55) + t(489, 40, "step 2", 11, C.amb) + box(522, 25, 190, 60, C.amb, "Temperature", "(volts &minus; 0.5) &times; 100"), "reading to volts to temperature"), "These two steps are for the TMP36 temperature sensor. Other sensors have their own step 2."],
          ["slider", { label: "Arduino reading from a TMP36", min: 90, max: 220, val: 153, f: function (v) { var volts = v * 5 / 1023, c = (volts - 0.5) * 100; return "Volts = " + fix(volts, 2) + " V. Temperature = <b>" + fix(c) + " &deg;C</b> (" + fix(c * 9 / 5 + 32) + " &deg;F)."; } }]] },
      { h: "Checking the Truth", story: "Put a temperature sensor in a cup of ice water. The true value is 0 degrees Celsius. If it says 2, it is reading 2 degrees high, so subtract 2 from every reading. That is calibration.",
        b: [["predict", { q: "In ice water a sensor reads &minus;1 &deg;C. Later it reads 20 &deg;C. What is the corrected value?", opts: ["19 &deg;C", "20 &deg;C", "21 &deg;C"], ans: 2, why: "It reads 1 degree low, so add 1." }]] }
    ],
    quiz: [["A reading of 1023 means about", ["5 V", "1 V", "0 V"], 0, "The top of the range."],
      ["Calibration means", ["checking against a known value and correcting", "buying a new sensor", "adding a resistor"], 0, "Compare, then adjust."],
      ["A sensor reads 3 degrees high. You should", ["add 3", "subtract 3", "ignore it"], 1, "Remove the extra."]],
    end: ["Convert, then check", "A reading is only as good as the conversion and the calibration behind it."]
  });

  lesson(7, {
    title: "Case Study: Keeping Food Cold", tags: ["Cold chain"],
    deck: "A delivery truck carries food that must stay cold. Use sensor data to decide whether it did.",
    sections: [
      { h: "The Cold Chain", story: "Food travels from a plant to a truck to a warehouse to a store. Cold food should stay at 41 degrees Fahrenheit (5 degrees Celsius) or below the whole way. One warm gap can make people sick, and nobody can see it by looking.",
        b: [["svg", svg(720, 100, ["Plant", "Truck", "Warehouse", "Store"].map(function (n, i) { var x = 10 + i * 185; return box(x, 25, 140, 54, C.acc, n, "log temperature") + (i < 3 ? arr(x + 143, 52, x + 182, 52) : ""); }).join(""), "cold chain from plant to store"), "Each arrow is a handoff, which is where warm gaps often happen."]] },
      { h: "Read the Trip Log", story: "Here is one truck's morning. Find the problem.",
        b: [["table", ["Time", "Air temperature", "Door"], [["6:00", "36 &deg;F", "closed"], ["7:00", "37 &deg;F", "closed"], ["8:00", "44 &deg;F", "open"], ["8:30", "47 &deg;F", "open"], ["9:00", "40 &deg;F", "closed"], ["10:00", "37 &deg;F", "closed"]]],
          ["predict", { q: "Which extra sensor explains WHY it warmed up?", opts: ["A door switch", "A microphone", "A force sensor on the driver's seat"], ans: 0, why: "The door column shows the warm readings happened while it was open." }]] },
      { h: "Set the Alarm", story: "An alarm that rings too easily gets ignored. One that rings too late is useless.",
        b: [["slider", { label: "Alarm when the temperature is above", min: 36, max: 48, val: 41, unit: " &deg;F", f: function (v) { var n = [36, 37, 44, 47, 40, 37].filter(function (x) { return x > v; }).length; return "On this trip the alarm would sound for <b>" + n + "</b> of 6 readings." + (v < 40 ? " Too jumpy." : v >= 44 ? " Too late: warm food slips by." : " A reasonable setting."); } }]] }
    ],
    quiz: [["Cold food should stay at or below", ["41 &deg;F", "60 &deg;F", "70 &deg;F"], 0, "About 5 &deg;C."],
      ["A door switch is", ["digital", "analog", "not a sensor"], 0, "Open or closed."],
      ["Why log readings over time?", ["To see what happened when nobody was watching", "To save battery", "To cool the food"], 0, "The record is the evidence."]],
    end: ["Data tells the story", "Good designs record what happened, and why."]
  });

  lesson(8, {
    title: "Pick the Sensors for a Problem", tags: ["Design"],
    deck: "Engineers choose sensors by asking what must be noticed, how precisely, at what cost, and what could go wrong.",
    sections: [
      { h: "Four Questions", story: "Anyone can name a sensor. The skill is defending the choice.",
        b: [["svg", svg(720, 100, ["What to notice?", "How exact?", "What can fool it?", "Cost and privacy?"].map(function (n, i) { var x = 10 + i * 182; return box(x, 25, 152, 54, i % 2 ? C.amb : C.acc, n, "question " + (i + 1)) + (i < 3 ? arr(x + 155, 52, x + 179, 52) : ""); }).join(""), "four design questions in order"), "Work left to right before naming any part."]] },
      { h: "Worked Example: A Smart Trash Can", story: "The school wants to know when outdoor bins are full.",
        b: [["table", ["Question", "Answer"], [["What must it notice?", "How high the trash is"], ["How exact?", "Roughly: empty, half, full"], ["What can fool it?", "A branch or bag stuck near the lid"], ["Cost and privacy?", "Cheap, and no camera needed"], ["Choice", "Ultrasonic distance sensor in the lid"]]],
          ["predict", { q: "Why not use a camera?", opts: ["Cameras cannot see trash", "It costs more and records people", "It is analog"], ans: 1, why: "A simpler sensor that collects less is usually the better design." }]] },
      { h: "Quick Choices", story: "Match the problem to the best first sensor.", b: [["match", [["Soil moisture sensor", "Water a garden only when dry"], ["Motion detector", "Hall lights that save energy"], ["Contact switch", "Know if a medicine cabinet was opened"], ["Accelerometer", "Detect that an older person fell"]]]] }
    ],
    quiz: [["First step in choosing a sensor?", ["Decide what must be noticed", "Pick the cheapest", "Write the code"], 0, "Start with the problem."],
      ["A bathroom fan should react to", ["humidity", "distance", "color"], 0, "Steam raises humidity."],
      ["Collecting less data is usually", ["better for privacy", "worse for privacy", "impossible"], 0, "What you never record cannot leak."]],
    end: ["Choose, then defend", "Name the sensor, the reason, and the way it could fail."]
  });

  lesson(9, {
    title: "Unit 4 Review", tags: ["Review"],
    deck: "Check yourself on every sensor before the unit check.",
    sections: [
      { h: "Flash Cards", story: "Say what each one senses before you flip it.",
        b: [["cards", [["Thermistor", "Temperature, by changing resistance."], ["Photoresistor", "Light. Brighter means less resistance."], ["Microphone", "Sound pressure."], ["Ultrasonic", "Distance, by timing an echo."], ["Contact switch", "Whether two things touch."], ["Force sensor", "How hard something is pressed."], ["Potentiometer", "Knob position."], ["Encoder", "Counts of rotation."], ["GPS", "Location from satellite time signals."], ["Gyroscope", "Rate of rotation."], ["Accelerometer", "Acceleration and gravity."]]]] },
      { h: "The Math", story: "Three calculations show up on the check.",
        b: [["table", ["What", "How"], [["Voltage divider", "5 &times; R2 &divide; (R1 + R2)"], ["Reading to volts", "reading &times; 5 &divide; 1023"], ["Echo to distance", "time &times; 0.0343 &divide; 2"]]]] },
      { h: "Back to the Case File", story: "Look again at the fitness tracker case from the first lesson.", b: [["predict", { q: "Which sensor in a tracker notices steps?", opts: ["Accelerometer", "Thermistor", "Microphone"], ans: 0, why: "Walking makes a repeating pattern of acceleration." }]] }
    ],
    quiz: [["Two 10 k&Omega; resistors across 5 V give", ["2.5 V", "5 V", "1 V"], 0, "Half each."],
      ["Echo of 1000 &micro;s is about", ["17 cm", "34 cm", "343 cm"], 0, "1000 &times; 0.0343 &divide; 2."],
      ["Best for location outdoors?", ["GPS", "Encoder", "Thermistor"], 0, "Satellites."]],
    end: ["Ready", "You can name it, explain it, and say how it might fail."]
  });
})();
