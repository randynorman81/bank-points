/* Unit 1 assignments. Generated from tools/ec/u1.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "1",
  "title": "Unit 1: What Embedded Systems Are and Why They Matter",
  "lessons": {
    "1.1": {
      "title": "Embedded or Not: A Three-Device Teardown Report",
      "points": 30,
      "goal": "Classify three real devices with evidence, measure the resource gap between an embedded device and a computer you use, and argue which constraint shaped one design most.",
      "tasks": [
        "Choose three devices you can inspect or look up: one clearly embedded (a microwave, thermostat or remote control), one clearly general-purpose, and one borderline (a smart TV, e-reader, game console or car infotainment screen).",
        "Make a table with one row per device and four columns, one for each classification question from the notes: who chooses the job, how the software changes, what it connects to, and what a failure costs. Write a one-sentence answer with evidence in every cell.",
        "For your embedded device, find the chip name or the closest published equivalent (a manufacturer page, a teardown site or the user manual). Record its clock speed, RAM and program storage, and cite the source. If you must use an equivalent, say so.",
        "Calculate how many times more RAM your laptop or phone has than that embedded device. Show the unit conversion or the powers of two, step by step.",
        "Pick one real-time function of your embedded device. State what must happen, estimate the deadline and explain why that deadline exists. Where possible convert the deadline into a distance or physical consequence. Say whether it is hard or soft real time and defend your answer.",
        "Cost calculation: the maker sells 1,000,000 units a year. A smaller chip would save $0.08 per unit. Calculate the yearly saving, then name one engineering risk of choosing the smaller chip.",
        "Write 200 to 300 words answering this: which of the five constraints (cost, power, size, timing, reliability and safety) most shaped one of your devices? Give at least two specific pieces of evidence.",
        "Answer in two or three sentences: who decides what your embedded device does, and what is one situation its designers may not have planned for?"
      ],
      "yours": [
        "Your three devices and what you observed on them, with at least one photo",
        "The chip specifications you found and where you found them",
        "Your own deadline estimate and reasoning",
        "Your constraint argument and your answer about unplanned situations"
      ],
      "submit": "Submit in Google Classroom as one typed document. Show every calculation with its formula, numbers and units.",
      "check": "Point at any device in the room. Is it embedded? Defend your answer using two of the four classification questions."
    },
    "1.2": {
      "title": "Instrument the Loop: Analyze and Design a Control Loop",
      "points": 30,
      "goal": "Analyze a real control loop, do the ADC and temperature calculations by hand, and design and hand-test a hysteresis controller.",
      "tasks": [
        "Choose one closed-loop device at home: a thermostat, refrigerator, rice cooker, oven, iron, aquarium heater, sump pump or automatic night light. Draw a labeled diagram with the sensor, controller, actuator, the physical process, and the feedback path. Mark every signal as analog or digital.",
        "State whether the device is open loop or closed loop, and give one piece of evidence for your answer.",
        "Calculate each of these, showing the formula, the substitution and the units: (a) a 10-bit ADC with a 5 V reference reads 300, so what voltage is that? (b) a 12-bit ADC with a 3.3 V reference reads 3,000, so what voltage is that? (c) what is the smallest voltage change a 12-bit, 3.3 V ADC can report? (d) a TMP36 outputs 0.71 V, so what temperature is that? (e) an Uno reads 205 from a TMP36, so what temperature is that? (Do the conversion to volts first.)",
        "Design a hysteresis controller for a system of your choice (a sump pump, greenhouse fan, aquarium heater or similar). State the quantity measured, the setpoint, the turn-on and turn-off thresholds, and explain why the width of your band is neither too narrow nor too wide.",
        "Hand-trace your controller. Make a table of at least ten sensor readings that rise through the band and fall back through it, with columns for the reading, the comparison made, and the actuator state afterward. At least two readings must fall inside the band.",
        "Write the control loop as Python-style code (it does not need to run): a loop, a sensor reading, your two thresholds and a print of the state. Check it against your trace table.",
        "Choose a sample interval for your system. Identify the fastest change you must be able to see, apply the twice-as-fast rule, and calculate the readings per minute.",
        "Failure analysis: describe what your controller does if the sensor sticks at one value, or reads 0. Design one protection, such as a maximum on-time or a plausibility check, and explain what it prevents."
      ],
      "yours": [
        "Your chosen device and your diagram",
        "Your thresholds, band width and reasoning",
        "Your trace table and code",
        "Your failure analysis and protection"
      ],
      "submit": "Submit in Google Classroom as one typed document. Show every calculation with its formula, numbers and units.",
      "check": "Why does your device need a band with two thresholds, and what would happen with only one?"
    },
    "1.3": {
      "title": "Choose the Chip: A Design Recommendation Memo",
      "points": 30,
      "goal": "Choose hardware for three products using real calculations: battery life, memory fit, a weighted decision matrix and a break-even volume, then explain the choice in a short memo.",
      "tasks": [
        "Three products. (A) A garden soil-moisture sensor that sends one reading every 15 minutes and must last a full growing season on one CR2032 battery (225 mAh). (B) A smart doorbell with HD video that runs Linux. (C) An elevator-door controller that must run more than 20 years and be maintained by technicians. For each, choose one chip type from the lesson table and justify the choice with at least two criteria.",
        "Battery life for product A. The sensor sleeps at 8 µA and draws 15 mA while awake for 50 ms each 15 minutes. Calculate the fraction of time awake, the average current, the battery life in hours, and the life in months. Then repeat with an awake time of 500 ms. What does the difference tell you about firmware design?",
        "Memory fit for product A. The program compiles to 9,800 bytes of flash and 1,350 bytes of SRAM on a chip with 32,256 bytes of flash and 2,048 bytes of SRAM. Calculate each percentage and decide whether the margin is comfortable. If not, say what you would change.",
        "Build a weighted decision matrix for product A with at least four criteria, weights from 1 to 5, and scores from 1 to 5 for three candidate chips. Show the total for each. Then change one weight and report whether the winner changes. What does that sensitivity tell you?",
        "Break-even. Chip option X has $1,200,000 of design (NRE) cost and costs $0.90 per unit. Option Y has $40,000 of design cost and costs $2.10 per unit. Find the break-even volume. Then compare the total cost of the two options at 400,000 units and say which is cheaper and by how much.",
        "Datasheet reading. Open the real datasheet for the ATmega328P or the RP2040. Record the supply voltage range, the flash and RAM sizes, the ADC resolution, one low-power mode with its current, and the temperature range, with a page number for each.",
        "Write a memo of 250 to 350 words to a manager recommending the chip for product A. It must contain your recommendation, three supporting numbers from your calculations, one risk, and one thing you would test before approving the design."
      ],
      "yours": [
        "Your chip choices and reasons for all three products",
        "Your decision matrix weights and scores",
        "Your datasheet figures with page numbers",
        "Your memo"
      ],
      "submit": "Submit in Google Classroom as one typed document. Show every calculation with its formula, numbers and units.",
      "check": "If the sales volume of product A doubled, which part of your decision could change, and why?"
    },
    "1.4": {
      "title": "Field Audit: Ten Embedded Systems and One Failure Chain",
      "points": 30,
      "goal": "Use the six-question template to audit ten real systems, rank them by criticality, and analyze how one failure spreads through a chain of parts.",
      "tasks": [
        "Choose one environment: your home, a car, a store or a school building. List ten embedded systems in it. At least three must be ones you cannot see working.",
        "Complete the six-question template for each system in a table: inputs, controller, outputs, power, communication, and consequence of failure.",
        "Classify every system as hard or soft real time and place it in one criticality tier (safety-critical, mission-critical, business-critical or convenience). Give a short reason for each.",
        "Choose the three most safety-relevant systems. For each, name the industry standard that would probably govern its software (ISO 26262, IEC 61508, IEC 62304, DO-178C, EN 50128 or none) and explain why.",
        "Take one system with a time deadline. Estimate a speed or rate, then calculate the distance or consequence of a 10 ms delay and a 100 ms delay. Show the formula and units.",
        "Fault chain. For one safety-relevant system, draw a chain of at least five links from the first sensor to the final actuator. For each link, write one possible failure and how a person or the system itself could detect it.",
        "Propose the safe state for that system when a link fails, and one redundancy a manufacturer could add at a reasonable cost. Explain the cost against the benefit.",
        "Barcode. Choose a UPC-A barcode from a product in your kitchen. Compute its check digit by hand, showing every step, and confirm that it matches the last printed digit."
      ],
      "yours": [
        "Your environment, your list of ten systems and a photo or two",
        "Your completed template and classifications",
        "Your fault chain and safe-state proposal",
        "Your barcode and the calculation"
      ],
      "submit": "Submit in Google Classroom as one typed document. Show every calculation with its formula, numbers and units.",
      "check": "Name the sensor, the controller and the actuator of one system in this room, and say what happens if the sensor lies."
    },
    "1.5": {
      "title": "Unit 1 Design Brief and Review",
      "points": 50,
      "goal": "Write a complete engineering design brief for a new product, then show mastery of every calculation in Unit 1.",
      "tasks": [
        "PART A, design brief (30 points). Choose one product: an automatic pet feeder, a bike-helmet crash-alert light, a greenhouse climate controller, or a classroom carbon-dioxide monitor with a warning light. Do not use the pill dispenser from the notes.",
        "Write the job of the product in one sentence. List every input and output in a table.",
        "Draw a block diagram of the whole system, showing sensors, controller, actuators, power and any communication.",
        "State at least four numeric constraints with units (for example a cost target, a battery life, a memory budget and a deadline) and say where each number comes from.",
        "Choose a chip type. Show a weighted decision matrix with at least four criteria and explain what makes the winner win.",
        "Do a power calculation for your design (average current and battery life) and a memory estimate with percentages. State whether each leaves a safe margin.",
        "Write the safe state for your product and what it does when the sensor fails. Place it in a criticality tier and name a standard that might apply, or explain why none does.",
        "State one risk in your design and one specific test you would run to check it.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. A 10-bit ADC with a 5 V reference reads 640. What voltage is that?",
        "Review problem 2. a TMP36 outputs 0.64 V. What is the temperature?",
        "Review problem 3. a 2,000 mAh battery powers a device that averages 0.4 mA. How many hours and how many days will it last?",
        "Review problem 4. chip A has $900,000 design cost and $1.00 per unit. Chip B has $60,000 design cost and $3.00 per unit. What is the break-even volume?",
        "Review problem 5. a program uses 18,000 of 32,256 bytes of flash and 1,800 of 2,048 bytes of SRAM. Calculate both percentages and comment on whether you would ship it.",
        "Review problem 6. a robot moves at 20 m/s and its controller reacts 60 ms late. How far does it travel before reacting?",
        "Review problem 7. A heater turns on below 19 °C and off above 21 °C. It starts off. Give the heater state after each reading: 18.5, 19.5, 21.2, 20.0, 18.9.",
        "Review problem 8. in your own words, in two or three sentences each, define firmware, real time, and hysteresis, and give one example of each."
      ],
      "yours": [
        "Your product choice and the whole design brief",
        "Your block diagram",
        "Your matrix scores, power and memory calculations",
        "Your answers to the review problems, in your own words"
      ],
      "submit": "Submit in Google Classroom as one typed document. Show every calculation with its formula, numbers and units.",
      "check": "Walk me through your block diagram. Which single failure in it would be the most dangerous, and what does your product do?"
    }
  }
};
