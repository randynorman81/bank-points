/* Unit 3 assignments. Generated from tools/ec/u3.py by tools/site/mk_ec_content.py: edit that file, not this one.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  "unit": "3",
  "title": "Unit 3: Signals and Sensors",
  "lessons": {
    "3.1": {
      "title": "Classify and Digitize: Signals You Can Measure",
      "points": 30,
      "goal": "Sort real signals by how they carry information, measure the effect of resolution and PWM yourself, and calculate noise margins.",
      "tasks": [
        "List twelve signals from your daily life or from devices around you (for example a doorbell button, a car speedometer sensor, a thermostat reading, a microphone, a wheel encoder, a GPS receiver). Make a table that gives each signal's physical quantity and classifies its output as analog voltage, digital level, pulse or frequency, or serial data. Say how you would read each one with a Pico.",
        "Noise margin. A sensor drives a 3.3 V pin (HIGH threshold 2.0 V, LOW threshold 0.8 V). It outputs 3.1 V for HIGH and 0.2 V for LOW. Calculate both noise margins. Then do the same for the same sensor feeding a 5 V Uno pin (HIGH threshold 3.0 V). What do you conclude?",
        "Resolution table. For 4, 8, 10, 12 and 16 bits on a 3.3 V reference, calculate the number of codes, the LSB in millivolts and the maximum quantization error. Present it as a table.",
        "Resolution in practice. With your board, read a potentiometer and record the raw reading at five dial positions. Convert each to volts and check one with a multimeter. State the difference and whether it is within one LSB.",
        "Staircase. For a 3-bit converter on a 5 V range, work out by hand which code each of these voltages produces: 0.4, 1.3, 2.6, 3.9, 4.8 V. Show the step size you used.",
        "PWM. Set a pin to PWM at 10%, 25%, 50%, 75% and 90% duty. Predict the average voltage for each, then measure it with a multimeter on DC volts. Report the predicted and measured values and the percent difference, and explain why the meter shows an average.",
        "A Pico runs PWM with duty_u16. Calculate the value needed for 30% duty and the average voltage it produces on the 3.3 V pin.",
        "In four or five sentences, explain why a digital signal tolerates noise better than an analog one, and name one case where you must still use an analog signal."
      ],
      "yours": [
        "Your twelve signals and your classification",
        "Your potentiometer readings and the multimeter check",
        "Your PWM measurements",
        "Your explanation in your own words"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Name the type of output of three sensors in this room and say how you would read each."
    },
    "3.2": {
      "title": "Read an ADC Ten Ways",
      "points": 30,
      "goal": "Read a real ADC at ten known voltages, convert and check each reading, trace a conversion by hand, and design a sampling system that avoids aliasing.",
      "tasks": [
        "Build a potentiometer or a divider on your board's ADC pin. Set ten different voltages (check each with a multimeter) between 0 V and the reference. For each, record the raw ADC reading, convert it to volts with the formula from the lesson, and calculate the difference from the multimeter. Present all ten rows in a table.",
        "Calculate the LSB and the maximum quantization error for your board. Does your largest difference exceed one LSB? If it does, suggest a reason.",
        "Read the same fixed voltage 100 times and report the minimum, the maximum and the mean. What does the spread tell you about the effective number of bits?",
        "Trace the 4-bit successive-approximation converter by hand for inputs of 1.0 V, 2.2 V and 4.6 V with a 5 V reference. Show every trial, whether it was kept, and the final code and voltage. Give the error each time.",
        "Reference choice. A TMP36 on an Uno must measure 15 to 35 degrees C. Compare the resolution in degrees C per step for the 5 V and 1.1 V references, and say which you would choose and why. Check that the maximum temperature in your range fits under the 1.1 V reference.",
        "Aliasing. Calculate the apparent frequency of signals at 90 Hz, 180 Hz, 450 Hz and 1,200 Hz when sampled at 400 samples per second. Mark which are valid and which are aliases.",
        "Design an anti-aliasing filter for a system sampling at 2,000 samples per second. Choose R and C from standard values for a cutoff near 800 Hz, show the calculation and the exact cutoff.",
        "Time budget. Write MicroPython that reads the ADC 1,000 times a second with the deadline method from the lesson. Run it for ten seconds, count the actual readings, and report the true rate and the percent error. Include your code."
      ],
      "yours": [
        "Your ten measured voltages and readings",
        "Your repeated-reading spread",
        "Your hand traces",
        "Your code and the measured sample rate"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Why does the 4-bit converter reject some guesses and keep others?"
    },
    "3.3": {
      "title": "Test a Distance or Light Sensor",
      "points": 30,
      "goal": "Characterize a light sensor and an ultrasonic distance sensor on the bench: design the circuit, measure it against a trusted reference, find where it fails, and write a selection recommendation.",
      "tasks": [
        "Light divider design. Measure the resistance of your photoresistor in a bright place and with it covered. Calculate the geometric mean of the two values and choose the nearest standard fixed resistor. Calculate the expected output voltage in each condition on your board's supply.",
        "Build it. Record the ADC reading and the voltage in at least four lighting conditions (for example covered, a dim room, a lit room, a bright lamp). Compare with your calculation. If you can, use a phone light meter app for lux and say how much you trust it.",
        "Light control. Write a program that switches an output on below 30% brightness and off above 40%, with hysteresis. Test it and describe what happens when you cross each threshold.",
        "Ultrasonic distance. Measure a flat object at 10, 20, 40, 80 and 150 cm using a tape measure as the reference. Record the sensor result and the error each time, in a table, and graph the error against distance.",
        "Temperature correction. Use the room temperature to calculate the speed of sound, and compare the distances you calculated with 343 m/s and with the corrected speed. Is the correction worth doing at your distances?",
        "Find the failures. Test at least three situations that make the ultrasonic sensor lie: a soft object such as a sweater, an angled flat surface, and an object off to the side. Describe what you saw, and use what you know about the sensor to explain each.",
        "Calculate the shortest and longest echo times for a 2 cm to 400 cm range. If your echo pin is 5 V and you use a Pico, show the resistor divider that makes it safe, with the calculated output voltage.",
        "Write a 150-word recommendation comparing the three distance sensors in the lesson table for a robot vacuum, a parking aid and a drone height hold. Pick one for each and justify the choice with a number."
      ],
      "yours": [
        "Your measurements and tables",
        "Your graph of error against distance",
        "Your observations of the failures",
        "Your recommendation"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Predict the ADC reading for the sensor in this room before you read it."
    },
    "3.4": {
      "title": "Calibrate a Temperature Sensor",
      "points": 30,
      "goal": "Calibrate a temperature sensor with two reference points, test the result at a third, separate accuracy from precision with repeated readings, and measure self-heating.",
      "tasks": [
        "Set up a thermistor or analog temperature sensor with your board. Convert its readings to a temperature using the equations from the lesson (the Beta equation and the divider formula for a thermistor, or the sensor's own slope). Show the equations and the code.",
        "Reference point 1: an ice bath (crushed ice with a little water, stirred). Take at least 20 readings after the sensor has settled. Report the mean, the minimum, the maximum and the standard deviation.",
        "Reference point 2: warm water with a trusted reference thermometer. Take at least 20 readings, and record the reference value.",
        "Calculate the offset and gain from your two points. Write the correction as a function in code.",
        "Verify. Test the corrected sensor at a third temperature (for example room temperature, checked with the reference thermometer). Report the error before and after calibration.",
        "Accuracy and precision. Classify your sensor, before and after calibration, using the four targets in the lesson. Use your standard deviations and your mean errors as evidence.",
        "Self-heating. Measure the sensor's reading with the divider powered continuously and again right after switching it on. Calculate the power dissipated in the thermistor, and the temperature error you expect from the lesson's 1 to 2 mW per degree figure. Compare with your measurement.",
        "Write a short error budget (a table) for your thermometer with at least four sources, give the worst-case and the root-sum-square result, and state your final accuracy as a number plus or minus."
      ],
      "yours": [
        "Your raw readings from both reference points",
        "Your calibration function and the third-point test",
        "Your self-heating measurement",
        "Your error budget"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Does calibration fix precision or accuracy, and how do you know from your data?"
    },
    "3.5": {
      "title": "Filter a Noisy Signal",
      "points": 30,
      "goal": "Measure real noise, compare filters on real data, and choose and defend one, including its delay and its hardware alternatives.",
      "tasks": [
        "Record at least 100 readings from a steady sensor on your board (for example a light sensor in a still room). Save them. Calculate the mean, the minimum and maximum, the range and the standard deviation, in counts and in millivolts.",
        "Apply a moving average with N = 4, 8 and 16 to the same data. Calculate the standard deviation of each output and compare it with the predicted sigma divided by the square root of N.",
        "Lag test. Capture 100 readings while you cover the sensor suddenly in the middle. Apply each moving average. Measure how many samples each filter takes to reach 90% of the step, and compare it with the predicted lag.",
        "Implement the exponential filter with alpha = 0.5, 0.2 and 0.05 on the same step data. Plot the three outputs with the raw data on one graph. State which you would use for a room light level and which for a fast-moving object.",
        "Spikes. Take the readings 20, 22, 21, 90, 22, 21, 20 and apply a moving average (N = 3) and a median filter (window 3). Show both outputs by hand and explain the difference.",
        "Debounce. Use a pushbutton to count 20 presses, first without debouncing and then with the 30 ms method. Report both counts and the number of false counts you observed.",
        "Hardware filter. Design an RC low-pass filter for a sensor that changes at most 10 times a second and picks up 60 Hz hum. Choose standard values for a cutoff of about 20 Hz and calculate it exactly.",
        "Write a 150-word recommendation of one filter for a battery-level monitor and one for a motor-speed sensor, and justify each with noise and lag figures."
      ],
      "yours": [
        "Your raw data and statistics",
        "Your three filter comparisons and graphs",
        "Your debounce counts",
        "Your recommendation"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Why does averaging more readings make a filter slower to react?"
    },
    "3.6": {
      "title": "Unit Check: Your Sensor Log",
      "points": 50,
      "goal": "Design, run and report a complete sensor log that uses everything in Unit 3, then show mastery of the unit's calculations.",
      "tasks": [
        "PART A, the sensor log (30 points). Choose one quantity to log (for example room temperature, light level or distance to a door) and one sensor. Write the plan: the quantity and range, the sensor and its output type, the sampling interval with a reason from Nyquist, the resolution you need and the log length.",
        "Show the pipeline for your log with one sentence for each stage: sense, convert, calibrate, filter, validate, store.",
        "Calibrate the sensor with at least two reference points and verify at a third. Include the correction function.",
        "Choose and justify a filter. State its noise reduction and its lag from your own measurements.",
        "Run the log for at least two hours (or a full school day). Record at least 100 readings with a timestamp, the raw value and the corrected value, and a status column. Include the first twenty rows in your report.",
        "Validate the data with the three tests (range, rate of change, stuck value). Report how many readings failed each test and what you did with them.",
        "Report the result: the count, mean, minimum, maximum and standard deviation, a graph of the log, and an error budget with a final value written as a number plus or minus. Explain one real event visible in the graph.",
        "PART B, review problems (20 points). Show each calculation. Review problem 1. A 12-bit ADC with a 3.3 V reference returns 3,000. What voltage is that?",
        "Review problem 2. A 450 Hz signal is sampled at 600 Hz. What frequency appears, and is it correct?",
        "Review problem 3. An ultrasonic sensor reports a 9.0 ms echo at 25 degrees C. Calculate the distance.",
        "Review problem 4. A sensor reads 1.0 when the truth is 0 and 79.0 when the truth is 80. Find the gain and the corrected value for a raw reading of 40.0.",
        "Review problem 5. Noise is 5 counts. How many readings must be averaged to get below 1 count, and what is the lag at 20 samples per second?",
        "Review problem 6. Error sources of 0.3, 0.4 and 0.2 degrees C: give the worst-case and the root-sum-square combined error.",
        "Review problem 7. Calculate the storage needed for one reading every 30 seconds for 14 days at 8 bytes per reading, and say whether it fits in 2 MB.",
        "Review problem 8. In your own words, define accuracy, precision and resolution, and give an example where a sensor has high resolution but poor accuracy."
      ],
      "yours": [
        "Your plan, your pipeline and your calibration data",
        "Your log, your graph and your validation results",
        "Your error budget and your reported result",
        "Your answers to the review problems"
      ],
      "submit": "Submit in Google Classroom as one typed document with your tables, graphs and photos. Show every calculation with its formula, numbers and units.",
      "check": "Walk me through your log from the sensor to the stored row. Which stage would you improve first, and why?"
    }
  }
};
