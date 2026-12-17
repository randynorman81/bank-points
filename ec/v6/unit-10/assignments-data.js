/* Unit 10 assignments. Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "10",
  title: "Unit 10: When Systems Fail",
  lessons: {
    "10.1": {
      title: "Failure Journal",
      points: 10,
      goal: "Find a real failure of a device you use, classify it, and trace it to a cause using the why chain.",
      tasks: [
        "Describe one failure of a device you use: a phone app, a smart plug, a printer, a game console, or a home appliance.",
        "Classify it as total, partial, or silent failure, and explain your choice.",
        "Build a why chain of at least three levels, ending at a cause that could be changed.",
        "Write one check the designers could add to catch the failure earlier."
      ],
      yours: [
        "Your description of the failure, with the date and the device you observed.",
        "Your why chain, written from your own experience.",
        "Your suggested check and why it would have helped."
      ],
      submit: "Submit the description, the classification, the why chain, and the check in Google Classroom.",
      check: "Be ready to say which level of your why chain you would change first, and why."
    },
    "10.2": {
      title: "Safety Review of a Medical or Safety Device",
      points: 10,
      goal: "Read the Therac-25 case file and write a safety review that names the harms and the independent checks a device needs.",
      tasks: [
        "Read the Therac-25 case file for lesson 10.2. Write the year of the first incident and the main cause in one sentence.",
        "List three harms the device could cause, and for each harm name one independent check.",
        "Explain why one check should not depend on the same software as the other checks.",
        "Write one recommendation for a manufacturer, based on the case."
      ],
      yours: [
        "Your one-sentence cause, in your own words.",
        "Your three harms and checks, written from your reading.",
        "Your recommendation and your reason for it."
      ],
      submit: "Submit the cause, the harm and check list, the explanation, and the recommendation in Google Classroom.",
      check: "Your teacher may ask what a hardware interlock does that a software check cannot."
    },
    "10.3": {
      title: "Range Check Your Own Converter",
      points: 10,
      goal: "Write a range-checked conversion in Wokwi and test its boundaries, including one value outside the range.",
      tasks: [
        "Open the Wokwi project your teacher shares. Write the to_int16 function from lesson 10.3 in it.",
        "Test 32767, -32768, and one value above 32767. Record the output or error for each.",
        "Explain why the check comes before the conversion.",
        "Write how your program handles the error: keep the last safe value, log it, or alert someone."
      ],
      yours: [
        "Your Wokwi link.",
        "Your three test records from your own runs.",
        "Your explanation and your choice of error handling, in your own words."
      ],
      submit: "Submit the Wokwi link, the test records, and the explanation in Google Classroom.",
      check: "Your teacher may give you a value you did not test and ask what your function does with it."
    },
    "10.4": {
      title: "Fail-Safe or Fail-Secure? Decide and Defend",
      points: 10,
      goal: "Choose fail-safe or fail-secure for a real device, defend the choice, and design its emergency behavior.",
      tasks: [
        "Choose a real device or room: a classroom door, a garage door, a server closet, or a vending machine.",
        "Decide fail-safe or fail-secure. Write the greater harm that your choice prevents.",
        "Describe what the device does during a power outage, and how people or equipment are protected.",
        "Write one case where your choice would be wrong, and what you would change for that case."
      ],
      yours: [
        "Your device or room, with a photo or your own description of it.",
        "Your choice and the harm it prevents, in your own words.",
        "Your power outage description and your wrong-case note."
      ],
      submit: "Submit the device, the choice, the outage description, and the wrong-case note in Google Classroom.",
      check: "Be ready to defend your choice against the opposite choice in two sentences."
    },
    "10.5": {
      title: "Watchdog in Wokwi",
      points: 10,
      goal: "Add a watchdog-style check to a Wokwi program, and show that a frozen loop is detected.",
      tasks: [
        "Open the Wokwi project your teacher shares. Write a loop that prints a heartbeat each time it runs.",
        "Add a freeze: a line that stops the loop for a set time. Record what the heartbeat shows during the freeze.",
        "Add a check that prints a warning if the heartbeat stops for longer than a limit you choose.",
        "Explain how the check is similar to a real watchdog timer, and where it is different."
      ],
      yours: [
        "Your Wokwi link, showing the freeze and the warning.",
        "Your heartbeat record from your own run, with the time you chose for the freeze.",
        "Your explanation of similarities and differences, in your own words."
      ],
      submit: "Submit the Wokwi link, the record, and the explanation in Google Classroom.",
      check: "Your teacher may ask how a real watchdog would recover the device without a person pressing a button."
    },
    "10.6": {
      title: "Median Voter in Wokwi",
      points: 10,
      goal: "Build a three-sensor median voter in Wokwi, and show that one bad sensor does not change the answer.",
      tasks: [
        "Open the Wokwi median voter project your teacher shares. Confirm the three readings print.",
        "Set one reading to a clearly wrong value. Record the median and the average for that run.",
        "Explain why the median stayed close to the good readings while the average did not.",
        "Write one case where a median would still fail, and why."
      ],
      yours: [
        "Your Wokwi link.",
        "Your median and average record from your own run with the bad value.",
        "Your explanation and your failure case, in your own words."
      ],
      submit: "Submit the Wokwi link, the record, and the explanations in Google Classroom.",
      check: "Be ready to predict the median if two of the three sensors read a wrong value."
    },
    "10.7": {
      title: "Unit Check: Failure Analysis Report",
      points: 20,
      goal: "Analyze a real or simulated failure, find its root cause, and write a report that includes a tested fix.",
      tasks: [
        "Your teacher will give you a failure case, or you will use a device you can safely observe. Write a clear description of the failure.",
        "Build a why chain to the root cause, with at least three levels.",
        "List the checks that should have caught the failure, and which one was missing.",
        "Write the fix and a test that proves the fix works under the original conditions."
      ],
      yours: [
        "Your failure description, with the time or observation you recorded.",
        "Your why chain, built from your own analysis.",
        "Your test record that shows the fix works."
      ],
      submit: "Submit the failure description, the why chain, the checks, and the test record in Google Classroom.",
      check: "Your teacher may change one condition in the failure case and ask how your fix would respond."
    }
  }
};
