"""Unit 5, lessons 5.5 and 5.6."""
from ec.dia import *
from ec.trace import auto_trace

FREEZER = "from machine import Pin, ADC\nfrom time import ticks_ms, ticks_diff, sleep_ms\n\ndoor = Pin(14, Pin.IN, Pin.PULL_UP)        # 1 = open. A broken wire also reads 1, so it fails safe\nreset = Pin(13, Pin.IN, Pin.PULL_UP)       # 0 = pressed\nprobe = ADC(Pin(26))\nled = Pin(15, Pin.OUT)\n\nWARN_TEMP, ALARM_TEMP = -15.0, -10.0       # degrees C\nWARN_DOOR_S, ALARM_DOOR_S = 10, 30         # seconds the door may stay open\n\ndef read_temp():\n    return -30 + probe.read_u16() * 40 / 65535\n\ndef seconds_open(opened_at):\n    if opened_at is None:\n        return 0\n    return ticks_diff(ticks_ms(), opened_at) / 1000\n\nstate = 'OK'\nopened_at = None\nwas_pressed = False\nlog = []\n\ndef change(new_state):\n    global state\n    state = new_state\n    log.append((ticks_ms() // 1000, new_state))\n    if len(log) > 5:\n        log.pop(0)                         # keep only the last five events\n    print('state ->', new_state)\n\nwhile True:\n    temp = read_temp()\n    is_open = door.value() == 1\n    if is_open and opened_at is None:\n        opened_at = ticks_ms()\n    elif not is_open:\n        opened_at = None\n    secs = seconds_open(opened_at)\n\n    pressed = reset.value() == 0\n    reset_press = pressed and not was_pressed\n    was_pressed = pressed\n\n    if state == 'OK':\n        if secs >= WARN_DOOR_S or temp > WARN_TEMP:\n            change('WARN')\n    elif state == 'WARN':\n        if secs >= ALARM_DOOR_S or temp > ALARM_TEMP:\n            change('ALARM')\n        elif secs < WARN_DOOR_S and temp <= WARN_TEMP:\n            change('OK')\n    elif state == 'ALARM':\n        if reset_press and not is_open and temp <= WARN_TEMP:\n            change('OK')\n    else:\n        change('ALARM')                    # an impossible state fails safe\n\n    if state == 'OK':\n        led.value(0)\n    elif state == 'WARN':\n        led.value((ticks_ms() // 250) % 2)    # blink at 2 Hz\n    else:\n        led.value(1)\n    sleep_ms(10)"

def _traffic():
    def box(x, name, sub, col):
        return rect(x, 62, 130, 64, col) + label(x + 65, 92, name, INK, 15, "middle", 700) + label(x + 65, 112, sub, SOFT, 11.5, "middle", 400)
    o = box(30, "GREEN", "5 seconds", OK) + box(255, "YELLOW", "2 seconds", AMB) + box(480, "RED", "5 seconds", RED)
    o += arrow(162, 94, 253, 94) + arrow(387, 94, 478, 94) + wire([(545, 128), (545, 162), (95, 162)], SOFT, 2) + arrow(95, 162, 95, 128)
    o += label(207, 86, "time up", INK, 11, "middle", 600) + label(432, 86, "time up", INK, 11, "middle", 600) + label(320, 182, "time up", INK, 11, "middle", 600)
    o += label(320, 24, "one state at a time; the only event is 'the time in this state is up'", INK, 12.5, "middle", 700)
    return panel(640, 200, "a traffic light as a state machine: green for 5 seconds, then yellow for 2, then red for 5, then green again", o)

def _freezer_states():
    def box(x, name, sub, col):
        return rect(x, 60, 130, 62, col) + label(x + 65, 90, name, INK, 15, "middle", 700) + label(x + 65, 110, sub, SOFT, 11, "middle", 400)
    o = box(30, "OK", "LED off", OK) + box(255, "WARN", "LED blinks", AMB) + box(480, "ALARM", "LED solid, latched", RED)
    o += arrow(162, 82, 253, 82) + label(207, 50, "open 10 s or warm", INK, 10.5, "middle", 600)
    o += arrow(253, 104, 162, 104) + label(207, 118, "clears itself", INK, 10.5, "middle", 600)
    o += arrow(387, 82, 478, 82) + label(432, 50, "open 30 s or hot", INK, 10.5, "middle", 600)
    o += wire([(545, 124), (545, 160), (95, 160)], SOFT, 2) + arrow(95, 160, 95, 124) + label(320, 178, "ONLY a reset press, with the door shut and the temperature back in range", INK, 11.5, "middle", 700)
    o += label(320, 22, "a latch: a warning can clear itself, but an alarm cannot", INK, 12.5, "middle", 700)
    return panel(640, 195, "a freezer monitor with states OK, WARN and ALARM; only a reset press clears an alarm", o)

