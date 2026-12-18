"""Unit 1, lessons 1.1 and 1.2."""
from ec.dia import *
from ec import u1_old_svgs as old

# ---------------------------------------------------------------- 1.1
# memory sizes on a log scale: bar length = log10(bytes)
def _ram_chart():
    rows = [("Arduino Uno (ATmega328P)", "2 KB", 3.31, ACC), ("Raspberry Pi Pico (RP2040)", "264 KB", 5.42, ACC),
            ("Raspberry Pi 4 (2 GB)", "2 GB", 9.33, AMB), ("Typical laptop", "16 GB", 10.23, AMB)]
    o = text(330, 20, "RAM on a log scale: each step to the right is 10&times; more", 13, MU)
    for i, (name, lab, lg, col) in enumerate(rows):
        y = 40 + i * 46; w = lg * 33
        o += text(10, y + 20, name, 12.5, DK, "start") + rect(210, y, w, 28, col, BG, 4, 2) + text(210 + w + 8, y + 19, lab, 13, CD if col == ACC else AD, "start", 700)
    return svg(660, 230, "RAM of four computers on a log scale", o)

LESSON_11 = {
    "title": "What Makes a Computer Embedded?",
    "deck": "A laptop can run almost any program. The computer inside a microwave can run exactly one. That difference, and the engineering limits that come with it, is what this course is about.",
    "sections": [
        {"h": "Two kinds of computers", "b": [
            ["p", "A <b>general-purpose computer</b>, such as a laptop or a phone, is built to run programs nobody has written yet. Install a game, a spreadsheet or a compiler and the same hardware does all three. What the machine does is decided by the person using it, at the moment they use it."],
            ["p", "An <b>embedded system</b> is a computer built into a larger product to do one specific job as part of that product. The microwave's computer runs the timer, reads the door switch and switches the magnetron. It cannot run apps, and nobody expects it to. What it does was decided by an engineer before the product left the factory."],
            ["svg", old.GENERAL_VS_EMBEDDED],
            ["p", "Notice that the embedded system is not defined by being small or cheap, although it usually is. It is defined by its <b>job</b>: a fixed function, tightly connected to the physical world, built into something that is not primarily sold as a computer. Nobody buys a washing machine to own a computer. They buy it to get clothes clean, and the computer is a hidden part that makes that happen."],
            ["hint", "Before you read on, write down one device in your pocket or bag that contains an embedded system and one that contains a general-purpose computer. Which was harder to decide?"]
        ]},
        {"h": "A working definition, and where it blurs", "b": [
            ["p", "Engineers use four questions to decide whether a computer is embedded. None of them is a perfect test, but together they sort almost everything."],
            ["table", ["Question", "Embedded system", "General-purpose computer"], [
                ["Who chooses the job?", "The manufacturer, once, at design time", "The user, any time"],
                ["How does the software change?", "Rarely; a firmware update, if at all", "Constantly; apps are installed and removed"],
                ["What does it connect to?", "Sensors and actuators in the physical world", "Screen, keyboard, storage and network"],
                ["What does a failure cost?", "Possibly injury, damage or a recall", "Usually lost time or lost work"]]],
            ["p", "The boundary is blurry on purpose. A smart TV runs a full operating system and installs apps, yet it is sold as a television. A modern phone is a general-purpose computer that contains many embedded systems: the touchscreen controller, the battery-management chip, the cellular modem and the fingerprint reader each run their own fixed program on their own chip. The useful habit is to ask the four questions about each component, not about the product as a whole."],
            ["predict", {"q": "A fingerprint-reader chip inside a phone has its own processor and runs one fixed program that was installed at the factory. How should an engineer classify that chip?", "opts": ["General-purpose, because it is inside a phone", "Embedded, because it has one fixed job inside a larger product", "Neither, because it is too small to be a computer"], "ans": 1, "why": "Classify each component by its own job. The phone is general-purpose as a whole, but this chip has one fixed function and nobody installs apps on it."}]
        ]},
        {"h": "How much computer is that?", "b": [
            ["p", "The two kinds of computer sit at very different points on the scale. The table gives typical figures from manufacturer datasheets. The microcontrollers are the chips you will program in this course."],
            ["table", ["Computer", "Processor", "Clock", "RAM", "Program storage", "Operating system"], [
                ["Arduino Uno (ATmega328P)", "8-bit AVR", "16 MHz", "2 KB", "32 KB flash", "none"],
                ["Raspberry Pi Pico (RP2040)", "dual-core 32-bit Arm Cortex-M0+", "up to 133 MHz", "264 KB", "2 MB flash on the board", "none (your MicroPython is the firmware)"],
                ["Raspberry Pi 4", "quad-core 64-bit Arm Cortex-A72", "1.5 GHz", "1 to 8 GB", "microSD card", "Linux"],
                ["Typical laptop", "multi-core 64-bit", "2 to 5 GHz", "8 to 32 GB", "256 GB or more", "Windows, macOS or Linux"]]],
            ["svg", _ram_chart()],
            ["p", "<b>Worked example.</b> How many Arduino Uno memories fit inside a 16 GB laptop? Convert both to bytes using powers of two. 16 GB is 2<sup>4</sup> &times; 2<sup>30</sup> = 2<sup>34</sup> bytes. 2 KB is 2 &times; 2<sup>10</sup> = 2<sup>11</sup> bytes. Divide: 2<sup>34</sup> &divide; 2<sup>11</sup> = 2<sup>23</sup> = 8,388,608. The laptop has more than eight million times as much memory, and yet the Uno is enough to run a thermostat, a traffic light or a garage-door controller."],
            ["predict", {"q": "About how many times more RAM does a 16 GB laptop have than an Arduino Uno with 2 KB?", "opts": ["About 8 thousand times", "About 8 million times", "About 8 billion times"], "ans": 1, "why": "16 GB is 2^34 bytes and 2 KB is 2^11 bytes. 2^34 / 2^11 = 2^23, which is about 8.4 million."}],
            ["p", "Speed is the other half of the story. The time for one clock cycle is the reciprocal of the clock frequency, so <b>period = 1 &divide; frequency</b>. Try the slider: at 16 MHz one cycle lasts 62.5 nanoseconds, and at 133 MHz it lasts 7.5 nanoseconds."],
            ["slider", {"label": "Clock speed", "min": 1, "max": 4000, "step": 1, "val": 16, "unit": " MHz", "f": "function(x){return 'One clock cycle lasts ' + (1000 / x).toFixed(2) + ' ns, and the chip can run up to ' + (x * 1000000).toLocaleString() + ' cycles every second.';}"}],
            ["warn", "Common mistake: assuming a faster, bigger chip is a better embedded design. A bigger chip costs more, uses more power and has more that can fail. Engineers choose the <i>smallest</i> chip that does the job with room to spare."]
        ]},
        {"h": "The five constraints that shape every design", "b": [
            ["p", "A laptop designer can throw hardware at a problem. An embedded designer almost never can, because every product has limits that the customer will never see but that decide every choice. Five of them come up again and again."],
            ["table", ["Constraint", "Why it matters", "Example"], [
                ["Cost", "A saving of a few cents is multiplied by every unit sold", "A toy sells millions, so a 10-cent cheaper chip is worth real money"],
                ["Power", "Batteries run out and heat has to go somewhere", "A smoke alarm must run for years on one battery"],
                ["Size", "The computer has to fit in the product", "A hearing aid fits its processor, battery and microphone in a space smaller than your thumb"],
                ["Timing", "The system must react within a deadline", "An airbag controller has milliseconds to decide"],
                ["Reliability and safety", "Nobody can reboot it or fix it in the field", "A pacemaker runs untouched for years inside a person"]]],
            ["p", "<b>Worked example: why cents matter.</b> A manufacturer finds a microcontroller that costs 10 cents less and still does the job. The product sells 2,000,000 units a year. The saving is 2,000,000 &times; $0.10 = <b>$200,000 every year</b>, from one part number. This is why embedded engineers argue over a few kilobytes of memory."],
            ["predict", {"q": "A design change saves $0.05 per unit on a product that sells 3,000,000 units. What is the total saving?", "opts": ["$15,000", "$150,000", "$1,500,000"], "ans": 1, "why": "3,000,000 x $0.05 = $150,000."}]
        ]},
        {"h": "Real time means a deadline, not a high speed", "b": [
            ["p", "A system is <b>real time</b> if the correctness of its answer depends on <i>when</i> it arrives as well as on <i>what</i> it is. A correct decision that arrives late is a wrong decision."],
            ["table", ["Kind", "What a missed deadline means", "Examples"], [
                ["Hard real time", "The system has failed, possibly dangerously", "Airbag controller, anti-lock brakes, pacemaker, flight controls"],
                ["Soft real time", "Quality gets worse but the system still works", "Video playback dropping a frame, a thermostat display updating a second late"]]],
            ["p", "<b>Worked example: turning time into distance.</b> A car is traveling at 90 km/h. That is 90,000 m &divide; 3,600 s = <b>25 m/s</b>. If the stability controller takes 40 ms to react, the car moves 25 &times; 0.040 = <b>1.0 m</b> before the correction begins. If the same controller were delayed by a full second, the car would travel 25 m, which is about six car lengths. Deadlines in embedded systems are set by physics, not by preference."],
            ["predict", {"q": "A car travels at 25 m/s. A controller takes 40 ms to respond. How far does the car move before the response starts?", "opts": ["0.1 m", "1.0 m", "10 m"], "ans": 1, "why": "Distance = speed x time = 25 m/s x 0.040 s = 1.0 m."}],
            ["predict", {"q": "A video doorbell occasionally shows one frame a fraction of a second late. Is this a hard or a soft real-time failure?", "opts": ["Hard, because any late frame is a failure", "Soft, because the quality drops but the doorbell still works", "Neither, because video is not real time"], "ans": 1, "why": "Nothing dangerous happens and the doorbell keeps working, so the deadline is soft."}],
            ["warn", "Common mistake: thinking real time means fast. A system with a one-second deadline that always answers in 0.9 seconds is real time. A system that answers in 1 millisecond on average but sometimes takes 3 seconds is not."]
        ]},
        {"h": "Firmware: the program nobody sees", "b": [
            ["p", "The program inside an embedded system is called <b>firmware</b>. It is stored in <b>flash</b> memory, which keeps its contents with the power off, and the processor runs it from the moment power arrives. A small controller's whole firmware might be this short:"],
            ["code", "py", "# firmware for a very simple toaster (pseudocode in Python style)\nwhile True:\n    if lever_down() and not door_open():\n        heater_on()\n        wait(timer_seconds)\n        heater_off()\n        lever_up()"],
            ["p", "That is the entire product behavior, and each line touches the physical world. Flash memory can only be rewritten a limited number of times: the ATmega328P datasheet specifies 10,000 write and erase cycles for its flash. A phone app can be updated daily. Firmware is updated rarely, because every update is a risk. A failed update can leave a device that will not start, which engineers call <b>bricking</b> it."],
            ["p", "This leads to the question that the whole course returns to: <b>who decides what the system does, and what happens when that decision is wrong?</b> The engineer decides once, long before the situation arises, and the device has to cope with every situation the engineer imagined and many they did not."],
            ["hint", "Pick a product that gets over-the-air software updates, such as a car, a thermostat or a TV. Who benefits from being able to update it, and what new risks does that ability create?"]
        ]},
        {"h": "Check yourself", "b": [
            ["p", "These are the kind of questions the unit check and the practice test will ask. Answer them in full sentences before you move on."],
            ["hint", "1. Give two reasons a washing machine is an embedded system and a school laptop is not, using the four questions in this lesson."],
            ["hint", "2. A thermostat costs $25 and has a $1.20 controller. Explain why the designers might refuse to upgrade to a $6 controller that is 100 times faster."],
            ["hint", "3. A robot arm in a factory must stop within 20 ms when a guard door opens. A technician says the controller is fast enough because it runs at 200 MHz. Explain what is wrong with that argument."]
        ]}
    ]
}

