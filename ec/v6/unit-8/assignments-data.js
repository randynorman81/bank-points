/* Unit 8 assignments. Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "8",
  title: "Unit 8: On the Road and at the Intersection",
  lessons: {
    "8.1": {
      title: "Count the Control Units in Your Car",
      points: 10,
      goal: "Identify the control units in a car you can see, and match each one to the sensors and actuators it uses.",
      tasks: [
        "Look at a car you have access to (your family's car, or a car your teacher shows you). Open the owner's manual or a parts list to find the systems it lists.",
        "Name at least four control units, such as the engine, brake, airbag, and body or climate control unit.",
        "For each unit, write one sensor it reads and one actuator it controls.",
        "Explain why a car uses separate units instead of one computer for everything."
      ],
      yours: [
        "The car you looked at, with the year and model from its label or manual.",
        "Your four units with their sensors and actuators, written from your own reading of the manual.",
        "Your explanation, in your own words."
      ],
      submit: "Submit the car details, the unit table, and the explanation in Google Classroom.",
      check: "Be ready to say which unit reads the brake pedal and what it sends to the next unit."
    },
    "8.2": {
      title: "CAN Bus Message Log",
      points: 10,
      goal: "Read a real or simulated CAN bus log, identify the messages, and explain how the bus chooses which message goes first.",
      tasks: [
        "Open the CAN log your teacher provides. Write the number of messages and the identifiers you see.",
        "Choose two identifiers. For each, write what you think it carries (for example, speed or steering) and your reason.",
        "Find two messages sent at the same time and explain which one would win the bus, and why.",
        "Write one way you would tell a normal message from an unusual one."
      ],
      yours: [
        "Your count of messages and identifiers, from the log you were given.",
        "Your two identifier guesses, with your own reasons from the data.",
        "Your method for telling normal from unusual messages, in your own words."
      ],
      submit: "Submit the counts, the identifier notes, and the method in Google Classroom.",
      check: "Your teacher may point to one message in the log and ask what the bus does with it."
    },
    "8.3": {
      title: "Intersection Light Simulator",
      points: 10,
      goal: "Build a traffic light state machine in Wokwi with a sensor-triggered side street, and prove it never shows two greens.",
      tasks: [
        "Open the Wokwi traffic light project your teacher shares. Confirm the main road and side street lights work.",
        "Add a button to represent the side street sensor. Pressing it should trigger a change to the side street, after the main road's minimum green time.",
        "Test five times: press the button at five different times. Record the light state for each press.",
        "Check your five tests for any moment with two greens. Write one sentence about the result."
      ],
      yours: [
        "Your Wokwi link, which shows your sensor button.",
        "Your five test records, with the time of each press you chose.",
        "Your one-sentence check result, from your own tests."
      ],
      submit: "Submit the Wokwi link, the test records, and the sentence in Google Classroom.",
      check: "Your teacher may ask you to press the button during the minimum green time and predict the result."
    },
    "8.4": {
      title: "Sensor Limits Report",
      points: 10,
      goal: "Describe what a driving sensor can and cannot detect, using a real source you find, and explain the limit in your own words.",
      tasks: [
        "Pick one driving sensor: radar, a camera, or ultrasonic. Find one reliable source that describes what it detects.",
        "Write what the sensor can detect and one thing it cannot detect well.",
        "Describe one weather or road condition that would reduce its accuracy.",
        "Explain how sensor fusion would help with that limit."
      ],
      yours: [
        "The source you used, with its title and its web address.",
        "Your own description of the sensor's limit, written in your own words.",
        "Your explanation of fusion for your chosen limit."
      ],
      submit: "Submit the source, the limit description, and the fusion explanation in Google Classroom.",
      check: "Be ready to explain the limit without looking at your notes."
    },
    "8.5": {
      title: "Case File Analysis: The Jeep Recall",
      points: 10,
      goal: "Read the case file, explain how a connected system became a risk to driving controls, and write what a fix should include.",
      tasks: [
        "Read the case file for lesson 8.5. Write the year of the attack and the number of vehicles recalled.",
        "In your own words, explain how the connected system led to a risk for driving controls.",
        "Name two steps the manufacturer should take to prevent the same problem in another car.",
        "Write one question you still have about the case, and where you would look for the answer."
      ],
      yours: [
        "Your own explanation of the attack, not copied from the case file.",
        "Your two prevention steps, with a reason for each.",
        "Your question and where you would look."
      ],
      submit: "Submit the explanation, the two steps, and the question in Google Classroom.",
      check: "Your teacher may ask how the risk would change if a connected system could not reach the brakes."
    },
    "8.6": {
      title: "Unit Check: Intersection Controller Plan",
      points: 20,
      goal: "Design and test an intersection controller plan with safety rules, and write a design report.",
      tasks: [
        "Draw the state diagram for a two-direction intersection with a side street sensor. Include the safety states.",
        "Write the rules for each transition in plain words, including the minimum green time.",
        "Test your plan with a table of five scenarios: normal cycle, car on the side street, car during minimum green, two cars arriving, and a sensor failure.",
        "Write a short report: the design, the rules, the test results, and one limit of your plan."
      ],
      yours: [
        "Your state diagram, drawn by you.",
        "Your five-scenario test table, with the result you wrote for each one.",
        "Your report, written in your own words, with the limit you chose."
      ],
      submit: "Submit the diagram, the rules, the test table, and the report in Google Classroom.",
      check: "Your teacher may give you a sixth scenario and ask for the controller's response, live."
    }
  }
};
