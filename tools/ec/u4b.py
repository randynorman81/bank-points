"""Unit 4, lessons 4.3 and 4.4."""
from ec.dia import *
from ec.trace import auto_trace

def _pot_divider():
    o = label(110, 20, "3.3 V", OK, 13, "middle", 700) + wire([(110, 26), (110, 44)]) + resistor_v(110, 44, 120) + label(150, 62, "potentiometer", AMB, 12, "start") + label(150, 78, "(a divider you can turn)", SOFT, 10.5, "start", 400)
    o += wire([(110, 164), (110, 180)]) + gnd(110, 180)
    o += arrow(190, 104, 122, 104, ACC) + wire([(190, 104), (290, 104)], ACC, 2.4) + label(296, 108, "wiper to GP26 (ADC0)", INK, 12, "start", 700)
    o += label(200, 140, "V(wiper) = 3.3 V &times; (fraction of the way up)", SOFT, 11.5, "start", 400) + label(200, 160, "read_u16() &rarr; 0 at the bottom, 65,535 at the top", SOFT, 11.5, "start", 400)
    return panel(560, 215, "a potentiometer is a voltage divider whose wiper feeds the Pico's ADC pin", o)

ACC_CODE = "total = 0\nfor reading in [3, 5, 4]:\n    total = total + reading\naverage = total / 3\nprint(total, average)"
ACC_NOTE = lambda ln, v, out: {0: "total will collect a running sum.", 1: "Take the next reading from the list.", 2: "Add it to the running total.", 3: "After the loop, divide by the number of readings.", 4: "The total is 12 and the average is 4.0."}.get(ln, "")
CD_CODE = "count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint('go')"
CD_NOTE = lambda ln, v, out: {0: "Start the counter at 3.", 1: "The loop continues while the test is true.", 2: "Print the current value.", 3: "Count down by one. If this line were missing, the loop would never end.", 4: "The loop has ended because count is no longer above 0."}.get(ln, "")