# ---------------------------------------------------------------- 1.2
def _closed_loop():
    o = ""
    o += rect(20, 60, 130, 60, ACC) + text(85, 85, "Sensor", 15, INK, "middle", 700) + text(85, 105, "measures the world", 11, SOFT)
    o += rect(205, 60, 150, 60, AMB) + text(280, 85, "Controller", 15, INK, "middle", 700) + text(280, 105, "compares, decides", 11, SOFT)
    o += rect(410, 60, 130, 60, ACC) + text(475, 85, "Actuator", 15, INK, "middle", 700) + text(475, 105, "changes the world", 11, SOFT)
    o += rect(205, 170, 150, 50, LINE) + text(280, 192, "Physical process", 13, INK, "middle", 700) + text(280, 209, "room, motor, car", 11, SOFT)
    o += arrow(150, 90, 205, 90) + arrow(355, 90, 410, 90)
    o += arrow(475, 120, 475, 195) + arrow(475, 195, 355, 195) + arrow(205, 195, 85, 195) + arrow(85, 195, 85, 120)
    o += text(280, 30, "setpoint (what you want)", 12, AD) + arrow(280, 38, 280, 58, AMB)
    o += text(560, 160, "", 11, SOFT)
    return svg(580, 240, "closed loop: sensor, controller, actuator, physical process, back to the sensor", o)

