"""Unit 4, lessons 4.1 and 4.2."""
from ec.dia import *
from ec.trace import auto_trace

def _led_circuit():
    o = label(60, 28, "GP15", INK, 13, "middle", 700) + label(60, 46, "(physical pin 20)", SOFT, 10.5, "middle", 400)
    o += wire([(60, 56), (60, 80), (110, 80)]) + resistor_h(110, 80, 64) + wire([(174, 80), (214, 80)]) + led_h(214, 80, RED) + wire([(266, 80), (330, 80), (330, 110)]) + gnd(330, 110)
    o += label(142, 108, "330 &Omega;", AMB, 12) + label(240, 108, "red LED", RED, 12)
    o += label(60, 132, "3.3 V when HIGH", OK, 12, "middle", 700) + label(330, 150, "GND", SOFT, 11.5, "middle", 400)
    o += label(200, 170, "I = (3.3 &minus; 2.0) &divide; 330 = 3.9 mA, close to the pin's 4 mA default", SOFT, 11.5, "middle", 400)
    return panel(460, 186, "a Pico pin drives a red LED through a 330 ohm resistor to ground", o)

def _pullup():
    o = label(110, 20, "3.3 V", OK, 13, "middle", 700) + wire([(110, 26), (110, 40)]) + resistor_v(110, 40, 60) + label(150, 74, "pull-up", AMB, 12, "start") + label(150, 90, "(inside the Pico, about 50 to 80 k&Omega;)", SOFT, 10.5, "start", 400)
    o += wire([(110, 100), (110, 116)]) + dot(110, 116) + wire([(110, 116), (200, 116)]) + label(208, 120, "GP14 reads the voltage here", INK, 12, "start", 700)
    o += wire([(110, 116), (110, 130)]) + switch_v(110, 130) + wire([(110, 180), (110, 190)]) + gnd(110, 190)
    o += label(80, 164, "button", AMB, 12, "end")
    o += label(210, 168, "not pressed: pull-up holds the pin at 3.3 V, reads 1", OK, 11.5, "start", 700) + label(210, 192, "pressed: button ties the pin to GND, reads 0", RED, 11.5, "start", 700)
    return panel(640, 235, "a button with a pull-up resistor: the pin reads 1 until the button is pressed, then 0", o)

BLINK_NOTE = lambda ln, v, out: {0: "The LED is off to start.", 1: "The loop runs four times.", 2: "not flips True to False or False to True: this is what led.toggle() does.", 3: "Print the loop number and the new state."}.get(ln, "")

