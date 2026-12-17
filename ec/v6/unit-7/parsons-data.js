/* Unit 7 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "7",
  title: "Unit 7: Home and Consumer Electronics",
  lessons: {
    "7.1": {
      title: "The Smart Home",
      problems: [
        {
          title: "Motion lights the hall",
          story: "Put the steps of a smart hall light turning on when someone walks in, in order.",
          steps: [
            "The motion sensor detects movement",
            "The hub receives the event over the home network",
            "The hub's rule checks the time of day",
            "The hub tells the light to turn on"
          ],
          decoys: ["The light changes to a new color of paint"],
          why: "A smart home is sensors, a hub that applies rules, and devices that act on the rules."
        },
        {
          title: "Who decides?",
          story: "Put these parts of a smart home rule in order, from the input to the output.",
          steps: [
            "Input: a door sensor reports the door is open",
            "Rule: if the door is open after 10 pm, send an alert",
            "Output: the phone gets a notification"
          ],
          decoys: [],
          why: "Every rule has an input, a condition, and an output."
        },
        {
          title: "Cloud or local?",
          story: "Put the steps of a rule running locally, in order.",
          steps: [
            "The sensor sends the event to the hub",
            "The hub checks the rule on the home network",
            "The hub sends the command to the light",
            "The light turns on even if the internet is down"
          ],
          decoys: [],
          why: "A local rule keeps working without the internet, because the hub is inside the home."
        },
        {
          title: "Set up a scene",
          story: "Put the steps of creating a Good Night scene in order.",
          steps: [
            "Name the scene Good Night",
            "Choose the devices in the scene",
            "Set each device to its state for the scene",
            "Test the scene and save it"
          ],
          decoys: ["Name the scene with a photo of a cat"],
          why: "A scene is a named set of device states, tested before it is saved."
        }
      ]
    },
    "7.2": {
      title: "Appliances as State Machines",
      problems: [
        {
          title: "Washer states",
          story: "Put the states of a washing machine in order, from the start of a cycle to the end.",
          steps: [
            "Idle: waiting for a start",
            "Filling: the water valve is open",
            "Washing: the drum turns",
            "Draining: the pump runs",
            "Done: the door unlocks"
          ],
          decoys: [],
          why: "A washer moves through a fixed set of states, and each state sets the outputs."
        },
        {
          title: "What causes a change",
          story: "Put the steps of a state change caused by a timer, in order.",
          steps: [
            "The machine is in the washing state",
            "The timer reaches the end of the wash time",
            "The machine moves to the draining state",
            "The pump turns on"
          ],
          decoys: [],
          why: "Each transition has a trigger. Here the trigger is the timer."
        },
        {
          title: "Handle a door open",
          story: "Put the steps of a washer that is opened during a wash, in order.",
          steps: [
            "The door sensor reports the door is open during washing",
            "The machine moves to a paused state",
            "The drum stops",
            "The machine resumes only after the door is closed and start is pressed"
          ],
          decoys: [],
          why: "Safety transitions stop the machine before the user can get hurt."
        },
        {
          title: "Draw the machine",
          story: "Put the steps of drawing a state diagram for a toaster, in order.",
          steps: [
            "List the states: idle, heating, done",
            "Draw each state as a box",
            "Draw an arrow for each trigger, such as the lever press or the timer",
            "Label each arrow with its trigger"
          ],
          decoys: ["Add a picture of bread"],
          why: "A state diagram shows states as boxes and triggers as labeled arrows."
        }
      ]
    },
    "7.3": {
      title: "Voice Assistants and the Microphone",
      problems: [
        {
          title: "Wake word",
          story: "Put the steps of a voice assistant responding to its wake word, in order.",
          steps: [
            "The microphone hears sound",
            "A small model on the device checks for the wake word",
            "The device starts recording the request",
            "The recording is sent to a server for the full answer"
          ],
          decoys: ["The speaker plays a song before the wake word"],
          why: "The device listens locally for the wake word. The full request is often processed on a server."
        },
        {
          title: "Where the audio goes",
          story: "Put the steps of an audio request traveling from the room to the company's server, in order.",
          steps: [
            "The request is captured by the microphone",
            "The device encrypts the recording",
            "The recording is sent over the internet",
            "The server stores or processes the recording"
          ],
          decoys: [],
          why: "Audio leaves the home after capture, which is why privacy settings matter."
        },
        {
          title: "Case file: a 2015 murder trial",
          story: "Put the steps of how police sought data from a smart speaker in a 2015 Arkansas murder case, in order.",
          steps: [
            "Police asked the company for the recordings from the home",
            "The company said it would provide data only with a valid request",
            "A court was asked to decide what data could be shared",
            "The case shows that home devices can hold evidence"
          ],
          decoys: [],
          why: "Smart devices can store records. Courts decide what data is shared, and the company's policies shape what exists."
        },
        {
          title: "Turn off the listening",
          story: "Put the steps of checking a device's microphone privacy settings, in order.",
          steps: [
            "Open the device's privacy settings",
            "Find the microphone and recording options",
            "Turn off the options you do not need",
            "Check the history and delete recordings you do not want stored"
          ],
          decoys: [],
          why: "Review each setting and turn off what the device does not need to work."
        }
      ]
    },
    "7.4": {
      title: "Wearables and the Data They Keep",
      problems: [
        {
          title: "From heartbeat to step count",
          story: "Put the steps of a fitness tracker turning a heartbeat into a count, in order.",
          steps: [
            "The optical sensor shines light into the skin",
            "Blood flow changes reflect the light differently with each heartbeat",
            "The device counts the peaks in the reflected light",
            "The device estimates heart rate from the count"
          ],
          decoys: ["The wristband changes its shape"],
          why: "A wearable senses a physical signal, then turns the signal into a number with an algorithm."
        },
        {
          title: "Where the data goes",
          story: "Put the steps of a wearable's data moving to the company, in order.",
          steps: [
            "The device stores readings in memory",
            "The phone app syncs the readings over Bluetooth",
            "The app uploads the readings to the company's cloud",
            "The company keeps the data according to its policy"
          ],
          decoys: [],
          why: "Wearable data often leaves the phone and is stored by the company, under its privacy policy."
        },
        {
          title: "Case file: a 2015 Connecticut trial",
          story: "Put the steps of how a fitness tracker's data became part of a 2015 Connecticut case, in order.",
          steps: [
            "The data from a fitness tracker's account was requested",
            "The company was asked to provide the records",
            "The records were examined as evidence",
            "The case showed that wearable records can be evidence"
          ],
          decoys: [],
          why: "Wearable records can be requested like any other records. The data is only as clear as the device's accuracy."
        },
        {
          title: "Check the accuracy",
          story: "Put the steps of checking a wearable's step count against a known count, in order.",
          steps: [
            "Walk a known distance, such as 50 steps",
            "Read the step count from the device",
            "Compare the two numbers",
            "Write down the error and what it means for the data"
          ],
          decoys: [],
          why: "Test a device against a known value before you trust its numbers."
        }
      ]
    },
    "7.5": {
      title: "Unit Check: Smart Home Privacy Audit",
      problems: [
        {
          title: "Audit plan",
          story: "Put the steps of planning a privacy audit of a smart home, in order.",
          steps: [
            "List every device that collects data",
            "For each device, write what it collects",
            "For each device, check where the data goes",
            "Decide which settings to change"
          ],
          decoys: ["Choose a new wallpaper for the app"],
          why: "An audit starts with an inventory, then the data, then the destination, then the fixes."
        },
        {
          title: "Rank the risk",
          story: "Put these data types in order, from the least sensitive to the most sensitive.",
          steps: [
            "The temperature of a room",
            "The number of steps you took today",
            "Recordings of conversations in your home"
          ],
          decoys: [],
          why: "Sensitivity depends on what the data reveals about people. Recordings reveal the most."
        },
        {
          title: "Fix one setting",
          story: "Put the steps of making one privacy change safely, in order.",
          steps: [
            "Write down the current setting",
            "Turn off the setting you do not need",
            "Use the device for a day to check it still works",
            "Record the change in your audit"
          ],
          decoys: [],
          why: "Change one setting, check the device still works, then record it."
        },
        {
          title: "Write the report",
          story: "Put the parts of a privacy audit report in order.",
          steps: [
            "The devices audited",
            "The data each device collects and where it goes",
            "The risks you found, ranked",
            "The changes you made and what is left"
          ],
          decoys: ["A list of your favorite shows"],
          why: "A useful audit report states the devices, the data, the risks, and the changes."
        }
      ]
    }
  }
};
