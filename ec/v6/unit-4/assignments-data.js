/* Unit 4 assignments (MicroPython on a Pico in Wokwi). Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "4",
  title: "Unit 4: Python I",
  lessons: {
    "4.1": {
      title: "Your Own Blink Pattern",
      points: 10,
      goal: "Write a blink program with a pattern you design, and explain each line.",
      tasks: [
        "Open the Wokwi Pico project your teacher shares. Confirm the LED is on GP15.",
        "Change the blink so the LED makes a pattern you design: three short blinks, then one long blink, then a pause. Your pattern must be different from the one in the lesson.",
        "Add a comment above each time.sleep line that says how long it waits and why.",
        "Save your Wokwi link and paste it into your submission."
      ],
      yours: [
        "Your Wokwi project link, which shows your pattern running.",
        "The timing values you chose, with your reason for each one.",
        "A screenshot of the simulator while your pattern is blinking."
      ],
      submit: "Submit your Wokwi link, your timing reasons, and the screenshot in Google Classroom.",
      check: "Your teacher may ask you to change one timing value while you watch the LED."
    },
    "4.2": {
      title: "Button Counter with Serial Output",
      points: 10,
      goal: "Count button presses, show the count in the Serial Monitor, and explain how one press counts once.",
      tasks: [
        "Build the button counter from lesson 4.2 in Wokwi on GP14. Print the count each time it changes.",
        "Press the button in the simulator 7 times. Record the count printed after each press.",
        "Explain what would happen to the count if you removed the was_pressed line.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your 7-row list of counts, copied from your own Serial Monitor.",
        "Your explanation, in your own words, of what the was_pressed line prevents.",
        "Your Wokwi link, which shows your counter."
      ],
      submit: "Submit the list, the explanation, and the link in Google Classroom.",
      check: "Be ready to predict the count after 3 quick presses and show the result."
    },
    "4.3": {
      title: "Counting Pattern: Your Numbers",
      points: 10,
      goal: "Write a counting loop that prints a pattern of your own choosing, and trace it by hand before you run it.",
      tasks: [
        "Write a loop that prints the numbers from 10 down to 1, with a pause of 0.5 seconds between prints.",
        "Before you run it, trace the first three passes on paper: write the value of each variable after each pass.",
        "Run the program in Wokwi and check your trace against the Serial Monitor.",
        "Write one sentence about any difference between your trace and the output."
      ],
      yours: [
        "Your paper trace for three passes, with the values of your variables.",
        "The Serial Monitor output from your own run.",
        "A photo of your paper trace."
      ],
      submit: "Submit the trace photo, the output, and the sentence in Google Classroom.",
      check: "Your teacher may give you a new counting pattern and ask you to trace it live."
    },
    "4.4": {
      title: "Sensor to Percent",
      points: 10,
      goal: "Read the potentiometer, convert the reading to a percent, and show the result at several knob positions.",
      tasks: [
        "Build the potentiometer reader from lesson 4.4 on GP26. Print the raw value and the percent.",
        "Turn the knob to five positions. Record the raw value and the percent at each position.",
        "Explain why the percent is a fraction of the full scale.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your five rows of raw values and percents, from your own runs.",
        "Your explanation of the fraction, in your own words.",
        "Your Wokwi link."
      ],
      submit: "Submit the table, the explanation, and the link in Google Classroom.",
      check: "Your teacher may ask what the percent would be at a raw value you did not record."
    },
    "4.5": {
      title: "Breathing LED",
      points: 10,
      goal: "Use PWM to make an LED fade up and down in a pattern you design.",
      tasks: [
        "Write a program that fades the LED on GP15 up from off to full, then down again, using PWM.",
        "Change the fade step size so the fade takes about 3 seconds each way. Record the step size you used.",
        "Explain why PWM makes the LED look dimmer, even though the LED is only fully on or fully off at any instant.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your step size and the timing you chose, with your calculation of the 3 seconds.",
        "Your explanation of PWM, in your own words.",
        "Your Wokwi link, which shows the fade."
      ],
      submit: "Submit the step size, the explanation, and the link in Google Classroom.",
      check: "Your teacher may ask how the fade would change if the PWM frequency were 10 times lower."
    },
    "4.6": {
      title: "A Labeled Sensor Printout",
      points: 10,
      goal: "Print a sensor reading in a clear, labeled format, and only when the reading changes.",
      tasks: [
        "Write a program that prints the knob's percent with a label, such as 'Knob is at 42 %'.",
        "Add the change check from lesson 4.6 so it prints only when the percent changes.",
        "Turn the knob slowly and record the first ten printed lines from your own run.",
        "Explain what the last variable does in your program."
      ],
      yours: [
        "The first ten printed lines from your own Serial Monitor.",
        "Your explanation of the last variable, in your own words.",
        "Your Wokwi link."
      ],
      submit: "Submit the printed lines, the explanation, and the link in Google Classroom.",
      check: "Be ready to predict what prints if you turn the knob back to where it started."
    },
    "4.7": {
      title: "Unit Check: Your Dimmer Switch",
      points: 20,
      goal: "Build a dimmer switch with a button toggle and a knob brightness control, and test each feature.",
      tasks: [
        "Build the dimmer from the lesson 4.7 plan in Wokwi: the button toggles the LED on and off, and the knob sets its brightness while it is on.",
        "Test each feature and record the result of each test in a table: button on, knob at three positions, button off.",
        "Break one part on purpose (change a pin number), record what happened, then fix it.",
        "Save your Wokwi link."
      ],
      yours: [
        "Your test table, with the result you saw for each test.",
        "Your record of the deliberate break and the fix.",
        "Your Wokwi link, which shows the working dimmer."
      ],
      submit: "Submit the test table, the break and fix record, and the link in Google Classroom.",
      check: "Your teacher may ask you to make the dimmer work with a second button on a new pin."
    }
  }
};