LESSON_41 = {
    "title": "Blink an LED",
    "deck": "Your first embedded Python program turns a light on and off. Every program in this unit is a version of this one: set up the pins, then repeat forever.",
    "sections": [
        {"h": "A program that never stops", "b": [
            ["p", "A program on your laptop starts, does a job and ends. A program on a microcontroller is different. The Pico runs the file <code>main.py</code> as soon as power arrives, and the program normally <b>never ends</b>: it loops until power is removed, because a thermostat that stopped running would be a broken thermostat. This is the sense-decide-act loop from lesson 1.2, written in code."],
            ["p", "Every program in this unit has the same two-part shape. <b>Setup</b> runs once: import the tools, configure each pin as an input or an output. The <b>loop</b> then repeats forever: read inputs, decide, set outputs. You will recognize this structure in every embedded program you read, in any language."],
            ["p", "In this course you run MicroPython on a Raspberry Pi Pico inside the Wokwi simulator, which behaves like the real board. The code is the same on either. Stop a running program with the stop button (on a real board, Ctrl-C), which raises a <code>KeyboardInterrupt</code> and returns you to the prompt."]
        ]},
        {"h": "Pins and the circuit", "b": [
            ["p", "The Pico has 26 usable <b>GPIO</b> (general-purpose input/output) pins named GP0 to GP22 and GP26 to GP28. The name GP15 is a <i>logical</i> name: it is physical pin 20 on the board. Always use the GP number in code and check the pinout diagram when you wire."],
            ["svg", _led_circuit()],
            ["p", "A pin set as an output is driven to 3.3 V for <code>value(1)</code> (HIGH) and to 0 V for <code>value(0)</code> (LOW). With a red LED (about 2.0 V) and a 330 &Omega; resistor, lesson 2.3's formula gives I = (3.3 &minus; 2.0) &divide; 330 = <b>3.9 mA</b>, which is within the Pico's 4 mA default drive and bright enough to see."]
        ]},
        {"h": "The blink program, line by line", "b": [
            ["code", "py", "from machine import Pin   # tools for controlling pins\nfrom time import sleep      # sleep(n) pauses for n seconds\n\nled = Pin(15, Pin.OUT)      # GP15 is an output, named led\n\nwhile True:                 # repeat forever\n    led.value(1)            # pin HIGH: LED on\n    sleep(0.5)              # wait half a second\n    led.value(0)            # pin LOW: LED off\n    sleep(0.5)"],
            ["table", ["Line", "What it does", "What goes wrong without it"], [
                ["<code>from machine import Pin</code>", "Loads the <code>Pin</code> tool from the <code>machine</code> module, which controls hardware", "<code>NameError: name 'Pin' isn't defined</code>"],
                ["<code>led = Pin(15, Pin.OUT)</code>", "Sets pin GP15 as an output and gives it a name", "The pin stays an input and the LED never lights"],
                ["<code>while True:</code>", "Repeats the indented block forever", "The program runs once, then ends"],
                ["The indentation (four spaces)", "Shows which lines belong inside the loop", "<code>IndentationError</code>, or lines running at the wrong time"],
                ["<code>sleep(0.5)</code>", "Holds the program still for 0.5 s, so a human can see each state", "The LED flicks too fast to see"]]],
            ["p", "Python marks blocks by <b>indentation</b>, not by braces. All the lines of the loop body must be indented by the same amount (four spaces is the convention), and mixing tabs and spaces causes an error. A shortcut for turning the LED over is <code>led.toggle()</code>, which flips HIGH to LOW and back. Trace the idea in plain Python:"],
            ["trace", auto_trace("led_on = False\nfor i in range(4):\n    led_on = not led_on\n    print(i, led_on)", BLINK_NOTE)],
            ["predict", {"q": "In the blink program, what does the line led.value(0) do?", "opts": ["Turns the LED on", "Sets the pin LOW, which turns the LED off", "Waits zero seconds"], "ans": 1, "why": "value(0) drives the pin to 0 V, so no current flows through the LED and it goes off."}]
        ]},
        {"h": "Timing: period, frequency and duty", "b": [
            ["p", "The blink has a <b>period</b>, the time of one full on-and-off cycle: 0.5 + 0.5 = <b>1.0 s</b>. Its <b>frequency</b> is the reciprocal, 1 &divide; 1.0 = <b>1 Hz</b>. Its <b>duty cycle</b> is the fraction of the period spent on: 0.5 &divide; 1.0 = <b>50%</b>. These are the same three ideas you met with PWM in lesson 3.1, and they describe every repeating signal."],
            ["p", "<b>Worked example.</b> Change the on time to 0.2 s and the off time to 0.8 s. The period is still 0.2 + 0.8 = 1.0 s, so the frequency is still 1 Hz, but the duty is now 0.2 &divide; 1.0 = <b>20%</b>, and the LED looks like a short flash once a second, like a security camera light. A blink at 5 Hz needs a period of 1 &divide; 5 = 0.2 s, so 0.1 s on and 0.1 s off."],
            ["p", "<code>sleep</code> is not perfectly exact. The loop also takes a few microseconds to run its own lines, so a 1.000 s blink actually takes 1.000 s plus a tiny overhead, and over a minute the blinks drift from a perfect clock. For a blink that does not matter. For a timing-critical job you will use a hardware timer, as in Unit 5."],
            ["predict", {"q": "An LED is on for 0.3 s and off for 0.7 s, repeatedly. What are its frequency and duty cycle?", "opts": ["1 Hz and 30%", "0.5 Hz and 70%", "1 Hz and 70%"], "ans": 0, "why": "Period = 0.3 + 0.7 = 1.0 s, so 1 Hz. The duty is on-time divided by the period, 0.3 / 1.0 = 30%."}],
            ["predict", {"q": "What sleep values give a 5 Hz blink with 50% duty?", "opts": ["0.5 s on, 0.5 s off", "0.1 s on, 0.1 s off", "0.2 s on, 0.2 s off"], "ans": 1, "why": "5 Hz means a period of 0.2 s, split into 0.1 s on and 0.1 s off."}]
        ]},
        {"h": "Reading error messages", "b": [
            ["p", "You will make mistakes, and the error message tells you what and where. Read it from the <b>bottom up</b>: the last line names the error type and the reason, and the line above says where."],
            ["table", ["Error", "Usually means", "Example"], [
                ["SyntaxError", "The code breaks the language's grammar", "A missing bracket: <code>sleep(0.5</code>"],
                ["IndentationError", "Lines are not indented consistently", "A loop body indented by 3 spaces on one line and 4 on the next"],
                ["NameError", "A name is used before it is defined, or is mistyped", "Writing <code>Led.value(1)</code> when you named it <code>led</code>"],
                ["TypeError", "A value of the wrong type was used", "<code>sleep('1')</code>, a string instead of a number"],
                ["KeyboardInterrupt", "You stopped the program", "Pressing the stop button"]]],
            ["predict", {"q": "A program prints NameError: name 'ledd' isn't defined. What is the most likely cause?", "opts": ["A typo: the pin was named led but the code uses ledd", "The LED is broken", "The sleep time is too long"], "ans": 0, "why": "NameError means the program used a name it never defined. A misspelled variable is the usual cause."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write the loop for an LED that is on 0.1 s and off 1.9 s. State its period, its frequency and its duty cycle."],
            ["hint", "2. GP15 drives an LED through a resistor. Calculate the LED current for a 220 &Omega; resistor and a 1 k&Omega; resistor with a 2.0 V LED on the 3.3 V pin. Which is brighter, and does either exceed the 4 mA default drive?"],
            ["hint", "3. Explain why a microcontroller program normally ends in <code>while True:</code> and a laptop script does not."],
            ["hint", "4. The error <code>IndentationError: unexpected indent</code> appears. Describe two ways it can happen and how you would fix each."]
        ]}
    ]
}

# ---------------------------------------------------------------- 4.2
EDGE_CODE = "readings = [1, 1, 0, 0, 0, 1, 0, 1]\nprevious = 1\npresses = 0\nfor now in readings:\n    if previous == 1 and now == 0:\n        presses = presses + 1\n    previous = now\nprint(presses)"
EDGE_NOTE = lambda ln, v, out: {0: "These are the pin values read over time. 1 is released, 0 is pressed.", 1: "Start with the button released.", 2: "No presses counted yet.", 3: "Look at each reading in turn.", 4: "A press is a change from 1 to 0, not just a reading of 0.", 5: "That change counts as one press.", 6: "Remember this reading for the next time round.", 7: "Both 1-to-0 changes were counted. The three 0 readings in a row were one press."}.get(ln, "")

LESSON_42 = {
    "title": "Read a Button",
    "deck": "Output sends a signal out. Input reads one in. A button is the simplest input, and the way a microcontroller reads one shows how digital inputs work.",
    "sections": [
        {"h": "A pin that reads", "b": [
            ["p", "A pin set as an <b>input</b> measures the voltage on it and reports a 0 or a 1. A button joins two points when you press it. But a button on its own has a problem: when it is not pressed, the pin is connected to nothing at all. An unconnected input is <b>floating</b>: it picks up electrical noise from the air and your hand and reads randomly 0 or 1, so the program cannot trust it."],
            ["p", "The fix is a <b>pull-up resistor</b>: a resistor from the pin to 3.3 V that holds the pin HIGH whenever nothing else is driving it. The button then connects the pin to ground. The Pico has these resistors built in (roughly 50 to 80 k&Omega;), switched on with <code>Pin.PULL_UP</code>."],
            ["svg", _pullup()],
            ["code", "py", "from machine import Pin\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)   # input, with the internal pull-up resistor on"],
            ["p", "<b>Worked example: why the pull-up is large.</b> When the button is pressed, current flows from 3.3 V through the pull-up to ground. With an external 10 k&Omega; pull-up that is 3.3 &divide; 10,000 = <b>0.33 mA</b>. With the internal resistor of about 50 k&Omega; it is only 3.3 &divide; 50,000 = <b>66 &micro;A</b>. A large resistor wastes almost no power, and it is still small enough to pull the pin firmly HIGH when nothing else is driving it."]
        ]},
        {"h": "Active-low: pressed reads 0", "b": [
            ["p", "With a pull-up, the pin reads <b>1 when the button is released</b> and <b>0 when it is pressed</b>. A signal whose active state is LOW is called <b>active-low</b>. It surprises everyone at first, but it is the usual way to wire a button because the pull-up is built in and one side of the button can go straight to ground."],
            ["code", "py", "from machine import Pin\nfrom time import sleep\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\n\nwhile True:\n    if button.value() == 0:     # 0 means PRESSED\n        led.value(1)\n    else:\n        led.value(0)\n    sleep(0.01)                 # check 100 times a second"],
            ["table", ["Wiring", "Resistor", "Button connects pin to", "Released reads", "Pressed reads"], [["Pull-up (usual)", "to 3.3 V", "GND", "1", "0"], ["Pull-down", "to GND", "3.3 V", "0", "1"]]],
            ["predict", {"q": "With the pull-up wiring, what does button.value() return while the button is pressed?", "opts": ["0", "1", "True only"], "ans": 0, "why": "Pressing connects the pin to ground, so it reads 0."}],
            ["predict", {"q": "A student leaves an input pin unconnected and sets no pull resistor. What will the pin read?", "opts": ["Always 0", "Always 1", "Unpredictable, changing with noise"], "ans": 2, "why": "A floating input has no defined voltage, so it picks up noise and reads randomly."}]
        ]},
        {"h": "Counting presses: level versus edge", "b": [
            ["p", "A common first attempt at counting presses is to add one whenever the button reads 0. That is wrong. A human press lasts roughly 50 to 200 ms, and the loop runs many times in that time, so one press is counted dozens of times. The program needs to react to the <b>change</b>, called an <b>edge</b>: the moment the reading goes from 1 to 0 (a <i>falling edge</i>). To detect it, remember the previous reading and compare."],
            ["trace", auto_trace(EDGE_CODE, EDGE_NOTE)],
            ["p", "Notice what the trace shows: the readings contain four zeros but only two presses. Counting levels gives 4, which is wrong, and counting falling edges gives 2, which is right. The same pattern works for any pulse count in this course."],
            ["predict", {"q": "A button reads 1, 1, 0, 0, 0, 1, 1, 0, 1, 1. How many presses does an edge-detecting program count?", "opts": ["2", "4", "5"], "ans": 0, "why": "There are two changes from 1 to 0 (before the first run of zeros and before the second), so two presses. There are four 0 readings in total, which is the wrong way to count."}]
        ]},
        {"h": "Bounce, polling and interrupts", "b": [
            ["p", "In lesson 3.5 you met <b>switch bounce</b>: for a few milliseconds the contacts chatter, so one press can produce several edges. The edge counter above would count them all. The fix is the debounce from lesson 3.5, which accepts a change only after it has held steady for about 30 ms. In a simulator, the buttons usually do not bounce, which makes it tempting to skip debouncing. Write it anyway, because the same code has to work on a real board."],
            ["p", "The loop above <b>polls</b> the button: it asks again and again. Polling is simple, but it has a weakness: if the loop is busy or sleeping, a short press can be missed entirely. A loop that checks 100 times a second (<code>sleep(0.01)</code>) will never miss a 50 ms press, but a loop that sleeps for two seconds will miss almost every one. The alternative is an <b>interrupt</b>: the hardware watches the pin and runs a short function the instant it changes."],
            ["code", "py", "from machine import Pin\n\npresses = 0\n\ndef on_press(pin):          # runs the instant the pin falls\n    global presses\n    presses += 1\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nbutton.irq(trigger=Pin.IRQ_FALLING, handler=on_press)\n\n# the main loop can now do other work, and no press is missed"],
            ["p", "An interrupt handler must be <b>short</b>: set a flag or add to a counter, and let the main loop do the real work, because while a handler runs, nothing else can. You will use interrupts properly later in the course. For now, notice that they trade the simplicity of polling for never missing an event."],
            ["warn", "Common mistake: writing <code>if button.value() == 1</code> for 'pressed'. With a pull-up the pin reads 1 when the button is <i>released</i>, so the program does the opposite of what you meant."],
            ["predict", {"q": "A program sleeps for 2 seconds each loop and then checks the button. A 150 ms press happens at a random time. About how likely is it to be seen?", "opts": ["Almost certain", "About 7% (0.15 s out of every 2 s)", "Exactly 50%"], "ans": 1, "why": "The pin is only looked at once every 2 s, so a 0.15 s press is seen only if the check lands inside it: 0.15 / 2 = 7.5%."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Explain in your own words what a floating pin is and why a pull-up fixes it. Calculate the current through a 47 k&Omega; pull-up when the button is pressed on 3.3 V."],
            ["hint", "2. Write the program for a light that is on only while a button is held, then change it so the light toggles on each press. What new variable do you need?"],
            ["hint", "3. A button reads 1, 0, 0, 1, 0, 0, 0, 1, 1, 0. Count the presses by levels and by falling edges, and show your reasoning."],
            ["hint", "4. A button bounces for 5 ms, and your loop runs every 1 ms. How many false edges might the program see, and how would you choose a debounce time?"]
        ]}
    ]
}

NOTES = {"4.1": LESSON_41, "4.2": LESSON_42}
