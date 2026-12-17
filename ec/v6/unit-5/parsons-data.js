/* Unit 5 Parsons puzzles (MicroPython in Wokwi). Edit the lines here, then reload. Keep the indentation in each piece. */
window.V6_PARSONS = {
  unit: "5",
  title: "Unit 5: Python II",
  lessons: {
    "5.1": {
      title: "Making Decisions",
      problems: [
        {
          title: "if, elif, else",
          story: "Put the lines that sort a reading into cold, warm, or hot, in order.",
          steps: [
            "if temp < 15:",
            "    state = 'cold'",
            "elif temp < 25:",
            "    state = 'warm'",
            "else:",
            "    state = 'hot'"
          ],
          decoys: ["    state = 'purple'"],
          why: "The conditions are checked from top to bottom, and only the first true branch runs."
        },
        {
          title: "Only one branch runs",
          story: "Put the steps of what the program does when the reading is 20, in order.",
          steps: [
            "Check temp < 15: it is false, so skip that branch",
            "Check temp < 25: it is true, so run that branch",
            "Set state to warm",
            "Skip the else branch"
          ],
          decoys: [],
          why: "Once a branch runs, the others in the same if chain are skipped."
        },
        {
          title: "A door alarm",
          story: "Put the lines of an alarm that sounds only when the door is open and the alarm is armed, in order.",
          steps: [
            "if door_open and armed:",
            "    buzzer.value(1)",
            "else:",
            "    buzzer.value(0)"
          ],
          decoys: [],
          why: "Both conditions must be true for the buzzer to sound. The and checks both."
        },
        {
          title: "Check the value first",
          story: "Put the lines that check a sensor reading is valid before using it, in order.",
          steps: [
            "reading = sensor.read_u16()",
            "if reading == 0:",
            "    print('sensor fault')",
            "else:",
            "    use(reading)"
          ],
          decoys: [],
          why: "A reading that is 0 may mean a broken wire. Checking first stops a bad value from making a decision."
        }
      ]
    },
    "5.2": {
      title: "Comparisons and Logic",
      problems: [
        {
          title: "Truth table",
          story: "Put the steps of working out a and-or expression for one input, in order.",
          steps: [
            "Write the value of a: True",
            "Write the value of b: False",
            "Work out a and b: False",
            "Work out a or b: True"
          ],
          decoys: ["Write the color of the table"],
          why: "and needs both sides true. or needs at least one side true."
        },
        {
          title: "Combine two sensors",
          story: "Put the lines that turn a fan on when it is hot and the room is occupied, in order.",
          steps: [
            "hot = temp > 28",
            "occupied = motion.value() == 1",
            "if hot and occupied:",
            "    fan.value(1)",
            "else:",
            "    fan.value(0)"
          ],
          decoys: [],
          why: "Each condition is worked out first, then the and combines them into one decision."
        },
        {
          title: "not flips the answer",
          story: "Put the steps of checking that a door is closed, in order.",
          steps: [
            "Read door.value(), which is 1 when open",
            "Use not on the result",
            "The answer is True only when the door is closed"
          ],
          decoys: [],
          why: "not turns True into False and False into True."
        },
        {
          title: "Between two limits",
          story: "Put the line that checks a reading is between 10 and 20, in order from the simplest form to the clearest.",
          steps: [
            "if 10 <= reading <= 20:",
            "    print('in range')"
          ],
          decoys: ["if reading > 10 or reading < 20:"],
          why: "Python allows chained comparisons. The or version is True for every reading, which is not a range check."
        }
      ]
    },
    "5.3": {
      title: "Functions",
      problems: [
        {
          title: "Define and call",
          story: "Put the lines of a function that converts a percent to a duty value, and a call to it, in order.",
          steps: [
            "def to_duty(percent):",
            "    return int(percent * 65535 / 100)",
            "duty = to_duty(50)"
          ],
          decoys: ["duty = percent"],
          why: "The function is defined before it is called. The call passes 50 in as percent and stores the returned value."
        },
        {
          title: "Parameter and return",
          story: "Put the steps of what happens when a function is called, in order.",
          steps: [
            "The caller passes a value into the function",
            "The value is bound to the parameter name",
            "The function body runs using that name",
            "return sends the result back to the caller"
          ],
          decoys: [],
          why: "A function receives a copy of the value through its parameter and sends a result back with return."
        },
        {
          title: "Reuse a function",
          story: "Put the lines that read two sensors with one function, in order.",
          steps: [
            "def read_percent(pin):",
            "    return pin.read_u16() * 100 // 65535",
            "a = read_percent(pot_a)",
            "b = read_percent(pot_b)"
          ],
          decoys: [],
          why: "One function works for any pin you pass in, so the same code reads both sensors."
        },
        {
          title: "Trace a function",
          story: "Put the steps of tracing this call, in order: result = add_one(4)",
          steps: [
            "Pass 4 into add_one as x",
            "Compute x + 1, which is 5",
            "return 5",
            "result becomes 5"
          ],
          decoys: [],
          why: "Tracing a call means following the value through the parameter, the body, and the return."
        }
      ]
    },
    "5.4": {
      title: "Lists, Tuples and Dictionaries",
      problems: [
        {
          title: "Average a list",
          story: "Put the lines that average a list of five readings, in order.",
          steps: [
            "readings = [12, 15, 14, 13, 16]",
            "total = sum(readings)",
            "average = total / len(readings)"
          ],
          decoys: ["average = readings / 5"],
          why: "sum adds the list, len counts it, and dividing gives the average. A list cannot be divided by a number."
        },
        {
          title: "Add to a list",
          story: "Put the lines that start an empty list and add three readings, in order.",
          steps: [
            "log = []",
            "log.append(12)",
            "log.append(15)",
            "log.append(14)"
          ],
          decoys: [],
          why: "append adds an item to the end of the list."
        },
        {
          title: "A dictionary of settings",
          story: "Put the lines that store and read a setting in a dictionary, in order.",
          steps: [
            "settings = {'threshold': 300}",
            "settings['threshold'] = 350",
            "limit = settings['threshold']"
          ],
          decoys: [],
          why: "A dictionary maps a name to a value. You change the value by assigning to the same key."
        },
        {
          title: "Tuples do not change",
          story: "Put the lines that try to change a tuple and then show what happens, in order.",
          steps: [
            "pin_pair = (14, 15)",
            "first = pin_pair[0]",
            "print(first)"
          ],
          decoys: ["pin_pair[0] = 16"],
          why: "A tuple is read-only. Reading an item is fine, but assigning to one raises an error."
        }
      ]
    },
    "5.5": {
      title: "State: Remembering Between Loops",
      problems: [
        {
          title: "A latch",
          story: "Put the steps of a latch that stays on after a single trigger, in order.",
          steps: [
            "Start with alarm_on set to False",
            "When the sensor triggers, set alarm_on to True",
            "Each loop, keep the buzzer on while alarm_on is True",
            "Set alarm_on back to False only when the reset button is pressed"
          ],
          decoys: ["Turn the buzzer off after one loop"],
          why: "The variable remembers the alarm between loops, so the buzzer stays on until the reset."
        },
        {
          title: "Count between loops",
          story: "Put the lines that count how many times a button was pressed across loops, in order.",
          steps: [
            "presses = 0",
            "was_down = False",
            "while True:",
            "    down = button.value() == 0",
            "    if down and not was_down:",
            "        presses = presses + 1",
            "    was_down = down"
          ],
          decoys: [],
          why: "presses and was_down live outside the loop, so their values carry over from one pass to the next."
        },
        {
          title: "Traffic light state",
          story: "Put the steps of a light that moves from green to yellow to red and back, in order.",
          steps: [
            "Start in the green state",
            "After the green time ends, move to yellow",
            "After the yellow time ends, move to red",
            "After the red time ends, move back to green"
          ],
          decoys: [],
          why: "A state machine moves from one state to the next, and the current state decides what the lights show."
        },
        {
          title: "Set the state, then act",
          story: "Put the lines of a state machine loop, in order.",
          steps: [
            "while True:",
            "    if state == 'green':",
            "        light.value(1)",
            "        state = 'yellow'",
            "    time.sleep(1)"
          ],
          decoys: [],
          why: "The branch for the current state runs, sets the output, and moves to the next state for the next loop."
        }
      ]
    },
    "5.6": {
      title: "Unit Check: Alarm Controller",
      problems: [
        {
          title: "Alarm plan",
          story: "Put the steps of planning an alarm controller in order.",
          steps: [
            "List the sensors and what each one reports",
            "Define the states: idle, armed, and alarm",
            "Write the rule that moves from each state to the next",
            "Decide what the buzzer does in each state"
          ],
          decoys: ["Choose the color of the box"],
          why: "Plan the inputs and states first. The transitions and outputs follow from them."
        },
        {
          title: "Alarm transitions",
          story: "Put the lines of the alarm's decision code in order.",
          steps: [
            "if state == 'armed' and door_open:",
            "    state = 'alarm'",
            "elif state == 'alarm' and reset_pressed:",
            "    state = 'idle'"
          ],
          decoys: [],
          why: "Each branch checks the current state and an input, then moves to the next state."
        },
        {
          title: "Test the alarm",
          story: "Put the steps of testing the alarm controller, in order.",
          steps: [
            "Arm the system and confirm the state changes to armed",
            "Open the door and confirm the state changes to alarm",
            "Press reset and confirm the state returns to idle",
            "Record each state change in your log"
          ],
          decoys: [],
          why: "Test each transition in order and record it, so one wrong transition is easy to find."
        },
        {
          title: "Fix a stuck alarm",
          story: "Put the steps of finding why an alarm never leaves the alarm state, in order.",
          steps: [
            "Print the state each loop",
            "Check the reset condition uses the same input and state name",
            "Check that the state is set to idle in the reset branch",
            "Test again after each fix"
          ],
          decoys: [],
          why: "A stuck state usually means a condition or a name does not match. Printing the state shows where the mismatch is."
        }
      ]
    }
  }
};
