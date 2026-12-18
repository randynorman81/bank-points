"""Unit 2, lessons 2.3 and 2.4."""
from ec.dia import *

def _vi_graph():
    x0, y0, W, H = 70, 175, 440, 140          # origin at bottom-left; 0 to 20 mA across, 0 to 5 V up
    X = lambda i: round(x0 + i / 20.0 * W, 1)
    Y = lambda v: round(y0 - v / 5.0 * H, 1)
    o = wire([(x0, y0 - H - 6), (x0, y0), (x0 + W + 10, y0)], SOFT, 2)
    for v in (1, 2, 3, 4, 5): o += line(x0 - 4, Y(v), x0, Y(v), SOFT, 1.5) + text(x0 - 8, Y(v) + 4, str(v), 11, SOFT, "end")
    for i in (5, 10, 15, 20): o += line(X(i), y0, X(i), y0 + 5, SOFT, 1.5) + text(X(i), y0 + 18, str(i), 11, SOFT)
    o += text(x0 + W / 2, y0 + 36, "current (mA)", 12, SOFT) + text(10, 16, "voltage (V)", 12, SOFT, "start")
    o += wire([(X(0), Y(0)), (X(15), Y(4.95))], AMB, 3) + text(X(15) + 6, Y(4.95) + 4, "330 &Omega; resistor", 12.5, AMB, "start", 700)
    o += text(X(15) + 6, Y(4.95) + 20, "a straight line: V = I &times; R", 11.5, SOFT, "start", 400)
    led = [(0, 0), (0, 1.0), (0.1, 1.6), (2, 1.8), (6, 1.95), (10, 2.0), (15, 2.1), (20, 2.2)]
    o += wire([(X(a), Y(b)) for a, b in led], RED, 3) + text(X(20) - 6, Y(2.2) - 12, "red LED", 12.5, RED, "end", 700)
    o += text(X(9), Y(1.0) + 4, "almost no current until about 1.6 V,", 11.5, SOFT, "start", 400) + text(X(9), Y(1.0) + 19, "then it rises very steeply", 11.5, SOFT, "start", 400)
    return panel(640, 225, "voltage against current: a resistor is a straight line, an LED is a sharp bend", o)

def _heat_bar():
    o = text(320, 24, "A 9 V to 5 V linear regulator supplying 200 mA", 13, INK, "middle", 700)
    o += rect(60, 40, 520, 44, LINE, "#10141C", 6, 1.5)
    o += f'<rect x="61" y="41" width="{round(518 * 5 / 9, 1)}" height="42" rx="5" fill="#1F3A44"/>' + f'<rect x="{round(61 + 518 * 5 / 9, 1)}" y="41" width="{round(518 * 4 / 9, 1)}" height="42" rx="5" fill="#4A2A24"/>'
    o += text(61 + 518 * 5 / 18, 68, "1.0 W to the load (5 V x 0.2 A)", 12.5, CD if False else ACC, "middle", 700) + text(61 + 518 * (5 + 2) / 9, 68, "0.8 W as heat", 12.5, RED, "middle", 700)
    o += text(320, 112, "Input power: 9 V &times; 0.2 A = 1.8 W.  Efficiency = 5 &divide; 9 = 56%.", 12.5, SOFT)
    o += text(320, 134, "The 4 V the regulator removes, times the same 0.2 A, becomes heat.", 12.5, SOFT)
    return panel(640, 150, "a linear regulator turns 44 percent of its input power into heat", o)