LESSON_43 = {
    "title": "Loops and Counters",
    "deck": "A counter keeps track of how many times something happened. Embedded systems use counters and loops for pulses, steps, presses and patterns, and the way a loop spends its time decides what else the program can do.",
    "sections": [
        {"h": "Variables that change: counters and accumulators", "b": [
            ["p", "A <b>variable</b> is a name for a value stored in memory, and in an embedded program most variables exist to remember something between loop passes. Two patterns cover most uses. A <b>counter</b> goes up by one each time an event happens (<code>presses = presses + 1</code>, also written <code>presses += 1</code>). An <b>accumulator</b> adds up values, such as a running total of sensor readings. Trace an accumulator:"],
            ["trace", auto_trace(ACC_CODE, ACC_NOTE)],
            ["predict", {"q": "What does this print? <code>total = 0</code>, then <code>for n in [2, 4, 6]: total = total + n</code>, then <code>print(total)</code>.", "opts": ["6", "12", "[2, 4, 6]"], "ans": 1, "why": "The loop adds 2, then 4, then 6 to the running total: 2 + 4 + 6 = 12."}]
        ]},
        {"h": "for and while", "b": [
            ["p", "Use <code>for</code> when you know how many times to repeat, and <code>while</code> when you repeat until something happens. <code>range</code> makes the list of numbers a <code>for</code> loop counts through, and it stops <i>before</i> its end value, which is the most common source of off-by-one mistakes."],
            ["table", ["Code", "Numbers produced", "How many"], [
                ["<code>range(5)</code>", "0, 1, 2, 3, 4", "5"], ["<code>range(1, 6)</code>", "1, 2, 3, 4, 5", "5"], ["<code>range(0, 10, 2)</code>", "0, 2, 4, 6, 8", "5"], ["<code>range(3, 0, -1)</code>", "3, 2, 1", "3"]]],
            ["trace", auto_trace(CD_CODE, CD_NOTE)],
            ["p", "A <code>while</code> loop <b>must change something</b> that its condition tests, or it never ends. A <code>while True:</code> loop is meant to run forever, and a <code>break</code> statement leaves it early. <b>Worked example: duration.</b> Blinking 10 times with 0.2 s on and 0.2 s off takes 10 &times; (0.2 + 0.2) = <b>4.0 s</b>. Loop count times the time per pass is how you plan how long a program takes."],
            ["predict", {"q": "How many times does <code>for i in range(5):</code> run its body?", "opts": ["4 times", "5 times", "6 times"], "ans": 1, "why": "range(5) produces 0, 1, 2, 3, 4, which is five values."}],
            ["predict", {"q": "What are the values of i in <code>for i in range(2, 8, 2):</code>?", "opts": ["2, 4, 6", "2, 4, 6, 8", "2, 3, 4, 5, 6, 7"], "ans": 0, "why": "The loop starts at 2, steps by 2, and stops before 8, giving 2, 4, 6."}]
        ]},
        {"h": "Lists drive patterns", "b": [
            ["p", "A <b>list</b> stores a sequence, written in square brackets, and a <code>for</code> loop can walk through it. Putting a pattern in data, instead of in a row of repeated lines, makes it easy to change and to check. Morse code is the classic example: a dot is 1 time unit, a dash is 3, the gap between symbols is 1, and the gap between letters is 3."],
            ["code", "py", "from machine import Pin\nfrom time import sleep\n\nled = Pin(15, Pin.OUT)\nunit = 0.2                                   # seconds per Morse time unit\nsos = [1, 1, 1, 3, 3, 3, 1, 1, 1]            # lengths of each flash, in units\n\nfor length in sos:\n    led.value(1)\n    sleep(length * unit)                     # the flash\n    led.value(0)\n    sleep(unit)                              # gap between symbols"],
            ["p", "<b>Worked example: how long is a proper SOS?</b> Each S is three dots with a gap between: 1+1+1+1+1 = 5 units. The O is three dashes: 3+1+3+1+3 = 11 units. Add the 3-unit gaps between the three letters: 5 + 3 + 11 + 3 + 5 = <b>27 units</b>, or 27 &times; 0.2 = <b>5.4 s</b>. Changing one number, <code>unit</code>, speeds the whole message up. That is the benefit of putting the pattern in a list."],
            ["predict", {"q": "In Morse timing, how many units does the letter O (three dashes with 1-unit gaps between them) take?", "opts": ["9", "11", "13"], "ans": 1, "why": "Three dashes of 3 units plus two 1-unit gaps between them: 3 + 1 + 3 + 1 + 3 = 11."}]
        ]},
        {"h": "Counting and the modulo operator", "b": [
            ["p", "The <b>modulo</b> operator <code>%</code> gives the remainder after division, and it is the tool for 'every nth time'. <code>presses % 3 == 0</code> is true on the 3rd, 6th, 9th press and so on. <code>17 % 3</code> is 2, because 17 = 5 &times; 3 + 2. It also makes numbers wrap around: <code>brightness = (brightness + 1) % 4</code> cycles 0, 1, 2, 3, 0, 1, &hellip;, which is how a one-button lamp can step through four brightness levels."],
            ["predict", {"q": "What is 17 % 5?", "opts": ["2", "3", "3.4"], "ans": 0, "why": "17 = 3 x 5 + 2, so the remainder is 2."}],
            ["predict", {"q": "A counter is updated with n = (n + 1) % 4 each time through, starting at 0. What is the sequence of values?", "opts": ["0, 1, 2, 3, 4, 5, ...", "1, 2, 3, 0, 1, 2, ...", "0, 1, 2, 3, 3, 3, ..."], "ans": 1, "why": "After 0 comes (0+1) % 4 = 1, then 2, then 3, and then (3+1) % 4 = 0 again, so the values cycle."}]
        ]},
        {"h": "Doing two things at once: blocking and non-blocking timing", "b": [
            ["p", "<code>sleep()</code> <b>blocks</b>: the whole program stops, so it cannot read a button or a sensor while it waits. A loop with <code>sleep(2)</code> checks its button once every two seconds and misses nearly every press, as lesson 4.2 showed. For a program that must blink <i>and</i> watch a button, use the clock instead: note the time, and on each pass check whether enough time has gone by."],
            ["code", "py", "from machine import Pin\nfrom time import ticks_ms, ticks_diff\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlast_toggle = ticks_ms()\npresses = 0\nprevious = 1\n\nwhile True:\n    if ticks_diff(ticks_ms(), last_toggle) >= 500:    # 500 ms have passed\n        led.toggle()\n        last_toggle = ticks_ms()\n    now = button.value()\n    if previous == 1 and now == 0:                    # a press\n        presses += 1\n        print('presses:', presses)\n    previous = now"],
            ["p", "This loop runs thousands of times a second and does a little work each pass, so both jobs get done on time. <code>ticks_diff(new, old)</code> is the right way to subtract two times: the millisecond counter eventually wraps back to zero (after about 12 days on many boards), and <code>ticks_diff</code> handles that, while a plain subtraction would give a huge wrong answer at the moment of the wrap."],
            ["predict", {"q": "Why is time.sleep(1) a poor choice in a program that must also respond to a button within 50 ms?", "opts": ["The program cannot read the button while it sleeps, so presses can be missed", "sleep uses too much power", "sleep only works with LEDs"], "ans": 0, "why": "sleep blocks everything. During the sleep the program is not reading the button."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write a loop that blinks the LED exactly 7 times and then stops. How long does it run with 0.3 s on and 0.2 s off?"],
            ["hint", "2. Write code that turns the LED on every fourth press. Which operator do you use, and what does the program do on press 12?"],
            ["hint", "3. A pattern list is [1, 3, 1] with unit = 0.25 s and a 1-unit gap after each flash. Calculate the total time of the pattern."],
            ["hint", "4. Explain why <code>ticks_diff</code> is better than subtracting two <code>ticks_ms()</code> values, and describe a bug that appears after about 12 days if you use plain subtraction."]
        ]}
    ]
}

# ---------------------------------------------------------------- 4.4
LESSON_44 = {
    "title": "Read a Sensor",
    "deck": "A potentiometer is a dial that changes resistance. The Pico's analog pin reads that change as a number, and every sensor in Unit 3 works the same way. This lesson turns that number into units your program can use.",
    "sections": [
        {"h": "The ADC in MicroPython", "b": [
            ["p", "The Pico has three analog input pins, <b>GP26, GP27 and GP28</b> (ADC0, ADC1 and ADC2), connected to its 12-bit ADC from lesson 3.2. In MicroPython you create an <code>ADC</code> object on the pin and call <code>read_u16()</code>."],
            ["code", "py", "from machine import ADC, Pin\nfrom time import sleep\n\npot = ADC(Pin(26))\n\nwhile True:\n    raw = pot.read_u16()          # 0 to 65535\n    volts = raw * 3.3 / 65535\n    print(raw, volts)\n    sleep(0.2)"],
            ["p", "The hardware gives a 12-bit result (0 to 4,095), but MicroPython <b>scales it to 16 bits</b>, 0 to 65,535, so the same program works on boards with different converters. The consequence is that the readings move in steps of 65,536 &divide; 4,096 = <b>16</b>: you will see 31,248, 31,264, 31,280, and never 31,250. Each step is 3.3 &divide; 4,096 = <b>0.81 mV</b>. The conversion to volts is <b>V = raw &times; 3.3 &divide; 65,535</b>."],
            ["svg", _pot_divider()],
            ["p", "A <b>potentiometer</b> is a resistor with a sliding contact. Its two ends go to 3.3 V and ground, and the sliding contact (the <i>wiper</i>) gives the voltage at that point: a divider you can turn. Halfway gives 1.65 V, a quarter of the way gives 0.83 V. <b>Worked example.</b> A reading of 25,000 is 25,000 &times; 3.3 &divide; 65,535 = <b>1.26 V</b>, and 25,000 &divide; 65,535 = <b>38.1%</b> of the way around the dial."],
            ["slider", {"label": "Raw reading from read_u16()", "min": 0, "max": 65535, "step": 16, "val": 24992, "unit": "", "f": "function(x){return 'Voltage = ' + (x * 3.3 / 65535).toFixed(3) + ' V,  dial position = ' + (x / 65535 * 100).toFixed(1) + '%,  a servo angle of ' + (x / 65535 * 180).toFixed(0) + ' degrees';}"}],
            ["predict", {"q": "A reading of 32,768 is taken on the Pico ADC. What voltage is that, about?", "opts": ["0.8 V", "1.65 V", "3.3 V"], "ans": 1, "why": "32,768 is half of 65,536, so the voltage is about half of 3.3 V = 1.65 V."}],
            ["predict", {"q": "Why do read_u16() values on the Pico move in steps of 16?", "opts": ["The hardware ADC has 12 bits, which MicroPython scales up to 16 bits", "The potentiometer is noisy", "sleep() rounds the values"], "ans": 0, "why": "A 12-bit result has 4,096 levels. Spread over 65,536 values, that is one step per 16."}]
        ]},
        {"h": "Mapping one range onto another", "b": [
            ["p", "Raw readings are rarely what the program needs. A dimmer needs 0 to 100%, a servo needs 0 to 180 degrees, and a thermostat needs degrees Celsius. The tool is a <b>linear map</b>: rescale a value from one range to another."],
            ["code", "py", "def remap(x, in_min, in_max, out_min, out_max):\n    return (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min\n\nangle = remap(40000, 0, 65535, 0, 180)     # 109.86 degrees\npercent = raw * 100 // 65535               # whole-number percent, integer math"],
            ["p", "<b>Worked example.</b> A reading of 40,000 mapped onto 0 to 180 degrees is 40,000 &divide; 65,535 &times; 180 = <b>109.9 degrees</b>. Two details matter in code. A plain <code>/</code> always gives a float, and <code>//</code> divides and drops the fraction, which is faster and gives whole numbers. And values can fall outside the range (a noisy reading of 65,540 or a sensor that clips), so clamp them: <code>x = max(0, min(100, x))</code>."],
            ["predict", {"q": "Map a reading of 16,384 from the range 0 to 65,535 onto 0 to 100. About what do you get?", "opts": ["16", "25", "50"], "ans": 1, "why": "16,384 / 65,535 is about 0.25, so 25 percent."}]
        ]},
        {"h": "Noise, averaging and a steady display", "b": [
            ["p", "From lesson 3.5, a real reading jitters. Print a pot's reading with the dial untouched on real hardware and the last digit moves. Averaging cuts that noise by the square root of the number of readings:"],
            ["code", "py", "def read_avg(adc, n=16):\n    total = 0\n    for _ in range(n):\n        total += adc.read_u16()\n    return total // n\n\nprint(read_avg(pot))         # 16 readings: noise is 4 times smaller"],
            ["p", "A related problem: a value that sits near a threshold flickers between two states. If a program lights a warning when the pot reads over 50%, a reading that wobbles between 49.9 and 50.1 makes the light chatter. The cure is the same two-threshold hysteresis from lesson 1.2: on above 52%, off below 48%."]
        ]},
        {"h": "The temperature sensor inside the chip", "b": [
            ["p", "The RP2040 has a fifth ADC input, channel 4, connected to a <b>temperature sensor built into the chip</b>. Its voltage falls as the chip warms, and the datasheet gives the relation <b>T = 27 &minus; (V &minus; 0.706) &divide; 0.001721</b>. That is 27 &deg;C at 0.706 V, and each degree lowers the voltage by 1.721 mV."],
            ["code", "py", "from machine import ADC\nfrom time import sleep\n\nsensor = ADC(4)\nwhile True:\n    volts = sensor.read_u16() * 3.3 / 65535\n    temp_c = 27 - (volts - 0.706) / 0.001721\n    print(round(temp_c, 1), 'C')\n    sleep(1)"],
            ["p", "<b>Worked example.</b> A reading of 0.720 V gives T = 27 &minus; (0.720 &minus; 0.706) &divide; 0.001721 = 27 &minus; 8.1 = <b>18.9 &deg;C</b>. Treat the result with care: this sensor measures the <i>silicon die</i>, not the room, and the die is warmed by the chip's own work, and its uncalibrated accuracy is only a few degrees. It is good for noticing a change and poor for an absolute temperature. Lesson 3.4's calibration is what would make it trustworthy."],
            ["predict", {"q": "The on-chip sensor reads 0.706 V. What temperature does the formula give?", "opts": ["0 degrees C", "27 degrees C", "70.6 degrees C"], "ans": 1, "why": "At 0.706 V the formula gives T = 27 - 0 = 27 degrees C."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A reading of 52,000 is taken. Calculate the voltage, the percent and the servo angle (0 to 180 degrees). Show each step."],
            ["hint", "2. Write a program that lights an LED when the pot is above 60% and turns it off below 40%. Explain what the gap prevents."],
            ["hint", "3. Explain why raw values from the Pico's ADC are multiples of 16, and what that means for the smallest voltage change it can detect."],
            ["hint", "4. Use the on-chip temperature formula to find the temperature for 0.700 V and for 0.710 V, and say which way the voltage moves as the chip warms."]
        ]}
    ]
}

NOTES = {"4.3": LESSON_43, "4.4": LESSON_44}
