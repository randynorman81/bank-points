"""Unit 8, lessons 8.1 and 8.2."""
from ec.dia import *
from ec.trace import auto_trace

def _car():
    def grp(x, y, w, h, title, items, col):
        o = rect(x, y, w, h, col, "#10141C", 8, 1.5) + label(x + w / 2, y + 17, title, col, 12, "middle", 700)
        for i, it in enumerate(items): o += label(x + w / 2, y + 36 + i * 17, it, INK, 11, "middle", 400)
        return o
    o = grp(10, 10, 200, 112, "Powertrain", ["engine control", "transmission", "battery (electric cars)"], AMB)
    o += grp(222, 10, 200, 112, "Chassis and safety", ["anti-lock brakes and stability", "airbags", "steering assist"], RED)
    o += grp(434, 10, 196, 112, "Body and comfort", ["doors and locks", "lights, wipers, windows", "climate"], ACC)
    o += grp(10, 134, 300, 68, "Driver assistance", ["radar, cameras: automatic braking, lane keeping"], OK)
    o += grp(322, 134, 308, 68, "Infotainment", ["screen, audio, navigation, cellular modem"], LINE)
    o += label(320, 222, "dozens of control units, each with its own sensors and firmware, joined by networks", SOFT, 11, "middle", 400)
    return panel(640, 238, "the control units of a car grouped into powertrain, chassis and safety, body and comfort, driver assistance, and infotainment", o)

def _arb():
    a = [0, 0, 1, 0, 0]; b = [0, 1, 0, 0, 0]; bus = [0, 0, 1, 0, 0]
    x0, w = 100, 62
    def trace(y, bits, col, name, stop=None):
        pts = []; x = x0
        for i, bit in enumerate(bits):
            yy = y if bit else y + 24
            if stop is not None and i >= stop: yy = y if True else yy
            if pts and pts[-1][1] != yy: pts.append((x, pts[-1][1]))
            pts.append((x, yy)); x += w; pts.append((x, yy))
        return wire([(round(p, 1), q) for p, q in pts], col, 3) + label(x0 - 12, y + 18, name, col, 12, "end", 700)
    o = label(320, 18, "both nodes send their ID bits together; a dominant 0 beats a 1", INK, 12, "middle", 700)
    for i in range(5): o += line(x0 + i * w, 34, x0 + i * w, 196, LINE, 1, True) + label(x0 + i * w + w / 2, 206, "bit " + str(10 - i), SOFT, 10.5, "middle", 400)
    o += trace(40, a, ACC, "Node A") + label(x0 + 5 * w + 8, 56, "ID 0x100", ACC, 11, "start", 700)
    o += trace(90, b[:2] + [1, 1, 1], AMB, "Node B") + label(x0 + 5 * w + 8, 106, "ID 0x200 (stops at bit 9)", AMB, 11, "start", 700)
    o += trace(150, bus, OK, "Bus") + label(x0 + 5 * w + 8, 166, "A's bits (A wins)", OK, 11, "start", 700)
    o += label(x0 + 1.5 * w, 82, "B sends 1 but the bus is 0:", RED, 10.5, "middle", 700) + label(x0 + 1.5 * w, 140, "B drops out", RED, 10.5, "middle", 700)
    return panel(640, 218, "CAN arbitration: node A with the lower ID wins at bit 9 while node B withdraws", o)

SPEED_CODE = "data = bytes([0x0B, 0xB8, 0x00, 0x00])\nraw = data[0] * 256 + data[1]\nspeed = raw * 0.01\nprint(speed)"
SPEED_NOTE = lambda ln, v, out: {0: "Four data bytes from a CAN message. By agreement among the designers, the first two bytes carry the vehicle speed.", 1: "Combine the two bytes into one 16-bit number: 11 x 256 + 184 = 3,000.", 2: "The designers decided one unit is 0.01 km/h, so scale it.", 3: "30.0 km/h. Notice that nothing in the message says it is a speed: the meaning lives in a document that every node agrees on."}.get(ln, "")
ARB_CODE = "a = 0x100\nb = 0x200\nwinner = None\nfor bit in range(10, -1, -1):\n    abit = (a >> bit) & 1\n    bbit = (b >> bit) & 1\n    if abit != bbit:\n        winner = 'A' if abit == 0 else 'B'\n        break\nprint(winner)"
ARB_NOTE = lambda ln, v, out: {0: "Node A wants to send ID 0x100 (binary 001 0000 0000).", 1: "Node B wants to send ID 0x200 (binary 010 0000 0000).", 2: "Nobody has won yet.", 3: "Compare the 11 ID bits from the most significant (bit 10) down to the least.", 4: "The bit that node A puts on the bus.", 5: "The bit that node B puts on the bus.", 6: "When they differ, the node sending 0 (dominant) wins, because a 0 overrides a 1 on the wire.", 7: "A sent a 0 and B sent a 1, so A wins; B sees a 0 where it sent 1 and stops sending.", 8: "No more comparing: the winner is decided.", 9: "A wins: the message with the lower ID has priority."}.get(ln, "")

