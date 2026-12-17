/* Unit 14 Parsons puzzles (App Inventor blocks, and careers and portfolio steps). Edit the steps here, then reload. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "14",
  title: "Unit 14: Careers and the Application Project",
  lessons: {
    "14.1": {
      title: "Careers in Embedded Systems",
      problems: [
        {
          title: "From a class to a job",
          story: "Put the steps of moving from this course to an embedded systems job, in order.",
          steps: [
            "Build projects that show what you can do",
            "Document each project in a portfolio",
            "Practice explaining your work to others",
            "Apply for jobs or internships and interview"
          ],
          decoys: ["Wait for a job to find you by accident"],
          why: "Projects, documentation, communication, and applications are how embedded systems careers begin."
        },
        {
          title: "Job families",
          story: "Put these embedded systems job families in order, from the most hands-on to the most planning-focused.",
          steps: [
            "Technician: builds, tests, and repairs hardware",
            "Embedded developer: writes and tests the code",
            "Systems engineer: plans the whole system and its requirements"
          ],
          decoys: [],
          why: "Careers vary by how much hands-on work and how much planning each job includes."
        },
        {
          title: "Which skill first",
          story: "Put the steps of building a skill that employers look for, in order.",
          steps: [
            "Pick one skill from a job posting",
            "Find a small project that uses it",
            "Build the project and test it",
            "Add the project to your portfolio"
          ],
          decoys: ["Memorize the job posting's font"],
          why: "Employers look for proof. A small, finished project that uses a skill shows it."
        },
        {
          title: "Plan a next step",
          story: "Put the steps of planning a next step after this class, in order.",
          steps: [
            "Write the career you are interested in",
            "List the training or classes it requires",
            "Find one program or certificate that fits",
            "Set a date to take the next step"
          ],
          decoys: [],
          why: "A plan turns interest into a sequence of concrete steps."
        }
      ]
    },
    "14.2": {
      title: "App Inventor: Screens, Components, and Blocks",
      problems: [
        {
          title: "Build the screen first",
          story: "Put the steps of building an App Inventor screen, in order.",
          steps: [
            "Open the Designer",
            "Drag a Button onto the screen",
            "Drag a Label onto the screen",
            "Name each component in the Properties panel"
          ],
          decoys: ["Open the Blocks editor and drag a Pen"],
          why: "The Designer lays out what the user sees. The Blocks editor adds the behavior after the components exist."
        },
        {
          title: "Where blocks come from",
          story: "Put the steps of adding a block to a button's click, in order.",
          steps: [
            "Open the Blocks editor",
            "Click the Button1 drawer",
            "Drag the when Button1.Click block into the workspace",
            "Drag the set Label1.Text block into the when block"
          ],
          decoys: [],
          why: "Event blocks wait for something to happen, and the blocks inside them run when it does."
        },
        {
          title: "Set a label",
          story: "Put the block pieces for setting a label's text when a button is clicked, in order.",
          steps: [
            "when Button1.Click do",
            "set Label1.Text to",
            "text block with the words Hello"
          ],
          decoys: ["when Label1.Click do"],
          why: "The event block holds the action. The set block changes a property. The text block gives the new value."
        },
        {
          title: "Test on a phone",
          story: "Put the steps of testing an App Inventor app on a phone, in order.",
          steps: [
            "Connect the phone to App Inventor with the companion app",
            "Choose Connect to the device",
            "Tap the button on the phone",
            "Check that the label changes"
          ],
          decoys: ["Mail the app file to the principal"],
          why: "Testing on a real phone or the emulator shows exactly what the user sees."
        }
      ]
    },
    "14.3": {
      title: "Events and Properties",
      problems: [
        {
          title: "Click and change",
          story: "Put the steps of a button changing a label's color when clicked, in order.",
          steps: [
            "when Button1.Click do",
            "set Label1.TextColor to Red"
          ],
          decoys: ["set Button1.Click to Red"],
          why: "The event fires on click. The set block changes the TextColor property of the label."
        },
        {
          title: "Property versus event",
          story: "Put the steps of reading a property, in order.",
          steps: [
            "Pick the component: TextBox1",
            "Pick the property: Text",
            "Use the block: TextBox1.Text",
            "Place it in a set block or a comparison"
          ],
          decoys: [],
          why: "A property is a named value of a component. You read it with its getter block."
        },
        {
          title: "Start with the screen",
          story: "Put the steps of an app that sets up its text when it opens, in order.",
          steps: [
            "when Screen1.Initialize do",
            "set Label1.Text to Ready"
          ],
          decoys: ["when Screen1.Click do"],
          why: "Screen1.Initialize runs once, when the app opens. Use it to set up the starting state."
        },
        {
          title: "Trace a click",
          story: "Put the steps of what happens when the user taps a button, in order.",
          steps: [
            "The user taps Button1",
            "The Button1.Click event fires",
            "The blocks inside the event run in order",
            "The label shows the new text"
          ],
          decoys: [],
          why: "An event starts the blocks inside it. The blocks run from top to bottom."
        }
      ]
    },
    "14.4": {
      title: "Variables and Math",
      problems: [
        {
          title: "Store a number",
          story: "Put the blocks that store a count and add one to it each click, in order.",
          steps: [
            "initialize global count to 0",
            "when Button1.Click do",
            "set global count to count + 1"
          ],
          decoys: [],
          why: "The global variable is created once, and the click block updates it each time."
        },
        {
          title: "Show the result",
          story: "Put the blocks that show a count on a label, in order.",
          steps: [
            "set global count to count + 1",
            "set Label1.Text to count"
          ],
          decoys: ["set Label1.Text to Button1"],
          why: "The count is updated first, then the label shows the new value."
        },
        {
          title: "Average two numbers",
          story: "Put the steps of averaging two numbers typed by the user, in order.",
          steps: [
            "Read the first TextBox as a number",
            "Read the second TextBox as a number",
            "Add the two numbers",
            "Divide the sum by 2 and show the result"
          ],
          decoys: ["Show the result in the screen's background color"],
          why: "The numbers must be read and added before they are divided and shown."
        },
        {
          title: "Reset the count",
          story: "Put the blocks that reset the count when a reset button is pressed, in order.",
          steps: [
            "when ResetButton.Click do",
            "set global count to 0",
            "set Label1.Text to 0"
          ],
          decoys: [],
          why: "The reset sets the variable and the label to the same starting value."
        }
      ]
    },
    "14.5": {
      title: "Making Decisions in Blocks",
      problems: [
        {
          title: "if then else",
          story: "Put the blocks that show Hot or Cool based on a reading, in order.",
          steps: [
            "if global reading > 80",
            "then set Label1.Text to Hot",
            "else set Label1.Text to Cool"
          ],
          decoys: ["then set Label1.Text to Button1"],
          why: "The if block checks the condition, then runs one of its two branches."
        },
        {
          title: "Both conditions",
          story: "Put the blocks that turn a light on only when two switches are both on, in order.",
          steps: [
            "if Switch1.On and Switch2.On",
            "then set Light.Visible to true",
            "else set Light.Visible to false"
          ],
          decoys: [],
          why: "The and block is true only when both switches are on."
        },
        {
          title: "Check the input",
          story: "Put the steps of checking a text box before using it, in order.",
          steps: [
            "Read the text box",
            "Check that the text is not empty",
            "If it is empty, show a message",
            "If it is not empty, use the value"
          ],
          decoys: ["Use the value before checking it"],
          why: "A check stops empty input from causing errors or wrong results."
        },
        {
          title: "Trace a decision",
          story: "Put the steps of tracing a decision with a reading of 90, in order.",
          steps: [
            "global reading is 90",
            "The condition 90 > 80 is true",
            "The then branch runs and sets the label to Hot",
            "The else branch is skipped"
          ],
          decoys: [],
          why: "Tracing the values through the condition shows which branch runs."
        }
      ]
    },
    "14.6": {
      title: "Reading Data from a Web Address",
      problems: [
        {
          title: "Request the data",
          story: "Put the steps of an app requesting data from a web address, in order.",
          steps: [
            "The Web component is given the address from the teacher",
            "The app calls Web1.Get",
            "The Web component receives the data",
            "The app runs the GotText event with the data"
          ],
          decoys: ["The app asks the web for a new phone"],
          why: "A web request sends a Get call and waits for the GotText event with the response."
        },
        {
          title: "Handle the response",
          story: "Put the blocks that show the text from a web response, in order.",
          steps: [
            "when Web1.GotText do",
            "set Label1.Text to responseContent"
          ],
          decoys: ["when Web1.Click do"],
          why: "GotText runs when the response arrives. responseContent holds the text of the response."
        },
        {
          title: "Check the response",
          story: "Put the steps of checking a web response before showing it, in order.",
          steps: [
            "Check that the response code is 200",
            "If it is, show the data",
            "If it is not, show an error message"
          ],
          decoys: ["Show the error code as a happy message"],
          why: "A response code tells you if the request worked. Check it before using the data."
        },
        {
          title: "What if the web is down?",
          story: "Put the steps of an app handling a failed web request, in order.",
          steps: [
            "The app asks for the data",
            "The request fails",
            "The app shows a clear message to the user",
            "The app lets the user try again"
          ],
          decoys: [],
          why: "A failed request should be expected and handled, not ignored."
        }
      ]
    },
    "14.7": {
      title: "Application Project: Sensor Dashboard",
      problems: [
        {
          title: "Plan the dashboard",
          story: "Put the steps of planning a sensor dashboard app, in order.",
          steps: [
            "List the sensor readings the dashboard shows",
            "Sketch the screen with a label for each reading",
            "Plan the buttons and what they do",
            "Plan how the app handles missing or bad data"
          ],
          decoys: ["Choose the app icon first"],
          why: "Plan the data and the screen first. The blocks follow from the plan."
        },
        {
          title: "Update the dashboard",
          story: "Put the steps of the dashboard updating its readings, in order.",
          steps: [
            "The Clock timer fires",
            "The app requests the latest reading",
            "The response arrives in GotText",
            "The app updates the label with the new reading"
          ],
          decoys: [],
          why: "A timer repeats the request, and each response updates the screen."
        },
        {
          title: "Use a list of readings",
          story: "Put the steps of adding each new reading to a list, in order.",
          steps: [
            "initialize global readings to an empty list",
            "add items to the list readings with the new value",
            "show the length of the list on a label"
          ],
          decoys: [],
          why: "A list stores each reading, so the dashboard can show history."
        },
        {
          title: "Final check",
          story: "Put the steps of checking the dashboard before you submit it, in order.",
          steps: [
            "Run the app on a phone",
            "Test every button",
            "Test a missing reading",
            "Write what you tested and what you fixed"
          ],
          decoys: ["Change the background to a new color"],
          why: "The final check runs every feature and tests the failure case."
        }
      ]
    },
    "14.8": {
      title: "Test and Debug the Dashboard",
      problems: [
        {
          title: "Debug steps",
          story: "Put the steps of finding a bug in an app, in order.",
          steps: [
            "Describe the wrong behavior exactly",
            "Find the block that controls that behavior",
            "Test the block with a known value",
            "Change one thing and test again"
          ],
          decoys: ["Delete the whole project and start over"],
          why: "Describe, locate, test, and change one thing at a time. That method finds bugs quickly."
        },
        {
          title: "Find a missing set",
          story: "Put the steps of a label that never changes, in order.",
          steps: [
            "Check that the event block is connected to the button",
            "Check that the set block is inside the event",
            "Check the component name matches",
            "Test again"
          ],
          decoys: [],
          why: "A label that never changes usually means the event or the set block is not connected correctly."
        },
        {
          title: "Test edge cases",
          story: "Put the steps of testing edge cases for a count, in order.",
          steps: [
            "Test with 0",
            "Test with a large number",
            "Test with an empty text box",
            "Test with a negative number"
          ],
          decoys: [],
          why: "Edge cases are where bugs hide. Test the smallest, largest, empty, and unusual inputs."
        },
        {
          title: "Log the fix",
          story: "Put the parts of a bug log entry in order.",
          steps: [
            "The bug you saw",
            "The block that caused it",
            "The change you made",
            "The test that shows it is fixed"
          ],
          decoys: ["The app's icon color"],
          why: "A bug log shows the cause, the fix, and the proof it works."
        }
      ]
    },
    "14.9": {
      title: "Your Portfolio",
      problems: [
        {
          title: "Build the portfolio",
          story: "Put the steps of building a project portfolio, in order.",
          steps: [
            "Pick your best projects from this course",
            "Write what each project does and what you learned",
            "Add a photo or screenshot of each project",
            "Add the test results or the final version of each one"
          ],
          decoys: ["Include every file you ever made"],
          why: "A portfolio shows your best work with clear evidence, not everything you made."
        },
        {
          title: "Explain one project",
          story: "Put the steps of explaining a project in a portfolio entry, in order.",
          steps: [
            "State the problem the project solves",
            "Describe the sensors, the decisions, and the outputs",
            "Describe the testing and one bug you fixed",
            "State what you would improve next"
          ],
          decoys: [],
          why: "A strong entry states the problem, the design, the testing, and the next step."
        },
        {
          title: "Organize the evidence",
          story: "Put the steps of organizing a portfolio for a reviewer, in order.",
          steps: [
            "Put the most recent or best project first",
            "Group the projects by unit or skill",
            "Make each project easy to open",
            "Check every link works"
          ],
          decoys: [],
          why: "A reviewer should find your best work quickly and be able to open every link."
        },
        {
          title: "Review your portfolio",
          story: "Put the steps of reviewing a finished portfolio, in order.",
          steps: [
            "Read each entry aloud",
            "Check that each claim has evidence",
            "Remove any entry without evidence",
            "Save and share the final version"
          ],
          decoys: ["Add a fun quote from a movie"],
          why: "Every claim should be backed by evidence, and a review removes anything that is not."
        }
      ]
    },
    "14.10": {
      title: "Student Organizations and Career Pathways",
      problems: [
        {
          title: "Join an organization",
          story: "Put the steps of joining a career student organization, in order.",
          steps: [
            "Find the organization that fits your interest, such as FBLA, TSA, or SkillsUSA",
            "Ask your teacher about the next meeting or the deadline to join",
            "Complete the membership steps",
            "Take part in one activity this year"
          ],
          decoys: ["Wait until you graduate to join"],
          why: "Student organizations build leadership and career skills, and they work best when you take part early."
        },
        {
          title: "Competition steps",
          story: "Put the steps of preparing for a career competition, in order.",
          steps: [
            "Read the competition rules and the topic",
            "Choose a project or a skill to show",
            "Practice the presentation or the demo",
            "Present and then review what you learned"
          ],
          decoys: [],
          why: "Competitions reward preparation: know the rules, practice, present, and reflect."
        },
        {
          title: "Map a pathway",
          story: "Put the steps of mapping a career pathway, in order.",
          steps: [
            "Choose a career in embedded systems",
            "List the courses and certifications it requires",
            "Find the schools or programs that offer them",
            "Write the first step you will take next year"
          ],
          decoys: [],
          why: "A pathway turns a career goal into courses, programs, and a first step."
        },
        {
          title: "Network the right way",
          story: "Put the steps of making a professional connection, in order.",
          steps: [
            "Identify a person who works in the field",
            "Send a short, polite message that explains why you are writing",
            "Ask one specific question",
            "Thank the person and follow up later"
          ],
          decoys: ["Send the same message to a hundred people"],
          why: "Targeted, polite, and specific messages get responses. Mass messages do not."
        }
      ]
    },
    "14.11": {
      title: "Final Presentation and Portfolio Review",
      problems: [
        {
          title: "Presentation order",
          story: "Put the parts of a final project presentation in order.",
          steps: [
            "The problem your project solves",
            "The system you built, with its sensors and outputs",
            "A live demo or a short video",
            "What you tested, what you fixed, and what you would improve"
          ],
          decoys: ["A slide with only the school logo"],
          why: "A clear presentation moves from the problem, to the system, to the demo, to the results."
        },
        {
          title: "Answer a question",
          story: "Put the steps of answering a question from a reviewer, in order.",
          steps: [
            "Listen to the whole question",
            "Repeat the question in your own words",
            "Answer with one clear point and one example",
            "Say so if you do not know, and offer to find out"
          ],
          decoys: [],
          why: "A clear answer repeats the question, gives one point with evidence, and is honest about unknowns."
        },
        {
          title: "Portfolio review",
          story: "Put the steps of a portfolio review in order.",
          steps: [
            "The reviewer opens the portfolio",
            "The reviewer reads the best project entry",
            "The reviewer asks about the testing and the bug fix",
            "The reviewer gives feedback you can act on"
          ],
          decoys: [],
          why: "A review checks the evidence and the testing, and it ends with feedback you can use."
        },
        {
          title: "After the presentation",
          story: "Put the steps you take after your final presentation, in order.",
          steps: [
            "Write down the feedback you received",
            "Pick one improvement to make",
            "Update your portfolio with the improvement",
            "Save the final version for your next application"
          ],
          decoys: ["Delete the project to start fresh"],
          why: "Feedback becomes improvement, and improvement goes into the portfolio for your next application."
        }
      ]
    }
  }
};
