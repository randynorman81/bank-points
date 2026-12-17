/* Unit 3 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "3",
  title: "Unit 3: Signals and Sensors",
  lessons: {
    "3.1": {
      title: "Analog and Digital Signals",
      problems: [
        {
          title: "Digital in, digital out",
          story: "Put the steps of a button press becoming a digital signal in order.",
          steps: [
            "The button closes the circuit when pressed",
            "The input pin sees a voltage near 0 or near the supply voltage",
            "The microcontroller reads that as LOW or HIGH",
            "The program treats LOW or HIGH as pressed or not pressed"
          ],
          decoys: ["The button changes color when pressed"],
          why: "A digital signal has only two levels. The button is either open or closed, and the pin reads one of two values."
        },
        {
          title: "A dimmer knob",
          story: "Put the steps of a potentiometer knob sending an analog signal in order.",
          steps: [
            "Turning the knob moves the wiper along the resistor",
            "The voltage at the wiper changes smoothly",
            "The voltage can take any value between 0 and the supply voltage",
            "The microcontroller reads an analog value between two limits"
          ],
          decoys: [],
          why: "Analog signals change smoothly through many values. A knob gives a continuous voltage, not a switch."
        },
        {
          title: "Sort the signal types",
          story: "Put these signals in order, from the one with the fewest levels to the one with the most.",
          steps: [
            "A light switch: on or off",
            "A traffic light: red, yellow, or green",
            "A thermometer's reading: any temperature"
          ],
          decoys: [],
          why: "Digital signals can have a few levels. A continuous reading can take any value."
        },
        {
          title: "Why it matters for a program",
          story: "Put the steps of how a program handles a noisy analog reading, in order.",
          steps: [
            "The ADC returns a number that wobbles from reading to reading",
            "The program decides on a threshold",
            "The program compares each reading to the threshold",
            "The program acts only when the reading crosses the threshold"
          ],
          decoys: ["The program prints the reading in a bigger font"],
          why: "Digital decisions come from analog readings through a threshold. Noisy readings need care so the output does not flicker."
        }
      ]
    },
    "3.2": {
      title: "Sampling and the ADC",
      problems: [
        {
          title: "One ADC reading",
          story: "Put the steps of an ADC making one reading in order.",
          steps: [
            "The sample-and-hold circuit captures the input voltage",
            "The ADC compares the held voltage with reference levels",
            "The ADC produces a binary number",
            "The number is stored in a register for the program to read"
          ],
          decoys: [],
          why: "An ADC captures a voltage, converts it to a number, and stores the number so the program can use it."
        },
        {
          title: "How many levels?",
          story: "Put the steps of finding the number of levels of a 10-bit ADC in order.",
          steps: [
            "Write down the number of bits, which is 10",
            "Raise 2 to that power: 2 to the 10th is 1024",
            "The ADC has 1024 possible levels",
            "Divide the reference voltage by 1024 for the smallest step"
          ],
          decoys: ["Multiply 10 by the reference voltage"],
          why: "Each extra bit doubles the number of levels, so a 10-bit ADC has 1024 levels."
        },
        {
          title: "Nyquist in plain words",
          story: "Put the steps of sampling a signal quickly enough, in order.",
          steps: [
            "Find the fastest change in the signal you care about",
            "Sample at least twice as fast as that change",
            "Check the readings can show the change",
            "If they cannot, sample faster"
          ],
          decoys: [],
          why: "You need at least two samples for each cycle of the fastest change, or the readings will miss it."
        },
        {
          title: "Convert the reading",
          story: "Put the steps of converting a 10-bit ADC reading to volts, in order.",
          steps: [
            "Read the raw number from the ADC, from 0 to 1023",
            "Multiply the number by the reference voltage",
            "Divide the result by 1023",
            "The result is the voltage in volts"
          ],
          decoys: [],
          why: "The raw number is a fraction of the full scale, so you scale it by the reference voltage."
        }
      ]
    },
    "3.3": {
      title: "Light and Distance Sensors",
      problems: [
        {
          title: "A light-dependent resistor",
          story: "Put the steps of an LDR changing a reading in order.",
          steps: [
            "Light falls on the LDR",
            "The LDR's resistance drops",
            "The voltage at the divider changes",
            "The ADC reads a larger or smaller number"
          ],
          decoys: [],
          why: "An LDR is a resistor that changes with light, and the divider turns that change into a voltage."
        },
        {
          title: "Ultrasonic distance",
          story: "Put the steps of an ultrasonic sensor measuring distance in order.",
          steps: [
            "The sensor sends out a short sound pulse",
            "The pulse bounces off an object",
            "The sensor hears the echo",
            "The time between pulse and echo is converted to distance"
          ],
          decoys: ["The sensor takes a photo of the object"],
          why: "Distance comes from the round-trip time of the echo, divided by two for the trip out and back."
        },
        {
          title: "Why sunlight fools a sensor",
          story: "Put the steps of how bright sunlight can confuse a light sensor, in order.",
          steps: [
            "The sensor responds to all the light it sees",
            "Sunlight is much brighter than the room light",
            "The reading goes past the range the program expects",
            "The program makes the wrong decision"
          ],
          decoys: [],
          why: "A sensor measures what it sees. Its range has to match the light you expect, or it gives wrong answers."
        },
        {
          title: "Pick a sensor for a job",
          story: "Put the steps of choosing a distance sensor for a project, in order.",
          steps: [
            "Decide the range you need in centimeters",
            "Decide whether the target is soft, dark, or shiny",
            "Pick a sensor that works over that range and surface",
            "Test it with a real object before you build the rest"
          ],
          decoys: ["Pick the sensor with the most blinking lights"],
          why: "Range and surface both matter. A sensor that works for a wall may fail on a dark cloth."
        }
      ]
    },
    "3.4": {
      title: "Temperature and Calibration",
      problems: [
        {
          title: "Calibrate a sensor",
          story: "Put the steps of calibrating a temperature sensor against a known reference in order.",
          steps: [
            "Get a reference thermometer you trust",
            "Put both sensors in the same place and wait for them to settle",
            "Record the sensor's reading and the reference reading at several temperatures",
            "Use the pairs to write a formula that converts raw readings to temperature"
          ],
          decoys: ["Believe the sensor's first reading without checking"],
          why: "Calibration matches your sensor to a trusted reference, so your formula converts readings correctly."
        },
        {
          title: "Two-point calibration",
          story: "Put the steps of a two-point calibration in order.",
          steps: [
            "Measure the raw reading in ice water and in warm water",
            "Write the two pairs of raw reading and true temperature",
            "Find the slope from the two pairs",
            "Use the slope and one pair to convert any raw reading"
          ],
          decoys: [],
          why: "Two known points define a straight line, and the line converts readings between them."
        },
        {
          title: "Self-heating",
          story: "Put the steps of why a sensor reads too high after a long time on, in order.",
          steps: [
            "The sensor draws current and warms itself",
            "The sensor reads its own heat along with the air",
            "The reading drifts high",
            "Let the sensor settle, or use a lower current, to reduce the error"
          ],
          decoys: [],
          why: "Some sensors warm up from the current they draw, which biases the reading."
        },
        {
          title: "Turn a voltage into a temperature",
          story: "Put the steps of an analog temperature sensor's output becoming a temperature in order.",
          steps: [
            "The sensor outputs a voltage that depends on temperature",
            "The ADC converts the voltage to a raw number",
            "The program converts the raw number to a voltage",
            "The program applies the calibration formula to get the temperature"
          ],
          decoys: [],
          why: "The temperature is a chain of conversions: temperature to voltage, voltage to number, number to voltage, and then to temperature."
        }
      ]
    },
    "3.5": {
      title: "Noise and Filtering",
      problems: [
        {
          title: "Averaging readings",
          story: "Put the steps of smoothing a noisy reading by averaging, in order.",
          steps: [
            "Take ten readings in a row",
            "Add the ten readings together",
            "Divide the total by ten",
            "Use the average as the reading"
          ],
          decoys: ["Keep only the largest reading"],
          why: "Averaging cancels random noise, so the result is steadier."
        },
        {
          title: "Debounce a button",
          story: "Put the steps of debouncing a button in order, so one press counts once.",
          steps: [
            "Read the button and see that it changed",
            "Wait a short time, about 20 milliseconds",
            "Read the button again",
            "Count the press only if the button is still pressed"
          ],
          decoys: ["Count every reading as a new press"],
          why: "A mechanical switch bounces for a few milliseconds, so the program waits and checks again."
        },
        {
          title: "Exponential smoothing",
          story: "Put the steps of an exponential moving average update in order.",
          steps: [
            "Start with the last smoothed value",
            "Take the new reading",
            "Blend them: new smoothed value equals a fraction of the reading plus the rest of the old value",
            "Store the new smoothed value for the next update"
          ],
          decoys: [],
          why: "Each update keeps most of the old value and mixes in a little of the new reading, so noise shrinks."
        },
        {
          title: "Trust the filter, check the data",
          story: "Put the steps of checking that a filter does not hide a real change, in order.",
          steps: [
            "Apply the filter to a known input",
            "Compare the filtered output with what you expected",
            "Test with a fast real change",
            "Make the filter slower or faster if it hides or misses the change"
          ],
          decoys: [],
          why: "A filter can hide the very change you care about. Check it against a known fast change before you trust it."
        }
      ]
    },
    "3.6": {
      title: "Unit Check: Build a Sensor Log",
      problems: [
        {
          title: "Plan the sensor log",
          story: "Put the steps of planning a sensor log in order.",
          steps: [
            "Pick the quantity to measure and its unit",
            "Choose the sensor and check its range",
            "Decide how often to sample",
            "Decide how to calibrate and filter the readings"
          ],
          decoys: ["Choose the color of the logging box"],
          why: "Start with what you measure, then the sensor, the sample rate, and the calibration and filtering that make the data trustworthy."
        },
        {
          title: "Log one reading",
          story: "Put the steps of logging one sensor reading in order.",
          steps: [
            "Read the raw value from the ADC",
            "Apply the calibration formula",
            "Apply the filter",
            "Print the time and the calibrated value"
          ],
          decoys: [],
          why: "The log records the value after calibration and filtering, along with the time it was taken."
        },
        {
          title: "Check your log",
          story: "Put the steps of checking a finished sensor log in order.",
          steps: [
            "Compare a few logged values with a trusted reference",
            "Look for readings outside the sensor's range",
            "Look for sudden jumps and find out why",
            "Write down what the log can and cannot tell you"
          ],
          decoys: [],
          why: "A log is only as good as its checks. Compare, look for outliers, and be honest about the limits."
        },
        {
          title: "Report the result",
          story: "Put the parts of a sensor log report in order.",
          steps: [
            "The question the log answers",
            "How the sensor was calibrated",
            "The log data or a graph of it",
            "What the data shows, and one limit"
          ],
          decoys: ["A list of every game you played this week"],
          why: "A useful report states the question, the method, the data, the answer, and the limits."
        }
      ]
    }
  }
};