# ---------------------------------------------------------------- 2.3
LESSON_23 = {
    "title": "Resistance and Ohm's Law",
    "deck": "Resistance limits current. Ohm's law ties voltage, current and resistance together in one equation, and this single equation sizes almost every component you will ever wire.",
    "sections": [
        {"h": "Resistance, and Ohm's law", "b": [
            ["p", "<b>Resistance</b> is how strongly a part opposes the flow of current. It is measured in <b>ohms (&Omega;)</b>, and larger units are common: a kilohm (k&Omega;) is 1,000 &Omega; and a megohm (M&Omega;) is 1,000,000 &Omega;. In the water picture it is a narrow section of pipe: for the same push, less water gets through."],
            ["p", "In 1827 Georg Ohm found that, for many materials, the current through a part is proportional to the voltage across it. This is <b>Ohm's law</b>:"],
            ["table", ["Find", "Formula", "Say it as"], [["Voltage", "V = I &times; R", "voltage is current times resistance"], ["Current", "I = V &divide; R", "current is voltage divided by resistance"], ["Resistance", "R = V &divide; I", "resistance is voltage divided by current"]]],
            ["p", "Always convert to base units first: ohms, amps and volts. Writing 4.7 k&Omega; as 4,700 and 20 mA as 0.020 before you calculate avoids the single most common error in this subject, which is an answer wrong by a factor of 1,000."],
            ["predict", {"q": "A part has 9 V across it and carries 30 mA. What is its resistance?", "opts": ["0.3 &Omega;", "300 &Omega;", "3,000 &Omega;"], "ans": 1, "why": "R = V / I = 9 / 0.030 = 300 ohms."}],
            ["predict", {"q": "The resistance in a circuit with a fixed voltage is doubled. What happens to the current?", "opts": ["It doubles", "It halves", "It stays the same"], "ans": 1, "why": "I = V / R, so doubling R halves I."}]
        ]},
        {"h": "The most useful calculation: sizing an LED resistor", "b": [
            ["p", "An LED has almost fixed voltage across it when it is lit, called its <b>forward voltage</b> (V<sub>f</sub>), about 2.0 V for a typical red LED. The remaining supply voltage must be dropped across a series resistor, and Ohm's law sets the current. The voltage across the resistor is V<sub>R</sub> = V<sub>supply</sub> &minus; V<sub>f</sub>, so <b>R = (V<sub>supply</sub> &minus; V<sub>f</sub>) &divide; I</b>."],
            ["p", "<b>Worked example.</b> A 5 V pin, a 2.0 V red LED and a target of 10 mA. R = (5 &minus; 2.0) &divide; 0.010 = <b>300 &Omega;</b>. Resistors come only in standard values (the common E12 series: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, times a power of ten). The nearest is 330 &Omega;. Check the result: I = 3.0 &divide; 330 = <b>9.1 mA</b>. Rounding up to the next standard value is the safe habit because it makes the current a little lower, never higher."],
            ["slider", {"label": "Resistor in series with a red LED on 5 V", "min": 100, "max": 10000, "step": 10, "val": 330, "unit": " Ω", "f": "function(x){var i = (5 - 2.0) / x * 1000; return 'LED current = (5 - 2.0) / ' + x + ' = ' + i.toFixed(1) + ' mA. ' + (i > 20 ? 'TOO HIGH: this is above a typical 20 mA limit.' : (i < 1 ? 'Very dim: under 1 mA.' : 'Within the normal 1 to 20 mA range.'));}"}],
            ["predict", {"q": "Which standard resistor should you pick for a 5 V supply, a 2.0 V LED and a target of about 10 mA (calculated 300 &Omega;)?", "opts": ["270 &Omega;, the nearest value below", "330 &Omega;, the next value above", "1 k&Omega;"], "ans": 1, "why": "Round up to 330 ohms so the current (9.1 mA) is a bit below the target. 270 ohms gives 11.1 mA, which is above it."}]
        ]},
        {"h": "Reading the color code", "b": [
            ["p", "Small resistors are marked with colored bands. On the common four-band type, the first two bands are digits, the third is the multiplier (a power of ten), and the fourth is the tolerance."],
            ["table", ["Color", "Digit", "Multiplier", "Tolerance"], [
                ["Black", "0", "&times; 1", ""], ["Brown", "1", "&times; 10", "&plusmn;1%"], ["Red", "2", "&times; 100", "&plusmn;2%"], ["Orange", "3", "&times; 1 k", ""], ["Yellow", "4", "&times; 10 k", ""],
                ["Green", "5", "&times; 100 k", ""], ["Blue", "6", "&times; 1 M", ""], ["Violet", "7", "", ""], ["Grey", "8", "", ""], ["White", "9", "", ""], ["Gold", "", "&times; 0.1", "&plusmn;5%"], ["Silver", "", "&times; 0.01", "&plusmn;10%"]]],
            ["p", "<b>Worked examples.</b> Orange, orange, brown, gold: digits 3 and 3, times 10 = 330 &Omega;, &plusmn;5%. Brown, black, red, gold: 10 &times; 100 = 1,000 &Omega; = 1 k&Omega;. Yellow, violet, red: 47 &times; 100 = 4,700 &Omega; = 4.7 k&Omega;."],
            ["p", "<b>Tolerance matters.</b> A 330 &Omega; resistor at &plusmn;5% can be anywhere from 330 &times; 0.95 = 313.5 &Omega; to 330 &times; 1.05 = 346.5 &Omega;. In the LED circuit that gives a current from 3.0 &divide; 346.5 = <b>8.66 mA</b> to 3.0 &divide; 313.5 = <b>9.57 mA</b>. Engineers check the <b>worst case</b>, the two ends of the range, not just the nominal value, so a design still works with any part from the reel."],
            ["predict", {"q": "A resistor's bands are yellow, violet, red, gold. What is its value?", "opts": ["470 &Omega;", "4.7 k&Omega;", "47 k&Omega;"], "ans": 1, "why": "Yellow = 4, violet = 7, red = x100: 47 x 100 = 4,700 ohms, which is 4.7 kilohms."}],
            ["predict", {"q": "A resistor's bands are brown, black, orange, gold. What is its value?", "opts": ["103 &Omega;", "1 k&Omega;", "10 k&Omega;"], "ans": 2, "why": "Brown = 1, black = 0, orange = x1,000: 10 x 1,000 = 10,000 ohms = 10 kilohms."}]
        ]},
        {"h": "Not everything obeys Ohm's law", "b": [
            ["p", "A part that obeys Ohm's law has a constant resistance, so a graph of voltage against current is a straight line with slope R. An LED does not. Below about 1.6 V it passes almost nothing, and just above that its current increases extremely quickly for a tiny rise in voltage. That is why an LED must never be connected straight across a supply: nothing but the supply's own limits would hold the current down."],
            ["svg", _vi_graph()],
            ["p", "Many sensors work by changing resistance, and turning that change into a voltage is a main skill of this unit and the next."],
            ["table", ["Sensor", "What changes its resistance", "Typical behavior"], [
                ["Thermistor (NTC)", "Temperature", "Resistance falls as it warms; a common type is 10 k&Omega; at 25 &deg;C"],
                ["Photoresistor (LDR)", "Light", "Roughly from megohms in the dark to a few kilohms in bright light"],
                ["Potentiometer", "Shaft position", "A track with a sliding contact; the dial on a volume control"],
                ["Strain gauge", "Stretching or bending", "A tiny change, often well under 1%, so it needs careful amplification"]]],
            ["predict", {"q": "Why can't you use Ohm's law with a single fixed 'LED resistance' to find an LED's current?", "opts": ["An LED's resistance changes enormously with the voltage across it", "Ohm's law only works on batteries", "LEDs have no resistance"], "ans": 0, "why": "An LED is non-linear: its current rises very steeply above its forward voltage, so there is no single constant R."}]
        ]},
        {"h": "Wires have resistance too", "b": [
            ["p", "A wire's resistance is R = &rho; &times; L &divide; A, where &rho; (the resistivity) depends on the metal, L is the length and A is the cross-section. Copper is about 1.7 &times; 10<sup>&minus;8</sup> &Omega;&middot;m. A thin wire of 22 AWG (American Wire Gauge) has a resistance of about 0.053 &Omega; per meter, so <b>10 m of it is about 0.5 &Omega;</b>."],
            ["p", "That looks negligible, but a motor can draw amps. <b>Worked example:</b> a 2 A motor sits 2 m from its 5 V supply, connected by thin 24 AWG wire (0.084 &Omega; per meter). The current travels out and back, 4 m in total, so R = 4 &times; 0.084 = 0.34 &Omega;. The voltage lost in the wires is V = I &times; R = 2 &times; 0.34 = <b>0.67 V</b>, and the motor sees only 5 &minus; 0.67 = <b>4.33 V</b>. Thicker wire or a shorter run fixes it. This <b>voltage drop</b> is why long, thin cables make motors and LEDs weak."],
            ["predict", {"q": "A 3 A load is connected with wire that has a total round-trip resistance of 0.2 &Omega;. What voltage is lost in the wire?", "opts": ["0.067 V", "0.6 V", "15 V"], "ans": 1, "why": "V = I x R = 3 A x 0.2 ohm = 0.6 V."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Design the resistor for a green LED (V<sub>f</sub> = 2.1 V) on a 3.3 V Pico pin at about 4 mA. Show the calculation, pick a standard value and verify the current."],
            ["hint", "2. A resistor is marked red, red, brown, gold. State its value, its tolerance range, and the range of currents it gives on 5 V with a 2.0 V LED."],
            ["hint", "3. Sketch the voltage-current graph of a resistor and of an LED on the same axes and explain, in words, the difference in shape."],
            ["hint", "4. A sensor at the end of 6 m of cable (round trip 12 m, 0.084 &Omega;/m) draws 40 mA. Calculate the voltage lost in the wire and say whether it matters on a 5 V supply."]
        ]}
    ]
}

# ---------------------------------------------------------------- 2.4
LESSON_24 = {
    "title": "Power in Watts",
    "deck": "Power is how fast energy is used. It explains the label on every charger, why a regulator gets warm, why a resistor can burn, and how long your battery will last.",
    "sections": [
        {"h": "Power and energy", "b": [
            ["p", "<b>Power</b> is the rate of using energy: <b>P = V &times; I</b>. It is measured in <b>watts (W)</b>, where one watt is one joule per second. Voltage is joules per coulomb and current is coulombs per second, so multiplying them gives joules per second, which is exactly the definition."],
            ["p", "<b>Energy</b> is power over time: <b>E = P &times; t</b>. Utilities sell energy in <b>kilowatt-hours (kWh)</b>: one kilowatt used for one hour, which is 3.6 million joules. <b>Worked example.</b> A 60 W incandescent bulb runs 5 hours a day for 30 days: 60 &times; 5 &times; 30 = 9,000 Wh = <b>9 kWh</b>. At an assumed 13 cents per kWh (check your own bill) that is $1.17. A 9 W LED bulb of equal brightness uses 9 &times; 5 &times; 30 = 1.35 kWh, costing about <b>18 cents</b>. The saving is a factor of nearly seven."],
            ["slider", {"label": "Current drawn from a 5 V supply", "min": 1, "max": 3000, "step": 1, "val": 500, "unit": " mA", "f": "function(x){var p = 5 * x / 1000; return 'P = 5 V x ' + (x / 1000).toFixed(3) + ' A = ' + p.toFixed(2) + ' W. ' + (x > 500 ? 'Above the 500 mA a USB 2.0 port can supply.' : 'Within a USB 2.0 port limit of 500 mA.');}"}],
            ["predict", {"q": "A phone charger delivers 5 V at 2 A. What is its output power?", "opts": ["2.5 W", "7 W", "10 W"], "ans": 2, "why": "P = V x I = 5 x 2 = 10 W."}],
            ["predict", {"q": "A 100 W device runs for 10 hours. How much energy is that?", "opts": ["1 kWh", "10 kWh", "1,000 kWh"], "ans": 0, "why": "100 W x 10 h = 1,000 Wh = 1 kWh."}]
        ]},
        {"h": "Three ways to write power, and the resistor that burned", "b": [
            ["p", "Substitute Ohm's law into P = V &times; I and you get two more forms: <b>P = I<sup>2</sup> &times; R</b> and <b>P = V<sup>2</sup> &divide; R</b>. Use whichever form uses the numbers you know. They are the same quantity."],
            ["p", "Every resistor turns its power into heat, and every resistor has a power rating. Common through-hole resistors are rated <sup>1</sup>&frasl;<sub>8</sub>, <sup>1</sup>&frasl;<sub>4</sub>, <sup>1</sup>&frasl;<sub>2</sub> or 1 W. <b>Worked example (fine):</b> the 330 &Omega; LED resistor from last lesson has 3.0 V across it, so P = 3.0<sup>2</sup> &divide; 330 = <b>27 mW</b>, only 11% of a &frac14; W part. <b>Worked example (burned):</b> a 10 &Omega; resistor placed directly across 5 V dissipates 5<sup>2</sup> &divide; 10 = <b>2.5 W</b>, ten times a &frac14; W part's rating. It would become too hot to touch and could char the board. A good rule is to keep the dissipation at half the rating or less."],
            ["predict", {"q": "A 100 &Omega; resistor has 5 V across it. How much power does it dissipate?", "opts": ["0.05 W", "0.25 W", "500 W"], "ans": 1, "why": "P = V^2 / R = 25 / 100 = 0.25 W, which is exactly the rating of a 1/4 W resistor, so you would choose a larger one."}],
            ["warn", "Common mistake: checking only the resistance value and ignoring the power rating. A resistor that works on the bench with a 3 V battery may burn on a 12 V supply, because power rises with the square of the voltage."]
        ]},
        {"h": "Heat is wasted power: the regulator", "b": [
            ["p", "Many boards need a lower voltage than the supply provides. The simplest part is a <b>linear regulator</b>, which behaves like a variable resistor that burns off the difference. Whatever voltage it removes, multiplied by the current, becomes heat: <b>P<sub>heat</sub> = (V<sub>in</sub> &minus; V<sub>out</sub>) &times; I</b>."],
            ["p", "<b>Worked example.</b> A 9 V battery feeds a 5 V regulator that supplies 200 mA. Output power = 5 &times; 0.2 = 1.0 W. Input power = 9 &times; 0.2 = 1.8 W. Heat = (9 &minus; 5) &times; 0.2 = <b>0.8 W</b>. Efficiency = 5 &divide; 9 = <b>56%</b>. A common regulator in a TO-220 package, with no heat sink, warms by roughly 50 to 65 &deg;C for each watt, so 0.8 W can raise it about 50 &deg;C above the room."],
            ["svg", _heat_bar()],
            ["p", "A <b>switching (buck) regulator</b> is far better: it chops the input rapidly and stores energy in an inductor, with typical efficiencies of 85 to 95%. At 90% efficiency the same job needs 1.0 &divide; 0.9 = 1.11 W in, so only 0.11 W is heat, and the 9 V battery supplies 123 mA instead of 200 mA. Battery life improves by more than half. The price is more parts, more cost and some electrical noise."],
            ["predict", {"q": "A linear regulator drops 12 V to 5 V and supplies 300 mA. How much power becomes heat?", "opts": ["1.5 W", "2.1 W", "3.6 W"], "ans": 1, "why": "Heat = (12 - 5) x 0.3 = 2.1 W. That is a lot for a small part and needs a heat sink."}]
        ]},
        {"h": "Reading labels and sizing a supply", "b": [
            ["p", "A charger or adapter label lists an input and an output. A typical one reads: <b>Input 100&ndash;240 V~ 50/60 Hz 0.5 A, Output 5 V &#8941; 2 A</b>. The output is a DC (&#8941; marks DC) supply of 5 V that can deliver up to 2 A, so up to 10 W. The input accepts any mains voltage worldwide."],
            ["p", "The two output numbers play different roles, and mixing them up causes real damage. <b>Voltage must match</b> what the device needs. <b>Current is only a limit</b>: a 2 A supply can run a device that needs 0.5 A, because the device takes only what it draws. A 5 V supply with a higher current rating is perfectly safe, while a 12 V supply on a 5 V device is not."],
            ["table", ["USB source", "Voltage", "Current", "Power"], [
                ["USB 2.0 port", "5 V", "up to 0.5 A", "2.5 W"],
                ["USB 3.x port", "5 V", "up to 0.9 A", "4.5 W"],
                ["Basic wall charger (BC 1.2)", "5 V", "up to 1.5 A", "7.5 W"],
                ["USB Power Delivery", "up to 20 V", "up to 5 A", "up to 100 W"]]],
            ["p", "<b>Worked example: a power budget.</b> A sensor node at 5 V draws: microcontroller 30 mA, sensor 5 mA, status LED 10 mA, display 20 mA, and a small motor 300 mA when running. Total = 30 + 5 + 10 + 20 + 300 = <b>365 mA</b>, which is 1.83 W. Engineers add a 25% margin so the supply is never at its limit: 365 &times; 1.25 = 456 mA. A 500 mA supply would be at the edge of a USB 2.0 port, so a wall adapter rated 1 A is the better choice."],
            ["predict", {"q": "A device needs 5 V and draws 0.4 A. Which supply is safe and sensible?", "opts": ["A 5 V, 2 A adapter", "A 9 V, 1 A adapter", "A 5 V, 0.2 A adapter"], "ans": 0, "why": "The voltage must match (5 V), and the current rating must be at least what the device draws. 2 A is more than enough, and the device only takes the 0.4 A it needs."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A laptop adapter is labelled 19 V and 3.42 A. Calculate its maximum output power."],
            ["hint", "2. An LED resistor has 3.0 V across it and carries 10 mA. Calculate its power, then choose the smallest standard rating that keeps it at or below half."],
            ["hint", "3. A 12 V supply feeds a 5 V linear regulator for a 150 mA load. Calculate the heat, the efficiency, and explain what a designer would do about it."],
            ["hint", "4. List five loads for a battery-powered device of your choice with a current for each, add them, include a 25% margin and name a supply."]
        ]}
    ]
}

NOTES = {"2.3": LESSON_23, "2.4": LESSON_24}