LESSON_81 = {
    "title": "Inside a Car: Control Units",
    "deck": "A modern car is a collection of embedded systems. Each controls one part of the car, and most of them talk to each other. The environment of a car, and what its software is asked to do, are among the harshest in embedded engineering.",
    "sections": [
        {"h": "Dozens of computers", "b": [
            ["p", "An <b>electronic control unit (ECU)</b> is an embedded computer that controls one part of a car: the engine, the brakes, the airbags, the doors. A modern car has dozens, and some models have well over a hundred. Their software is reported to run to well over ten million lines of code, and in some vehicles far more."],
            ["svg", _car()],
            ["table", ["ECU", "Reads", "Controls", "Timing"], [
                ["Engine control", "Crank position, throttle, oxygen, air temperature", "Fuel injectors, spark, throttle", "Hard: sub-millisecond"],
                ["Anti-lock brakes and stability", "Four wheel-speed sensors, steering angle, yaw rate", "Brake pressure valves and pump", "Hard: many times a second"],
                ["Airbag", "Crash accelerometers", "Inflator igniters", "Hard: decision in a few tens of milliseconds"],
                ["Body control", "Door and key signals, light switches", "Locks, lights, windows, wipers", "Soft"],
                ["Battery management (electric cars)", "Voltage and temperature of each cell", "Charging, contactors, cooling", "Hard for safety limits"],
                ["Infotainment and telematics", "Touch, voice, GPS, cellular", "Screen, speakers, modem", "Soft"]]]
        ]},
        {"h": "Real time, in numbers", "b": [
            ["p", "<b>Engine timing.</b> At 6,000 rpm the crankshaft turns 100 times a second, so one revolution takes 60 &divide; 6,000 = <b>10 ms</b> and one degree of rotation lasts 10 ms &divide; 360 = <b>27.8 &micro;s</b>. The controller fires each spark and injector at a particular crank angle, so a timing error of just 100 &micro;s is 100 &divide; 27.8 = <b>3.6 degrees</b> of crank angle, enough to change the engine's performance and its emissions. That is why engine control cannot run on a general operating system that might pause for a millisecond."],
            ["slider", {"label": "Engine speed", "min": 600, "max": 8000, "step": 100, "val": 6000, "unit": " rpm", "f": "function(x){var rev = 60000 / x; return 'One revolution = ' + rev.toFixed(1) + ' ms; one degree of crank angle = ' + (rev / 360 * 1000).toFixed(1) + ' microseconds; a 100 microsecond timing error is ' + (100 / (rev / 360 * 1000)).toFixed(1) + ' degrees.';}"}],
            ["p", "<b>Wheel speed.</b> Each wheel has a toothed <b>tone ring</b> and a sensor that produces a pulse for every tooth (the pulse-counting sensor of lesson 3.1). With 48 teeth on a wheel whose circumference is 2.0 m, a car at 25 m/s turns the wheel 25 &divide; 2.0 = 12.5 times a second, giving 12.5 &times; 48 = <b>600 pulses a second</b>. The brake controller compares the four wheels. The <b>slip ratio</b> is (vehicle speed &minus; wheel speed) &divide; vehicle speed. If the car is at 25 m/s and one wheel's rim speed is 21 m/s, the slip is (25 &minus; 21) &divide; 25 = <b>16%</b>. Anti-lock braking releases and re-applies pressure to hold the slip near 10 to 20%, where tires grip best, and does it many times a second."],
            ["predict", {"q": "At 3,000 rpm, how long does one engine revolution take?", "opts": ["20 ms", "10 ms", "2 ms"], "ans": 0, "why": "3,000 rpm is 50 revolutions a second, so one takes 1/50 s = 20 ms."}],
            ["predict", {"q": "A car travels at 20 m/s and one wheel's rim speed is 16 m/s. What is the slip ratio?", "opts": ["20%", "25%", "80%"], "ans": 0, "why": "(20 - 16) / 20 = 0.20, so 20% slip."}]
        ]},
        {"h": "The environment is hostile", "b": [
            ["table", ["Condition", "What a car ECU must survive", "Compare with"], [
                ["Temperature", "&minus;40 to +125 &deg;C or more (automotive-grade parts, lesson 1.3)", "A desk laptop: 10 to 35 &deg;C"],
                ["Supply voltage", "Nominally 12 V, about 14 V while charging, a dip toward 6 V or lower while the starter cranks, and short spikes of tens of volts when large loads switch off (a 'load dump')", "A phone charger: a steady 5 V"],
                ["Vibration and moisture", "Years of road shock, salt, humidity and condensation", "A living room"],
                ["Electrical noise", "Ignition, motors, radios and wiring running next to each other", "A quiet bench"],
                ["Lifetime", "Fifteen years or more, hundreds of thousands of kilometers, no reboot by a user", "A phone: three years"]]],
            ["p", "Safety-related ECUs follow the standard from lesson 1.4, ISO 26262, which assigns each function an ASIL level from A to D and demands more evidence of correctness at higher levels. A braking system must <b>degrade safely</b>: if the electronics fail, the driver must still have a hydraulic brake. A <b>watchdog timer</b> resets an ECU that stops responding. And updates are now often delivered <b>over the air</b>, which fixes bugs without a visit to the dealer but also creates a path for a mistake, or an attacker, to reach many cars at once."],
            ["predict", {"q": "Why can't engine timing be handled by a program that might pause for a few milliseconds?", "opts": ["At high rpm one degree of crank angle lasts only tens of microseconds", "Engines do not use computers", "Milliseconds are too long to measure"], "ans": 0, "why": "The spark and fuel events are tied to crank angle, and at 6,000 rpm one degree is only 27.8 microseconds, so a millisecond pause is many degrees of error."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. At 4,500 rpm, calculate the revolution time and the duration of one degree of crank angle."],
            ["hint", "2. A wheel has a tone ring with 60 teeth and a circumference of 1.9 m. How many pulses a second does the sensor produce at 30 m/s?"],
            ["hint", "3. A car is at 30 m/s and a locked wheel is at 0 m/s. State the slip ratio, and what the ABS controller does."],
            ["hint", "4. List three ways a car's electronics environment is harsher than a school laptop's, and one engineering response to each."]
        ]}
    ]
}

LESSON_82 = {
    "title": "The Car's Network: CAN Bus",
    "deck": "ECUs share two wires called the CAN bus. Every device hears every message, and the most important message always gets through first. The design is brilliant for reliability, and, as lesson 8.5 shows, it has no built-in defense against a device that lies.",
    "sections": [
        {"h": "Two wires, many nodes", "b": [
            ["p", "<b>CAN</b> (Controller Area Network), developed by Bosch in the 1980s, connects ECUs with a twisted pair, <b>CAN High</b> and <b>CAN Low</b>, as a differential bus like RS-485 in lesson 6.7. Both wires rest at about 2.5 V (a <b>recessive</b> 1). To send a <b>dominant</b> 0, a node drives CAN High up to about 3.5 V and CAN Low down to about 1.5 V. Because one dominant node overrides any number of recessive ones, the bus behaves like a wired AND. A <b>120 &Omega;</b> resistor at each end of the bus absorbs reflections, so a technician measuring across an unpowered bus should find 60 &Omega;. Typical car buses run at 500 kb/s, with CAN FD reaching several Mb/s in its data phase."]
        ]},
        {"h": "Messages and IDs", "b": [
            ["p", "CAN has no addresses. A message has an <b>ID</b> (11 bits in the standard format, so 2,048 possible IDs) that says <i>what it is about</i>, and every node receives it and decides whether it cares. The data is 0 to 8 bytes (up to 64 in CAN FD), followed by a 15-bit CRC for error checking and an acknowledgement slot."],
            ["table", ["Field", "Bits", "Job"], [["Start of frame", "1", "Wakes receivers"], ["ID", "11", "Says what the message is, and sets its priority"], ["Control (RTR, IDE, reserved, DLC)", "7", "How many data bytes follow"], ["Data", "0 to 64", "The payload"], ["CRC", "15 + 1", "Detects errors"], ["ACK", "2", "Any receiver that got it correctly pulls a 0"], ["End of frame", "7", "Frame over"]]],
            ["p", "The meaning of the bytes is not in the message. It is in a design document that every maker's engineers agree on. For example, ID 0x1A0 might carry vehicle speed in its first two bytes in units of 0.01 km/h:"],
            ["trace", auto_trace(SPEED_CODE, SPEED_NOTE)],
            ["p", "<b>Worked example: frame time.</b> A standard frame with 8 data bytes is 1 + 11 + 7 + 64 + 16 + 2 + 7 = <b>108 bits</b> (plus a 3-bit gap, and extra stuffed bits: after five identical bits the sender inserts an opposite bit to keep the clock synchronized, adding up to about 20% in the worst case). At 500 kb/s, 108 bits take 108 &divide; 500,000 = <b>216 &micro;s</b>. A message sent every 10 ms therefore uses 216 &micro;s &divide; 10 ms = <b>2.16%</b> of the bus."],
            ["slider", {"label": "Messages on the bus, each 8 bytes, sent every 10 ms (500 kb/s)", "min": 1, "max": 60, "step": 1, "val": 20, "unit": " messages", "f": "function(x){var load = x * 108 / 500000 / 0.010 * 100; return 'Bus load = ' + x + ' x 2.16% = ' + load.toFixed(0) + '%.' + (load > 100 ? ' IMPOSSIBLE: the bus cannot carry this much. Messages would be delayed or lost.' : (load > 50 ? ' Heavy: engineers usually design to keep it below about 50 to 70% so that urgent messages are never late.' : ' Comfortable.'));}"}],
            ["predict", {"q": "A CAN message of 108 bits is sent on a 500 kb/s bus. How long does it take?", "opts": ["216 microseconds", "2.16 milliseconds", "21.6 microseconds"], "ans": 0, "why": "108 / 500,000 = 0.000216 s = 216 microseconds."}],
            ["predict", {"q": "A bus carries 30 messages, each 108 bits, every 10 ms at 500 kb/s. What is the bus load?", "opts": ["About 65%", "About 30%", "About 100%"], "ans": 0, "why": "Each uses 2.16%, so 30 x 2.16% = 64.8%."}]
        ]},
        {"h": "Arbitration: the lowest ID wins", "b": [
            ["p", "If two nodes start sending at the same moment, there is no collision and no lost message. Each node listens to the bus while it sends its ID. A node that sends a recessive 1 but reads a dominant 0 knows that someone with a <b>lower ID</b> is also sending, so it stops and waits. The winner continues without losing a bit. This is <b>bitwise arbitration</b>, and it gives priority for free: the lower the ID, the more important the message."],
            ["svg", _arb()],
            ["trace", auto_trace(ARB_CODE, ARB_NOTE)],
            ["p", "So a crash signal is given a low ID and can never be delayed by a radio update with a high one. The same property can be abused: a node that sends the lowest possible ID, constantly, wins every arbitration and leaves the bus no room for anyone else. At 500 kb/s, a node sending back-to-back frames of 108 bits needs only 108 &divide; 500,000 = 216 &micro;s per frame to use 100% of the bus, and every other message is then starved. CAN trusts every node on it. That trust is the weakness the next lessons examine."]
        ]},
        {"h": "Other in-vehicle networks", "b": [
            ["table", ["Network", "Speed", "Cost", "Used for"], [["LIN", "up to 19.2 kb/s", "Lowest", "Seat, mirror and window switches"], ["CAN", "125 kb/s to 1 Mb/s", "Low", "Powertrain, chassis, body"], ["CAN FD", "up to several Mb/s", "Low", "Newer high-data-rate control"], ["FlexRay", "10 Mb/s", "Higher", "Time-triggered safety systems (less used now)"], ["Automotive Ethernet", "100 Mb/s and up", "Higher", "Cameras, radar data, infotainment, backbones"]]],
            ["predict", {"q": "Node A sends ID 0x0C0 and node B sends ID 0x1F0 at the same time. Which message goes first?", "opts": ["0x0C0, the lower ID", "0x1F0, the higher ID", "Both are lost"], "ans": 0, "why": "The lower ID has more leading dominant 0 bits and wins arbitration; the other node waits and retries."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the time of a 108-bit frame at 250 kb/s and at 1 Mb/s, and the bus load of 40 such frames every 20 ms at 500 kb/s."],
            ["hint", "2. Three nodes send IDs 0x2A0, 0x0F5 and 0x7FF together. Put them in the order the bus will carry them."],
            ["hint", "3. A message carries the bytes 0x13 0x88 for an engine speed in units of 0.25 rpm. Decode it."],
            ["hint", "4. Explain why a node that sends constant ID 0x000 messages can disable the whole bus, using the arbitration rule."]
        ]}
    ]
}

NOTES = {"8.1": LESSON_81, "8.2": LESSON_82}
