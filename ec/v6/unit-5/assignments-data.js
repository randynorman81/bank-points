/* Unit 5 assignments. Generated from tools/ec/u5.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "5",
  "title": "Unit 5: Python II: Decisions, Sensors and State",
  "lessons": {
    "5.1": {
      "title": "Three-Zone Temperature Sorter",
      "points": 30,
      "goal": "Turn a sensor reading into three zones with a correct if/elif/else chain, test it properly at its boundaries, avoid three classic mistakes, and add hysteresis.",
      "tasks": [
        "In Wokwi, wire a potentiometer to GP26 as a stand-in for a temperature sensor, and a green LED on GP13, a yellow LED on GP14 and a red LED on GP15, each with a 330 ohm resistor. Map the dial to a temperature from -10 to 50 degrees C.",
        "Write the zone rules in a table before coding: COLD below 15, OK from 15 up to but not including 30, HOT from 30 up. Write the program so that exactly one LED is lit and the serial monitor prints the temperature and the zone name once per second.",
        "Boundary test. Make a table of at least eight test temperatures, including the values just below, exactly on, and just above each threshold, with the expected zone. Run each one (you can force the value in code with a test variable) and record the actual result and pass or fail.",
        "Order bug. Rewrite the chain in the wrong order, for example testing temp > 15 first, and show the output at 10, 20 and 40 degrees. Explain exactly why HOT can never be reached, and fix it.",
        "The three mistakes. Show what happens (paste the message or output) for: (a) writing = where you need ==, (b) comparing 0.1 + 0.2 == 0.3 and then (c) testing a measured float with == against a limit. State the safe alternative for each.",
        "Hysteresis. Add a fan indicator (the red LED) that turns on above 28 degrees and off below 26 degrees. Describe what it does as the dial rises through 25, 27, 29 and then falls back through 27 and 25, and compare it with a single threshold at 27.",
        "Write the same classifier using a conditional expression for one of the lines, and explain in one sentence when a conditional expression is clearer and when it is not.",
        "In four or five sentences, explain why testing the boundaries finds more bugs than testing typical values."
      ],
      "yours": [
        "Your Wokwi project link and screenshots",
        "Your zone table, boundary test table and results",
        "Your order-bug demonstration",
        "Your hysteresis description"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Which zone does exactly 30 degrees give, and why does it matter that you decided that in advance?"
    },
    "5.2": {
      "title": "Two-Sensor Fan Logic",
      "points": 30,
      "goal": "Design logic from a written requirement using a truth table, check every combination, and use De Morgan's laws, short-circuiting and interlock thinking.",
      "tasks": [
        "Requirement: a greenhouse fan runs when the temperature is above 28 degrees C or the humidity is above 70 percent, but never when the window switch says the window is open, and it can be forced on by a manual button. Wire two potentiometers (temperature on GP26, humidity on GP27), a slide switch for the window on GP12, a button on GP11, and an LED for the fan on GP15.",
        "Before writing code, build the complete truth table for the three conditions (temp high, humidity high, window open) with the required fan output for each of the 8 rows. Then add the manual button as a fourth input and state how many rows the full table has.",
        "Write the fan expression as one line of Python with brackets that show your intention, and explain how you used the precedence of not, and and or.",
        "Test every combination you can in Wokwi. Present a table of the 8 (or 16) cases with the inputs, the expected output, the actual output and a pass or fail.",
        "De Morgan. Rewrite your fan rule in the form 'stop the fan if ...' using De Morgan's laws, and prove it matches the original with a four-row table.",
        "Short-circuit. Write code that calculates an average as total / count but never divides by zero, using and. Test it with count = 0 and count = 4. Then explain what would happen with the two operands swapped.",
        "Ranges. Use a chained comparison to light a 'comfortable' LED only when the temperature is from 20 to 26 degrees inclusive, and test 19.9, 20, 26 and 26.1.",
        "Interlock. Design (in a diagram and a Python expression) a press that may run only while two buttons are both pressed and a guard switch reads closed. Say which wiring makes a broken wire stop the machine, and why."
      ],
      "yours": [
        "Your Wokwi project link",
        "Your truth tables and test table",
        "Your De Morgan proof",
        "Your interlock diagram and reasoning"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "How many rows does a truth table for 5 inputs have, and what does that tell you about testing?"
    },
    "5.3": {
      "title": "Write a Reusable Converter",
      "points": 30,
      "goal": "Build a small tested library of functions, understand scope, and refactor a Unit 4 program so that its logic is in functions.",
      "tasks": [
        "Create a Wokwi project with a file or a block of code that defines these functions: clamp(x, low, high); remap(x, in_min, in_max, out_min, out_max); to_volts(raw, vref=3.3); to_percent(raw); to_celsius(volts) for the TMP36 formula; and min_max(values) returning two values.",
        "Write at least ten assert statements that test them, including the boundaries (a value exactly on a limit, one just outside), the middle, and a float comparison with a tolerance. Paste your asserts and show the program running without an error.",
        "Prove your tests can fail. Introduce a deliberate bug into one function, show the AssertionError that appears, and fix it.",
        "Scope experiment. Write a function that creates a variable, then try to print that variable outside the function and paste the error. Then write a function that tries to change a global counter without the global keyword and paste that error. Explain both in your own words.",
        "Return versus print. Write one function that prints its answer and one that returns it. Show that only the second can be used in the line x = f(5) * 2, and show what the first one stores in x.",
        "Refactor. Take your Unit 4 dimmer (or any program from that unit) and rewrite it with at least four functions, such as read_button(), read_level(), set_brightness(percent) and report(). Count the lines of the loop before and after, and explain what became easier to read.",
        "Default values. Add a default argument to one function, call it with and without that argument, and explain what the default is for.",
        "Hand trace. For the function def f(a, b): return a * b + 1 and the program x = f(3, 4) then y = f(x, 2), draw a table of what exists after each line, and give the final values."
      ],
      "yours": [
        "Your Wokwi project link and your function library",
        "Your assert tests and the deliberate-bug demonstration",
        "Your before-and-after line counts",
        "Your hand trace"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Why is a function that returns a value easier to test than one that only prints?"
    },
    "5.4": {
      "title": "Log Book in a List",
      "points": 30,
      "goal": "Record sensor data in the right container, compute statistics from it, bound its memory with a ring buffer, and use a dictionary for settings and counting.",
      "tasks": [
        "Wire a potentiometer to GP26. Record 20 readings of the dial, one every 0.5 s while you turn it slowly, into a list of voltages. Print the list.",
        "From your list, calculate and print the mean, the median (your own function, from the lesson), the minimum, the maximum and the range. Check the mean by hand with a calculator and show your working.",
        "Sort a copy of the list and print both. Explain how you know the original was not changed. Then use a list comprehension or a loop to make a second list of the readings as percentages.",
        "Ring buffer. Make a ring buffer that keeps only the last 8 readings, using the modulo operator. Feed it 30 readings and print it after 8, 9, 10 and 30. State what the newest and oldest entries are each time.",
        "Memory budget. Calculate the bytes needed to store one 16-bit reading per second for 1 hour, 1 day and 1 week in an array('H'), and each as a percentage of the Pico's 264 KB. State which of the three would fail to fit and what you would do.",
        "Dictionary. Store these settings in a dictionary: warn_temp, alarm_temp, door_limit_s, name. Print them with a loop over items(), change one, add one, and show the KeyError for a missing key and the safe .get() version.",
        "Counting. Take a list of at least 20 numbers from 1 to 6 (simulate dice with random.randint) and count how many times each appears using a dictionary. Print the tally and say which value appeared most.",
        "Tuples. Store three pin numbers in a tuple and unpack them into three names. Show the TypeError that appears when you try to change one, and explain why a tuple is the right choice for pins."
      ],
      "yours": [
        "Your Wokwi project link and printed output",
        "Your statistics and hand check",
        "Your ring buffer prints and memory calculation",
        "Your dictionary and tuple demonstrations"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "After 30 readings in a buffer of 8, which reading is the oldest one still stored?"
    },
    "5.5": {
      "title": "Alarm That Remembers",
      "points": 30,
      "goal": "Design and build state machines with a latch, a timer and an edge, test every transition, and make them safe against odd states.",
      "tasks": [
        "Latch. Build an alarm with a potentiometer on GP26, a reset button on GP13 and an LED on GP15. The alarm turns on when the dial goes above 70 percent and stays on until the reset button is pressed and the dial is below 60 percent. Paste the code and show a screenshot of the serial monitor as the dial rises, falls and the reset is pressed.",
        "Draw the state diagram for the latch, with every transition labelled with its condition. Then make a transition table with a row for each state and each event, including the events where nothing happens.",
        "Toggle. Write the press-to-toggle lamp using an edge and a state variable. Then deliberately remove the edge test and press the button for about one second. Report what the lamp does, and explain it with the loop-pass calculation from the lesson.",
        "Traffic light. Build a three-LED traffic light (red, yellow, green) as a state machine using a dictionary transition table and the clock, with no blocking sleep longer than 10 ms. Use 5 s green, 2 s yellow and 5 s red. Calculate the cycle time and the percentage of each colour, then measure one full cycle with ticks_ms and report the difference.",
        "Add a pedestrian button. When pressed during green, the light must finish its green time, then continue as normal and add a 6 s WALK state before the next green. Draw the new diagram, and calculate the new cycle time.",
        "Safe default. Add an else branch that sends an impossible state to RED, and prove that it works by setting the state variable to a nonsense value for one pass.",
        "Test every transition. Make a table with all the (state, event) cells for your pedestrian light, the expected result of each, and the actual result.",
        "In four or five sentences, explain why outputs are set from the state in one place, and what bug that prevents."
      ],
      "yours": [
        "Your Wokwi project links and screenshots",
        "Your state diagrams and transition tables",
        "Your cycle-time calculation and measurement",
        "Your test table"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Why does the latch need the reset to be guarded by the safe condition?"
    },
    "5.6": {
      "title": "Unit Check: Alarm Controller",
      "points": 50,
      "goal": "Design, build, test and document a complete alarm controller with states, a latch, functions and a log, then show mastery of the unit's calculations and ideas.",
      "tasks": [
        "PART A, the alarm controller (30 points). Choose a device from this list: a server-room monitor (temperature and door), a pool-gate alarm, a medicine-cabinet monitor, or a greenhouse monitor. Build it in Wokwi with at least one analog input on a potentiometer, one digital input, a reset button and an LED output. It must have at least three states, a latch that only a guarded reset can clear, and no blocking sleep over 10 ms.",
        "Write the design brief using the freezer monitor table as a model: the job, the inputs and their pins, the output, the states, the limits (in a dictionary or named constants), what the program must remember, and your fail-safe choices.",
        "Draw the state diagram with every transition labelled, and a transition table that lists every (state, event) cell.",
        "Structure the program with at least four functions, and keep a log of the last five state changes, each with the time, in a bounded list. Print the log when the alarm clears.",
        "Write a test plan of at least ten tests in the style of the lesson, each with the expected result written before you run it. Include a boundary test, a latch test, a reset-guard test, a held-button test and a fault (broken wire) test. Record the actual result and pass or fail for every one.",
        "Report one bug you found while testing: the symptom, how you found the cause, the fix, and the test that now proves it fixed. Include a screenshot of the serial output.",
        "Calculate and report: the worst-case time from a fault appearing to the alarm state, the cycle time of your slowest loop pass, and the number of bytes your log would need as an array of 16-bit values if it recorded 1,000 events.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. A rule says x < 40 is LOW, x < 80 is MID, otherwise HIGH. List seven boundary tests and their results.",
        "Review problem 2. How many rows does a truth table for 6 inputs have?",
        "Review problem 3. Find the median and the mean of [6, 2, 9, 4, 4].",
        "Review problem 4. A ring buffer of size 5 receives readings 1 to 12. What does it hold, and what is the next write index?",
        "Review problem 5. A traffic light is 4 s green, 1 s yellow and 5 s red. Give the cycle time and the red fraction.",
        "Review problem 6. Use De Morgan's laws to rewrite not (door_open or temp_high) without a not in front of the bracket.",
        "Review problem 7. A function has no return statement. What does the caller receive, and how would you notice the bug?",
        "Review problem 8. In your own words, define state, latch, scope and ring buffer, with an example of each."
      ],
      "yours": [
        "Your design brief, state diagram and program",
        "Your test table with real results",
        "Your bug report and calculations",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (Save, then copy the link), your code pasted into the document, screenshots where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Walk me through what your controller does for one fault from the moment it starts to the moment it is reset."
    }
  }
};
