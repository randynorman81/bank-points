/* Unit 1 assignments. Edit the text here, then reload the page.
   yours = the parts only the student can supply (this is what makes them hard to copy from AI).
   check = the in-class question the teacher can ask about the work. */
window.V6_ASSIGN = {
  unit: "1",
  title: "Unit 1: What Embedded Systems Are",
  lessons: {
    "1.1": {
      title: "Find the Embedded Systems in Your Home",
      points: 10,
      goal: "Find real embedded systems in a place you know well, and explain what each one senses, decides, and does.",
      tasks: [
        "Pick a place you spend time in: your bedroom, a kitchen, a car, or a family room.",
        "List five embedded devices in that place. Do not count your phone, your laptop, or a tablet.",
        "For each device, write the sensor or input it uses, the decision it makes, and the output it controls.",
        "Pick one device and sketch its loop as a sense, decide, act diagram with arrows."
      ],
      yours: [
        "The room you chose and one detail only someone who was there would know (where things are, what the device looks like).",
        "A photo of the device you picked, taken by you, with the room visible.",
        "The name or model printed on the device, if you can read it."
      ],
      submit: "Submit a typed list, one sketch, and one photo in Google Classroom.",
      check: "Be ready to point to the device you chose and explain its decision step."
    },
    "1.2": {
      title: "Sense, Decide, Act: A Light Sensor Log",
      points: 10,
      goal: "Measure a real sensor, choose a decision threshold from your own data, and explain what your system does.",
      tasks: [
        "Open the Wokwi light-sensor project your teacher shares. Run it and open the Serial Monitor.",
        "Record six readings in a table. Change the light in the simulator (or in the room) between readings, and write down what you did for each.",
        "Pick a threshold between your dark and bright readings. Explain why that number is in the middle.",
        "Write the decision in plain words: if the reading is ___, the LED does ___."
      ],
      yours: [
        "Your six readings. They will not match a classmate's exactly, so they cannot be copied.",
        "The threshold you picked and the reason you picked it from your numbers.",
        "A screenshot of your Wokwi project with the Serial Monitor showing your readings."
      ],
      submit: "Submit the table, the threshold with its reason, and the screenshot in Google Classroom.",
      check: "Your teacher may ask what your LED would do at a reading you did not record."
    },
    "1.3": {
      title: "Hardware Map of a Real Product",
      points: 10,
      goal: "Take apart the parts of a real product you own (or can photograph) and map its input, its controller, and its output.",
      tasks: [
        "Choose one product that has a sensor or a button and a moving or lighted output: a remote, a toy, a fan, a doorbell, or a kitchen timer.",
        "Label its input (what the user or environment does), its controller (microcontroller or computer), and its output (what happens).",
        "Decide whether the controller is a microcontroller or a single-board computer or laptop. Give one reason for your choice.",
        "Draw a labeled arrow diagram from input to output."
      ],
      yours: [
        "The product you chose, with a photo of it taken by you.",
        "One detail you could only know by looking at it (a button you pressed, a light that blinks, a sound it makes).",
        "Your own arrow diagram drawn by hand or made in a drawing tool."
      ],
      submit: "Submit the photo, the labeled list, and the diagram in Google Classroom.",
      check: "Be ready to demonstrate the product's input and output for the class."
    },
    "1.4": {
      title: "A System Tour Write-Up",
      points: 10,
      goal: "Trace one device's data from its sensor to the app a person uses, and name where each step can fail.",
      tasks: [
        "Choose a device that connects to a phone app: a smart plug, a thermostat, a doorbell, or a fitness tracker.",
        "Write the path of one reading or event, in order, from the sensor to the app. Mark which step uses a wireless link.",
        "For each step, write one thing that could go wrong.",
        "Write a short paragraph on which step you would check first if the app showed the wrong value, and why."
      ],
      yours: [
        "The name of the app and one screen you used on your own phone to see the data.",
        "The exact value or event you observed in that app (for example, the temperature shown when you checked).",
        "The step you would check first, written in your own words about your own device."
      ],
      submit: "Submit the path, the failure list, and the paragraph in Google Classroom.",
      check: "Your teacher may ask you to trace the same device's data in the other direction."
    },
    "1.5": {
      title: "Unit Check: Fix a Broken Circuit",
      points: 20,
      goal: "Break a working circuit on purpose, find the fault using the troubleshooting steps, and explain what you did.",
      tasks: [
        "Open the Wokwi LED circuit your teacher shares. Confirm the LED turns on.",
        "Change one wire or one resistor value so the LED no longer works. Write down exactly what you changed.",
        "Use the troubleshooting steps from lesson 1.5 to find the fault. Write each step you took and what you saw.",
        "Fix it, confirm the LED works, and write one sentence about what you learned."
      ],
      yours: [
        "The exact change you made to break the circuit (which wire or value, and where).",
        "Your step-by-step log with what you saw at each step.",
        "A screenshot of the circuit before the break, during the fault, and after the fix."
      ],
      submit: "Submit the log and the three screenshots in Google Classroom.",
      check: "Your teacher may break a different circuit and ask you to find the fault in class."
    }
  }
};
