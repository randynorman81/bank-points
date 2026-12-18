/* Unit 2 assignments. Generated from tools/ec/u2.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "2",
  "title": "Unit 2: Electrical Foundations",
  "lessons": {
    "2.1": {
      "title": "Voltage Survey: Measure, Predict and Explain",
      "points": 30,
      "goal": "Measure real voltages with a multimeter, compare them with what you predicted and with the printed value, and explain every difference using what you know about batteries, loads and logic levels.",
      "tasks": [
        "Before touching a meter, predict the voltage of each of these six sources: a fresh AA or AAA alkaline cell, a used AA cell, a 9 V battery, a CR2032 coin cell, a USB 5 V supply (a USB breakout board or USB meter), and the 3V3 pin of your board. Write the predictions down.",
        "Measure each one with a multimeter on the correct DC range. Make a table with columns for the source, its printed or nominal voltage, your prediction, your measurement to two decimal places, and the percent difference from nominal: (measured minus nominal) divided by nominal, times 100.",
        "For every measurement that differs from nominal by more than 5%, explain why, using age, load, tolerance or the USB specification range of 4.75 to 5.25 V.",
        "Load test. Measure one battery with nothing connected, then connect a resistor of 100 ohms or more across it and measure the terminal voltage again. Calculate the current through the resistor and the battery's internal resistance, showing the formula.",
        "Reference practice. Stack three AA cells in series. Measure the voltage from ground to each junction, and between two junctions that are not neighbors. Show that the second measurement equals the difference of the first two.",
        "Logic levels. Measure a GPIO pin on your board when your program drives it HIGH and when it drives it LOW. Then classify each of these readings as LOW, HIGH or undefined on a 5 V Uno: 0.4 V, 1.2 V, 2.1 V, 3.4 V, 4.8 V.",
        "Calculate: (a) the energy a 3.7 V cell supplies when it pushes 4 C of charge; (b) the peak voltage of a 230 V RMS supply; (c) the output of a K-type thermocouple (41 microvolts per degree C) at 250 degrees C, and how many 4.88 mV Uno ADC steps that is. What does your last answer tell you about reading a thermocouple directly?",
        "In three or four sentences, explain why 'the voltage at a point' means nothing until you say what the reference is, using one of your measurements as the example."
      ],
      "yours": [
        "Your six predictions and your measurements, with a photo of at least one measurement",
        "Your load-test numbers and internal resistance calculation",
        "Your own GPIO readings",
        "Your explanations of the differences"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "Point to a node in a circuit on the board. What is its voltage, and what is it relative to?"
    },
    "2.2": {
      "title": "Current Through an LED: Measure and Verify",
      "points": 30,
      "goal": "Predict an LED current from a resistor value, measure it two different ways, check that the current is the same around a loop and adds at a junction, and test your circuits against the pin limits.",
      "tasks": [
        "Calculate the resistor for a red LED (about 2.0 V forward voltage) at 10 mA on a 5 V supply. Choose the nearest standard value that keeps the current at or below 10 mA, and calculate the actual current it gives.",
        "Build the LED circuit with four different resistors, for example 220 ohms, 330 ohms, 1 k ohms and 4.7 k ohms. For each, predict the current, then measure the voltage across the resistor and calculate I = V divided by R. Put all four in a table with the LED's apparent brightness.",
        "For at least two of the resistors, also measure the current directly with the meter in series. Compare the two methods, calculate the percent difference and give two reasons they differ.",
        "Kirchhoff check, series. Measure the current at two different places in the same series loop. They should agree. Record both and the difference.",
        "Kirchhoff check, parallel. Wire two LEDs in parallel, each with its own resistor. Measure each branch current and the total current from the supply. Verify that the total equals the sum of the branches.",
        "Charge calculations. Using your 330 ohm measurement, calculate the charge in coulombs that passes in one minute and in one hour, the number of electrons in one minute, and the battery capacity in mAh used if the LED stays on for 8 hours.",
        "Pin budget. You want to drive 9 LEDs at 12 mA each. Check the per-pin limit and the 200 mA total limit for an Uno. Then check the same design for a Pico at its default of 4 mA per pin, and say what you would change.",
        "Do not test this: explain what happens if an ammeter is connected directly across a battery, and why. State where the meter's red lead should be during a voltage measurement.",
        "Reflection, three or four sentences: which of your measurements was least accurate, and what would you change to improve it?"
      ],
      "yours": [
        "Your resistor choices and your measured data",
        "Your parallel-branch measurements",
        "Your pin-budget analysis",
        "Your reflection on accuracy"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "Predict the LED current for a 470 ohm resistor on 5 V before you measure it."
    },
    "2.3": {
      "title": "Ohm's Law Prediction Lab",
      "points": 30,
      "goal": "Read resistor codes, test Ohm's law by graphing real data, show how an LED differs, and use worst-case tolerance and wire resistance in a design.",
      "tasks": [
        "Take six resistors. Read the color bands and write the predicted value and the tolerance range (minimum and maximum). Then measure each with an ohmmeter with the resistor out of the circuit. Make a table, and check that each measurement falls inside its range.",
        "Ohm's law data. For one resistor of about 1 k ohms, apply at least four voltages (for example 1.5 V, 3 V, 4.5 V and 6 V from cells in series) and find the current each time. Graph voltage on the vertical axis against current on the horizontal axis, draw the best straight line and calculate its slope. Compare the slope with the resistor's value.",
        "LED data. Repeat with a red LED and a series resistor: for at least four supply voltages, measure the voltage across the LED and the current. Graph it, describe how it differs from your resistor graph, and estimate the forward voltage.",
        "Predict then measure. Choose a target of 8 mA for a red LED on 5 V. Calculate the resistor, choose a standard value, build it, measure the current, and report your percent error.",
        "Worst case. For the resistor you chose in the previous step, calculate the minimum and maximum current using its tolerance. Is the LED below 20 mA in both cases?",
        "Wire resistance. A 5 V supply feeds a 1.5 A load through 3 m of 24 AWG wire in each direction (0.084 ohms per meter). Calculate the total wire resistance, the voltage lost, and the voltage at the load. Is it acceptable? What would you change?",
        "Thermistor. Measure a thermistor's resistance at room temperature and again after warming it with your fingers for 30 seconds. State the direction and size of the change and explain what 'NTC' means.",
        "In four or five sentences, explain why one single 'LED resistance' cannot be used to calculate an LED's current, referring to your graph."
      ],
      "yours": [
        "Your resistor table and measurements",
        "Your two graphs and your slope calculation",
        "Your design, measurement and error",
        "Your thermistor observations"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "A resistor reads 4.7 kilohms. If you double the supply voltage across it, what happens to the current, and why?"
    },
    "2.4": {
      "title": "Power Budget for a Device",
      "points": 30,
      "goal": "Read power labels, calculate energy and cost, check resistor ratings, compare a linear and a switching regulator, and build a power budget with a margin for a real design.",
      "tasks": [
        "Choose three devices with power labels (a phone charger, a laptop adapter, a lamp or a speaker). Photograph each label. Record the voltage and current, calculate the maximum power, and estimate the energy used in a month from your realistic use. Calculate the monthly cost at 13 cents per kWh, or at your own rate and say where it came from.",
        "Resistor power. For the LED resistors from the previous lesson, calculate the power each dissipates and pick a power rating with at least a factor of two margin. Then calculate what happens if a 10 ohm resistor is placed across 5 V by mistake, and compare it with the rating of a one quarter watt part.",
        "Regulator comparison. A 12 V supply feeds a 5 V load of 250 mA. For a linear regulator calculate the input power, the heat and the efficiency. For a switching regulator at 90% efficiency calculate the input power, the input current and the heat. State which you would choose and why.",
        "Measurement. Build a small circuit or use a board with an LED and measure the supply voltage and the current in series. Calculate the power, and compare it with what you expected from the components.",
        "Power budget. Design the power system for a battery-free weather node at 5 V. List at least six components with a current for each from a datasheet (cite each source). Add them, apply a 25% margin, and name a supply. Check the result against the USB 2.0 limit of 500 mA.",
        "Always-on cost. A 5 W device runs all year. Calculate the energy in kWh and the cost for a year.",
        "A classmate says that a 5 V adapter rated 3 A will damage a device that needs only 0.5 A because it supplies too much current. Write a short correction that explains what actually matters about the voltage and the current rating.",
        "Write a recommendation of about 150 words for the power architecture of the weather node: supply, regulator type, margin and one risk."
      ],
      "yours": [
        "Your three label photographs and calculations",
        "Your measurement and its explanation",
        "Your component list and sources for the budget",
        "Your written recommendation"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "A 12 V to 5 V linear regulator supplies 300 mA. How much power becomes heat, and what would you do about it?"
    },
    "2.5": {
      "title": "Series or Parallel: Build Both",
      "points": 30,
      "goal": "Build series and parallel networks and a voltage divider, compare calculated and measured values, test the loading effect, and use a divider to read a sensor.",
      "tasks": [
        "Choose two resistors, for example 330 and 470 ohms. Calculate the total resistance for series and for parallel, then build each and measure it with an ohmmeter. Report the percent error. Then connect each network to 5 V and calculate the current, the voltage across each part, and verify that the voltages add up (series) or are equal (parallel).",
        "Divider design. Using standard E12 or E24 values, design a divider that turns 5 V into about 3.3 V. Calculate the exact output, build it, measure it, and report the error. Explain when you would use this circuit.",
        "Loading. Connect a 10 k ohm load and then a 1 k ohm load across your divider's output. Measure the output each time and compare with your calculation using the parallel formula. State the rule of thumb for how large the load should be.",
        "LEDs. Calculate the resistor for two red LEDs (2.0 V each) in series on a 9 V supply at 12 mA. Then design the parallel version on 5 V with a resistor for each branch. Say what happens to each design if one LED is removed, and why parallel LEDs should not share one resistor.",
        "Sensor divider. Put a photoresistor or thermistor in a divider with a 10 k ohm fixed resistor on 5 V. Measure the output in two conditions (bright and covered, or warm and cool). Calculate the sensor's resistance from each voltage and compare it with a direct ohmmeter reading. Calculate the 10-bit Uno ADC reading each would give.",
        "Fault analysis. Remove one resistor from your series network and one from your parallel network. Predict and then record what happens to the current in each, and explain it with the rules.",
        "A classmate proposes powering a 100 mA load from a 12 V supply using a voltage divider to make 5 V. Explain with a calculation why this is a poor idea and what to use instead.",
        "Write a summary table, in your own words, of the rules for current, voltage and resistance in series and in parallel."
      ],
      "yours": [
        "Your chosen resistors, calculations and measurements",
        "Your divider design and results",
        "Your sensor readings and conversions",
        "Your fault analysis and summary table"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "A divider has 10 k ohms on top and 10 k ohms below on 5 V. What is the output, and what happens when you attach a load of 10 k ohms to it?"
    },
    "2.6": {
      "title": "How Long Will the Battery Last?",
      "points": 30,
      "goal": "Compare batteries by energy, estimate runtime with real-world derating, design a pack, and show that you understand the safety limits of lithium cells.",
      "tasks": [
        "Find the datasheets for three different batteries (cite each source). Record the chemistry, nominal voltage, capacity, and the maximum continuous current, and calculate the energy in Wh for each. Rank them by energy.",
        "Estimate the runtime for each scenario, showing the usable capacity and every step: (a) a 2,500 mAh lithium-ion cell at 120 mA with 80% usable; (b) a CR2032 of 225 mAh at an average of 0.02 mA with 80% usable, answering in days; (c) four alkaline AA cells in series (6 V, 2,500 mAh) driving a 250 mA motor, where only 60% of the capacity is usable at this high drain.",
        "Duty cycle. A device draws 80 mA for 2 seconds every 10 minutes and 0.05 mA while sleeping. Calculate the fraction of time awake, the average current, and the life on a 2,000 mAh battery with 80% usable, in hours and days.",
        "Measure a real current. Build a small circuit powered by a battery and measure the current. Calculate the runtime you would expect from the battery's rated capacity, and list at least three reasons the real runtime would be shorter.",
        "Internal resistance. A cell reads 3.70 V with no load and 3.52 V while supplying 400 mA. Calculate its internal resistance and the power wasted inside it. If you have a battery to test, repeat it with your own measurements.",
        "Pack design. You need about 11 V and at least 8,000 mAh from 3.7 V, 2,600 mAh cells. Choose a configuration, give the voltage, the capacity and the energy in Wh, and say whether it is within the 100 Wh airline cabin limit. If it is not, propose a smaller pack that is.",
        "Cold weather. Scenario (a) is used near freezing where the cell delivers about 75% of its capacity. Recalculate the runtime, and explain why the device might shut down even before the battery is empty.",
        "Safety. Write five rules for using lithium-ion cells, and list the protection functions a battery pack should include.",
        "Write a recommendation of about 150 words choosing a battery for a sensor that must run for six months unattended: chemistry, capacity, what you assume about its average current, and one risk."
      ],
      "yours": [
        "Your three datasheets and the comparison",
        "Your measured circuit and runtime analysis",
        "Your pack choice and reasoning",
        "Your safety rules and recommendation"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "Two 3.7 V, 3,000 mAh cells are wired in series. What are the voltage, the capacity and the energy?"
    },
    "2.7": {
      "title": "Safety Check Before You Build",
      "points": 30,
      "goal": "Calculate the real hazards in a circuit, size protection devices, audit the protection around you, design a fail-safe interlock, and write the safety procedure you will actually use at the bench.",
      "tasks": [
        "Body current table. For supply voltages of 5 V, 12 V, 24 V, 120 V and 230 V, calculate the current through the body for dry skin (100 k ohms) and wet skin (1 k ohms). Classify each result using the effects table in the lesson, and explain why low voltages are treated differently.",
        "Fuses and breakers. (a) Choose a fuse for a circuit that draws 0.35 A, and explain the margin. (b) Choose a fuse for an 8 A heater and explain why a 30 A fuse would be wrong. (c) A 7 A lamp cord is on a 15 A breaker: explain what protects the cord and what does not.",
        "Heat and stored energy. Calculate how many times more heat is produced in a wire when the current rises from 5 A to 10 A. Calculate the energy stored in a 470 microfarad capacitor at 25 V and in a 100 microfarad capacitor at 400 V, and say which one needs a safety procedure and why.",
        "Audit. Find five protection or safety devices in your home or school (for example a fuse, a GFCI outlet, a breaker panel, a double-insulation symbol, a polyfuse or an interlock). For each, photograph or describe it, name the hazard it prevents, and record any rating printed on it.",
        "Interlock design. Design a safety interlock for a classroom laser cutter or 3D printer. Draw the switch loop, use normally closed logic, and explain what happens if a wire breaks, if a switch sticks, and if the guard is opened.",
        "Case study. Choose either the 2016 phone battery recall or the 2013 airliner battery grounding. List the layers of protection that existed, which one failed, and one additional layer you would add. Use the lesson and at least one source you find yourself, cited.",
        "Write a one-page bench safety procedure for a circuit you will build this year. List the actual parts and their ratings, use the eight-step routine, and customise each step for your circuit, including the continuity test and the current limit you will use.",
        "In two sentences, name a safety rule you have ignored in the past, and say what you will do differently."
      ],
      "yours": [
        "Your body-current table and your fuse reasoning",
        "Your five audited devices with photos or descriptions",
        "Your interlock drawing",
        "Your case study and your bench procedure"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables and any photos. Show every calculation with its formula, numbers and units.",
      "check": "You have wired a circuit and are about to switch it on. Say the steps you take, in order, and what each one catches."
    }
  }
};
