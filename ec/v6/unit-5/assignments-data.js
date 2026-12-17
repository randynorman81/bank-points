/* Unit 5 assignments (MicroPython in Wokwi). Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "5",
  title: "Unit 5: Python II",
  lessons: {
    "5.1": {
      title: "Three-Zone Temperature Sorter",
      points: 10,
      goal: "Write an if, elif, else chain that sorts a reading into three zones, and test every zone.",
      tasks: [
        "Write a program that sorts a temperature reading into cold, comfortable, or hot. Choose the cut-off values and explain why you chose them.",
        "Test one value in each zone and one value exactly on each cut-off. Record the output for each test.",
        "Find one value where your program's answer could be wrong for the real world, and explain why.",
        "Save your Wokwi link."
      ],
      yours: [
        "The cut-off values you chose, with your reason based on a real comfort range you looked up or know.",
        "Your table of test values and outputs from your own runs.",
        "Your Wokwi link."
      ],
      submit: "Submit the cut-offs with reasons, the test table, and the link in Google Classroom.",
      check: "Your teacher may give you a new reading and ask which zone your program puts it in and why."
    },
    "5.2": {
      title: "Two-Sensor Fan Logic",
      points: 10,
      goal: "Use and, or, and not to combine two sensor readings, and fill a truth table from your own tests.",
      tasks: [
        "Write a program that turns a fan on only when it is hot (above a cut-off) and the room is occupied (motion detected).",
        "Fill a truth table with four rows: hot or not hot, occupied or not occupied, and the fan's result for each row.",
        "Change one and to or. Record which rows change and explain why.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your truth table, filled in from your own test runs.",
        "Your explanation of which rows changed when you used or, in your own words.",
        "Your Wokwi link."
      ],
      submit: "Submit the truth table, the explanation, and the link in Google Classroom.",
      check: "Your teacher may ask you to predict the fan result for a row you did not test."
    },
    "5.3": {
      title: "Write a Reusable Converter",
      points: 10,
      goal: "Write a function that others can reuse, and show it works for inputs you choose.",
      tasks: [
        "Write a function that converts a Celsius temperature to Fahrenheit. Use a parameter and a return value.",
        "Call the function on at least four inputs you choose: include a negative value, zero, a typical room temperature, and one value of your choice.",
        "Record the input and output for each call from your own run.",
        "Explain why the function is easier to reuse than repeating the formula in the code."
      ],
      yours: [
        "Your four input and output pairs from your own runs.",
        "Your explanation of reuse, in your own words.",
        "Your Wokwi link."
      ],
      submit: "Submit the function, the pairs, the explanation, and the link in Google Classroom.",
      check: "Your teacher may ask you to convert a value you did not test and predict the answer."
    },
    "5.4": {
      title: "Log Book in a List",
      points: 10,
      goal: "Store sensor readings in a list, then compute and report statistics from the list.",
      tasks: [
        "Use an empty list to store 8 readings from your sensor, one per loop, using append.",
        "Compute the minimum, the maximum, and the average of your list. Use min, max, sum, and len.",
        "Store one setting in a dictionary with a name and a value. Change the value once and print it.",
        "Explain why a tuple would not work for the 8 readings."
      ],
      yours: [
        "Your 8 readings, copied from your own Serial Monitor.",
        "Your minimum, maximum, and average, calculated from your list.",
        "Your explanation about the tuple, in your own words."
      ],
      submit: "Submit the readings, the statistics, and the explanation in Google Classroom.",
      check: "Be ready to add a ninth reading to your list live and show the new average."
    },
    "5.5": {
      title: "Alarm That Remembers",
      points: 10,
      goal: "Build a latch that stays on after a trigger and resets only when a button is pressed.",
      tasks: [
        "Write a program with a variable that remembers the alarm between loops. The alarm turns on when a sensor triggers.",
        "Make the alarm stay on after the sensor returns to normal, until a reset button is pressed.",
        "Test it: trigger the sensor, release it, then press reset. Record the buzzer state after each step.",
        "Explain in one paragraph which variable holds the state, and why it must live outside the loop."
      ],
      yours: [
        "Your three-step test record with the buzzer state after each step.",
        "Your explanation, in your own words, about the variable outside the loop.",
        "Your Wokwi link."
      ],
      submit: "Submit the test record, the explanation, and the link in Google Classroom.",
      check: "Your teacher may ask what would happen if the state variable were moved inside the loop."
    },
    "5.6": {
      title: "Unit Check: Alarm Controller",
      points: 20,
      goal: "Build a three-state alarm controller, test every transition, and fix one bug you introduce on purpose.",
      tasks: [
        "Design the alarm with three states: idle, armed, and alarm. Draw a state diagram with arrows and label each arrow with its input.",
        "Write the controller in Wokwi. The buzzer sounds only in the alarm state.",
        "Test every transition, and record each one in your log.",
        "Introduce one bug on purpose (for example, a wrong state name). Record what it did, then fix it."
      ],
      yours: [
        "Your state diagram, drawn by you, with the labeled arrows.",
        "Your transition log from your own tests.",
        "Your record of the bug you introduced and how you found and fixed it.",
        "Your Wokwi link."
      ],
      submit: "Submit the diagram, the log, the bug record, and the link in Google Classroom.",
      check: "Your teacher may ask you to predict what the alarm does after a reset when the door is still open."
    }
  }
};
