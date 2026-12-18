"""Unit 2, lessons 2.1 and 2.2."""
from ec.dia import *

def _volt_circuit():
    g = battery_v(70, 50) + label(70, 112, "1.5 V cell", INK, 12)
    g += wire([(70, 50), (70, 35), (150, 35)]) + led_h(150, 35, RED) + wire([(202, 35), (330, 35), (330, 100), (70, 100), (70, 80)])
    g += dot(150, 35) + dot(202, 35)
    g += wire([(150, 35), (150, 85), (161, 85)]) + meter(176, 85, "V") + wire([(191, 85), (202, 85), (202, 35)])
    g += label(300, 58, "wire", SOFT, 11, "middle", 400)
    o = f'<g transform="translate(20,16)">{g}</g>' + label(100, 20, "LED", RED, 13, "middle", 700) + label(230, 152, "the meter touches two points and reads the difference", AMB, 12)
    return panel(470, 165, "a cell lights an LED and a voltmeter is connected across the LED", o)

def _current_loop():
    o = battery_v(60, 55) + wire([(60, 55), (60, 35), (120, 35)]) + resistor_h(120, 35, 64) + wire([(184, 35), (210, 35)]) + led_h(210, 35, RED) + wire([(262, 35), (330, 35), (330, 58)])
    o += meter(330, 73, "A", AMB) + wire([(330, 88), (330, 105), (60, 105), (60, 85)])
    o += arrow(95, 22, 112, 22, ACC) + arrow(280, 22, 300, 22, ACC) + arrow(200, 118, 180, 118, ACC)
    o += label(152, 22, "9.1 mA", ACC, 12) + label(335, 22, "9.1 mA", ACC, 12, "start") + label(240, 135, "9.1 mA", ACC, 12)
    o += label(152, 64, "330 &Omega;", AMB, 12) + label(236, 64, "LED", RED, 12) + label(398, 77, "ammeter in the loop", AMB, 11.5, "start", 400)
    return panel(560, 150, "series loop with a resistor, an LED and an ammeter; the same current flows everywhere in the loop", o)

