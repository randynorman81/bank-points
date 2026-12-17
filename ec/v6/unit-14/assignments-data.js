/* Unit 14 assignments (App Inventor, careers, and portfolio). Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "14",
  title: "Unit 14: Careers and the Application Project",
  lessons: {
    "14.1": {
      title: "My Embedded Systems Career Plan",
      points: 10,
      goal: "Write a career plan that names one embedded systems job, the skills it needs, and the first step you will take.",
      tasks: [
        "Choose one job from the embedded systems families in lesson 14.1 that interests you. Explain why in two sentences.",
        "Read one current job posting for that job. List three skills it asks for.",
        "For each skill, name one project from this course that shows it, or one project you could build.",
        "Write the first step you will take next year, with a date."
      ],
      yours: [
        "Your job choice and your own reason for it.",
        "The job posting you read, with its link or a copy of its title and company.",
        "Your first step and its date, in your own plan."
      ],
      submit: "Submit the plan, the posting, and the skill-to-project list in Google Classroom.",
      check: "Be ready to explain your first step and why it comes before the others."
    },
    "14.2": {
      title: "First App Inventor Screen",
      points: 10,
      goal: "Build a first App Inventor screen with a button and a label, and test it on a phone or the emulator.",
      tasks: [
        "Open App Inventor and create a new project with your name in it.",
        "Add a button and a label to the screen. Set the label's starting text to a message you choose.",
        "Add a block that changes the label's text when the button is clicked. Use a message of your own, not the lesson's.",
        "Test it on the emulator or a phone. Take a screenshot of the Blocks editor and a second screenshot of the app running."
      ],
      yours: [
        "Your project name and the message you chose for the label.",
        "Your two screenshots: the Blocks editor and the running app.",
        "The description of your test, in your own words."
      ],
      submit: "Submit the project name, the two screenshots, and the test description in Google Classroom. Export the project file (.aia) and attach it too.",
      check: "Your teacher may ask you to change the button's text while you explain each block."
    },
    "14.3": {
      title: "Events and Properties Mini-App",
      points: 10,
      goal: "Use two different events and change two different properties in one app, and explain what each event does.",
      tasks: [
        "Add a second button to your project. Make the first button change the label's text, and the second button change the label's color.",
        "Add a block that sets the screen's background color when the app first opens.",
        "Test each button. Write what each event triggers, in order.",
        "Explain the difference between an event and a property in one paragraph."
      ],
      yours: [
        "Your two events and the properties they change, with your own choices of text and color.",
        "Your written order of what each event triggers.",
        "Your explanation of event versus property, in your own words."
      ],
      submit: "Submit the explanation, the order, and the updated .aia file in Google Classroom.",
      check: "Be ready to say what happens if you move the Screen1.Initialize block to a button click."
    },
    "14.4": {
      title: "Counter with a Reset",
      points: 10,
      goal: "Build a counter that adds one per click, shows the count, and resets to zero.",
      tasks: [
        "Create a global variable that holds the count, starting at 0.",
        "Add a button that adds one to the count and shows it on a label.",
        "Add a reset button that sets the count and the label back to 0.",
        "Test the counter: click 5 times, then reset. Record the label value after each click."
      ],
      yours: [
        "Your six label values from your own test.",
        "Your reset screenshot showing the label at 0.",
        "The updated .aia file."
      ],
      submit: "Submit the test values, the screenshot, and the .aia file in Google Classroom.",
      check: "Your teacher may ask what the label shows if the reset button is pressed twice in a row."
    },
    "14.5": {
      title: "Decision App: Hot or Cool",
      points: 10,
      goal: "Build an app that makes a decision from a number the user types, and test each branch.",
      tasks: [
        "Add a text box where the user types a temperature. Add a button to check it.",
        "Use an if block to show Hot when the number is above a cut-off you choose, and Cool otherwise. Write the cut-off and why you chose it.",
        "Add a check that shows a message when the text box is empty.",
        "Test one value for each branch and the empty case. Record each result."
      ],
      yours: [
        "Your cut-off and your reason for it.",
        "Your four test results from your own runs.",
        "The updated .aia file."
      ],
      submit: "Submit the cut-off reason, the results, and the .aia file in Google Classroom.",
      check: "Be ready to explain what your app shows if the user types a letter."
    },
    "14.6": {
      title: "Reading Data from a Web Address",
      points: 10,
      goal: "Connect your app to a web address your teacher provides, show the data, and handle a failed request.",
      tasks: [
        "Get the web address your teacher posts in Google Classroom. Do not share it outside the class.",
        "Add a Web component and a button. When the button is clicked, the app requests the data.",
        "When the data arrives, show it on a label. Check the response code before showing the data.",
        "Test a success and a failure: use the real address, then a wrong one. Record what the app shows in each case."
      ],
      yours: [
        "Your success and failure screenshots from your own app.",
        "Your description of the message the app shows for a failure, in your own words.",
        "The updated .aia file."
      ],
      submit: "Submit the two screenshots, the failure description, and the .aia file in Google Classroom.",
      check: "Your teacher may change the data and ask you to predict what your app shows next."
    },
    "14.7": {
      title: "Sensor Dashboard Project",
      points: 20,
      goal: "Build a dashboard app that shows sensor readings, keeps a history, and handles missing data.",
      tasks: [
        "Plan the dashboard from the steps in lesson 14.7. Write the readings it shows and the buttons it has.",
        "Build the screen and the blocks. Use a timer or a button to update the readings.",
        "Keep a list of the last readings and show the list length or the latest five values.",
        "Handle missing data: show a clear message when a reading is missing or the request fails."
      ],
      yours: [
        "Your dashboard plan, written before you built the app.",
        "Your screenshots of the running dashboard, with real or teacher-provided readings.",
        "The .aia file for your project."
      ],
      submit: "Submit the plan, the screenshots, and the .aia file in Google Classroom.",
      check: "Your teacher may ask you to show how the app handles a reading that is missing."
    },
    "14.8": {
      title: "Debug Log for the Dashboard",
      points: 10,
      goal: "Test your dashboard on purpose, find one real bug, and write a bug log that proves the fix.",
      tasks: [
        "Test each feature and the edge cases in lesson 14.8: zero, a large number, an empty input, and a missing reading.",
        "Find one bug. Write the wrong behavior, the block that caused it, and your change.",
        "Test again after the change and record the result.",
        "Write one sentence on what the bug taught you about testing."
      ],
      yours: [
        "Your edge-case test results from your own runs.",
        "Your bug log entry, from a bug you actually found in your project.",
        "Your sentence about the bug, in your own words."
      ],
      submit: "Submit the test results, the bug log, and the sentence in Google Classroom.",
      check: "Be ready to walk through the bug, block by block, without looking at the log."
    },
    "14.9": {
      title: "Portfolio Entry for Your Best Project",
      points: 10,
      goal: "Write one complete portfolio entry for your best project, with a clear problem, design, testing, and next step.",
      tasks: [
        "Choose your best project from this course. Write the problem it solves in two or three sentences.",
        "Describe its sensors, its decisions, and its outputs.",
        "Describe the testing you did and one bug you fixed.",
        "State one thing you would improve, and why."
      ],
      yours: [
        "Your project choice and the problem, in your own words.",
        "One screenshot or photo of your project, taken by you.",
        "Your testing description and bug from your own work."
      ],
      submit: "Submit the portfolio entry, the screenshot or photo, and the improvement in Google Classroom.",
      check: "Be ready to explain one design decision in the entry to a classmate."
    },
    "14.10": {
      title: "Career Pathway and Organization Plan",
      points: 10,
      goal: "Map a career pathway and choose a student organization or competition to join, with a first action.",
      tasks: [
        "Write your career pathway from lesson 14.10: the job, the courses or certifications, and the programs that offer them.",
        "Choose one student organization (FBLA, TSA, or SkillsUSA) or one competition, and write why it fits your plan.",
        "Write one message you would send to someone who works in your field. Include one specific question.",
        "Write the date of your first action with the organization or the competition."
      ],
      yours: [
        "Your pathway, with the programs you found yourself.",
        "Your organization or competition choice and your reason.",
        "Your draft message and your first-action date."
      ],
      submit: "Submit the pathway, the choice, the draft message, and the date in Google Classroom.",
      check: "Be ready to say what you would do first if the organization meeting conflicts with another activity."
    },
    "14.11": {
      title: "Final Presentation and Portfolio Review",
      points: 20,
      goal: "Give a short presentation of your final project and your portfolio, and answer questions about your work.",
      tasks: [
        "Prepare a 5-minute presentation: the problem, the system, a live demo or short video, and what you tested and would improve.",
        "Present to your class or to the reviewer your teacher assigns.",
        "Answer at least two questions. Write each question and your answer.",
        "Write the feedback you received and the one improvement you will make."
      ],
      yours: [
        "Your presentation outline with your own project details.",
        "Your question and answer record from the presentation.",
        "Your feedback and improvement, in your own words."
      ],
      submit: "Submit the outline, the question record, the feedback, and the final portfolio link or file in Google Classroom.",
      check: "The presentation itself is the check. The teacher may ask you a follow-up question about any part of your project."
    }
  }
};
