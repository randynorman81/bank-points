/* Unit 8 assignments. Generated from tools/ec/u8.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "8",
  "title": "Unit 8: On the Road and at the Intersection",
  "lessons": {
    "8.1": {
      "title": "Count the Control Units in Your Car",
      "points": 30,
      "goal": "Inventory a vehicle's electronic systems, calculate real-time constraints, and explain the car's harsh operating environment.",
      "tasks": [
        "Choose a car (a family car, with permission, or a model you research from its manual or brochure). List at least 15 electronic systems, grouped by domain (powertrain, chassis and safety, body and comfort, driver assistance, infotainment). For each, name its main input and its main output.",
        "For five of the systems, say whether the timing is hard or soft real time and give a one-sentence reason with an order of magnitude in time (microseconds, milliseconds, seconds).",
        "Engine timing. Calculate the revolution time and the time for one degree of crank angle at 800 rpm (idle), 3,000 rpm and 6,500 rpm. A timing error of 50 microseconds is how many degrees at each?",
        "Wheel speed. A tire has a circumference of 2.1 m and the tone ring has 44 teeth. Calculate the pulse rate at 10, 20 and 30 m/s. Then calculate the slip ratio if the car is at 28 m/s and one wheel is at 22 m/s, and say what an anti-lock controller does.",
        "Write a Python function slip(vehicle_speed, wheel_speed) that returns the slip ratio, with at least five assert tests including a locked wheel and a free-rolling wheel. Paste the code and the output.",
        "Environment. Make a table comparing a car ECU with a school laptop for temperature range, supply voltage, vibration, expected lifetime and the cost of failure. State one engineering response for each difference.",
        "Choose one safety-related system and say what the ASIL level might be (A to D) and what the safe state is if it fails. Explain the reason for your choice.",
        "In four or five sentences, explain why a car has dozens of small control units and not one big computer."
      ],
      "yours": [
        "Your inventory table",
        "Your timing and slip calculations",
        "Your slip function and tests",
        "Your environment table"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "How long does one degree of crank angle last at 3,000 rpm?"
    },
    "8.2": {
      "title": "CAN Bus Message Log",
      "points": 30,
      "goal": "Decode and analyze CAN messages, calculate bus load and timing, simulate arbitration, and reason about the security consequences.",
      "tasks": [
        "Here is a log of messages, each ID in hex followed by the data bytes in hex: 0x0C0 13 88; 0x1A0 0B B8 00 00; 0x2F0 01; 0x0C0 14 50; 0x3A5 00 00 FF FF. The agreed meanings are: ID 0x0C0 is engine speed, 16-bit, units of 0.25 rpm; ID 0x1A0 is vehicle speed in the first 16 bits, units of 0.01 km/h; ID 0x2F0 is the brake pedal, 1 = pressed. Decode every message that has a defined meaning and give the values.",
        "Write a Python function that decodes the first two bytes of a message into a number, then use it on the log. Paste the code and the output.",
        "Frame time. Calculate the time on the bus of one 108-bit frame at 125 kb/s, 250 kb/s, 500 kb/s and 1 Mb/s. Then do the same with 20% extra bits added for stuffing.",
        "Bus load. A bus at 500 kb/s carries 12 messages every 10 ms, 20 every 20 ms and 8 every 100 ms (all 108 bits). Calculate the total load as a percent and say whether it is acceptable.",
        "Arbitration by hand. Five nodes start sending at the same time with the IDs 0x2A0, 0x2A1, 0x0F5, 0x123 and 0x7FF. Write them in binary (11 bits), find the winner bit by bit, and give the order in which they would all get through.",
        "Write a Python program that simulates arbitration for any list of IDs and returns the transmission order. Test it on your list from the previous task and paste the output.",
        "Security. A node on the bus starts to send ID 0x000 messages continuously. Calculate how much of the bus it uses, what happens to every other node's messages, and one way a gateway or monitor could detect it.",
        "Termination. Explain why a CAN bus has a 120 ohm resistor at each end, and what a technician should measure with the power off. What reading would suggest a missing terminator?"
      ],
      "yours": [
        "Your decoded log and decoding program",
        "Your timing and bus-load calculations",
        "Your arbitration working and simulator",
        "Your security and termination explanations"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "Which of two IDs wins arbitration, and how does a node know it has lost?"
    },
    "8.3": {
      "title": "Intersection Light Simulator",
      "points": 30,
      "goal": "Calculate signal timings from physics, then build and test a pedestrian-aware signal simulator in Wokwi.",
      "tasks": [
        "Calculate the yellow interval and all-red interval for approach speeds of 25, 35 and 45 mph, for a 22 m crossing and a 6 m vehicle, using the formulas in the lesson. Present a table.",
        "Calculate the pedestrian clearance time for crossings of 12 m, 18 m and 24 m at 1.07 m/s, and say what you would do to a signal cycle if the road were widened.",
        "Green wave. Two signals are 350 m apart on a road with a 40 km/h speed limit. Calculate the offset between their greens. What happens to the wave if the traffic goes 20% slower?",
        "In Wokwi, build a four-way signal with six LEDs (red, yellow and green for each of the two roads, or an RGB LED for each), a button for pedestrians and a button for a waiting car on the other road. Implement the controller as a function next_state(state, t, other_waiting, ped) like the one in lesson 8.6, with a dictionary of timings.",
        "Use non-blocking timing (ticks_ms) and no sleep longer than 10 ms. Show a serial log of one complete cycle with a pedestrian request, with the time of each state change.",
        "Safety. Write the conflict_free() check and at least eight asserts, including one that runs every state through it and one that sends in an unknown state. Paste the code and the passing run.",
        "Test the pedestrian logic: a press during green, a press during yellow, a press during the WALK, and two presses close together. Record the expected and actual behavior of each.",
        "In four or five sentences, explain why the pedestrian request is stored and acted on later, and why a conflict monitor is separate hardware."
      ],
      "yours": [
        "Your timing and offset calculations",
        "Your Wokwi project link and the serial log",
        "Your asserts and test table",
        "Your explanation"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "Why does the light not change the instant a pedestrian presses the button?"
    },
    "8.4": {
      "title": "Sensor Limits Report",
      "points": 30,
      "goal": "Quantify what each driving sensor can and cannot see, fuse readings numerically, and calculate what range and latency a safe system needs.",
      "tasks": [
        "Make a table of radar, lidar, camera and ultrasonic sensors. For each, give the physical principle, one strength, two conditions that defeat it, and a typical range. Cite two sources.",
        "Radar. Calculate the wavelength at 77 GHz and the Doppler shifts for closing speeds of 5, 15 and 30 m/s. Why is measuring speed easier for radar than for a camera?",
        "Lidar. Calculate the echo time for objects at 5 m, 50 m and 150 m, and the timing precision needed to measure distance to the nearest centimeter.",
        "Camera. A camera has 2,560 pixels across a 70 degree field of view. How many pixels wide is a 1.8 m car at 50 m, 100 m and 200 m? If recognition needs 20 pixels, what is the maximum range?",
        "Fusion. Write a Python function that fuses two readings with their standard deviations using inverse-variance weights. Test it on (radar 62.0 m, sigma 0.4) with (camera 60.5 m, sigma 2.5), and then with the camera sigma raised to 8 m because of glare. Paste the code, the outputs, and say what happened to the fused value.",
        "Stopping distance. Calculate the distance needed to stop from 20, 30 and 40 m/s with 0.2 s of delay and 8 m/s squared braking. How much does an extra 100 ms of delay cost at each speed?",
        "Choose one hazardous scenario (heavy fog, a low sun, a tunnel entrance, a stopped truck on a bridge) and explain which sensors are fooled, which are not, and what the system should do.",
        "In four or five sentences, explain what the level 2 to level 3 boundary of automation means for who is responsible, and why that is an engineering problem."
      ],
      "yours": [
        "Your sensor table with sources",
        "Your calculations",
        "Your fusion code and results",
        "Your scenario analysis"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "Why does the fused result move toward the radar when the camera's uncertainty grows?"
    },
    "8.5": {
      "title": "Case File Analysis: The Jeep Recall",
      "points": 30,
      "goal": "Analyze a real vehicle security case: the attack chain, the design flaws, a threat model, and the trade-offs in the fixes.",
      "tasks": [
        "Read at least two public sources about the 2015 Jeep Cherokee demonstration and recall (for example the researchers' account and news or safety-agency coverage). Cite them. Write a timeline of what happened with dates.",
        "Draw the attack chain from the internet to the control network as a diagram, and mark every trust boundary that was crossed. For each boundary, state what check should have stopped the attacker.",
        "Facts and claims. List three facts that the sources agree on and one claim that is reported differently or unclear. Explain how you decided what to trust.",
        "Threat model. Build a table of at least eight entry points for a modern car, with how far away an attacker can be, the possible impact, and a control. Rank them.",
        "Calculation. If a 4-byte message authentication code is added to every CAN message, how many data bytes remain in a classic frame, and what is the chance of guessing the code in one attempt? At 200 guesses a second, how long on average would a guess take?",
        "Bus flooding. A compromised node sends frames of 108 bits back-to-back at ID 0x000 on a 500 kb/s bus. Calculate the load and say what happens to the other nodes. Describe a detection method.",
        "Defense in depth. Propose a design with at least four independent layers that would have broken the attack chain at different points. For each layer, say what it costs.",
        "Ethics and disclosure. Write about 150 words on whether the researchers acted responsibly, what the manufacturer's obligations were, and what regulators or owners could do."
      ],
      "yours": [
        "Your sources and timeline",
        "Your attack-chain diagram",
        "Your threat model and calculations",
        "Your defense design and ethics writing"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "Which trust assumption between the entertainment unit and the bus failed?"
    },
    "8.6": {
      "title": "Unit Check: Intersection Controller Plan",
      "points": 50,
      "goal": "Design, build and test your own intersection controller from a specification, then show mastery of the unit's calculations.",
      "tasks": [
        "PART A, the controller (30 points). Write your own specification for a T-junction or a four-way intersection with at least five phases, a pedestrian request and a vehicle detector. Give the timing table with a justification for each number (use the yellow, all-red and pedestrian formulas for your road's speed and width).",
        "Draw the state diagram with every transition labelled, and a transition table that lists every state and event.",
        "Implement the controller as a pure function next_state(...) with a dictionary of timings, plus a conflict_free() check. Include at least ten asserts that run every time, covering each state, the minimum and maximum greens, the pedestrian, and an unknown state.",
        "Add a simulation loop that runs for at least 90 seconds with cars and a pedestrian arriving at times you choose, and print the timeline of state changes. Paste the code and the output.",
        "Optional but recommended: run it in Wokwi on LEDs with non-blocking timing, and include the project link.",
        "Write a test plan with at least ten tests (expected result written before running), including a pedestrian during each phase and a fault. Report the actual results, and one bug you found and fixed.",
        "Calculate and report: the cycle time, the longest a pedestrian can wait after pressing, the longest a car on the other road can wait, and the percentage of the cycle that is all-red.",
        "Write a half-page risk note: what could cause the controller to show conflicting greens, and what hardware and software protections prevent it.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. Yellow and all-red for 30 mph, a 18 m crossing and a 5 m vehicle.",
        "Review problem 2. A 108-bit CAN frame on a 250 kb/s bus: time, and the bus load from 15 messages every 10 ms.",
        "Review problem 3. A radar sees a closing speed of 25 m/s at 77 GHz: Doppler shift.",
        "Review problem 4. Fuse 40.0 m (sigma 0.3) with 41.0 m (sigma 1.0).",
        "Review problem 5. Stopping distance at 35 m/s, 0.15 s delay, 7 m/s squared braking.",
        "Review problem 6. Three nodes start sending together with the IDs 0x050, 0x3C0 and 0x051. Give the order in which the bus carries them, with the reason.",
        "Review problem 7. The engine runs at 5,000 rpm. A timing error of 80 microseconds is how many degrees of crank angle?",
        "Review problem 8. In your own words, define arbitration, sensor fusion, conflict monitor and defense in depth."
      ],
      "yours": [
        "Your specification, diagram and controller code",
        "Your simulation output and test table",
        "Your calculations and risk note",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom as one typed document with your diagrams, tables, code and any Wokwi project links. Show every calculation with its formula, numbers and units. Use only your own or a family vehicle with permission, and never connect anything to a real vehicle's diagnostic port.",
      "check": "What does your controller do if its state variable holds a value it does not recognise?"
    }
  }
};
