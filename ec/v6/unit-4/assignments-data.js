/* Unit 4 assignments. Generated from tools/ec/u4.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "4",
  "title": "Unit 4: Python I: Inputs, Outputs and Timing",
  "lessons": {
    "4.1": {
      "title": "Your Own Blink Pattern",
      "points": 30,
      "goal": "Build and program an LED circuit in Wokwi, control its period and duty cycle exactly, measure how accurate the timing really is, and learn to read errors.",
      "tasks": [
        "In Wokwi, build a Raspberry Pi Pico with a red LED on GP15 through a 330 ohm resistor to GND. Save the project and keep its link. Calculate the LED current for 3.3 V and a 2.0 V LED, and compare it with the Pico's 4 mA default drive.",
        "Write three programs, each with the circuit above. (a) A 2 Hz blink at 50% duty. (b) A heartbeat blink at 1 Hz with 10% duty. (c) The three-flash 'SOS' pattern using a list and the proper Morse timing from lesson 4.3 with a unit of 0.2 s. For each, make a table of the on time, off time, period, frequency and duty cycle.",
        "Calculate the total time of one complete SOS, including the gaps. Then measure it: print ticks_ms() at the start and end of one SOS and report the measured time and the percent difference from your calculation.",
        "Write a program that blinks exactly 6 times using a for loop and then stops, with the LED off. Explain why it needs no while True.",
        "Change your 2 Hz blink to use led.toggle() instead of value(). Explain in one sentence what is different about the code and what is the same about the behavior.",
        "Break the program on purpose in three different ways: a missing colon, a line indented by the wrong amount, and a misspelled variable name. Paste each error message exactly, say which line the message points to, and explain what it means in your own words. Then fix each one.",
        "Timing drift. Make the LED toggle every 0.5 s for 20 toggles, printing ticks_ms() at each one. Calculate the average actual interval and the percent error against 500 ms. Explain where the extra time comes from.",
        "In three or four sentences, explain why an embedded program normally ends with an endless loop, and what the Stop button does."
      ],
      "yours": [
        "Your Wokwi project link and screenshots",
        "Your three programs and their timing tables",
        "Your error messages and explanations",
        "Your drift measurement"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Predict the period, frequency and duty cycle of a blink with 0.3 s on and 0.2 s off before running it."
    },
    "4.2": {
      "title": "Button Counter with Serial Output",
      "points": 30,
      "goal": "Read a button with a pull-up, count presses correctly by detecting edges, debounce, measure press length, and compare polling with an interrupt.",
      "tasks": [
        "Build the circuit in Wokwi: a pushbutton from GP14 to GND and an LED on GP15 with a 330 ohm resistor. Use Pin.PULL_UP. Write a program that turns the LED on only while the button is held.",
        "Counting. Write one program that counts presses two ways at the same time: by level (adding one every pass where the button reads 0) and by falling edge. Press the button 10 times at normal speed and report both counts and the numbers printed. Explain why they differ and which is right.",
        "Toggle. Change the program so the LED toggles on each press and stays in its state when the button is released. Describe what variable you needed.",
        "Debounce. Add the 30 ms debounce from lesson 3.5 using ticks_ms and ticks_diff. Test it by pressing as fast as you can for 10 seconds. Report your press count and the program's count.",
        "Press length. Measure and print how long the button was held, in milliseconds. Classify each press as short (under 500 ms) or long (500 ms or more) and make the LED blink twice for a long press. Include a screenshot of the serial output for at least five presses.",
        "Polling versus interrupts. Write a polling program that sleeps 1 second each loop and counts presses. Press 10 times at about one per second and report the count. Then write an interrupt version using irq with a counter and report the count. Explain the difference.",
        "Calculations. (a) The pull-up resistor is 50 kilohms and the supply is 3.3 V. How much current flows when the button is pressed? (b) Repeat for a 10 kilohm external pull-up. (c) A press lasts 150 ms and your loop checks once every 2 seconds. What is the chance of seeing it?",
        "In four or five sentences, explain why a floating input is a problem and how the pull-up solves it, and why 'pressed reads 0' is called active-low."
      ],
      "yours": [
        "Your Wokwi project link and the screenshot of press lengths",
        "Your two counts and your explanation of the difference",
        "Your polling and interrupt results",
        "Your calculations and explanation"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Why does the edge count stay correct when you hold the button down for five seconds?"
    },
    "4.3": {
      "title": "Counting Pattern: Your Numbers",
      "points": 30,
      "goal": "Use counters, range, lists and modulo to produce patterns that you design, check their timing by calculation and by measurement, and write a program that blinks and reads a button at once.",
      "tasks": [
        "Write a program using range() that prints, one per line, each of: the numbers 1 to 10, the even numbers from 2 to 20, and a countdown from 10 to 1 followed by 'go'. Make a table of the range() call you used for each.",
        "Accumulator. Make a list of at least eight numbers (for example your last eight quiz scores or temperatures you invent). Use a for loop to calculate the total, the average, the largest and the smallest. Show the output and check the total by hand.",
        "Morse. Pick your initials (two or three letters). Look up their Morse code, store the pattern as a list, and blink it with unit = 0.2 s using the standard timing (dot 1, dash 3, symbol gap 1, letter gap 3). Calculate the total duration in units and in seconds, then measure it with ticks_ms and report the difference.",
        "Modulo. Write a program in which every third button press toggles the LED and every press prints the press number. Test it with at least 10 presses and paste the output. State what presses % 3 gives for presses 1 to 9.",
        "Brightness steps. Use brightness = (brightness + 1) % 4 and a list of four duty values to step an LED through four brightness levels, one per press. Paste the list and describe what you see.",
        "Non-blocking. Write the program from lesson 4.3 that blinks an LED every 500 ms while counting presses with edge detection, with no sleep calls longer than 5 ms. Press 10 times quickly and report the count. Then rewrite it using sleep(0.5) for the blink, repeat the test, and report how many presses it counted.",
        "Hand trace. For the code total = 0 / for n in range(1, 5): / total = total + n * n, make a table with a row for each pass showing n and total, and give the final value. Then check it by running it.",
        "In your own words, explain the difference between blocking and non-blocking timing, and say why ticks_diff is used instead of subtracting."
      ],
      "yours": [
        "Your Wokwi project link and the output of your programs",
        "Your own list of numbers and your Morse pattern",
        "Your test counts for blocking and non-blocking versions",
        "Your hand trace and explanation"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "How many times does range(2, 11, 3) run its body, and what are the values?"
    },
    "4.4": {
      "title": "Sensor to Percent",
      "points": 30,
      "goal": "Read a potentiometer through the ADC, convert its readings to volts, percent and a unit of your own, and handle noise and thresholds properly.",
      "tasks": [
        "Build the circuit in Wokwi: a potentiometer with its ends on 3V3 and GND and its wiper on GP26. Print the raw read_u16() value and the voltage, twice a second, with the dial at five different positions. Check at least two voltages against what you expect for that position.",
        "Raw steps. Turn the dial slowly and print 20 consecutive different raw values. Calculate the difference between neighbors. What is it, and why? Calculate the voltage represented by one step.",
        "Mapping. Write a remap function and use it to print the dial as (a) a percent, (b) a servo angle from 0 to 180 degrees, and (c) a quantity of your own choice with units (for example a speed from 0 to 120 km/h or a volume from 0 to 11). Show the output for three dial positions and calculate one by hand.",
        "Clamp. A noisy sensor can read a little above 65,535 or below 0 after scaling. Add a clamp so your percent never leaves 0 to 100. Describe a test that proves it works.",
        "Noise. Wokwi's potentiometer does not jitter, so add noise yourself: add random.randint(-200, 200) to each reading. Record 50 single readings of a steady dial position and report the minimum, maximum and range. Repeat with the 16-reading average from the lesson and compare. Does the improvement match the square root of 16?",
        "Hysteresis. Make an LED turn on above 60% and off below 40%. Explain with a numbered sequence of dial positions how the gap stops flicker, and show what would happen with one threshold at 50%.",
        "On-chip temperature. If your simulator supports ADC(4), print the temperature using the formula from the lesson. If it does not, calculate it by hand for voltages 0.700, 0.710 and 0.720 V. Say which way the voltage moves as the chip warms, and why this sensor is poor for a room thermometer.",
        "In four or five sentences, explain why Pico ADC values come in steps of 16 and what the true resolution of the ADC is."
      ],
      "yours": [
        "Your Wokwi project link and your printed values",
        "Your unit of choice and the calculation",
        "Your noise statistics",
        "Your hysteresis explanation"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "A reading of 49,152 is taken. State the voltage and the percent."
    },
    "4.5": {
      "title": "Breathing LED",
      "points": 30,
      "goal": "Use PWM for brightness, motion and sound, correct for the way the eye sees brightness, and work out what the hardware limits are.",
      "tasks": [
        "Build the circuit in Wokwi with an LED on GP15 through 330 ohms. Set PWM to 1 kHz and show the LED at 5%, 25%, 50%, 75% and 100% duty. Make a table with the duty_u16 value you used for each, the expected average voltage on 3.3 V, and a note on how bright it looks.",
        "Linear fade. Write a fade up and down using equal duty steps. Describe in words where the fade looks fast and where it looks slow.",
        "Gamma fade. Rewrite it using duty = (level / 100) ** 2.2. Describe how the look changes. Calculate the duty cycle needed for the LED to look 20%, 40% and 80% bright.",
        "Breathing. Make the LED breathe smoothly: up in about 2 seconds, down in about 2 seconds, forever. State how many steps and what sleep time you used, and check the total time with ticks_ms.",
        "Knob control. Connect a potentiometer to GP26 and make it set the LED brightness with gamma correction. Test it at five dial positions and report the duty value in each.",
        "Sound. Connect a buzzer to a PWM pin and play a C major scale (C4 261.63 Hz, D4 293.66, E4 329.63, F4 349.23, G4 392.00, A4 440.00, B4 493.88, C5 523.25) with 0.4 s per note at 50% duty. Paste your code.",
        "Servo. Connect a servo and move it to 0, 90 and 180 degrees using pulses of 1.0, 1.5 and 2.0 ms at 50 Hz. Calculate the three duty percents and duty_u16 values before you write the code.",
        "Hardware limits. (a) How many duty steps are available at 20 kHz? (b) Make GP14 and GP15 both PWM and set different frequencies on each. Report what happens and explain it with the idea of a PWM slice. (c) An LED draws 4 mA when on. What is its average current at 30% duty?"
      ],
      "yours": [
        "Your Wokwi project link",
        "Your five-level table and your description of the two fades",
        "Your scale code and servo calculation",
        "Your slice experiment result"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Why does 50% duty not look half as bright?"
    },
    "4.6": {
      "title": "A Labeled Sensor Printout",
      "points": 30,
      "goal": "Print clean, labeled, readable data, read tracebacks, find bugs methodically, and measure what printing costs.",
      "tasks": [
        "Build a potentiometer on GP26. Print a header line and then one line per second in the form 'Time 12.0 s | Raw 31248 | 1.57 V | 47.7 %' using f-strings with fixed decimal places. Include a screenshot of at least ten lines.",
        "Rewrite the output as a CSV (comma-separated) line with a header: time_ms,raw,volts,percent. Copy ten rows into a spreadsheet and make a simple graph of volts against time while you turn the dial. Include the graph.",
        "Make the printed numbers line up in columns using width and alignment in the format string. Paste an example of eight lines.",
        "Find the bugs. This program has five mistakes. Find each one, give the error or wrong behavior you see, and give the corrected line. The program: line 1 'from machine import ADC Pin'; line 2 'pot = ADC(Pin(26)'; line 3 'while True'; line 4 '    raw = pot.read_u16'; line 5 '    print('Level ' + raw)'.",
        "Errors on purpose. Cause a ValueError, a TypeError, a ZeroDivisionError and an IndexError, one at a time, with the smallest code that does it. Paste each traceback's last line and say what each means.",
        "Input. Write a program that asks for a brightness from 0 to 100 using input(), turns the LED to that brightness with PWM, and uses try and except to handle text that is not a number without crashing. Show a run with one good entry and one bad one.",
        "Cost of printing. Print as fast as possible with no sleep for 5 seconds and count how many lines were printed. Calculate the rate in lines per second, compare it with the 576 lines per second limit for 20-character lines at 115,200 baud, and explain any difference.",
        "Debugging log. Describe three bugs you met during this unit. For each, give the symptom, how you found the cause, and the fix. Say which technique from the lesson you used."
      ],
      "yours": [
        "Your Wokwi project link and the printed output screenshot",
        "Your CSV rows and graph",
        "Your five bugs and fixes",
        "Your printing-rate result and debugging log"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Read a traceback aloud: which line tells you what happened, and which tells you where?"
    },
    "4.7": {
      "title": "Unit Check: Your Dimmer Switch",
      "points": 50,
      "goal": "Design, build, test and document a complete dimmer switch that uses every idea in Unit 4, then show mastery of the unit's calculations.",
      "tasks": [
        "PART A, the dimmer switch (30 points). Build in Wokwi: a pushbutton on GP14 with a pull-up, a potentiometer on GP26, and an LED on GP15 with a 330 ohm resistor. Requirements: a debounced, edge-detected press switches the lamp on and off; when on, the dial sets the brightness from 1% to 100% with gamma correction; when off, the lamp is dark; the program prints the state and brightness twice a second; no sleep longer than 10 ms.",
        "Write the design brief for it, using the night-light table in lesson 4.7 as a model: the job in one sentence, inputs, outputs, modes, the pin table, and the timing choices with reasons (loop period, debounce time, print interval).",
        "Draw the state diagram for your dimmer (at least the two modes ON and OFF) and label every transition.",
        "Write the program and keep the project link. Add comments that explain why, not just what, for at least five lines.",
        "Write a test plan with at least six tests like the table in the lesson. For each give the action, the expected result written before you run it, the actual result, and pass or fail. Include a test for a held button, one for 10 rapid presses, and one for the dial at its two ends.",
        "Report one bug you found while testing, what caused it and how you fixed it. Include a screenshot of the serial output.",
        "Calculate and report: the loop's maximum response time to a press, the number of debounce passes, the number of status lines printed in 10 seconds, and the duty_u16 value at 25% and 75% brightness.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. An LED is on 0.4 s and off 0.6 s. State the period, frequency and duty cycle.",
        "Review problem 2. A read_u16() value is 20,000. State the voltage on a 3.3 V board and the percent of the dial.",
        "Review problem 3. A button reads 1, 1, 0, 0, 1, 0, 1, 0, 0, 1. How many presses by levels and by falling edges?",
        "Review problem 4. Calculate the duty_u16 that makes an LED look 40% bright using gamma 2.2.",
        "Review problem 5. How long does a 50-character line take at 115,200 baud?",
        "Review problem 6. A servo uses a pulse of 1.25 ms in a 20 ms period. State the duty percent and duty_u16.",
        "Review problem 7. What does range(10, 0, -3) produce, and how many passes does the loop make?",
        "Review problem 8. In your own words, define pull-up, debounce, polling and gamma correction, with one sentence each."
      ],
      "yours": [
        "Your design brief, state diagram and program",
        "Your test table with real results",
        "Your bug report and calculations",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom: your Wokwi project link (click Save, then copy the link), your code pasted into the document, a screenshot of the serial monitor where asked, and your typed answers. Show every calculation with its formula, numbers and units.",
      "check": "Walk me through one pass of your main loop in order. Which line would break if you added sleep(1)?"
    }
  }
};
