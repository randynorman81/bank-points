/* Notes for the v6 course, Unit 8: On the Road and at the Intersection. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  var CAR_SVG = '<svg viewBox="0 0 520 200" role="img" aria-label="A car with several control units: engine, brakes, airbags, and infotainment, all on one network"><rect x="60" y="40" width="400" height="110" rx="40" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><rect x="110" y="60" width="90" height="36" rx="6" fill="#0E1219" stroke="#FDD877" stroke-width="2"/><text x="155" y="83" font-size="12" fill="#EAEFF6" text-anchor="middle">engine ECU</text><rect x="215" y="60" width="90" height="36" rx="6" fill="#0E1219" stroke="#FDD877" stroke-width="2"/><text x="260" y="83" font-size="12" fill="#EAEFF6" text-anchor="middle">brake ECU</text><rect x="320" y="60" width="90" height="36" rx="6" fill="#0E1219" stroke="#FDD877" stroke-width="2"/><text x="365" y="83" font-size="12" fill="#EAEFF6" text-anchor="middle">airbag ECU</text><rect x="165" y="110" width="190" height="28" rx="6" fill="#0E1219" stroke="#FDD877" stroke-width="2"/><text x="260" y="129" font-size="12" fill="#EAEFF6" text-anchor="middle">infotainment unit</text><path d="M60 150 H460" stroke="#8B9AAE" stroke-width="2.5" stroke-dasharray="6 4"/><text x="260" y="172" font-size="12" fill="#B7C3D4" text-anchor="middle">shared network wires (CAN bus)</text></svg>';

  var LIGHT_SVG = '<svg viewBox="0 0 520 180" role="img" aria-label="Traffic light states: Green, Yellow, All-red clearance, Red, then back to Green"><g font-size="13" text-anchor="middle"><rect x="10" y="60" width="110" height="46" rx="8" fill="#151A24" stroke="#34D399" stroke-width="2"/><text x="65" y="88" fill="#EAEFF6">Green</text><rect x="150" y="60" width="110" height="46" rx="8" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="205" y="88" fill="#EAEFF6">Yellow</text><rect x="290" y="60" width="110" height="46" rx="8" fill="#151A24" stroke="#8B9AAE" stroke-width="2"/><text x="345" y="88" fill="#EAEFF6">All red</text><rect x="400" y="60" width="110" height="46" rx="8" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="455" y="88" fill="#EAEFF6">Red</text></g><path d="M120 83 H150 M260 83 H290 M400 83 H400" stroke="#8B9AAE" stroke-width="2.5"/><path d="M345 106 V150 H65 V106" fill="none" stroke="#8B9AAE" stroke-width="2.5"/><text x="260" y="170" font-size="12" fill="#B7C3D4" text-anchor="middle">each state holds for a set time, then moves on</text></svg>';

  var SENSOR_SVG = '<svg viewBox="0 0 520 170" role="img" aria-label="Four road sensors: radar, lidar, camera, ultrasonic, each with its range and best use"><g font-size="12" text-anchor="middle"><rect x="10" y="20" width="115" height="120" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="67" y="50" fill="#EAEFF6" font-weight="700">Radar</text><text x="67" y="74" fill="#B7C3D4">radio echo</text><text x="67" y="94" fill="#B7C3D4">speed, works in fog</text><rect x="135" y="20" width="115" height="120" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="192" y="50" fill="#EAEFF6" font-weight="700">Lidar</text><text x="192" y="74" fill="#B7C3D4">laser pulses</text><text x="192" y="94" fill="#B7C3D4">precise 3D map</text><rect x="260" y="20" width="115" height="120" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="317" y="50" fill="#EAEFF6" font-weight="700">Camera</text><text x="317" y="74" fill="#B7C3D4">reads signs, lanes</text><text x="317" y="94" fill="#B7C3D4">poor in glare or dark</text><rect x="385" y="20" width="125" height="120" rx="8" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="447" y="50" fill="#EAEFF6" font-weight="700">Ultrasonic</text><text x="447" y="74" fill="#B7C3D4">sound echo</text><text x="447" y="94" fill="#B7C3D4">short range, parking</text></g><text x="260" y="162" font-size="12" fill="#B7C3D4" text-anchor="middle">No single sensor is perfect. Cars combine them.</text></svg>';

  D["8.1"] = {
    id: "8.1", lessonFile: "8-1.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "Inside a Car: Control Units", tags: ["Lesson 8.1"],
    deck: "A modern car is a collection of embedded systems. Each one controls one part of the car, and most of them talk to each other.",
    sections: [
      { h: "Many small computers", b: [
        ["p", "An electronic control unit (ECU) is an embedded computer that controls one part of a car: the engine, the brakes, the airbags, the doors, or the infotainment screen. A newer car can have dozens of ECUs, and some have more than a hundred."],
        ["svg", CAR_SVG, "Several ECUs share one network. A message from one unit can reach the others."],
        ["hint", "Pick one part of a car you know. Name its ECU, one sensor it reads, and one output it controls."]
      ]},
      { h: "Sense, decide, act, in a car", b: [
        ["p", "A brake ECU reads wheel speed sensors and the brake pedal sensor. When a wheel is about to lock, it decides to release and reapply the brake, many times a second. This is anti-lock braking (ABS)."],
        ["p", "An airbag ECU reads crash sensors and decides in milliseconds whether to fire the airbag. The decision must be fast and correct, because it cannot be checked after the crash."],
        ["match", [["ECU", "an embedded computer that controls one car part"], ["ABS", "releases and reapplies brakes to stop wheels locking"], ["Crash sensor", "reads the forces in a crash for the airbag ECU"], ["Infotainment", "the screen and media system, which is also an ECU"]]]
      ]}
    ]
  };

  D["8.2"] = {
    id: "8.2", lessonFile: "8-2.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "The Car's Network: CAN Bus", tags: ["Lesson 8.2"],
    deck: "ECUs share two wires called the CAN bus. Every device hears every message, and the most important message always gets through first.",
    sections: [
      { h: "How CAN works", b: [
        ["p", "CAN (Controller Area Network) uses two wires, CAN High and CAN Low. It is a differential bus, like RS-485 from Unit 6, so it resists electrical noise from the engine."],
        ["p", "Every message has an ID. When two devices try to send at the same time, the message with the lower ID wins, and the other waits. This is called arbitration. It means the brake message beats the radio message."],
        ["order", { q: "Put these steps in order for one CAN message.", lines: ["A sensor reads a value and an ECU prepares a message with an ID", "The ECU starts sending and checks whether another message has a lower ID", "The message goes out on both wires", "Every ECU on the bus receives it", "Only the ECUs that need the message act on it"], why: "Arbitration decides who sends first. Every ECU receives, but only some act.", hint: "A message is broadcast to everyone; it is not sent to one device." }]
      ]},
      { h: "Priority matters", b: [
        ["p", "The ID sets the priority. A crash message gets a low ID, so it is never delayed by a radio update. This is why the bus can be shared safely, even with many devices."],
        ["predict", { q: "Two ECUs start sending at the same time. Message A has ID 100 and message B has ID 300. Which one wins arbitration?", code: "", lang: "py", opts: ["A (ID 100)", "B (ID 300)", "Both are lost"], ans: 0, why: "The lower ID wins. 100 is lower than 300, so message A keeps sending, and B waits." }],
        ["hint", "Why would a bus let a brake message beat a radio message, even if the radio message started first?"]
      ]}
    ]
  };

  D["8.3"] = {
    id: "8.3", lessonFile: "8-3.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "Traffic Lights as State Machines", tags: ["Lesson 8.3"],
    deck: "A traffic light is a state machine with timed transitions. Adding a pedestrian button and a vehicle sensor turns it into a controller that responds to the road.",
    sections: [
      { h: "The states", b: [
        ["p", "A simple light moves through Green, Yellow, and Red, and back to Green. Each state holds for a set time. Many intersections add an all-red clearance state, so cross traffic is clear before the other side starts."],
        ["svg", LIGHT_SVG, "The light's states. The timer for each state decides when to move to the next one."],
        ["p", "The timer is an input too. A controller reads its clock and decides when the state should change."]
      ]},
      { h: "Responding to people", b: [
        ["p", "A pedestrian button sets a request flag. The controller does not change the light right away; it waits until the current state's time is up, then moves to the walk state for the pedestrian."],
        ["predict", { q: "A pedestrian presses the button during Green. What does the controller do?", code: "", lang: "py", opts: ["Turns to Walk immediately", "Sets a request, then changes at the right time", "Ignores the button"], ans: 1, why: "The request is stored. The state machine changes when the current state finishes, which keeps traffic safe." }]
      ]},
      { h: "Order the states", b: [
        ["order", { q: "Put the states in order for a light that serves a pedestrian request.", lines: ["Green (vehicles)", "Yellow (vehicles)", "All red (clearance)", "Walk (pedestrian)", "Red (vehicles)"], why: "Vehicles stop before the walk signal, and the clearance state gives them time to clear the crossing.", hint: "Pedestrians should not walk while cars still have a green light." }]
      ]}
    ]
  };

  D["8.4"] = {
    id: "8.4", lessonFile: "8-4.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "Sensors for Driving", tags: ["Lesson 8.4"],
    deck: "A car that drives itself, or helps the driver, needs to know what is around it. It uses several sensors at once, because each one fails in different ways.",
    sections: [
      { h: "Four sensors", b: [
        ["svg", SENSOR_SVG, "Four common road sensors. Radar works in fog, lidar makes a precise map, cameras read signs and lanes, and ultrasonic sensors handle short range."],
        ["p", "Radar sends radio waves and measures their echo. Lidar sends laser pulses and builds a 3D picture. A camera sees the world the way people do, which is useful for signs and lane lines."],
        ["p", "Ultrasonic sensors use sound and cover a few meters, which is why they are used for parking."]
      ]},
      { h: "Sensor fusion", b: [
        ["p", "Sensor fusion combines data from several sensors into one picture. If the camera is blinded by sun glare, radar can still report that an object is ahead. If one sensor fails, the others keep the system working."],
        ["match", [["Radar", "radio echo, works well in fog and rain"], ["Lidar", "laser pulses, makes a precise 3D map"], ["Camera", "reads signs and lane lines; weak in glare"], ["Sensor fusion", "combining several sensors into one picture"]]],
        ["hint", "Which sensor would you trust most at night with no streetlights? Why?"]
      ]}
    ]
  };

  D["8.5"] = {
    id: "8.5", lessonFile: "8-5.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "Case File: Hacking a Moving Car", tags: ["Case file"],
    deck: "In 2015, researchers showed they could control a moving Jeep through its entertainment system. The fix was a software update, and it led to a large recall.",
    sections: [
      { h: "The case", b: [
        ["p", "In 2015, two security researchers, Charlie Miller and Chris Valasek, showed they could reach a Jeep Cherokee's systems over its cellular connection. The entertainment unit was connected to the car's network, so they could send commands to parts that control steering and braking."],
        ["p", "Chrysler recalled about 1.4 million vehicles and released a software update. The case is a lesson about what happens when a system built for entertainment is connected to a system that drives the car."]
      ]},
      { h: "Why it happened", b: [
        ["p", "The entertainment unit had a network connection, and the car's control network trusted messages from it. A message from a less important part of the car should not be able to control the brakes."],
        ["order", { q: "Put the steps in the order a secure design would use to protect braking.", lines: ["Separate the entertainment network from the control network", "Check each message's source before acting on it", "Limit which ECUs can send brake commands", "Update the software when a flaw is found"], why: "Separation limits damage. Checking sources and limiting senders keeps a weak part from controlling a strong one.", hint: "The brakes should not trust a message just because it arrives on the bus." }],
        ["hint", "Connect this case to CAN arbitration from Lesson 8.2. Why is a shared bus a risk when any device can send a message?"]
      ]}
    ]
  };

  D["8.6"] = {
    id: "8.6", lessonFile: "8-6.html", codehs: "Unit 8: On the Road and at the Intersection",
    title: "Unit Check: Intersection Controller Plan", tags: ["Unit check"],
    deck: "This unit ends with a design. Plan an intersection controller with timed states, a pedestrian request, and a safety rule that cannot be broken.",
    sections: [
      { h: "Design steps", b: [
        ["order", { q: "Put the design steps in order.", lines: ["List the states and how long each one lasts", "Add the inputs: the pedestrian button and the timer", "Decide the transitions between states", "Write one safety rule that must always hold", "Test the plan with a pedestrian request during each state"], why: "States come first, then inputs and transitions. Safety rules and testing come last.", hint: "Your safety rule should say what can never happen, such as vehicles and pedestrians walking together." }],
        ["hint", "Your plan must include: the states, the timers, the pedestrian request, the transitions, and one safety rule."]
      ]},
      { h: "Check yourself", b: [
        ["match", [["State machine", "a device that is in one state at a time and changes on events"], ["CAN bus", "two-wire network where the lower ID wins"], ["Sensor fusion", "combining sensors into one picture"], ["Interlock", "a safety check that blocks an unsafe action"]]],
        ["p", "Explain why a traffic light should not change the moment a pedestrian presses the button."]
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
