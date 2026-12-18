"""Unit 4, lesson 4.7."""
from ec.dia import *

NIGHTLIGHT = "from machine import Pin, ADC, PWM\nfrom time import ticks_ms, ticks_diff, sleep_ms\n\nldr = ADC(Pin(26))\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlamp = PWM(Pin(15))\nlamp.freq(1000)\n\nmode = 'AUTO'              # AUTO, ON or OFF\nlast_raw = 1\nlast_change = ticks_ms()\nstable = 1\nlast_print = ticks_ms()\n\ndef set_brightness(percent):\n    lamp.duty_u16(int((percent / 100) ** 2.2 * 65535))\n\nwhile True:\n    # 1. read the button, debounced; each press steps the mode\n    raw = button.value()\n    if raw != last_raw:\n        last_raw = raw\n        last_change = ticks_ms()\n    elif ticks_diff(ticks_ms(), last_change) > 30 and raw != stable:\n        stable = raw\n        if stable == 0:\n            mode = {'AUTO': 'ON', 'ON': 'OFF', 'OFF': 'AUTO'}[mode]\n\n    # 2. decide the brightness\n    light = 100 - ldr.read_u16() * 100 // 65535\n    if mode == 'ON':\n        target = 100\n    elif mode == 'OFF':\n        target = 0\n    else:\n        target = max(0, 60 - light)\n    set_brightness(target)\n\n    # 3. report twice a second\n    if ticks_diff(ticks_ms(), last_print) >= 500:\n        last_print = ticks_ms()\n        print(mode, light, target)\n    sleep_ms(5)"

def _states():
    def box(x, y, name, sub, col):
        return rect(x, y, 130, 60, col) + label(x + 65, y + 28, name, INK, 14, "middle", 700) + label(x + 65, y + 46, sub, SOFT, 11, "middle", 400)
    o = box(30, 55, "AUTO", "follows the light", ACC) + box(255, 55, "ON", "lamp at 100%", AMB) + box(480, 55, "OFF", "lamp at 0%", AMB)
    o += arrow(160, 78, 253, 78) + arrow(385, 78, 478, 78) + label(206, 70, "press", INK, 11.5, "middle", 700) + label(431, 70, "press", INK, 11.5, "middle", 700)
    o += wire([(545, 115), (545, 150), (95, 150)], SOFT, 2) + arrow(95, 150, 95, 117) + label(320, 168, "press", INK, 11.5, "middle", 700)
    o += label(320, 24, "three modes, one button: each debounced press moves to the next mode", INK, 12.5, "middle", 700)
    return panel(640, 185, "a state diagram: AUTO goes to ON, ON goes to OFF, OFF returns to AUTO, each on a button press", o)

GLOSSARY = [
    ["GPIO", "General-purpose input/output pin; set as an input or an output in code."],
    ["Firmware / main.py", "The program the Pico runs when power arrives."],
    ["Setup and loop", "Code that runs once to configure the pins, then code that repeats forever."],
    ["Period, frequency, duty", "Time of one cycle; its reciprocal; and the fraction of the cycle spent on."],
    ["Pull-up resistor", "A resistor from a pin to the supply that holds an input HIGH until something pulls it LOW."],
    ["Floating input", "An input connected to nothing, which reads random values."],
    ["Active-low", "A signal whose active state is LOW, like a button pressed to ground."],
    ["Polling / interrupt", "Repeatedly asking for a state, versus hardware running a handler when it changes."],
    ["Edge", "The moment a signal changes; a falling edge goes from 1 to 0."],
    ["Debounce", "Accepting a switch change only after it has held steady for a short time."],
    ["Counter / accumulator", "A variable that counts events, versus one that adds up values."],
    ["Modulo (%)", "The remainder after division; used for every-nth and wrap-around counting."],
    ["Blocking / non-blocking", "Code that waits and does nothing else, versus code that checks the clock and carries on."],
    ["ticks_ms / ticks_diff", "A millisecond counter and the safe way to subtract two readings from it."],
    ["ADC / read_u16", "Analog-to-digital converter; the MicroPython call that returns 0 to 65,535."],
    ["Linear map", "Rescaling a value from one range to another."],
    ["Clamp", "Limiting a value to a range with max and min."],
    ["PWM", "Pulse-width modulation: switching a pin on and off fast so a slow load sees the average."],
    ["Gamma correction", "Raising brightness to the power 2.2 so a fade looks even to the eye."],
    ["PWM slice", "A pair of PWM channels that share one frequency."],
    ["Serial monitor", "The window where print output appears."],
    ["f-string", "A string like f'{x:.2f}' that inserts formatted values."],
    ["Traceback", "The error report: the last line says what, the lines above say where."],
    ["State machine", "A program organized as a set of modes, with rules for moving between them."]
]

