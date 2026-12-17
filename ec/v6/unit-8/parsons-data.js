/* Unit 8 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "8",
  title: "Unit 8: On the Road and at the Intersection",
  lessons: {
    "8.1": {
      title: "Inside a Car: Control Units",
      problems: [
        {
          title: "Press the brake",
          story: "Put the steps of the brake pedal slowing the car, in order.",
          steps: [
            "The driver presses the brake pedal",
            "A sensor reports the pedal position to a control unit",
            "The brake control unit decides how hard to brake",
            "The brake actuator presses the pads against the rotors"
          ],
          decoys: ["The radio gets louder"],
          why: "Sensors report, control units decide, and actuators act. The brake is one more sense-decide-act loop."
        },
        {
          title: "Many control units",
          story: "Put the steps of a car's engine control unit getting its input, in order.",
          steps: [
            "The throttle position sensor reports the pedal",
            "The engine control unit reads air flow and engine speed",
            "The engine control unit calculates fuel and spark timing",
            "The injectors and spark plugs act on those settings"
          ],
          decoys: [],
          why: "A modern car has many small computers, each handling one system, with sensors feeding each one."
        },
        {
          title: "Why a car has many units",
          story: "Put the steps of why one car has dozens of control units, in order.",
          steps: [
            "Each system needs fast, local decisions",
            "Each unit is built for one job",
            "The units share data over the car's network",
            "The system is cheaper and easier to maintain than one huge computer"
          ],
          decoys: [],
          why: "Splitting the work into units keeps each control unit simple, fast, and reliable."
        },
        {
          title: "Power on a car computer",
          story: "Put the steps of a control unit starting up when the ignition turns on, in order.",
          steps: [
            "The ignition signal wakes the control unit",
            "The unit runs a self-check",
            "The unit reads its sensors",
            "The unit begins its control loop"
          ],
          decoys: ["The unit plays the startup chime"],
          why: "A control unit checks itself before it begins to control anything."
        }
      ]
    },
    "8.2": {
      title: "The Car's Network: CAN Bus",
      problems: [
        {
          title: "A message on the CAN bus",
          story: "Put the steps of one unit sending a message on the CAN bus, in order.",
          steps: [
            "The sending unit has a message to share, such as the wheel speed",
            "The unit places an identifier and the data on the bus",
            "Every unit on the bus hears the message",
            "Each unit decides whether the identifier matters to it"
          ],
          decoys: [],
          why: "CAN is a shared bus. Every unit hears every message and filters the ones it needs."
        },
        {
          title: "Priority on the bus",
          story: "Put the steps of two units starting to send at the same time on the CAN bus, in order.",
          steps: [
            "Both units start sending their identifiers",
            "The bus resolves the conflict bit by bit",
            "The message with the lower identifier wins",
            "The losing unit waits and tries again"
          ],
          decoys: ["The losing unit sends a louder message"],
          why: "CAN uses identifiers as priorities. Important messages get a lower identifier and win the bus."
        },
        {
          title: "Why the bus is shared",
          story: "Put the steps of why a shared bus is cheaper than separate wires, in order.",
          steps: [
            "Connecting each unit to every other unit needs many wires",
            "One shared pair of wires can carry messages for all units",
            "Fewer wires cost less and weigh less",
            "The units use the same protocol to understand each other"
          ],
          decoys: [],
          why: "A shared bus reduces wiring. The shared protocol makes it work for every unit."
        },
        {
          title: "Find a bad message",
          story: "Put the steps of spotting an unexpected message on the bus, in order.",
          steps: [
            "Log the identifiers and data over time",
            "Compare the log to the normal pattern",
            "Find a message that appears at an unusual time or rate",
            "Trace which unit sent it"
          ],
          decoys: ["Read the car's owner manual for the color of the bus"],
          why: "Logs show what normal looks like, which makes an unusual message easier to spot."
        }
      ]
    },
    "8.3": {
      title: "Traffic Lights as State Machines",
      problems: [
        {
          title: "A simple light cycle",
          story: "Put the states of a basic traffic light in order.",
          steps: [
            "Green for the main road",
            "Yellow as a warning",
            "Red for the main road",
            "Back to green"
          ],
          decoys: [],
          why: "A traffic light is a state machine that cycles through states with timed transitions."
        },
        {
          title: "Sensor-triggered change",
          story: "Put the steps of a side street's car sensor changing the light, in order.",
          steps: [
            "The side street sensor detects a car waiting",
            "The controller checks that the main road has had its minimum green time",
            "The controller moves the main road to yellow",
            "The controller moves the side street to green"
          ],
          decoys: [],
          why: "The controller checks a safety rule, such as minimum green time, before it changes state."
        },
        {
          title: "Safety first",
          story: "Put the steps of making sure two directions are never green at once, in order.",
          steps: [
            "Each direction has a state",
            "Only one direction can be green at a time",
            "A transition must pass through yellow and red",
            "The controller checks the state before it changes any light"
          ],
          decoys: ["Make both directions green during rush hour"],
          why: "The state machine's rules prevent unsafe combinations, such as two greens."
        },
        {
          title: "Draw the transitions",
          story: "Put the steps of drawing the state diagram for a two-direction intersection, in order.",
          steps: [
            "List the states: main green, main yellow, side green, side yellow",
            "Draw each state as a box",
            "Draw an arrow for each change, with its trigger, such as a timer or a sensor",
            "Check that no state allows two greens"
          ],
          decoys: [],
          why: "Drawing the states and transitions makes it easy to check for unsafe combinations."
        }
      ]
    },
    "8.4": {
      title: "Sensors for Driving",
      problems: [
        {
          title: "Radar detects a car ahead",
          story: "Put the steps of an adaptive cruise control radar keeping a safe distance, in order.",
          steps: [
            "The radar sends radio waves forward",
            "The waves reflect off the car ahead and return",
            "The system measures the distance and speed from the return",
            "The system adjusts the speed to keep the set distance"
          ],
          decoys: ["The system sings the song from the radio"],
          why: "Radar uses reflected waves to measure distance and speed."
        },
        {
          title: "Camera and lane lines",
          story: "Put the steps of a lane-keeping camera responding to a drift, in order.",
          steps: [
            "The camera captures the road ahead",
            "The software finds the lane lines in the image",
            "The software sees the car drifting toward a line",
            "The system gives a warning or a small steering correction"
          ],
          decoys: [],
          why: "Cameras turn images into lane positions, and the controller acts on the drift."
        },
        {
          title: "Sensor fusion",
          story: "Put the steps of combining radar and camera data, in order.",
          steps: [
            "The radar reports a distance",
            "The camera reports what the object looks like",
            "The system combines both reports",
            "The system trusts the combined result more than either one alone"
          ],
          decoys: [],
          why: "Combining sensors covers the weaknesses of each one."
        },
        {
          title: "Bad weather",
          story: "Put the steps of a sensor being fooled by heavy rain, in order.",
          steps: [
            "Heavy rain scatters the camera's view",
            "The software's confidence in the lane lines drops",
            "The system warns the driver and hands control back",
            "The driver takes over"
          ],
          decoys: [],
          why: "A good system knows when its sensors are not confident and tells the driver."
        }
      ]
    },
    "8.5": {
      title: "Case File: Hacking a Moving Car",
      problems: [
        {
          title: "How the 2015 attack worked",
          story: "Put the steps of the 2015 Jeep attack described in the case file, in order, at a general level.",
          steps: [
            "Researchers found a weakness in the car's connected entertainment system",
            "They used that weakness to reach the car's network",
            "They sent commands that affected the car while it was being driven",
            "The manufacturer recalled about 1.4 million vehicles to fix the weakness"
          ],
          decoys: ["The car was recalled for a new paint color"],
          why: "The weakness was in a connected system. Once that system was reached, the attack could affect driving controls."
        },
        {
          title: "Connected systems widen the attack surface",
          story: "Put the steps of how each connection adds risk to a car, in order.",
          steps: [
            "Each connection is a way into the car",
            "An unpatched connection can be used to reach other systems",
            "The fix is to protect the connection and separate the critical systems"
          ],
          decoys: [],
          why: "Every outside connection is a possible entry point, so designers limit what each connection can reach."
        },
        {
          title: "Respond as an engineer",
          story: "Put the steps of an engineer's response to a reported car vulnerability, in order.",
          steps: [
            "Confirm the problem and its scope",
            "Find which systems the problem can reach",
            "Build and test a fix",
            "Send the fix to every affected car"
          ],
          decoys: ["Post the problem on social media first"],
          why: "Confirm, scope, fix, and deploy is the standard response, and the public is told once a fix exists."
        },
        {
          title: "Your own car's connections",
          story: "Put the steps of checking a modern car's connections, in order.",
          steps: [
            "List the connections the car has, such as Bluetooth, cellular, and a diagnostic port",
            "Check which connection can reach driving systems",
            "Check that software updates are installed",
            "Turn off the connections you do not use"
          ],
          decoys: [],
          why: "Knowing the connections and keeping software updated reduces the risk."
        }
      ]
    },
    "8.6": {
      title: "Unit Check: Intersection Controller Plan",
      problems: [
        {
          title: "Plan the controller",
          story: "Put the steps of planning an intersection controller in order.",
          steps: [
            "List the sensors at the intersection",
            "Define the states, including the safety states",
            "Write the rules that move between states",
            "Decide the minimum and maximum time for each green"
          ],
          decoys: ["Choose the color of the traffic signs"],
          why: "Plan the inputs and states first. The rules and timing follow from them."
        },
        {
          title: "Transition rules",
          story: "Put the lines of an intersection controller's decision code in order.",
          steps: [
            "if state == 'main_green' and side_car_waiting and main_min_time_done:",
            "    state = 'main_yellow'",
            "elif state == 'main_yellow' and yellow_done:",
            "    state = 'side_green'"
          ],
          decoys: [],
          why: "Each branch checks the state and the safety condition before it moves to the next state."
        },
        {
          title: "Test the controller",
          story: "Put the steps of testing an intersection controller, in order.",
          steps: [
            "Test the normal cycle with no cars",
            "Test a car arriving on the side street",
            "Test a car arriving during the minimum green time",
            "Test that no two directions are ever green"
          ],
          decoys: [],
          why: "Test the normal cycle, then the sensor cases, then the safety rule."
        },
        {
          title: "Report the design",
          story: "Put the parts of an intersection design report in order.",
          steps: [
            "The state diagram",
            "The sensors and their roles",
            "The test results",
            "The safety rules and any limits"
          ],
          decoys: ["A list of nearby restaurants"],
          why: "A design report shows the design, the inputs, the tests, and the safety rules."
        }
      ]
    }
  }
};
