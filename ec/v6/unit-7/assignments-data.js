/* Unit 7 assignments. Generated from tools/ec/u7.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "7",
  "title": "Unit 7: Home and Consumer Electronics",
  "lessons": {
    "7.1": {
      "title": "Map Your Own Smart Home",
      "points": 30,
      "goal": "Map a real or imagined smart home as a system, decide where each decision should run, write and test automation rules, and audit it for the Mirai-style risks.",
      "tasks": [
        "Draw the smart home for your own home or an imagined one with at least six devices. Show every device, its connection technology (Wi-Fi, Bluetooth, Zigbee, Z-Wave, Thread, Ethernet), the hub or router, the cloud service and the phone app.",
        "Make a table with one row per device: the sensor or actuator, the connection, whether its decisions run on the device, a hub or the cloud, and what stops working if the internet goes down.",
        "Internet-down test. For three devices, say what happens when the internet fails. Say which of them are safety-related and whether the design is acceptable.",
        "Write five trigger, condition and action rules for a hallway, including one conflict between two rules. Describe the conflict and how you would resolve it with a priority.",
        "Implement a rule engine in Python or in Wokwi: a list of rules, a list of events, and a loop that prints the action for each event, as in the lesson trace. Add a priority to your program and show the conflict being resolved. Include the code and the output.",
        "Battery. A door sensor sends a 25 mA, 15 ms report each time the door changes, about 40 times a day, and sleeps at 4 microamps. Calculate the average current and the life on a 225 mAh coin cell.",
        "Security. Choose three devices and apply the five practices in the lesson table to each, answering yes or no and what you would do. Explain how the Mirai botnet worked and which practice would have stopped it.",
        "In four or five sentences, say which decisions in a smart home must stay local, and why."
      ],
      "yours": [
        "Your smart-home diagram and device table",
        "Your rules and your program",
        "Your battery calculation",
        "Your security review"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables and any Wokwi project links. Show every calculation with its formula, numbers and units. For any task about a real device, use only your own or your family's device with permission, or a published privacy page and manual for a product you choose.",
      "check": "Name one device whose main function must still work with the internet down, and say why."
    },
    "7.2": {
      "title": "Draw a Machine's States",
      "points": 30,
      "goal": "Model an appliance as a state machine with interlocks and timeouts, build a working simulation in Wokwi, and calculate its energy use.",
      "tasks": [
        "Choose an appliance: a dishwasher, clothes dryer, microwave oven, coffee maker or toaster oven. List its sensors and its actuators in a table.",
        "Draw its state diagram with at least five states, a labeled condition on every arrow, and the safe state for a fault.",
        "Make a transition table with a row for each state and a column for each event, including the events where nothing happens. Mark which cells you tested.",
        "Interlocks and timeouts. Write at least two interlock rules and two timeouts for your appliance. For each, say what hazard it prevents and which state it moves to.",
        "In Wokwi, build a simulation using LEDs for the actuators, a button for the door, a potentiometer for a level or temperature sensor, and non-blocking timers. It must implement at least four states, pause when the door opens, and fail safely on a timeout. Include the project link and a screenshot of the serial output of one complete cycle.",
        "Test your simulation with at least eight tests: normal cycle, door opened in a dangerous state, door closed again, sensor never reaches its value (timeout), and a nonsense state. Record expected and actual results.",
        "Energy. Calculate the energy in kWh and the cost at 13 cents per kWh of: heating 25 kg of water by 30 degrees C; a 400 W motor running 30 minutes; and a microwave at 60% power on a 20 s cycle for 4 minutes of a 1,000 W oven (state the average power).",
        "In four or five sentences, explain why a timeout is a safety feature and not just a convenience."
      ],
      "yours": [
        "Your appliance, diagram and tables",
        "Your Wokwi project link and screenshot",
        "Your test table",
        "Your energy calculations"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables and any Wokwi project links. Show every calculation with its formula, numbers and units. For any task about a real device, use only your own or your family's device with permission, or a published privacy page and manual for a product you choose.",
      "check": "What state does your appliance go to when its door opens during the dangerous phase, and what makes it resume?"
    },
    "7.3": {
      "title": "Your Voice Assistant's Settings",
      "points": 30,
      "goal": "Audit a real or published voice assistant against the three questions, calculate its data volumes and false-activation rates, and tune a wake-word threshold on data.",
      "tasks": [
        "Choose a smart speaker or voice assistant you or your family use, or a product you choose from the published manual and privacy page. Find, quoting the source, answers to the three questions: what does it hear, what does it keep, who can ask for it. If an answer is not stated anywhere, record that as a finding.",
        "Find the voice history or privacy settings screen (or the published description of it) and list every setting that controls what is kept, with its current or default value. Say which you would change and why.",
        "Does the device have a hardware mute switch? Explain how it differs from a software mute and why that matters.",
        "Calculate the data rate of 16 kHz, 16-bit mono audio in bytes per second, the size of a 5-second request and of a 1-second pre-roll buffer. If the device sends 25 requests a day, how much audio is that in a year?",
        "False accepts. A model scores 50 frames a second. Calculate the false activations per day for per-frame false-accept probabilities of 10 to the minus 5, minus 6, minus 7 and minus 8, and say which would be acceptable in a bedroom and why.",
        "Threshold tuning. Ten real wake words scored 0.95, 0.91, 0.88, 0.97, 0.72, 0.93, 0.99, 0.85, 0.94, 0.90. Ten other sounds scored 0.12, 0.35, 0.78, 0.20, 0.91, 0.05, 0.44, 0.66, 0.30, 0.83. For thresholds 0.6, 0.8 and 0.9, count the false rejects (wake words below the threshold) and the false accepts (other sounds at or above it). Write a short program that does the counting and paste it with its output.",
        "Choose and defend a threshold for a bedroom speaker and for a kitchen speaker. Explain the trade-off in your own words.",
        "Case file. Write about 150 words on the Arkansas case: what data was at stake, why Amazon first declined, and what design choices would have changed what data existed to be requested."
      ],
      "yours": [
        "Your sourced answers and settings review",
        "Your data and false-accept calculations",
        "Your threshold program and output",
        "Your case file writing"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables and any Wokwi project links. Show every calculation with its formula, numbers and units. For any task about a real device, use only your own or your family's device with permission, or a published privacy page and manual for a product you choose.",
      "check": "Why does lowering the threshold cause more recordings nobody intended?"
    },
    "7.4": {
      "title": "Test a Step Counter",
      "points": 30,
      "goal": "Build and test a step-counting algorithm, measure how accurate it is, and judge what wearable data can and cannot prove.",
      "tasks": [
        "In Wokwi, use an MPU6050 accelerometer with a Pico on I2C, or generate a test signal in code. Compute the magnitude of acceleration from three axes with the formula sqrt(x*x + y*y + z*z) and print it.",
        "Implement the peak-detection step counter from the lesson, with a threshold and a check against both neighbors. Paste the code.",
        "Test it. Make 20 'steps' (shakes of the simulated sensor, or 20 peaks in your generated signal) and record the number your program counts. Repeat for three thresholds and tabulate the count, the error and the percent error for each.",
        "Try to fool it. Describe and test two ways to add false steps and one way to miss real steps, and report the results.",
        "Sampling. Walking is about 2 steps a second. Calculate the samples per step at 10, 25, 50 and 100 samples a second, and say what happens to detection at 5 samples a second.",
        "Data and battery. Calculate the bytes per day for one 4-byte heart-rate value a second, and for 50 three-axis readings of 2 bytes per axis per second. How many days of each fit in 1 MB? A 250 mAh battery averages 0.8 mA: how many days does it last?",
        "Clock. A tracker's clock drifts by 25 parts per million. How many seconds a day, and how far off after 90 days without syncing? An event is stamped 14:20 with that clock 6 minutes slow: when did it really happen?",
        "Case file. Write about 150 words listing the questions an investigator should ask before relying on wearable data to decide where someone was, using the Connecticut case and what you measured."
      ],
      "yours": [
        "Your Wokwi project link and program",
        "Your accuracy table",
        "Your sampling, data and clock calculations",
        "Your case file writing"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables and any Wokwi project links. Show every calculation with its formula, numbers and units. For any task about a real device, use only your own or your family's device with permission, or a published privacy page and manual for a product you choose.",
      "check": "Why can a step counter count steps that did not happen?"
    },
    "7.5": {
      "title": "Unit Check: Smart Home Privacy Audit",
      "points": 50,
      "goal": "Carry out a complete privacy audit of one smart device and recommend changes, then show mastery of the unit's calculations.",
      "tasks": [
        "PART A, the audit (30 points). Choose one device: a video doorbell, smart speaker, fitness tracker, smart TV or smart lock. Use your own or a family device with permission, or a product you choose from its manual and privacy page. Write a one-paragraph description of what it is for.",
        "Inventory table. List at least six items of data, with who or what collects each, where it goes, how long it is kept, who can see it, and the controls available. Quote or cite the source for each answer, and mark anything you could not find as 'not stated'.",
        "Data-flow diagram. Draw the device, the home network, the cloud, the app and any third parties, mark the trust boundary, and label each arrow with the data it carries.",
        "Risk table. List at least six risks with a likelihood score from 1 to 5, an impact score from 1 to 5, the product, and the band. Rank them.",
        "Mitigations. For the top three risks, give at least two mitigations each, recalculate the residual score, and say what is still left.",
        "Settings. Identify at least three privacy-relevant settings and say what you would set each to and why. If it is safe and permitted, change one and say what happened.",
        "Volume. Calculate how much data the device produces in a day and in the retention period, showing the assumptions.",
        "Report. Write a one-page summary for the owner with the three most important findings and your recommendation on whether to keep using the device, with reasons.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. A risk has likelihood 5 and impact 3. Score and band?",
        "Review problem 2. A camera streams 4 Mb/s for 25 minutes a day. How much per day, and for 10 days?",
        "Review problem 3. False-accept chance of 1 in 20 million per frame at 50 frames a second: how many a day, and a year?",
        "Review problem 4. A heater of 1.5 kW runs for 40 minutes. How much energy, and what does it cost at 13 cents a kWh?",
        "Review problem 5. A clock drifts 30 ppm. How many seconds after 60 days?",
        "Review problem 6. Count the steps in [1.0, 1.5, 1.0, 1.9, 1.2, 1.0, 1.6, 1.4, 1.0] with a threshold of 1.4.",
        "Review problem 7. A sensor draws 20 mA for 10 ms every 5 minutes and sleeps at 6 microamps. Average current and life on a 225 mAh battery?",
        "Review problem 8. In your own words, define trust boundary, retention, data minimization and interlock."
      ],
      "yours": [
        "Your audit description, inventory, diagram and risk table",
        "Your mitigations, settings and volume calculation",
        "Your one-page report",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables and any Wokwi project links. Show every calculation with its formula, numbers and units. For any task about a real device, use only your own or your family's device with permission, or a published privacy page and manual for a product you choose.",
      "check": "Which arrow in your diagram crosses the trust boundary, and what protects the data on it?"
    }
  }
};