API = [
    ["Output pin", "<code>led = Pin(15, Pin.OUT)</code>", "<code>led.value(1)</code>, <code>led.value(0)</code>, <code>led.toggle()</code>"],
    ["Input pin", "<code>button = Pin(14, Pin.IN, Pin.PULL_UP)</code>", "<code>button.value()</code> is 0 when pressed"],
    ["Interrupt", "<code>button.irq(trigger=Pin.IRQ_FALLING, handler=f)</code>", "keep the handler short"],
    ["Analog input", "<code>pot = ADC(Pin(26))</code>; <code>ADC(4)</code> is the on-chip temperature", "<code>pot.read_u16()</code> gives 0 to 65,535"],
    ["PWM output", "<code>pwm = PWM(Pin(15))</code>, <code>pwm.freq(1000)</code>", "<code>pwm.duty_u16(0..65535)</code>"],
    ["Delays", "<code>from time import sleep, sleep_ms</code>", "<code>sleep(0.5)</code> blocks"],
    ["Clock", "<code>from time import ticks_ms, ticks_diff</code>", "<code>ticks_diff(ticks_ms(), start) &gt;= 500</code>"],
    ["Output text", "<code>print(a, b, sep=',')</code>", "<code>print(f'{x:.2f}')</code>"]
]

REVIEW_CARDS = [
    ["Problem 1. An LED is on 0.15 s and off 0.35 s. State the period, frequency and duty cycle.", "Period = 0.15 + 0.35 = <b>0.5 s</b>. Frequency = 1 &divide; 0.5 = <b>2 Hz</b>. Duty = 0.15 &divide; 0.5 = <b>30%</b>."],
    ["Problem 2. A read_u16() value is 49,152. What are the voltage and the percent of the dial?", "49,152 &times; 3.3 &divide; 65,535 = <b>2.475 V</b>. 49,152 &divide; 65,535 = 0.75, so <b>75%</b> of the way around."],
    ["Problem 3. A button reads 1, 0, 0, 1, 1, 0, 1, 0, 0, 0. How many presses by levels and by falling edges?", "Zero readings: 6, which is the wrong count. Falling edges (a 1 followed by a 0) happen at the 2nd, 6th and 8th readings, so <b>3 presses</b>."],
    ["Problem 4. An LED should look 25% bright. What duty and duty_u16 does gamma correction give?", "duty = 0.25<sup>2.2</sup> = 0.0474, so <b>4.7%</b> duty, and duty_u16 = 0.0474 &times; 65,535 = <b>3,104</b>."],
    ["Problem 5. A 30-character line is printed at 115,200 baud. How long does it take?", "115,200 &divide; 10 = 11,520 characters a second, so 30 &divide; 11,520 = <b>2.6 ms</b>."],
    ["Problem 6. A servo needs a 2.0 ms pulse in a 20 ms period. What are the duty and duty_u16?", "2.0 &divide; 20 = <b>10%</b>, and 0.10 &times; 65,535 = <b>6,554</b>."]
]