TRAFFIC_CODE = "states = {'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}\nstate = 'GREEN'\nin_state = 0\nfor second in range(1, 8):\n    in_state = in_state + 1\n    if in_state >= states[state][0]:\n        state = states[state][1]\n        in_state = 0\n    print(second, state)"
TRAFFIC_NOTE = lambda ln, v, out: {0: "A transition table: for each state, how long it lasts and what comes next.", 1: "Start in GREEN.", 2: "No time spent in the state yet.", 3: "Simulate one second at a time.", 4: "One more second in the current state.", 5: "Has the state lasted long enough? states[state][0] is its duration.", 6: "Yes: look up the next state in the table.", 7: "Restart the timer for the new state.", 8: "Report the state at the end of this second."}.get(ln, "")

LESSON_55 = {
    "title": "State: Remembering Between Loops",
    "deck": "A device has to remember what it is doing. A light that is on stays on until something changes it, an alarm stays on until someone resets it, and a traffic light knows which colour comes next. That memory is called state, and designing it well is the most important skill in embedded software.",
    "sections": [
        {"h": "What state is", "b": [
            ["p", "A program with <b>no state</b> decides from the inputs right now, and nothing else: 'the light is on if the dial is above 50'. A program with <b>state</b> also remembers something, so the same input can give different results at different times: pressing a button turns a light on <i>or</i> off, depending on what it is doing now. In code, state is one or a few variables that survive from one pass of the loop to the next. The sense-decide-act loop of lesson 1.2 becomes <b>sense, update state, act on state</b>."],
            ["p", "A <b>state machine</b> is a device that is in exactly one of a fixed list of <b>states</b> at any moment, and moves between them along <b>transitions</b> when a condition or event occurs. This is how most embedded products are organized: a microwave (IDLE, COOKING, PAUSED, DONE), an elevator, a washing machine, a vending machine. Drawing the states and arrows before writing code is the best habit you can build, because the diagram shows every behavior and, just as important, every behavior that is missing."]
        ]},
        {"h": "A state machine in code: the traffic light", "b": [
            ["svg", _traffic()],
            ["p", "The simplest way to code a machine is a <b>transition table</b> in a dictionary: for each state, how long it lasts and which state comes next. The loop then needs only a few lines that never change, however many states you add. The trace simulates seven seconds with shorter times so you can follow every change."],
            ["trace", auto_trace(TRAFFIC_CODE, TRAFFIC_NOTE)],
            ["p", "<b>Worked example: timing.</b> With 5 s green, 2 s yellow and 5 s red, one full cycle is 5 + 2 + 5 = <b>12 s</b>. Green is on for 5 &divide; 12 = 41.7% of the time, yellow for 16.7% and red for 41.7%. To run it on the Pico without blocking, replace the one-second step with the clock from lesson 4.3: store <code>entered = ticks_ms()</code> when you enter a state and test <code>ticks_diff(ticks_ms(), entered) &gt;= duration * 1000</code>."],
            ["table", ["Current state", "Event", "Next state", "Action on entry"], [["GREEN", "5 s elapsed", "YELLOW", "yellow lamp on"], ["YELLOW", "2 s elapsed", "RED", "red lamp on"], ["RED", "5 s elapsed", "GREEN", "green lamp on"]]],
            ["predict", {"q": "A traffic light runs 6 s green, 2 s yellow and 6 s red. What fraction of the cycle is red?", "opts": ["36%", "43%", "50%"], "ans": 1, "why": "The cycle is 6 + 2 + 6 = 14 s, and 6 / 14 = 0.429, which is 43%."}]
        ]},
        {"h": "Toggle on press: edges and memory together", "b": [
            ["code", "py", "from machine import Pin\nfrom time import sleep_ms\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\n\nlamp_on = False        # the state\nlast = 1               # the previous button reading\n\nwhile True:\n    now = button.value()\n    if last == 1 and now == 0:      # the edge: a new press\n        lamp_on = not lamp_on       # update the state\n    last = now\n    led.value(1 if lamp_on else 0)  # the output follows the state\n    sleep_ms(10)"],
            ["p", "Two variables of memory do two different jobs: <code>last</code> remembers the button so that a <i>change</i> can be seen, and <code>lamp_on</code> remembers what the lamp is doing. <b>Worked example: what goes wrong without the edge.</b> A 150 ms press with a loop that runs every 10 ms is seen on 150 &divide; 10 = <b>15</b> passes. If each pass toggled the lamp, it would flip 15 times, and an odd number lands on the opposite state, so the result would depend on how long you happened to press. With the edge test, the toggle happens exactly once per press."],
            ["predict", {"q": "A toggle program without edge detection runs every 10 ms and a press lasts 80 ms. How many times does the lamp flip, and what is the final state compared with before the press?", "opts": ["Once, opposite", "8 times, the same as before", "80 times, the same as before"], "ans": 1, "why": "80 / 10 = 8 passes, so 8 flips. An even number of flips returns the lamp to where it started, so the press seems to do nothing."}]
        ]},
        {"h": "Latches: states that only an outside event can clear", "b": [
            ["p", "A <b>latch</b> is a state that, once set, stays set until a deliberate reset. Smoke alarms, fault indicators and safety trips are latches. The reason is practical: if a fault disappears a second later, a plain 'is the temperature too high?' test would switch the alarm off before anyone has noticed it. A latch makes sure the event cannot be missed:"],
            ["code", "py", "alarm = False\nwhile True:\n    if temp > LIMIT:\n        alarm = True            # set\n    if reset_pressed and temp <= LIMIT:\n        alarm = False           # reset: only on purpose, and only when it is safe\n    siren.value(1 if alarm else 0)"],
            ["p", "Notice that the reset has a <b>guard</b>: it works only when the condition is actually safe again. Otherwise a person pressing reset would silence an alarm that is still true, and a reset held down would defeat the latch."],
            ["predict", {"q": "An alarm is latched ON. The temperature falls back to normal. What should the alarm do?", "opts": ["Turn off immediately", "Stay on until someone presses reset", "Turn off after 1 second"], "ans": 1, "why": "That is what a latch means: the alarm stays set until a deliberate reset."}]
        ]},
        {"h": "Rules for state machines you can trust", "b": [
            ["table", ["Rule", "Why"], [
                ["Draw the diagram first, then code it", "The picture shows missing arrows and unreachable states before they become bugs"],
                ["One variable holds the state", "Two variables that both claim to describe the state can disagree"],
                ["Outputs are set from the state, in one place", "So an output can never be left on by a transition that was forgotten"],
                ["Always end the chain with an else", "A corrupted or unexpected state goes to the <i>safe</i> state instead of doing nothing"],
                ["Never block inside a state", "A sleep(5) inside a state means no input is read for five seconds"],
                ["Test every transition", "A table of S states and E events has at most S &times; E cells; test each one, including 'nothing happens'"]]],
            ["p", "The last rule is the discipline that separates reliable devices from fragile ones. A freezer monitor with 3 states and 4 events has at most 12 (state, event) cells to check. A table makes it easy to see which have been tested, and which were forgotten."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Draw the state diagram for a microwave with states IDLE, COOKING and PAUSED, and list every event that causes a transition."],
            ["hint", "2. Write a transition table (as a dictionary) for a traffic light that also has a 'PEDESTRIAN' state, and calculate the new cycle time if the pedestrian phase is 6 s."],
            ["hint", "3. Explain why an alarm latch needs a guard on its reset, with an example of what goes wrong without it."],
            ["hint", "4. A program toggles a lamp on each press but sometimes does not change at all, and sometimes seems to flip twice. List two causes and the fix for each."]
        ]}
    ]
}

# ---------------------------------------------------------------- 5.6
GLOSSARY = [
    ["Condition / Boolean", "An expression that is True or False, used by if and while."],
    ["Branch", "One of the paths an if/elif/else can take."],
    ["Boundary test", "Testing just below, exactly on, and just above each threshold."],
    ["Hysteresis", "Two thresholds with a dead band between them, so the output does not chatter."],
    ["Truth table", "A list of every combination of inputs with the required output; 2^n rows for n inputs."],
    ["Short-circuit", "Stopping the evaluation of and/or as soon as the answer is known."],
    ["De Morgan's laws", "not (a and b) = (not a) or (not b); not (a or b) = (not a) and (not b)."],
    ["Interlock", "A condition that must hold before a machine is allowed to run."],
    ["Fail-safe", "A design in which a fault leads to the safe state."],
    ["Function", "A named, reusable block of code, defined with def."],
    ["Parameter / argument", "The name inside a function for a value, and the value passed in a call."],
    ["Return value", "What a function hands back to its caller; None if it has no return."],
    ["Scope", "The part of a program where a name exists; names made inside a function are local."],
    ["assert", "A statement that raises an error if a condition is False; used for tests."],
    ["List / tuple / dictionary", "An ordered changeable sequence; an ordered fixed sequence; values stored under keys."],
    ["Ring buffer", "A fixed-size log in which the newest entry overwrites the oldest."],
    ["State", "The remembered condition of a device, held in variables between loops."],
    ["State machine", "A device in exactly one of a fixed set of states, moving by transitions."],
    ["Transition", "A change from one state to another, caused by an event or condition."],
    ["Latch", "A state that stays set until a deliberate reset."],
    ["Edge", "The moment a signal changes, used to react once per press."],
    ["Event log", "A bounded record of what happened and when, used for diagnosis."]
]

REVIEW_CARDS = [
    ["Problem 1. A rule says x &lt; 30 is COLD, x &lt; 70 is OK, otherwise HOT. List seven boundary tests and their results.", "0 &rarr; COLD, 29 &rarr; COLD, 30 &rarr; OK, 50 &rarr; OK, 69 &rarr; OK, 70 &rarr; HOT, 100 &rarr; HOT."],
    ["Problem 2. A safety rule has 4 inputs. How many rows are in its complete truth table, and why can you not test all of a 20-input rule by hand?", "2<sup>4</sup> = <b>16</b> rows. 2<sup>20</sup> = 1,048,576 rows, far too many to check by hand, so large logic is split into small, separately tested parts."],
    ["Problem 3. Find the median of [4, 9, 1, 7].", "Sorted: 1, 4, 7, 9. An even count, so average the middle two: (4 + 7) &divide; 2 = <b>5.5</b>."],
    ["Problem 4. A ring buffer of size 4 receives readings 1 to 9. What does it hold and where is the next write?", "Writes go to slots 0, 1, 2, 3, 0, 1, 2, 3, 0, so it holds <b>[9, 6, 7, 8]</b>. The next index is 9 % 4 = <b>1</b>."],
    ["Problem 5. One 16-bit reading each second for an hour is stored in an array('H'). How many bytes?", "3,600 readings &times; 2 bytes = <b>7,200 bytes</b>."],
    ["Problem 6. A traffic light is 6 s green, 2 s yellow, 6 s red. Cycle time and red fraction?", "Cycle = 14 s. Red = 6 &divide; 14 = <b>42.9%</b>."]
]

LESSON_56 = {
    "title": "Unit Check: Alarm Controller",
    "deck": "This unit ends with an alarm: sensors set the conditions, a state remembers the alarm, and a reset button clears it. This lesson works through the design and tests of a freezer monitor, so you can see the method before you apply it to your own alarm.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "The design: a freezer monitor", "b": [
            ["p", "A freezer's temperature and door are the two things that spoil food. The monitor watches both and escalates: a short warning that clears itself if the problem goes away, and a latched alarm that needs a person to acknowledge it. Study this design for its method. Your assignment builds a different alarm."],
            ["table", ["Design item", "Freezer monitor"], [
                ["Job", "Warn if the door is left open or the freezer warms up, and latch an alarm if it gets worse, until a person resets it."],
                ["Inputs", "Door switch on GP14 (1 = open); reset button on GP13 (0 = pressed); temperature on GP26, mapped to &minus;30 to +10 &deg;C"],
                ["Output", "One LED on GP15: off in OK, blinking at 2 Hz in WARN, solid in ALARM"],
                ["States", "OK, WARN, ALARM"],
                ["Limits (a dictionary or constants)", "Warn above &minus;15 &deg;C or door open 10 s; alarm above &minus;10 &deg;C or door open 30 s"],
                ["Memory", "The state, the time the door opened, whether reset was pressed last pass, and a log of the last five state changes"],
                ["Fail-safe choices", "A broken door wire reads open (the pull-up makes it 1), so a fault gives a warning. An impossible state goes to ALARM."]]],
            ["svg", _freezer_states()]
        ]},
        {"h": "The program", "b": [
            ["p", "Read it for structure: constants at the top, small functions for the readings, one state variable, a function to change state and log it, and a loop that senses, updates state, and then drives the output from the state."],
            ["code", "py", FREEZER],
            ["p", "<b>I tested this program</b> against a simulated door, temperature and clock. In the test the door opened at 2 s: the monitor went to WARN at 12 s (10 s open) and to ALARM at 32 s (30 s open). The door closed at 35 s, and the alarm <i>stayed on</i>. A reset at 40 s returned it to OK. Later the temperature rose to &minus;8 &deg;C at 50 s, which went to WARN and then at once to ALARM (above &minus;10), and the alarm stayed latched after the temperature fell at 60 s, until the reset at 70 s. Those are the transitions the diagram promises."],
            ["p", "<b>Design points to notice.</b> The 'door open for how long' value comes from the clock, so nothing blocks. The reset acts on a press (an edge, using <code>was_pressed</code>), so holding the button cannot defeat the latch. The reset has a guard (door shut and temperature back in range). The <code>else</code> at the end of the chain sends any unexpected state to ALARM. The LED is driven in one place at the bottom, from the state alone. The log is a list capped at five entries so it cannot use up memory."]
        ]},
        {"h": "The test plan", "b": [
            ["table", ["#", "Scenario", "Expected result"], [
                ["1", "Door shut, &minus;20 &deg;C", "State OK, LED off"],
                ["2", "Door open for 5 s, then shut", "Stays OK (under the 10 s limit)"],
                ["3", "Door open for 12 s", "WARN, LED blinking"],
                ["4", "Door open for 32 s", "ALARM, LED solid"],
                ["5", "Shut the door while in ALARM", "Still ALARM (the latch holds)"],
                ["6", "Press reset, door shut, temperature in range", "OK, LED off"],
                ["7", "Press reset with the door open", "Still ALARM (the guard)"],
                ["8", "Temperature &minus;8 &deg;C", "WARN, then ALARM on the next pass"],
                ["9", "Hold reset down while an alarm starts", "No instant clear: the reset needs a fresh press"],
                ["10", "Unplug the door wire", "Reads open: WARN after 10 s (fail-safe)"]]],
            ["p", "Ten tests cover each state, each transition in the diagram, the guard, the latch and the fault case. Writing the expected results <i>before</i> you run them is what makes this a test and not a demonstration."],
            ["predict", {"q": "The freezer is in ALARM with the door open. The user presses reset. What happens?", "opts": ["It returns to OK", "It stays in ALARM, because the reset requires the door to be shut", "It goes to WARN"], "ans": 1, "why": "The reset is guarded: not is_open and temp <= WARN_TEMP must both hold."}],
            ["predict", {"q": "The temperature rises above -15 but stays below -10, and the door is shut. The state is OK. What happens next?", "opts": ["It goes to WARN", "It goes straight to ALARM", "Nothing, until the door opens"], "ans": 0, "why": "In OK the test is secs >= 10 or temp > -15, and the temperature test is true, so it changes to WARN."}],
            ["predict", {"q": "Why is the LED driven from the state at the bottom of the loop and not inside each transition?", "opts": ["So an output can never be left in the wrong condition by a missed transition", "To save memory", "Because LEDs only work at the end of a loop"], "ans": 0, "why": "Setting outputs from the state in one place keeps outputs and state consistent."}]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "Review problems with worked answers", "b": [
            ["p", "Try each problem on paper first, then click the card to check."],
            ["cards", REVIEW_CARDS]
        ]},
        {"h": "Unit 5 quiz", "b": [
            ["predict", {"q": "With <code>if x &lt; 50: A</code> and <code>elif x &lt; 20: B</code>, which branch runs for x = 10?", "opts": ["A, because the first true test wins", "B", "Both"], "ans": 0, "why": "10 is less than 50, so the first branch runs and the elif is never tested."}],
            ["predict", {"q": "What is <code>not (True and False)</code>?", "opts": ["True", "False", "None"], "ans": 0, "why": "True and False is False, and not False is True."}],
            ["predict", {"q": "A function has no return statement. What does it return?", "opts": ["0", "None", "An empty string"], "ans": 1, "why": "A function without a return gives back None."}],
            ["predict", {"q": "What does <code>readings[-1]</code> give for a non-empty list?", "opts": ["The first item", "The last item", "An error"], "ans": 1, "why": "Negative positions count from the end, so -1 is the last item."}],
            ["predict", {"q": "Which container is best for a (low, high) pair of limits that must never change?", "opts": ["A tuple", "A list", "A set of variables that are all global"], "ans": 0, "why": "A tuple is fixed, so the limits cannot be changed by accident."}],
            ["predict", {"q": "An alarm latch is set. The fault disappears. What does the alarm do?", "opts": ["It clears itself", "It stays set until a reset", "It blinks"], "ans": 1, "why": "A latch holds its state until a deliberate reset."}],
            ["predict", {"q": "A 3-input rule needs how many rows in a complete truth table?", "opts": ["3", "6", "8"], "ans": 2, "why": "2^3 = 8 rows."}],
            ["predict", {"q": "Why is time.sleep(5) a bad idea inside a state of a state machine?", "opts": ["No inputs are read for five seconds", "It uses extra memory", "It changes the state"], "ans": 0, "why": "A blocking sleep stops the loop, so buttons and sensors are not read while it waits."}]
        ]}
    ]
}

NOTES = {"5.5": LESSON_55, "5.6": LESSON_56}