def _hysteresis():
    # temperature oscillating inside a band, heater state underneath
    x0, y0, W, H = 60, 20, 470, 130
    def Y(t): return y0 + H - (t - 19.5) / 3.0 * H
    o = line(x0, Y(21.5), x0 + W, Y(21.5), RED, 1.5, True) + text(x0 - 6, Y(21.5) + 4, "21.5", 11, RD, "end") + text(x0 + W + 4, Y(21.5) + 4, "off above", 11, RD, "start")
    o += line(x0, Y(20.5), x0 + W, Y(20.5), OK, 1.5, True) + text(x0 - 6, Y(20.5) + 4, "20.5", 11, GD, "end") + text(x0 + W + 4, Y(20.5) + 4, "on below", 11, GD, "start")
    pts = [(a * 470 / 520, b) for a, b in [(0, 20.2), (40, 20.6), (80, 21.0), (120, 21.5), (150, 21.6), (200, 21.2), (250, 20.8), (290, 20.5), (310, 20.4), (360, 20.8), (410, 21.2), (450, 21.5), (480, 21.6), (520, 21.3)]]
    o += poly([(round(x0 + a, 1), round(Y(b), 1)) for a, b in pts])
    o += text(x0 - 6, y0 + 8, "&deg;C", 11, MU, "end")
    o += text(x0 + 60, y0 + H + 28, "heater ON", 12, GD) + text(x0 + 195, y0 + H + 28, "heater OFF", 12, RD) + text(x0 + 355, y0 + H + 28, "heater ON", 12, GD)
    o += text(x0 + W / 2, y0 + H + 52, "time", 11, MU)
    return svg(640, 215, "temperature rising and falling between 20.5 and 21.5 degrees as the heater switches", o)

