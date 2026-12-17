/* Unit 13 assignments (MicroPython in Wokwi, plus analysis). Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "13",
  title: "Unit 13: Artificial Intelligence in Embedded Systems",
  lessons: {
    "13.1": {
      title: "On-Device AI in the Real World",
      points: 10,
      goal: "Find a real device that uses on-device AI, explain what it senses and predicts, and name one limit.",
      tasks: [
        "Find one device you own or can look up that uses AI on the device itself (for example, a voice wake-word detector, a camera that detects people, or a fitness tracker's activity guess).",
        "Write the input the device senses and the label or prediction it outputs.",
        "Explain in one paragraph whether the device needs the internet to make its prediction, and what that means for privacy.",
        "Write one situation where the device's prediction would probably be wrong."
      ],
      yours: [
        "The device you chose, with a photo or your own description of it.",
        "Your input and output description, in your own words.",
        "Your limit situation, based on your own use of the device."
      ],
      submit: "Submit the device, the input and output description, the privacy paragraph, and the limit in Google Classroom.",
      check: "Be ready to explain why a local model can be faster than sending data to a server."
    },
    "13.2": {
      title: "Teach Your Own Classifier",
      points: 10,
      goal: "Collect your own labeled examples in Wokwi, classify new readings with the nearest-average method, and check your answers.",
      tasks: [
        "Open the Wokwi classifier project your teacher shares. Collect at least 5 examples for each of two labels, using your own changes to the light or knob.",
        "Print the average of each label. Write both averages.",
        "Classify three new readings you choose. Write the answer and the two distances for each.",
        "Check whether each answer matches what you expected, and explain any answer that surprised you."
      ],
      yours: [
        "Your 10 or more examples, from your own runs.",
        "Your averages and your three classifications with distances.",
        "Your Wokwi link and your explanation of any surprise."
      ],
      submit: "Submit the examples, the averages, the classifications, and the link in Google Classroom.",
      check: "Your teacher may give you a new reading and ask you to classify it by hand, with the distances."
    },
    "13.3": {
      title: "Confusion Matrix from Your Own Tests",
      points: 10,
      goal: "Build a confusion matrix from your own classifier's test results, and find the error type that matters most for your project.",
      tasks: [
        "Test your classifier from lesson 13.2 with 10 new readings, and write the true label and the predicted label for each.",
        "Build a 2 by 2 confusion matrix from your 10 results.",
        "Calculate the accuracy and the number of each error type.",
        "Decide which error type matters more for your project, and explain why in one paragraph."
      ],
      yours: [
        "Your 10 test readings with the true and predicted labels, from your own test.",
        "Your confusion matrix drawn from your own counts.",
        "Your explanation about the error type, in your own words."
      ],
      submit: "Submit the test table, the matrix, the accuracy, and the explanation in Google Classroom.",
      check: "Your teacher may ask what accuracy you would get by always predicting one label, using your own test set."
    },
    "13.4": {
      title: "Unit Check: Classifier Design Report",
      points: 20,
      goal: "Design a small on-device classifier for a real use, test it fairly, and write a report that states its limits.",
      tasks: [
        "Choose a small classification use: for example, sorting a sound, a light level, or a motion pattern. Define the labels and what each means.",
        "Collect examples from at least two settings, and split them into training and test sets.",
        "Train your classifier on the training set, test it on the test set, and build the confusion matrix.",
        "Write a report with the labels, the data, the confusion matrix, the weak setting, and the use you would not trust it for."
      ],
      yours: [
        "Your labels and examples, collected by you in your own settings.",
        "Your confusion matrix from your own test set.",
        "Your report, written in your own words, with the weak setting you found."
      ],
      submit: "Submit the labels, the data summary, the matrix, and the report in Google Classroom.",
      check: "Your teacher may change the setting and ask whether your classifier would still meet your target."
    }
  }
};
