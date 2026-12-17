/* Unit 3 assignments. Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "3",
  title: "Unit 3: Signals and Sensors",
  lessons: {
    "3.1": {
      title: "Digital or Analog? Sort Your Own Signals",
      points: 10,
      goal: "Identify the signal type of real devices you can test, and explain the difference with your own observations.",
      tasks: [
        "Choose three devices around you: a light switch, a volume knob, and one more of your choice.",
        "For each device, describe the signal it sends: how many levels it has, or whether it changes smoothly.",
        "Test one device yourself with a multimeter or the Wokwi simulator, and record the voltages you see at three positions.",
        "Explain in one paragraph why the device is digital or analog."
      ],
      yours: [
        "Your three voltage readings from your own test, with the position of the knob or switch for each.",
        "A photo of your test setup or the Wokwi project you used.",
        "Your own paragraph explanation based on what you measured."
      ],
      submit: "Submit the list, the readings, the photo, and the paragraph in Google Classroom.",
      check: "Your teacher may point to a device in the room and ask you to classify it."
    },
    "3.2": {
      title: "Read an ADC Ten Ways",
      points: 10,
      goal: "Use a potentiometer and an ADC to collect readings, and convert them to volts.",
      tasks: [
        "Open the Wokwi potentiometer project your teacher shares. Turn the knob to five positions and record the raw ADC value at each.",
        "Convert each raw value to volts using the reference voltage of your board.",
        "Calculate the smallest voltage step the ADC can show.",
        "Explain why the readings do not match the knob position exactly."
      ],
      yours: [
        "Your five raw readings and the knob position you used for each.",
        "Your own calculation of the smallest step, with your numbers.",
        "A screenshot of the Serial Monitor showing your readings."
      ],
      submit: "Submit the table, the calculation, and the screenshot in Google Classroom.",
      check: "Your teacher may ask what the smallest voltage step would be on an 8-bit ADC."
    },
    "3.3": {
      title: "Test a Distance or Light Sensor",
      points: 10,
      goal: "Measure how a sensor responds to a change, and find the range where its readings are useful.",
      tasks: [
        "Set up the light or distance sensor your teacher gives you. Record readings at no less than six settings: for example, six distances or six light levels you create.",
        "Plot your readings on a graph with the setting on one axis and the reading on the other.",
        "Circle the part of the graph where the readings are most useful, and explain why.",
        "Write one situation where this sensor would give a wrong answer, and why."
      ],
      yours: [
        "Your six readings, with the setting you used for each one.",
        "Your graph, drawn from your own data.",
        "A photo of your setup and the object or light source you used."
      ],
      submit: "Submit the readings, the graph, the photo, and the explanation in Google Classroom.",
      check: "Your teacher may move the target to a new distance and ask for a prediction."
    },
    "3.4": {
      title: "Calibrate a Temperature Sensor",
      points: 10,
      goal: "Calibrate a temperature sensor against a reference and use the calibration to convert readings.",
      tasks: [
        "Use the reference thermometer and the sensor in the same place. Record both readings at three temperatures you create, such as room temperature, warm water, and cold water.",
        "Write the formula that converts the raw reading to temperature, using two of your pairs.",
        "Check the formula with your third pair. Write the error in degrees.",
        "Explain one thing that could cause the error."
      ],
      yours: [
        "Your three pairs of readings from your own measurements.",
        "Your formula calculated from your own pairs.",
        "A photo of your setup with the reference thermometer visible."
      ],
      submit: "Submit the pairs, the formula, the error, and the explanation in Google Classroom.",
      check: "Be ready to convert a new raw reading to temperature with your formula, live."
    },
    "3.5": {
      title: "Filter a Noisy Signal",
      points: 10,
      goal: "Compare raw and filtered readings from a noisy sensor and decide how much filtering is enough.",
      tasks: [
        "Record 30 raw readings from the sensor while it sits still.",
        "Apply an average of 10 readings and record the filtered result for the same 30 readings.",
        "Measure the spread of the raw readings and the spread of the filtered readings. Write both numbers.",
        "Make one change to the filter. Test it on a fast change and decide whether it hides the change."
      ],
      yours: [
        "Your 30 raw readings, copied from your own Serial Monitor.",
        "Your two spread numbers, calculated from your own data.",
        "Your decision about the filter and the fast-change test you ran."
      ],
      submit: "Submit the readings, the spread numbers, and the decision in Google Classroom.",
      check: "Your teacher may ask how the filter would change if the sensor were twice as noisy."
    },
    "3.6": {
      title: "Unit Check: Your Sensor Log",
      points: 20,
      goal: "Build and check a calibrated, filtered sensor log, and write a short report of what it shows.",
      tasks: [
        "Choose one quantity to log: temperature, light, or distance. Name the sensor and its range.",
        "Calibrate the sensor using the method from lesson 3.4, and filter it using the method from lesson 3.5.",
        "Log at least 20 values with their times, and save them.",
        "Write a one-page report: the question, the method, the data, what it shows, and one limit."
      ],
      yours: [
        "Your saved log of at least 20 values, with your own times.",
        "Your calibration pairs and your filter setting.",
        "Your report written in your own words about your own data."
      ],
      submit: "Submit the log file and the report in Google Classroom.",
      check: "Your teacher may pick one row of your log and ask what the sensor was doing at that time."
    }
  }
};