LESSON_12 = {
    "title": "Sense, Decide, Act",
    "deck": "Almost every embedded system is a loop: measure the world, decide what to do, and change the world. This lesson turns that sentence into numbers you can calculate.",
    "sections": [
        {"h": "The loop, and why it never stops", "b": [
            ["p", "Inputs come from <b>sensors</b>, which turn a physical quantity such as heat, light or position into an electrical signal. The program is the <b>decision</b>. The outputs go to <b>actuators</b>, which turn an electrical signal back into something physical: motion, light, sound or heat."],
            ["svg", old.SENSE_DECIDE_ACT],
            ["p", "The key word is <i>loop</i>. A laptop program usually starts, does a job and ends. Embedded firmware starts when power arrives and then runs this cycle until power is removed, many times per second. The actuator changes the world, the sensor sees the change, and the cycle begins again. Engineers call that <b>feedback</b>."],
            ["p", "<b>Open loop</b> versus <b>closed loop</b> is the first design decision. A toaster that pops up after a fixed time is open loop: it never checks the toast. A thermostat is closed loop: it keeps measuring the room and corrects its action based on what it sees."],
            ["svg", _closed_loop()],
            ["predict", {"q": "A basic toaster heats for a fixed number of seconds and then pops up, no matter how brown the bread is. What kind of control is that?", "opts": ["Closed loop, because it has a timer", "Open loop, because nothing measures the result", "Neither, because it has no processor"], "ans": 1, "why": "Nothing measures the toast, so the output is never corrected by the result. That is open loop."}]
        ]},
        {"h": "Sensing: from physical quantity to a number", "b": [
            ["p", "A microcontroller only understands numbers, so a sensor's voltage has to be converted. The chip that does it is an <b>analog-to-digital converter</b> (ADC). An <i>n</i>-bit ADC divides the range from 0 V to its reference voltage into 2<sup>n</sup> steps."],
            ["table", ["Board", "ADC", "Steps", "Reference", "Size of one step"], [
                ["Arduino Uno", "10-bit", "1,024 (0 to 1,023)", "5 V", "5 &divide; 1,024 = 4.88 mV"],
                ["Raspberry Pi Pico", "12-bit", "4,096 (0 to 4,095)", "3.3 V", "3.3 &divide; 4,096 = 0.81 mV"]]],
            ["p", "The Pico's MicroPython function <code>read_u16()</code> scales the 12-bit result up to a 16-bit range, 0 to 65,535, so the same code works on boards with different converters. The formula to get back to volts is <b>voltage = reading &times; reference &divide; number of steps</b>."],
            ["p", "<b>Worked example: a temperature sensor.</b> The TMP36 sensor outputs 0.5 V at 0 &deg;C and adds 10 mV for every degree, so <b>T = (V &minus; 0.5) &divide; 0.01</b>. An Uno reads 153 on its 10-bit ADC. Step 1: V = 153 &times; 5 &divide; 1,024 = 0.747 V. Step 2: T = (0.747 &minus; 0.5) &divide; 0.01 = <b>24.7 &deg;C</b>. Move the slider to see how the number the program sees becomes the temperature."],
            ["slider", {"label": "ADC reading (Uno, 10-bit)", "min": 0, "max": 1023, "step": 1, "val": 153, "unit": "", "f": "function(x){return (x * 5 / 1024).toFixed(3) + ' V, which is ' + (((x * 5 / 1024) - 0.5) * 100).toFixed(1) + ' degrees C on a TMP36';}"}],
            ["predict", {"q": "A 10-bit ADC with a 5 V reference returns 768. What voltage is that?", "opts": ["2.50 V", "3.75 V", "4.80 V"], "ans": 1, "why": "768 x 5 / 1024 = 3.75 V."}],
            ["predict", {"q": "How many different values can a 12-bit ADC report?", "opts": ["1,024", "4,096", "65,536"], "ans": 1, "why": "2^12 = 4,096 values, from 0 to 4,095."}],
            ["predict", {"q": "A TMP36 outputs 0.62 V. What is the temperature? (T = (V - 0.5) / 0.01)", "opts": ["12 degrees C", "62 degrees C", "120 degrees C"], "ans": 0, "why": "(0.62 - 0.5) / 0.01 = 12 degrees C."}],
            ["warn", "Common mistake: forgetting that the sensor's own formula comes from its datasheet. Each sensor has a different offset and scale, and using the wrong one gives a confident, wrong number."]
        ]},
        {"h": "Deciding: thresholds and hysteresis", "b": [
            ["p", "The simplest decision is a <b>threshold</b>: if the temperature is below 21 &deg;C, turn the heater on. This has a flaw. When the temperature is exactly around 21 &deg;C, noise makes the reading wobble above and below the line, and the heater switches on and off many times a second. That wears out the relay and wastes energy."],
            ["p", "The fix is <b>hysteresis</b>: use two thresholds. Turn the heater <i>on</i> below 20.5 &deg;C and <i>off</i> above 21.5 &deg;C. In between, the heater keeps doing whatever it was already doing. The <b>setpoint</b> is 21 &deg;C and the band is &plusmn;0.5 &deg;C."],
            ["svg", _hysteresis()],
            ["trace", {"lang": "py", "code": ["heating = False", "for temp in [20.2, 20.8, 21.7, 21.2]:", "    if temp < 20.5:", "        heating = True", "    elif temp > 21.5:", "        heating = False", "    print(temp, heating)"], "steps": [
                [0, {"heating": "False"}, "", "The heater starts off."],
                [1, {"heating": "False", "temp": "20.2"}, "", "First reading: 20.2 degrees."],
                [2, {"heating": "False", "temp": "20.2"}, "", "20.2 is below 20.5, so the first test is true."],
                [3, {"heating": "True", "temp": "20.2"}, "", "Heater on."],
                [6, {"heating": "True", "temp": "20.2"}, "20.2 True", "Print the reading and the heater state."],
                [1, {"heating": "True", "temp": "20.8"}, "", "Second reading: 20.8 degrees."],
                [2, {"heating": "True", "temp": "20.8"}, "", "20.8 is not below 20.5, so the first test is false."],
                [4, {"heating": "True", "temp": "20.8"}, "", "20.8 is not above 21.5 either, so nothing changes. This is the hysteresis band."],
                [6, {"heating": "True", "temp": "20.8"}, "20.8 True", "The heater is still on even though 20.8 is above 20.5."],
                [1, {"heating": "True", "temp": "21.7"}, "", "Third reading: 21.7 degrees."],
                [4, {"heating": "True", "temp": "21.7"}, "", "21.7 is above 21.5, so the elif test is true."],
                [5, {"heating": "False", "temp": "21.7"}, "", "Heater off."],
                [6, {"heating": "False", "temp": "21.7"}, "21.7 False", "Print."],
                [1, {"heating": "False", "temp": "21.2"}, "", "Fourth reading: 21.2 degrees."],
                [4, {"heating": "False", "temp": "21.2"}, "", "21.2 is inside the band, so nothing changes."],
                [6, {"heating": "False", "temp": "21.2"}, "21.2 False", "The heater stays off even though 21.2 is below the 21.5 limit. The band stops it from switching back on too soon."]]}],
            ["predict", {"q": "The heater is ON and the thermostat reads 21.0 &deg;C. Using the 20.5 / 21.5 band, what does the heater do?", "opts": ["Turns off, because 21.0 is above the 20.5 turn-on point", "Stays on, because 21.0 has not reached the 21.5 turn-off point", "Turns off, because 21.0 equals the setpoint"], "ans": 1, "why": "Inside the band the heater keeps its previous state. It only turns off above 21.5."}],
            ["hint", "Try it on paper: use the same code with readings 20.4, 21.0, 21.6, 21.0, 20.4. What is the heater state after each reading?"]
        ]},
        {"h": "Acting: what a pin can and cannot do", "b": [
            ["p", "A microcontroller pin makes a voltage, but only a tiny current. An Arduino Uno pin is rated for about 20 mA in normal use and an absolute maximum of 40 mA, and a Pico pin supplies 4 mA by default and up to 12 mA when configured. That is enough for an LED or to drive a transistor, but a motor, a relay coil or a heating element needs far more. The pin therefore switches a <b>driver</b> (a transistor, a relay or a motor driver chip), and the driver switches the big current from a separate supply."],
            ["p", "<b>Worked example: an LED resistor.</b> An LED with a forward voltage of about 2.0 V and a target current of 10 mA, on a 5 V pin, needs a resistor of R = (5 &minus; 2.0) &divide; 0.010 = <b>300 &Omega;</b>. The next standard value is 330 &Omega;, which gives 9.1 mA. You will build this in Unit 2."],
            ["predict", {"q": "Why can't an Arduino pin drive a 500 mA motor directly?", "opts": ["The pin can only supply a few tens of milliamps, so a driver must switch the motor's current", "The pin outputs the wrong kind of voltage", "Motors cannot be controlled digitally"], "ans": 0, "why": "A pin is rated for tens of milliamps at most. A transistor or motor driver switches the larger current."}]
        ]},
        {"h": "How often should the loop run?", "b": [
            ["p", "Every loop takes time, and that time sets how quickly the system can notice change. If a loop reads the sensor, makes a decision and then waits 250 ms, it samples about four times a second. <b>Sample rate = 1 &divide; loop time</b>. A room's temperature changes over minutes, so one reading a second is plenty. The speed of a motor shaft changes in milliseconds, so it needs hundreds or thousands of readings a second."],
            ["p", "A reliable rule of thumb is to sample at least <b>twice as fast as the fastest change you need to see</b>. A signal that wiggles 20 times a second is invisible to a loop that samples 10 times a second."],
            ["p", "Sensors are noisy, so single readings can jump. Averaging <i>N</i> independent readings reduces random noise by a factor of &radic;<i>N</i>. Sixteen readings give four times less noise, at the price of a slower response. That trade, speed against smoothness, appears in every sensor system."],
            ["predict", {"q": "A loop reads a sensor, spends 10 ms on work and then waits 250 ms. About how many readings does it take per second?", "opts": ["About 4", "About 25", "About 250"], "ans": 0, "why": "The loop takes 260 ms, so 1 / 0.26 is about 3.8 readings per second."}],
            ["predict", {"q": "Averaging 16 independent readings reduces random noise by about what factor?", "opts": ["2", "4", "16"], "ans": 1, "why": "Noise falls by the square root of N, and the square root of 16 is 4."}],
            ["p", "In the next units you will meet two ways to wait for input. With <b>polling</b>, the program keeps checking. With an <b>interrupt</b>, the hardware stops the program when something happens. Polling is simple but can miss a fast event if the loop is busy, and interrupts are fast but harder to get right."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Pick a device in your kitchen. Name the sensor, the quantity it measures, the decision and the actuator. Is it open loop or closed loop, and how do you know?"],
            ["hint", "2. A water-tank controller turns the pump on at 30 cm and off at 80 cm. Explain what this band does that a single threshold at 55 cm would not."],
            ["hint", "3. A 12-bit ADC on a 3.3 V board reads 2,048. Calculate the voltage and show each step."],
            ["hint", "4. A sensor loop samples at 5 Hz. A machine vibrates at 8 Hz. Will this loop see the vibration correctly? Use the twice-as-fast rule to explain."]
        ]}
    ]
}

NOTES = {"1.1": LESSON_11, "1.2": LESSON_12}