# ---------------------------------------------------------------- 2.1
LESSON_21 = {
    "title": "Voltage: The Push That Moves Charge",
    "deck": "Voltage is the push that makes charge move. It is the quantity you will measure, supply and misjudge more than any other in this course, so it is worth understanding exactly.",
    "sections": [
        {"h": "Voltage is a difference", "b": [
            ["p", "<b>Voltage</b> is the difference in electrical energy, per unit of charge, between two points. It is measured in <b>volts (V)</b>. One volt means that one joule of energy is given to (or taken from) each coulomb of charge that moves between the two points: <b>1 V = 1 J &divide; 1 C</b>."],
            ["p", "A common picture is water in pipes. A tank on a hill pushes water down a pipe, and the higher the tank, the harder the push. Voltage is the height of the tank, and the battery is the pump that keeps lifting the water back up. The picture is useful, but remember where it stops working: water pressure can be measured at a single point, while voltage never can."],
            ["svg", _volt_circuit()],
            ["p", "<b>Worked example.</b> A 1.5 V cell pushes 2 coulombs of charge around a circuit. The cell supplies energy = voltage &times; charge = 1.5 V &times; 2 C = <b>3 J</b>. If it pushes 4 coulombs, it supplies 6 J. That is why a battery with more stored charge lasts longer at the same voltage, which we use in lesson 2.6."],
            ["slider", {"label": "Charge pushed through a 1.5 V cell", "min": 0, "max": 20, "step": 0.5, "val": 2, "unit": " C", "f": "function(x){return 'Energy supplied = 1.5 V x ' + x + ' C = ' + (1.5 * x).toFixed(1) + ' J';}"}],
            ["predict", {"q": "A 3 V coin cell pushes 5 coulombs of charge through a circuit. How much energy does it supply?", "opts": ["1.7 J", "8 J", "15 J"], "ans": 2, "why": "Energy = voltage x charge = 3 V x 5 C = 15 J."}]
        ]},
        {"h": "Always between two points: reference and ground", "b": [
            ["p", "When someone says a wire is at 5 V, they mean 5 V <i>above some reference</i>. In nearly every circuit that reference is called <b>ground</b> (GND) and is defined as 0 V. Every voltage you read from a datasheet or a schematic, such as 3.3 V or 5 V, is a voltage <b>relative to ground</b>."],
            ["p", "Because voltage is a difference, you can find the voltage between any two points by subtraction. If point A is 4.5 V above ground and point B is 1.5 V above ground, the voltage between A and B is 4.5 &minus; 1.5 = <b>3.0 V</b>. Four 1.5 V cells in a row make a node that is 1.5, 3.0, 4.5 and 6.0 V above the bottom of the stack, and every pair of nodes differs by a multiple of 1.5 V."],
            ["predict", {"q": "Point A measures 4.5 V above ground and point B measures 1.5 V above ground. A voltmeter is connected between A and B. What does it read (ignoring the sign)?", "opts": ["1.5 V", "3.0 V", "6.0 V"], "ans": 1, "why": "The meter reads the difference between the two points: 4.5 - 1.5 = 3.0 V."}],
            ["warn", "Common mistake: joining the grounds of two separate power supplies is usually required to make them work together, but joining their positive terminals is a short circuit between two different voltages. Always decide which point is the shared reference first."]
        ]},
        {"h": "Voltages you will meet", "b": [
            ["table", ["Source", "Voltage", "Notes"], [
                ["Alkaline AA or AAA cell", "1.5 V nominal", "A fresh cell reads about 1.6 V; it is considered flat near 0.9 to 1.0 V"],
                ["NiMH rechargeable AA", "1.2 V nominal", "Lower than an alkaline cell, so a device may show a lower battery level"],
                ["Coin cell (CR2032)", "3 V", "Reads about 3.0 to 3.2 V when fresh"],
                ["Rectangular 9 V battery", "9 V", "Six small cells in series inside one case"],
                ["Single lithium-ion or LiPo cell", "3.7 V nominal", "4.2 V when full, about 3.0 V when empty; a protection circuit is essential"],
                ["USB port", "5 V", "The USB 2.0 standard allows 4.75 to 5.25 V"],
                ["Car battery", "12.6 V at rest", "About 14 V while the engine is charging it"],
                ["US wall outlet", "120 V AC", "A different kind of voltage, explained below; Europe uses 230 V"],
                ["A sensor output", "millivolts to a few volts", "A K-type thermocouple produces only about 41 microvolts per degree Celsius"]]],
            ["p", "Notice the range: from microvolts at a thermocouple to hundreds of volts at a wall outlet, which is a span of more than eight orders of magnitude. Embedded designers spend their time at the bottom of it, between a few millivolts and a few volts, and the careful handling of those small signals is much of the craft."]
        ]},
        {"h": "DC and AC", "b": [
            ["p", "<b>Direct current (DC)</b> keeps the same polarity: a battery's positive terminal stays positive. <b>Alternating current (AC)</b> swaps polarity many times a second. The US supplies AC at 60 times a second (60 Hz), and most of the world uses 50 Hz. Power companies use AC because transformers can raise and lower its voltage efficiently. Electronics need DC, so a charger contains a circuit that converts AC to a steady low-voltage DC."],
            ["p", "An AC voltage changes constantly, so a single number needs a definition. The <b>RMS</b> (root mean square) value is the DC voltage that would heat a resistor the same amount. For a sine wave, peak voltage = RMS &times; &radic;2. <b>Worked example:</b> 120 V RMS has a peak of 120 &times; 1.414 = <b>170 V</b>, so the wires in a wall actually swing between about +170 V and &minus;170 V sixty times a second. A device rated for 120 V needs insulation rated for the peak, not just the RMS value."],
            ["predict", {"q": "A US outlet supplies 120 V RMS. About what is the peak voltage?", "opts": ["85 V", "120 V", "170 V"], "ans": 2, "why": "Peak = RMS x 1.414 = 120 x 1.414 = about 170 V."}]
        ]},
        {"h": "Voltage and logic", "b": [
            ["p", "A digital pin does not read a voltage as a number. It sorts it into <b>LOW</b>, <b>HIGH</b> or <b>undefined</b>. For the ATmega328P on an Uno running at 5 V, the datasheet says a pin reads LOW below 0.3 &times; 5 V = <b>1.5 V</b> and HIGH above 0.6 &times; 5 V = <b>3.0 V</b>. Between them the chip's answer is not guaranteed, and may even change with temperature. Move the slider to see the three zones."],
            ["slider", {"label": "Voltage on an Uno digital input", "min": 0, "max": 5, "step": 0.1, "val": 2.2, "unit": " V", "f": "function(x){return x <= 1.5 ? 'Reads LOW (below 1.5 V)' : (x >= 3.0 ? 'Reads HIGH (above 3.0 V)' : 'UNDEFINED: between 1.5 V and 3.0 V, the chip may read either');}"}],
            ["p", "Boards that run at 3.3 V, such as the Raspberry Pi Pico, use lower thresholds, roughly 0.8 V for LOW and 2 V for HIGH (check the datasheet for exact figures). More important: the Pico's pins are <b>not 5 V tolerant</b>. Connecting a 5 V output straight to a Pico input can damage the chip. Mixing 5 V and 3.3 V parts needs a level shifter or a voltage divider, which you will build in lesson 2.5."],
            ["predict", {"q": "A sensor puts 2.2 V on a digital input of a 5 V Arduino Uno. What can you say about the reading?", "opts": ["It reads HIGH, because 2.2 V is above zero", "It is undefined, because 2.2 V is between the LOW and HIGH thresholds", "It reads LOW, because 2.2 V is below 3.3 V"], "ans": 1, "why": "For a 5 V Uno, LOW is below 1.5 V and HIGH is above 3.0 V. 2.2 V is in between, so the result is not guaranteed."}],
            ["predict", {"q": "What is the danger of connecting a 5 V output directly to a Raspberry Pi Pico input pin?", "opts": ["Nothing, because 5 V is only a little more than 3.3 V", "The pin is not 5 V tolerant, so the chip can be damaged", "The pin will read 3.3 V instead"], "ans": 1, "why": "RP2040 pins are rated for 3.3 V logic and are not 5 V tolerant."}]
        ]},
        {"h": "Measuring voltage with a multimeter", "b": [
            ["p", "A voltmeter is connected <b>across</b> the part you are measuring, in parallel, because it measures a difference between two points. The procedure is the same each time: (1) set the dial to DC volts (a V with a straight line), (2) put the black probe on the reference point (usually GND) and the red probe on the point you are measuring, (3) read the display. A minus sign means the probes are reversed, which is harmless."],
            ["p", "<b>Unloaded and loaded readings differ.</b> A weak 9 V battery measures 9.1 V with nothing connected. Connect a 100 &Omega; resistor and the meter now reads 8.3 V across the battery. The resistor draws 8.3 &divide; 100 = 83 mA, and the missing 9.1 &minus; 8.3 = 0.8 V was lost inside the battery itself. Dividing, the battery's <b>internal resistance</b> is 0.8 V &divide; 0.083 A = <b>9.6 &Omega;</b>. A healthy 9 V battery would show a much smaller drop. This is why a battery that 'reads fine' can still fail to power a device, and why you should test a battery under load."],
            ["predict", {"q": "To measure the voltage across an LED, where should the voltmeter probes go?", "opts": ["In series, breaking the circuit and putting the meter in the path", "Across the LED's two leads, in parallel with it", "On the battery only"], "ans": 1, "why": "A voltmeter measures the difference between two points, so it connects across (in parallel with) the part."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A 3.7 V lithium cell is connected to a Pico. Explain whether the cell's voltage is safe for the Pico's 3.3 V pins, and what value it will have when it is full."],
            ["hint", "2. Explain in your own words why a voltage measurement needs two points, using the 4.5 V and 1.5 V example."],
            ["hint", "3. A battery reads 1.55 V unloaded and 1.20 V when powering a 10 &Omega; resistor. Calculate the current and the battery's internal resistance."],
            ["hint", "4. A thermocouple gives 41 &micro;V per &deg;C. How many microvolts does it produce at 100 &deg;C above the reference temperature, and why can't an Uno's ADC resolve this directly? (Use the step size from lesson 1.2.)"]
        ]}
    ]
}

# ---------------------------------------------------------------- 2.2
LESSON_22 = {
    "title": "Current: The Flow",
    "deck": "Current is how much charge passes a point each second. Voltage pushes, but current is what lights the LED, turns the motor, heats the wire and, in the wrong place, injures a person.",
    "sections": [
        {"h": "Current is flow", "b": [
            ["p", "<b>Current</b> is the rate at which charge flows past a point: <b>I = Q &divide; t</b>. It is measured in <b>amperes (A)</b>, usually just amps. One ampere is one coulomb of charge passing each second. Most embedded circuits work in <b>milliamps</b> (mA, one thousandth of an amp) and sometimes <b>microamps</b> (&micro;A, one millionth)."],
            ["p", "<b>Worked example.</b> An LED draws 20 mA for 10 seconds. Convert 20 mA = 0.020 A. Charge Q = I &times; t = 0.020 &times; 10 = <b>0.2 C</b>. One coulomb is about 6.24 &times; 10<sup>18</sup> electrons, so 0.2 C is about <b>1.25 &times; 10<sup>18</sup> electrons</b> passing through the LED in those ten seconds."],
            ["p", "A historical accident: engineers drew current arrows from the positive terminal to the negative long before electrons were discovered, and electrons actually move the other way. The convention stuck, so on every schematic <b>conventional current</b> flows from + to &minus;. Everything in this course uses that convention, and none of the maths changes."],
            ["slider", {"label": "Current drawn for one hour", "min": 1, "max": 1000, "step": 1, "val": 20, "unit": " mA", "f": "function(x){var c = x / 1000 * 3600; return x + ' mA for one hour moves ' + c.toFixed(0) + ' coulombs, which uses ' + x + ' mAh of battery capacity.';}"}],
            ["predict", {"q": "A circuit draws 250 mA. How many amps is that?", "opts": ["0.25 A", "2.5 A", "25 A"], "ans": 0, "why": "Divide milliamps by 1,000: 250 / 1,000 = 0.25 A."}],
            ["predict", {"q": "A sensor draws 5 mA for 60 seconds. How much charge passes through it?", "opts": ["0.3 C", "3 C", "300 C"], "ans": 0, "why": "Q = I x t = 0.005 A x 60 s = 0.3 C."}]
        ]},
        {"h": "The same current flows everywhere in a loop", "b": [
            ["p", "Charge cannot be created or piled up inside a wire, so in a single loop the current is the same at every point. In the loop below, the ammeter, the resistor and the LED all carry exactly the same current. The ammeter reads 9.1 mA, so the LED receives 9.1 mA too."],
            ["svg", _current_loop()],
            ["p", "At a place where wires join, called a <b>junction</b> or node, the same idea gives <b>Kirchhoff's current law</b>: the current flowing in equals the current flowing out. <b>Worked example:</b> 50 mA arrives at a junction. One branch takes 20 mA. The other branch must carry 50 &minus; 20 = <b>30 mA</b>."],
            ["predict", {"q": "50 mA flows into a junction. One wire carries 20 mA away. What does the other wire carry?", "opts": ["20 mA", "30 mA", "70 mA"], "ans": 1, "why": "Current in equals current out: 50 = 20 + x, so x = 30 mA."}]
        ]},
        {"h": "Complete loops, open circuits and shorts", "b": [
            ["p", "Current needs a <b>complete loop</b> from the source's + terminal, through the parts, and back to its &minus; terminal. Break the loop anywhere, with an open switch, a loose wire or a burned-out part, and the current stops everywhere at once. That is an <b>open circuit</b>."],
            ["p", "The opposite fault is a <b>short circuit</b>: a low-resistance path connecting the two terminals that bypasses the load. With almost nothing to limit it, current is restricted only by the source's own internal resistance and the wires. <b>Worked example:</b> a fresh 9 V battery with about 2 &Omega; of internal resistance, shorted by a wire, can deliver about 9 &divide; 2 = <b>4.5 A</b>. That is hundreds of times what an LED draws, and it will heat the wire and battery quickly. Short circuits are why fuses exist, and lesson 2.7 covers them."]
        ]},
        {"h": "Measuring current: break the loop", "b": [
            ["p", "An ammeter measures the current that passes <i>through</i> it, so it must be placed <b>in series</b>: open the circuit and let the meter close the gap. That is the opposite of a voltmeter, and confusing the two is the most common multimeter mistake. If you connect an ammeter <i>across</i> a battery, you have built a short circuit through the meter, and you will blow its internal fuse or damage it."],
            ["p", "A safer technique when you cannot break the loop is to measure the <b>voltage across a known resistor</b> and calculate. <b>Worked example:</b> a 100 &Omega; resistor is in series with an LED. You measure 0.91 V across the resistor, so I = V &divide; R = 0.91 &divide; 100 = <b>9.1 mA</b>. Next lesson explains why this works."],
            ["table", ["Task", "Meter setting", "Connection"], [
                ["Measure voltage", "DC volts (V)", "Across the part, in parallel"],
                ["Measure current", "DC amps or milliamps; move the red lead to the A or mA jack", "In the loop, in series"],
                ["Check a wire or fuse", "Continuity (beep) or resistance", "With the power OFF"]]],
            ["predict", {"q": "You want to measure the current through an LED. Where does the ammeter go?", "opts": ["In series, so the current passes through the meter", "In parallel, across the LED", "Across the battery"], "ans": 0, "why": "An ammeter measures the current flowing through it, so it must be part of the loop."}],
            ["warn", "Common mistake: leaving the red lead in the current (A or mA) jack after measuring current, then touching the probes across a source to measure voltage. The meter now acts as a short circuit. Make the first step of every measurement: check the lead position."]
        ]},
        {"h": "How much current do real parts need?", "b": [
            ["table", ["Part", "Typical current", "Note"], [
                ["Indicator LED", "5 to 20 mA", "Set by the resistor, not by the LED itself"],
                ["Microcontroller board", "tens of mA", "More when the radio or many pins are active"],
                ["Small hobby servo", "100 to 250 mA moving", "Much more if the arm is blocked and the motor stalls"],
                ["Small DC motor", "100 mA to over 1 A", "A stall can be several times the running current"],
                ["USB 2.0 port", "up to 500 mA", "A USB 3 port allows up to 900 mA"],
                ["Phone charger", "1 to 3 A", "Delivered at 5 V or at a higher negotiated voltage"],
                ["US household circuit", "15 or 20 A", "The breaker limit, not the normal load"]]],
            ["p", "The chip itself limits what a <b>pin</b> can supply. On an Uno, a pin is rated for about 20 mA in normal use and 40 mA as an absolute maximum. The whole chip also has a total limit of 200 mA across all pins. A Pico pin supplies 4 mA by default and up to 12 mA when configured."],
            ["p", "<b>Worked example: the total limit catches people out.</b> You wire 8 LEDs, each pulled at 15 mA, to eight Uno pins. Each pin is under 20 mA, and the total is 8 &times; 15 = 120 mA, which is under 200 mA, so the design is fine. Now try 12 LEDs at 20 mA each. Every pin is exactly at its rating, but the total is 12 &times; 20 = <b>240 mA</b>, which is over the 200 mA chip limit. The design fails even though no single pin is overloaded. Check both limits."],
            ["predict", {"q": "An Uno drives 10 LEDs from 10 pins at 18 mA each. Which statement is right?", "opts": ["Fine: each pin is under 20 mA and the total of 180 mA is under 200 mA", "Not fine: 180 mA is far too much for any chip", "Not fine: the total must be under 100 mA"], "ans": 0, "why": "Each pin is under its rating and the total of 10 x 18 = 180 mA is under the 200 mA chip limit, though with little margin."}]
        ]},
        {"h": "Why current, and not voltage, is the dangerous quantity", "b": [
            ["p", "Voltage is the push, but current does the work, and the damage. A wire heats because of the current through it, and a person is injured by the current through their body. A 9 V battery can drive only a trivial current through dry skin, while 120 V can drive a lethal one. Lesson 2.7 quantifies this. For now, remember the order of events: voltage pushes, resistance limits, and the resulting current does whatever happens next."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A phone charger is rated 5 V and 2 A. How many coulombs does it deliver in one minute at full load?"],
            ["hint", "2. A junction has 80 mA entering and two wires leaving: one carries 35 mA. What does the other carry? Which law did you use?"],
            ["hint", "3. Explain why connecting an ammeter across a battery is a mistake, and describe what actually happens."],
            ["hint", "4. A Pico drives 6 LEDs at 10 mA each. Is that within the pin limit? Within the total limit of 200 mA for an Uno-class chip? Does the second question apply to the Pico? Explain."]
        ]}
    ]
}

NOTES = {"2.1": LESSON_21, "2.2": LESSON_22}