LESSON_47 = {
    "title": "Unit Check: Dimmer Switch",
    "deck": "This unit ends with one circuit that uses every idea: a button, a counter, a sensor, PWM and print. This lesson shows how a professional designs such a program, using a worked example you can read, test and learn from.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "Design before you code", "b": [
            ["p", "Experienced programmers do not start by typing. They write down what the device must do, draw its modes, list its pins, and decide how they will test it. The example in this lesson is an <b>automatic night light</b>, a lamp that brightens as the room gets darker, with one button to override it. Your assignment builds a different device (a dimmer switch), so study the method here and apply it, instead of copying the answer."],
            ["table", ["Design item", "Night light"], [
                ["Job (one sentence)", "Keep the lamp bright when the room is dark and off when it is light, unless the user forces it on or off."],
                ["Inputs", "A photoresistor divider on GP26 (ADC), a button on GP14 with a pull-up"],
                ["Outputs", "A lamp (LED) on GP15 driven by PWM, text status on the serial monitor"],
                ["Modes", "AUTO (follows the light), ON (100%), OFF (0%); each press steps AUTO &rarr; ON &rarr; OFF &rarr; AUTO"],
                ["Timing", "Loop every 5 ms; debounce 30 ms (6 passes); print twice a second; never use a long <code>sleep</code>"],
                ["Rule for AUTO", "target = 60 &minus; light, never below 0, where light is 0 (dark) to 100 (bright)"]]],
            ["svg", _states()]
        ]},
        {"h": "The program", "b": [
            ["p", "Read it in three blocks, each of which you built in this unit: the debounced edge-detected button (lessons 4.2 and 4.3), the decision using a mapped sensor reading and a gamma-corrected PWM output (4.4 and 4.5), and the periodic status line using the clock instead of <code>sleep</code> (4.3 and 4.6)."],
            ["code", "py", NIGHTLIGHT],
            ["p", "<b>Why it is written this way.</b> The loop never waits for more than 5 ms, so the button is polled 200 times a second and no press is missed. The debounce uses the clock, so it does not block the lamp. The dictionary <code>{'AUTO': 'ON', ...}[mode]</code> is a compact table of what each press does, and it is easy to extend with a fourth mode. The gamma correction is in one function, so every brightness anywhere in the program is corrected the same way. The status is printed twice a second because a faster print would flood the monitor and slow the loop."]
        ]},
        {"h": "Test it like an engineer", "b": [
            ["p", "A test plan lists an action and the result you expect <i>before</i> you run it. Here are the checks for the night light, and the kind of table your assignment asks for."],
            ["table", ["#", "Action", "Expected result", "Why it matters"], [
                ["1", "Start with a bright room", "Mode AUTO, lamp at 0%", "AUTO turns the lamp off when it is light"],
                ["2", "Cover the sensor", "Lamp rises toward 60%", "The sensor-to-brightness rule works"],
                ["3", "Press the button once", "Mode ON, lamp at 100%", "A single press makes exactly one change"],
                ["4", "Press it again", "Mode OFF, lamp at 0%", "The state machine steps in order"],
                ["5", "Hold the button for 3 seconds", "Only one mode change", "Edge detection, not level detection"],
                ["6", "Press quickly 10 times", "Mode is one step ahead of where it began", "10 presses around a cycle of 3 modes: 10 % 3 = 1"],
                ["7", "Watch the serial monitor for 10 seconds", "About 20 lines, none missing", "The print timing is correct"]]],
            ["p", "Test 6 shows why the modulo operator matters: after ten presses the mode has advanced 10 steps around a cycle of 3, and 10 % 3 = 1, so the mode is one step ahead of where it began. A tester who has not worked that out in advance cannot tell whether the program is right."],
            ["predict", {"q": "The night-light is in AUTO with light = 40. What is the target brightness?", "opts": ["20", "40", "60"], "ans": 0, "why": "target = max(0, 60 - 40) = 20."}],
            ["predict", {"q": "The mode is ON, and the button is pressed twice. What mode is it in?", "opts": ["AUTO", "ON", "OFF"], "ans": 0, "why": "ON goes to OFF on the first press and OFF goes to AUTO on the second."}],
            ["predict", {"q": "Why does the loop end with sleep_ms(5) and not sleep(1)?", "opts": ["A 1 s sleep would make the button miss most presses and the lamp respond slowly", "sleep(1) is not allowed in loops", "5 ms uses less power"], "ans": 0, "why": "The loop has to keep checking the button many times a second to catch short presses and stay responsive."}]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "MicroPython quick reference", "b": [["table", ["Task", "Setup", "Use"], API]]},
        {"h": "Review problems with worked answers", "b": [
            ["p", "Try each problem on paper first, then click the card to check."],
            ["cards", REVIEW_CARDS]
        ]},
        {"h": "Unit 4 quiz", "b": [
            ["predict", {"q": "In the Pico program, which line makes pin 15 an output?", "opts": ["from machine import Pin", "led = Pin(15, Pin.OUT)", "led.value(1)"], "ans": 1, "why": "Pin(15, Pin.OUT) creates the object with the pin set as an output."}],
            ["predict", {"q": "With a pull-up, which value does an unpressed button read?", "opts": ["0", "1", "It is unpredictable"], "ans": 1, "why": "The pull-up holds the pin HIGH until the button grounds it."}],
            ["predict", {"q": "What does <code>for i in range(3, 0, -1):</code> produce?", "opts": ["3, 2, 1", "3, 2, 1, 0", "0, 1, 2"], "ans": 0, "why": "It counts down from 3 and stops before 0."}],
            ["predict", {"q": "What is 23 % 5?", "opts": ["3", "4", "4.6"], "ans": 0, "why": "23 = 4 x 5 + 3, so the remainder is 3."}],
            ["predict", {"q": "The Pico ADC returns 16,384. About what percent of the full scale is that?", "opts": ["16%", "25%", "50%"], "ans": 1, "why": "16,384 / 65,535 is about 0.25."}],
            ["predict", {"q": "A PWM signal runs at 3.3 V with a duty of 50%. What average voltage does a slow load see?", "opts": ["0.83 V", "1.65 V", "3.3 V"], "ans": 1, "why": "0.5 x 3.3 V = 1.65 V."}],
            ["predict", {"q": "Which statement about print in a very fast loop is true?", "opts": ["It slows the loop and floods the output", "It is free", "It speeds up the loop"], "ans": 0, "why": "Sending text takes time, so a loop that prints every pass becomes slow and the output scrolls too fast to read."}],
            ["predict", {"q": "Which is the correct way to test that 500 ms have passed?", "opts": ["ticks_diff(ticks_ms(), start) >= 500", "ticks_ms() - start == 500", "sleep(500)"], "ans": 0, "why": "ticks_diff handles the counter wrapping, and >= is safer than == because the loop may not look at exactly 500 ms."}]
        ]}
    ]
}

NOTES = {"4.7": LESSON_47}
