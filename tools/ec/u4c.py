"""Unit 4, lessons 4.5 and 4.6."""
from ec.dia import *

def _pwm_waves():
    o = ""
    for i, (duty, name) in enumerate([(25, "25% duty: average 0.83 V"), (50, "50% duty: average 1.65 V"), (75, "75% duty: average 2.48 V")]):
        y0 = 34 + i * 58; hi = y0; lo = y0 + 30; x = 150; pts = []
        for cycle in range(4):
            w_on = 60 * duty / 100.0; w_off = 60 - w_on
            pts += [(x, lo), (x, hi), (x + w_on, hi), (x + w_on, lo), (x + 60, lo)]
            x += 60
        o += wire([(round(a, 1), b) for a, b in pts], ACC, 2.6) + label(140, y0 + 20, "3.3 V", SOFT, 10.5, "end", 400) + label(140, y0 + 36, "0 V", SOFT, 10.5, "end", 400)
        o += label(400, y0 + 24, name, AMB, 12.5, "start", 700)
    o += label(150, 18, "one period = 1 ms at 1 kHz", SOFT, 11.5, "start", 400)
    return panel(640, 212, "three PWM waveforms with 25, 50 and 75 percent duty cycle", o)

LESSON_45 = {
    "title": "Dim an LED with PWM",
    "deck": "A digital pin is only fully on or fully off. PWM switches it on and off so fast that an LED looks dimmer or brighter. This lesson covers the code, and then the two details that decide whether it works well: how the eye responds, and how the chip counts time.",
    "sections": [
        {"h": "How PWM fakes an analog level", "b": [
            ["p", "<b>Pulse-width modulation</b> keeps the voltage fully on or fully off, but changes how long it spends on in each cycle, the <b>duty cycle</b>. An LED, a motor or your eye responds slowly compared with 1,000 switches a second, so it reacts to the <i>average</i>: <b>average voltage = duty &times; 3.3 V</b>. Lesson 3.1 introduced this with numbers. The waveforms show the idea."],
            ["svg", _pwm_waves()],
            ["p", "The frequency has to be fast enough that nothing visible follows individual pulses. A flicker below roughly 100 Hz can be seen, and a camera pointed at a lower-frequency LED shows dark bands. At 1,000 Hz (1 kHz) an LED looks steady to the eye and to most cameras."]
        ]},
        {"h": "PWM in MicroPython", "b": [
            ["code", "py", "from machine import PWM, Pin\n\npwm = PWM(Pin(15))       # use GP15 as a PWM output\npwm.freq(1000)           # 1,000 cycles per second\npwm.duty_u16(32768)      # on for half of each cycle: 50% duty"],
            ["p", "<code>duty_u16</code> takes a number from <b>0 (always off) to 65,535 (always on)</b>, so duty value = percent &divide; 100 &times; 65,535."],
            ["table", ["Duty", "duty_u16 value", "Average voltage (3.3 V pin)"], [["0%", "0", "0 V"], ["25%", "16,384", "0.83 V"], ["50%", "32,768", "1.65 V"], ["75%", "49,151", "2.48 V"], ["100%", "65,535", "3.3 V"]]],
            ["predict", {"q": "Which duty_u16 value gives about 25% duty?", "opts": ["16384", "25000", "25"], "ans": 0, "why": "25% of 65,535 is about 16,384."}],
            ["predict", {"q": "A PWM pin runs at 3.3 V with a duty value of 49,151. What average voltage does a slow load see?", "opts": ["1.65 V", "2.48 V", "3.3 V"], "ans": 1, "why": "49,151 / 65,535 = 0.75, and 0.75 x 3.3 V = 2.48 V."}]
        ]},
        {"h": "Why 50% duty does not look half as bright", "b": [
            ["p", "Brightness as the eye perceives it grows more slowly than the light emitted. A common model is that perceived brightness is proportional to the light power raised to about 1 &divide; 2.2 (0.45). The result: an LED at 10% duty looks about <b>35%</b> as bright, at 25% about <b>53%</b>, at 50% about <b>73%</b>, and at 75% about <b>88%</b>. If you fade the duty in equal steps, the first part of the fade looks fast and the end looks slow. To make a fade that <i>looks</i> even, you apply the correction in the other direction: <b>duty = (wanted brightness)<sup>2.2</sup></b>. This is called <b>gamma correction</b>."],
            ["slider", {"label": "Brightness you want it to LOOK", "min": 0, "max": 100, "step": 1, "val": 50, "unit": " %", "f": "function(x){var d = Math.pow(x / 100, 2.2); return 'Duty needed = (' + x + '/100)^2.2 = ' + (d * 100).toFixed(1) + '%, so duty_u16 = ' + Math.round(d * 65535).toLocaleString();}"}],
            ["p", "<b>Worked example.</b> For an LED that looks half bright, duty = 0.5<sup>2.2</sup> = 0.218, so <b>21.8%</b> duty (<code>duty_u16</code> of about 14,300), not 50%. A fade from dark to full that looks smooth is therefore:"],
            ["code", "py", "from machine import PWM, Pin\nfrom time import sleep\n\npwm = PWM(Pin(15))\npwm.freq(1000)\n\nwhile True:\n    for level in range(0, 101):                      # fade up\n        pwm.duty_u16(int((level / 100) ** 2.2 * 65535))\n        sleep(0.02)                                   # 101 steps x 0.02 s = 2.02 s\n    for level in range(100, -1, -1):                 # fade down\n        pwm.duty_u16(int((level / 100) ** 2.2 * 65535))\n        sleep(0.02)"],
            ["predict", {"q": "An LED at 50% duty looks about how bright to a person?", "opts": ["About 25%", "About 50%", "About 73%"], "ans": 2, "why": "Perception is not linear: 50% duty looks about 0.5^0.45 = 73% as bright."}]
        ]},
        {"h": "Frequency, resolution and the chip's counters", "b": [
            ["p", "Inside the RP2040, PWM works by counting. A counter runs from the 125 MHz system clock and the pin goes low when the count passes the duty value. The number of distinct duty steps is therefore <b>steps = 125,000,000 &divide; frequency</b>, and the counter has at most 16 bits (65,536 steps). That means a trade-off between frequency and resolution:"],
            ["table", ["PWM frequency", "Steps available", "About how many bits", "Good for"], [
                ["50 Hz", "limited to 65,536", "16", "Hobby servos (a 50 Hz pulse train)"],
                ["1,000 Hz", "limited to 65,536 (125,000 available)", "16", "LEDs"],
                ["1,907 Hz", "65,536", "16", "The highest frequency with the full 16 bits"],
                ["20,000 Hz", "6,250", "12.6", "Motors: above hearing, so no whine"]]],
            ["p", "<b>Worked example.</b> At 20 kHz the period is 125,000,000 &divide; 20,000 = <b>6,250</b> clock ticks, so the duty can take only 6,250 different values, about 12.6 bits. That is still much finer than the eye needs, but it is why a 16-bit <code>duty_u16</code> value does not give 16 bits of real resolution at high frequency."],
            ["p", "The RP2040 has <b>eight PWM slices</b>, each driving two pins (channels A and B). Pin GP<i>n</i> belongs to slice <code>(n // 2) % 8</code>, channel A for even <i>n</i> and B for odd. So <b>GP14 and GP15 share slice 7</b>: they can have different duties, but they must have the <b>same frequency</b>, and setting the frequency of one changes the other."],
            ["p", "Not every PWM signal is a brightness. A hobby servo reads the <b>width of a pulse</b> sent every 20 ms (50 Hz): 1 ms means one end of travel, 1.5 ms the center and 2 ms the other end. The center pulse is a duty of 1.5 &divide; 20 = <b>7.5%</b>, a <code>duty_u16</code> of 4,915. A buzzer needs the frequency itself to be the note: 440 Hz at 50% duty is the musical note A."],
            ["code", "py", "from machine import PWM, Pin\nfrom time import sleep\n\nbuzzer = PWM(Pin(13))\nbuzzer.freq(440)            # the note A4\nbuzzer.duty_u16(32768)      # 50%: a clear tone\nsleep(1)\nbuzzer.duty_u16(0)          # silence"],
            ["predict", {"q": "GP14 and GP15 are both PWM pins. What is true about them?", "opts": ["They share a PWM slice, so they must use the same frequency", "They can each have any frequency", "Only one of them can be used"], "ans": 0, "why": "GP14 is channel A and GP15 is channel B of slice 7. A slice has one frequency for both channels."}],
            ["predict", {"q": "What duty cycle is a 1.0 ms servo pulse in a 20 ms period?", "opts": ["1%", "5%", "20%"], "ans": 1, "why": "1.0 / 20 = 0.05, or 5%."}]
        ]},
        {"h": "PWM and power", "b": [
            ["p", "PWM is efficient. The pin, or the transistor it drives, is either fully on (almost no voltage across it) or fully off (no current), so very little power is wasted as heat, unlike the linear regulator in lesson 2.4. The <b>average current</b> is the duty cycle times the peak current: an LED drawing 4 mA when on, at 40% duty, averages 0.4 &times; 4 = <b>1.6 mA</b>. That is why PWM is how motors, heaters and LED lights are dimmed or sped up with little waste."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the <code>duty_u16</code> for 10% duty and the average voltage on a 3.3 V pin."],
            ["hint", "2. Write a program that makes the LED look half-bright using gamma correction, and say what duty cycle it uses."],
            ["hint", "3. At what PWM frequency would you get exactly 10,000 steps? What are two reasons you might choose a higher frequency for a motor?"],
            ["hint", "4. A servo needs 1.0, 1.5 and 2.0 ms pulses at 50 Hz. Calculate the three <code>duty_u16</code> values."]
        ]}
    ]
}

LESSON_46 = {
    "title": "Print to the Serial Monitor",
    "deck": "print sends text to the serial monitor. Your program talks to you through it, and debugging an embedded system often means reading what it prints. This lesson covers how to format output, how to read an error, and how to hunt a bug.",
    "sections": [
        {"h": "print, and formatting what it prints", "b": [
            ["code", "py", "print('Hello from the Pico')\nprint('Temperature:', 21.5, 'C')           # items are separated by a space\nprint('a', 'b', 'c', sep='-')                # a-b-c\nprint('loading', end='')                     # no new line afterward\nprint('...')                                 # the same line continues"],
            ["p", "Numbers often print with too many digits. Three ways to format, all available in MicroPython, give the same result:"],
            ["code", "py", "volts = 1.6543210\nprint(f'{volts:.2f} V')            # f-string: 1.65 V\nprint('{:.2f} V'.format(volts))     # format method: 1.65 V\nprint('%.2f V' % volts)             # older style: 1.65 V"],
            ["p", "<code>:.2f</code> means 'a float with 2 digits after the decimal point'. A frequent mistake is joining text and a number with <code>+</code>: <code>'Value: ' + 5</code> raises a <code>TypeError</code>, because a string and an integer cannot be added. Use a comma or an f-string instead."],
            ["predict", {"q": "What does <code>print('a', 3, sep='-')</code> output?", "opts": ["a 3", "a-3", "a3"], "ans": 1, "why": "sep sets the separator between items, so the output is a-3."}],
            ["predict", {"q": "What does <code>print(f'{2.5:.2f}')</code> output?", "opts": ["2.5", "2.50", "2.5.2f"], "ans": 1, "why": "The format .2f shows two digits after the decimal point, so 2.50."}]
        ]},
        {"h": "Printing sensor values, and what printing costs", "b": [
            ["code", "py", "from machine import ADC, Pin\nfrom time import sleep, ticks_ms\n\npot = ADC(Pin(26))\n\nwhile True:\n    raw = pot.read_u16()\n    volts = raw * 3.3 / 65535\n    print(ticks_ms(), raw, round(volts, 3), sep=',')    # a CSV line: time, raw, volts\n    sleep(0.5)"],
            ["p", "Printing in <b>comma-separated</b> form, one reading per line, lets a spreadsheet or a plotting tool read your data directly. It is the output format of the logger you designed in lesson 3.6."],
            ["p", "Printing is <b>not free</b>. Over a serial line at 115,200 baud, each character takes about 10 bit-times (a start bit, eight data bits and a stop bit), so the speed is 115,200 &divide; 10 = <b>11,520 characters a second</b>. A 20-character line takes 20 &divide; 11,520 = <b>1.7 ms</b>, which also means the program cannot print more than about 576 such lines a second. A loop that prints every pass can run far slower than one that does not, and it can bury the output you wanted under a flood of lines. Print what you need, as often as you need it, and no more."],
            ["warn", "Common mistake: a <code>print</code> inside a fast loop with no <code>sleep</code>. The output scrolls too fast to read, and the print itself becomes the slowest part of the program, which can hide the very timing bug you are trying to find."],
            ["predict", {"q": "At 115,200 baud (about 11,520 characters per second), roughly how long does a 40-character line take to send?", "opts": ["About 0.35 ms", "About 3.5 ms", "About 35 ms"], "ans": 1, "why": "40 / 11,520 = 0.0035 s = 3.5 ms."}]
        ]},
        {"h": "Reading a traceback", "b": [
            ["p", "When a program crashes, MicroPython prints a <b>traceback</b>. Read it from the bottom: the last line says <i>what</i> went wrong, and the lines above say <i>where</i>."],
            ["code", "py", "Traceback (most recent call last):\n  File \"main.py\", line 9, in <module>\nNameError: name 'ledd' isn't defined"],
            ["table", ["Error", "Typical cause", "Example"], [
                ["SyntaxError", "Broken grammar, often a missing bracket, quote or colon", "<code>if x == 1</code> with no colon"],
                ["IndentationError", "Inconsistent indentation", "A loop body with mixed 3 and 4 spaces"],
                ["NameError", "A mistyped or undefined name", "<code>ledd.value(1)</code>"],
                ["AttributeError", "A method name that does not exist", "<code>led.valu(1)</code>: 'Pin' object has no attribute 'valu'"],
                ["TypeError", "The wrong kind of value", "<code>'Value: ' + 5</code>, or <code>sleep('1')</code>"],
                ["ValueError", "The right kind of value, but unusable", "<code>int('abc')</code>"],
                ["ZeroDivisionError", "Dividing by zero", "<code>total / count</code> when count is 0"],
                ["IndexError", "A list position that does not exist", "<code>pattern[9]</code> in a list of 5"],
                ["OSError", "A hardware or bus problem", "A device that is not connected"]]],
            ["p", "A program that must keep running cannot just crash because of one bad input. Wrap the risky step in <code>try</code> and <code>except</code> and decide what to do:"],
            ["code", "py", "try:\n    level = int(input('Brightness 0-100: '))     # type a number in the serial monitor\nexcept ValueError:\n    print('please type a whole number')\n    level = 0"],
            ["predict", {"q": "The code <code>raw = pot.read_u16</code> (no brackets) is followed by <code>print(raw)</code>. What happens?", "opts": ["It prints the ADC reading", "It prints a description of the method, not a reading, because read_u16 was never called", "It raises a ZeroDivisionError"], "ans": 1, "why": "Without the brackets the method is not called, so raw holds the method object itself and print shows that, not a number."}]
        ]},
        {"h": "How to hunt a bug", "b": [
            ["p", "Debugging is a method, not luck. The loop that works every time is: (1) <b>reproduce</b> the problem, (2) <b>guess</b> the cause, (3) <b>test the guess</b> with one change or one print, (4) repeat. The most useful tests are cheap ones:"],
            ["table", ["Technique", "How", "Best for"], [
                ["Print the variable", "<code>print('level =', level)</code> just before the line that misbehaves", "A value that is not what you expected"],
                ["Print a checkpoint", "<code>print('got here')</code> inside an <code>if</code> or a loop", "Whether a branch runs at all"],
                ["Print the time", "<code>print(ticks_ms())</code> at two points", "Where the program is slow"],
                ["Shrink the program", "Comment out half the code and see whether the fault remains", "A bug in a long program"],
                ["Check the wiring", "Test the circuit with a separate short program", "Telling a hardware fault from a software one"]]],
            ["p", "Change <b>one thing at a time</b>. If you change three things and the bug goes away, you do not know which change fixed it, and you do not know whether it will return."],
            ["hint", "Find the bug: <code>for i in range(6): print(pattern[i])</code> where <code>pattern = [1, 3, 1, 3, 1]</code>. What error does it raise, and what is the one-character fix?"]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write the line that prints <code>Level: 42%</code> from a variable <code>level = 42</code> using an f-string, and again using <code>.format</code>."],
            ["hint", "2. Write a loop that prints one CSV line each second with the time and the pot voltage to 3 decimal places."],
            ["hint", "3. A program that prints every pass of a loop runs much slower than one that does not. Explain why, with a number."],
            ["hint", "4. A traceback ends with <code>ZeroDivisionError</code> on a line that computes an average. Explain the cause and write the fix."]
        ]}
    ]
}

NOTES = {"4.5": LESSON_45, "4.6": LESSON_46}
