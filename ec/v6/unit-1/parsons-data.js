/* Unit 1 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "1",
  title: "Unit 1: What Embedded Systems Are",
  lessons: {
    "1.1": {
      title: "What Makes a Computer Embedded?",
      problems: [
        {
          title: "A thermostat's loop",
          story: "Put the steps of a smart thermostat keeping a room at 20 degrees in order.",
          steps: [
            "The sensor reads the room temperature",
            "The microcontroller compares the reading to the set temperature",
            "The microcontroller turns the heater on or off",
            "The room warms or cools, and the sensor reads again"
          ],
          decoys: ["The owner posts a photo of the room online"],
          why: "A thermostat is embedded. It senses, decides, and acts in a loop, with no keyboard or screen needed to run."
        },
        {
          title: "Power on to first action",
          story: "Put the steps of a microcontroller board starting up in order.",
          steps: [
            "Power is connected to the board",
            "The stored program starts running",
            "setup() runs once to set up the pins",
            "loop() runs again and again until the power is removed"
          ],
          decoys: [],
          why: "Setup runs once at the start. The loop repeats for as long as the device has power."
        },
        {
          title: "Define an embedded system",
          story: "Put the parts of the definition of an embedded system in order.",
          steps: [
            "An embedded system is a computer",
            "built into a larger device",
            "to control one specific task"
          ],
          decoys: ["that people use for many different jobs"],
          why: "An embedded computer is built into a bigger product, and it does one job for that product. A laptop does many jobs, so it is not embedded."
        },
        {
          title: "A smart lock unlocks",
          story: "Put the steps of a keypad smart lock unlocking in order.",
          steps: [
            "The user types a code on the keypad",
            "The keypad sends the code to the microcontroller",
            "The microcontroller checks the code against its saved list",
            "If the code matches, the microcontroller turns the lock motor"
          ],
          decoys: ["The lock sends a text to the user's old phone number"],
          why: "The lock senses the code, decides if it is correct, and then acts by turning the motor. Each step depends on the one before it."
        }
      ]
    },
    "1.2": {
      title: "Sense, Decide, Act",
      problems: [
        {
          title: "A smart night light",
          story: "Put the sense, decide, and act steps of a night light in order.",
          steps: [
            "Sense: the light sensor reads how bright the room is",
            "Decide: the code checks if the reading is below the dark level",
            "Act: the code turns the LED on",
            "Repeat: go back and read the sensor again"
          ],
          decoys: [],
          why: "Every embedded system runs this loop. The decision in the middle is what makes it smart."
        },
        {
          title: "A motion alarm",
          story: "Put the steps of a home motion alarm in order.",
          steps: [
            "Sense: the motion sensor reports movement",
            "Decide: the code checks whether the alarm is armed",
            "Act: the code sounds the buzzer",
            "Repeat: keep reading the motion sensor"
          ],
          decoys: ["Act: the code orders a pizza"],
          why: "The alarm only sounds when the sensor reports movement and the system is armed. The decision protects against false alarms."
        },
        {
          title: "A plant watering system",
          story: "Put the sense, decide, and act steps of an automatic plant waterer in order.",
          steps: [
            "Sense: the soil moisture sensor reads how wet the soil is",
            "Decide: the code checks if the soil is dry",
            "Act: the code runs the pump for two seconds",
            "Repeat: wait, then read the sensor again"
          ],
          decoys: ["Decide: the code checks what color the pot is"],
          why: "The soil reading is the input. Whether the soil is dry is the decision. The pump is the output."
        },
        {
          title: "Read the loop in code",
          story: "Put the lines of this night light program in order. Keep the indentation.",
          steps: [
            "while True:",
            "    level = light.read()",
            "    if level < 300:",
            "        led.on()",
            "    else:",
            "        led.off()"
          ],
          decoys: [],
          why: "The loop starts with while True. It reads the sensor, decides with an if, and acts by turning the LED on or off."
        }
      ]
    },
    "1.3": {
      title: "The Hardware Family",
      problems: [
        {
          title: "From a button to a light",
          story: "Put the path of a button press through the system in order.",
          steps: [
            "The user presses the button",
            "The input pin reads the button as HIGH or LOW",
            "The program decides what to do",
            "The output pin turns on",
            "The LED lights up"
          ],
          decoys: [],
          why: "The button is the input. The program is the decision. The LED is the output."
        },
        {
          title: "Sensor to actuator",
          story: "Put the parts of a temperature-controlled fan in order, from the sensor to the fan.",
          steps: [
            "The sensor turns temperature into a voltage",
            "The ADC turns the voltage into a number",
            "The microcontroller decides what the number means",
            "The actuator, a fan motor, does the work"
          ],
          decoys: [],
          why: "A sensor measures, an ADC converts, a microcontroller decides, and an actuator acts."
        },
        {
          title: "From simplest to most capable",
          story: "Put these three kinds of computing hardware in order, from the simplest to the most capable.",
          steps: [
            "A microcontroller: one chip with a processor, memory, and pins",
            "A single-board computer: a small board that runs a full operating system",
            "A laptop: a full computer with a large screen and many programs"
          ],
          decoys: [],
          why: "A microcontroller runs one program. A single-board computer runs an operating system. A laptop runs many programs at once."
        },
        {
          title: "Which chip is this?",
          story: "Put the questions for picking a board for a project in order, from the first question to the last.",
          steps: [
            "What is the one job the device must do?",
            "Does it need to sense or control pins directly?",
            "Does it need an operating system or a lot of memory?",
            "Pick the simplest board that can do the job"
          ],
          decoys: ["Is the board's case a nice color?"],
          why: "Start with the job, then choose the simplest hardware that can do it. Bigger hardware costs more power and money."
        }
      ]
    },
    "1.4": {
      title: "A System Tour",
      problems: [
        {
          title: "Sensor to the phone",
          story: "Put the path of a temperature reading in a smart thermostat, from the sensor to the phone app, in order.",
          steps: [
            "The temperature sensor measures the air",
            "The microcontroller reads the value through an ADC",
            "The Wi-Fi module sends the reading to a server",
            "The phone app shows the temperature"
          ],
          decoys: ["The owner repaints the walls"],
          why: "Data moves from the sensor, through the controller, over the network, and to the person who uses it."
        },
        {
          title: "A doorbell camera clip",
          story: "Put the steps of a doorbell camera sending a motion clip in order.",
          steps: [
            "The camera captures a frame",
            "The processor checks the frame for motion",
            "The device uploads the clip over Wi-Fi",
            "The owner gets a notification on the phone"
          ],
          decoys: [],
          why: "The camera is the sensor. The processor decides if the frame matters. The Wi-Fi upload and the notification are the actions."
        },
        {
          title: "Layers of one product",
          story: "Put the layers of a smart speaker from the top to the bottom, the way a user would see them.",
          steps: [
            "The app the user talks to",
            "The operating system or firmware that runs the device",
            "The hardware: the chip, the microphone, and the speaker"
          ],
          decoys: [],
          why: "The user sees the app. Firmware runs between the app and the hardware, and the hardware does the physical work."
        },
        {
          title: "Find the weak link",
          story: "Put the steps for finding which part of a system failed, from the first step to the last.",
          steps: [
            "Find the step where the data stops moving",
            "Check that part's power and connections",
            "Test that part by itself",
            "Fix or replace that part"
          ],
          decoys: ["Ask a friend which phone they bought"],
          why: "Follow the data from the start. The first place it stops is the most likely problem."
        }
      ]
    },
    "1.5": {
      title: "Unit Check and Glossary",
      problems: [
        {
          title: "A device that will not turn on",
          story: "Put the troubleshooting steps for a device that will not turn on in order.",
          steps: [
            "Check the power supply and its plug",
            "Check the wires and connections",
            "Check that the right code is on the board",
            "Test the sensor or output alone with a simple program",
            "Change one thing at a time and test again"
          ],
          decoys: ["Replace the whole device right away"],
          why: "Check the simple things first, and change one thing at a time so you know what fixed it."
        },
        {
          title: "Sense, decide, act, repeat",
          story: "Put the four parts of an embedded system loop in order.",
          steps: [
            "Sense",
            "Decide",
            "Act",
            "Repeat"
          ],
          decoys: [],
          why: "The loop starts by sensing, decides on the reading, acts on the decision, and repeats."
        },
        {
          title: "Trace an error back",
          story: "Put the steps for tracing a wrong reading back to its source in order, from the screen to the sensor.",
          steps: [
            "Look at the number shown on the screen",
            "Check the code that prints or sends that number",
            "Check the value the ADC returned",
            "Check the sensor and its wiring"
          ],
          decoys: [],
          why: "Move back one step at a time, from the output to the input, until you find the place the number went wrong."
        },
        {
          title: "Which part is the input?",
          story: "Put these parts of a simple alarm in order, from the input to the output.",
          steps: [
            "Door sensor (input)",
            "Microcontroller (decides)",
            "Buzzer (output)"
          ],
          decoys: ["Power cord (not part of the signal path)"],
          why: "The door sensor senses the door. The microcontroller decides. The buzzer makes the sound."
        }
      ]
    }
  }
};
