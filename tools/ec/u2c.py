"""Unit 2, lessons 2.5 and 2.6."""
from ec.dia import *

def _sp_net():
    o = label(110, 20, "SERIES", INK, 14, "middle", 700) + label(410, 20, "PARALLEL", INK, 14, "middle", 700)
    # series
    o += wire([(20, 70), (40, 70)]) + resistor_h(40, 70, 64) + wire([(104, 70), (126, 70)]) + resistor_h(126, 70, 64) + wire([(190, 70), (210, 70)])
    o += label(72, 100, "100 &Omega;", AMB, 12) + label(158, 100, "220 &Omega;", AMB, 12) + dot(20, 70) + dot(210, 70)
    o += label(115, 130, "R = 100 + 220 = 320 &Omega;", INK, 12.5) + label(115, 150, "same current through both", SOFT, 11.5, "middle", 400) + label(115, 168, "voltages add up to the supply", SOFT, 11.5, "middle", 400)
    # parallel
    o += wire([(320, 82), (350, 82)]) + wire([(350, 57), (350, 107)]) + wire([(350, 57), (362, 57)]) + resistor_h(362, 57, 64) + wire([(426, 57), (470, 57)])
    o += wire([(350, 107), (362, 107)]) + resistor_h(362, 107, 64) + wire([(426, 107), (470, 107)]) + wire([(470, 57), (470, 107)]) + wire([(470, 82), (500, 82)])
    o += dot(350, 82) + dot(470, 82) + dot(320, 82) + dot(500, 82)
    o += label(394, 44, "100 &Omega;", AMB, 12) + label(394, 132, "220 &Omega;", AMB, 12)
    o += label(410, 156, "R = 100 &times; 220 &divide; 320 = 68.75 &Omega;", INK, 12.5) + label(410, 174, "same voltage across both", SOFT, 11.5, "middle", 400) + label(410, 192, "currents add; total R is smaller than either", SOFT, 11.5, "middle", 400)
    return panel(640, 205, "two resistors in series and in parallel, with the total resistance of each", o)

def _divider():
    o = label(120, 20, "5 V", OK, 14, "middle", 700) + wire([(120, 26), (120, 40)]) + resistor_v(120, 40, 64) + label(160, 78, "R1 = 10 k&Omega;", AMB, 12.5, "start")
    o += wire([(120, 104), (120, 122)]) + dot(120, 113) + wire([(120, 113), (230, 113)]) + label(238, 117, "Vout", INK, 13, "start", 700)
    o += resistor_v(120, 122, 64) + label(160, 160, "R2 = 4.7 k&Omega;", AMB, 12.5, "start") + wire([(120, 186), (120, 200)])
    o += wire([(100, 200), (140, 200)]) + wire([(108, 207), (132, 207)]) + wire([(115, 214), (125, 214)]) + label(120, 232, "ground (0 V)", SOFT, 11.5, "middle", 400)
    o += label(330, 70, "Vout = Vin &times; R2 &divide; (R1 + R2)", INK, 13, "start", 700)
    o += label(330, 96, "= 5 &times; 4.7 &divide; (10 + 4.7)", SOFT, 12.5, "start", 400) + label(330, 118, "= 1.60 V", OK, 15, "start", 700)
    o += label(330, 150, "The current is 5 &divide; 14.7 k = 0.34 mA,", SOFT, 12, "start", 400) + label(330, 168, "and R2 turns it into 1.6 V.", SOFT, 12, "start", 400)
    return panel(640, 245, "a voltage divider of 10 kilohms and 4.7 kilohms on 5 volts gives 1.6 volts", o)

def _discharge():
    x0, y0, W, H = 70, 185, 480, 150
    X = lambda p: round(x0 + p / 100.0 * W, 1)
    Y = lambda v: round(y0 - v / 4.5 * H, 1)
    o = wire([(x0, y0 - H - 8), (x0, y0), (x0 + W + 10, y0)], SOFT, 2)
    for v in (1, 2, 3, 4): o += line(x0 - 4, Y(v), x0, Y(v), SOFT, 1.5) + text(x0 - 8, Y(v) + 4, str(v), 11, SOFT, "end") + line(x0, Y(v), x0 + W, Y(v), LINE, 1, True)
    for p in (0, 25, 50, 75, 100): o += text(X(p), y0 + 18, str(p) + "%", 11, SOFT)
    o += text(x0 + W / 2, y0 + 38, "how much of the capacity has been used", 12, SOFT) + text(14, 40, "volts", 12, SOFT, "start")
    alk = [(0, 1.55), (10, 1.42), (30, 1.32), (60, 1.2), (85, 1.05), (100, 0.8)]
    li = [(0, 4.15), (5, 4.0), (15, 3.88), (50, 3.7), (80, 3.55), (92, 3.4), (100, 3.0)]
    o += wire([(X(a), Y(b)) for a, b in alk], AMB, 3) + text(X(62), Y(1.2) + 30, "alkaline AA: sags steadily", 12, AMB, "start", 700)
    o += wire([(X(a), Y(b)) for a, b in li], ACC, 3) + text(X(30), Y(3.7) - 12, "lithium-ion: flat, then a sharp drop", 12, ACC, "start", 700)
    o += text(x0 + W, 22, "shapes are typical, not exact", 11, SOFT, "end", 400)
    return panel(640, 235, "alkaline voltage falls gradually while lithium-ion stays flat then drops quickly", o)

# ---------------------------------------------------------------- 2.5
LESSON_25 = {
    "title": "Series and Parallel Circuits",
    "deck": "Parts can be wired in one path or in branches. The choice decides how voltage, current and resistance combine, and what happens when one part fails.",
    "sections": [
        {"h": "Series: one path", "b": [
            ["p", "Parts are in <b>series</b> when they are chained so the same current must pass through each, one after another. Three rules follow. The current is the same everywhere. The voltages across the parts add up to the supply voltage (<b>Kirchhoff's voltage law</b>: the drops around a loop sum to the source). And the resistances add: <b>R<sub>total</sub> = R<sub>1</sub> + R<sub>2</sub> + &hellip;</b>"],
            ["p", "<b>Worked example.</b> A 100 &Omega; and a 220 &Omega; resistor in series across 5 V. R<sub>total</sub> = 320 &Omega;. The current is I = 5 &divide; 320 = <b>15.6 mA</b>, the same through both. The voltage across the 100 &Omega; is 15.6 mA &times; 100 &Omega; = <b>1.56 V</b>, and across the 220 &Omega; it is 15.6 mA &times; 220 &Omega; = <b>3.44 V</b>. Check: 1.56 + 3.44 = 5.00 V. The larger resistor takes the larger share of the voltage."],
            ["predict", {"q": "Three 1 k&Omega; resistors are in series. What is the total resistance?", "opts": ["333 &Omega;", "1 k&Omega;", "3 k&Omega;"], "ans": 2, "why": "Series resistances add: 1 + 1 + 1 = 3 kilohms."}]
        ]},
        {"h": "Parallel: branches", "b": [
            ["p", "Parts are in <b>parallel</b> when each is connected across the same two points. Now the <b>voltage is the same</b> across every branch, and the <b>currents add</b> at the junction (Kirchhoff's current law again). The resistances combine as reciprocals: <b>1 &divide; R<sub>total</sub> = 1 &divide; R<sub>1</sub> + 1 &divide; R<sub>2</sub> + &hellip;</b>. For exactly two resistors this is easier as <b>R<sub>total</sub> = (R<sub>1</sub> &times; R<sub>2</sub>) &divide; (R<sub>1</sub> + R<sub>2</sub>)</b>."],
            ["svg", _sp_net()],
            ["p", "<b>Worked example.</b> The same 100 &Omega; and 220 &Omega; in parallel across 5 V. R<sub>total</sub> = (100 &times; 220) &divide; 320 = <b>68.75 &Omega;</b>. Each branch gets the full 5 V: the 100 &Omega; carries 50 mA and the 220 &Omega; carries 22.7 mA. Total = 72.7 mA, which equals 5 &divide; 68.75. Notice that the parallel total (68.75 &Omega;) is <b>smaller than the smallest branch</b>. Adding a path can only make it easier for current to flow."],
            ["predict", {"q": "Two 1 k&Omega; resistors are connected in parallel. What is the total resistance?", "opts": ["500 &Omega;", "1 k&Omega;", "2 k&Omega;"], "ans": 0, "why": "(1000 x 1000) / (1000 + 1000) = 500 ohms. Equal resistors in parallel divide the value by the number of them."}],
            ["predict", {"q": "Which statement is always true of resistors in parallel?", "opts": ["The total is larger than the largest one", "The total is smaller than the smallest one", "The total equals the average"], "ans": 1, "why": "Every new branch adds another path for current, so the total resistance falls below even the smallest branch."}]
        ]},
        {"h": "Where you meet each one", "b": [
            ["table", ["", "Series", "Parallel"], [
                ["Current", "Same through every part", "Splits between branches and adds up"],
                ["Voltage", "Splits between parts and adds up", "Same across every branch"],
                ["Resistance", "Adds up", "Total is smaller than any branch"],
                ["If one part opens (fails)", "The whole path stops", "The other branches keep working"],
                ["Batteries", "Voltages add (4 &times; 1.5 V = 6 V)", "Voltage stays; capacity adds"],
                ["Everyday example", "A switch in series with a lamp; old holiday lights", "Household outlets, each at 120 V"]]],
            ["p", "<b>LEDs show both clearly.</b> In series the forward voltages add: three red LEDs at 2.0 V each need 6.0 V, so on 5 V they will not light at all. On a 9 V supply at 15 mA, one resistor does the job: R = (9 &minus; 6.0) &divide; 0.015 = <b>200 &Omega;</b>. But if one LED burns out open, all three go dark. In parallel each LED needs its <b>own</b> resistor. If two LEDs share one resistor, a small difference in their forward voltages makes one take most of the current (<b>current hogging</b>), and it can fail first, so every branch gets its own resistor."],
            ["predict", {"q": "Four LEDs with a 2.0 V forward voltage are wired in series. What is the least supply voltage that can light them?", "opts": ["2 V", "5 V", "More than 8 V"], "ans": 2, "why": "Forward voltages add in series: 4 x 2.0 = 8 V, so the supply must exceed 8 V."}]
        ]},
        {"h": "The voltage divider", "b": [
            ["p", "Two resistors in series across a supply split the voltage, and the point between them gives a lower voltage. This <b>voltage divider</b> is one of the most useful circuits in electronics. The current is I = V<sub>in</sub> &divide; (R<sub>1</sub> + R<sub>2</sub>), and the voltage across R<sub>2</sub> is I &times; R<sub>2</sub>, so:"],
            ["p", "<b>V<sub>out</sub> = V<sub>in</sub> &times; R<sub>2</sub> &divide; (R<sub>1</sub> + R<sub>2</sub>)</b>"],
            ["svg", _divider()],
            ["slider", {"label": "R1 above a fixed 10 k&Omega; R2, on 5 V", "min": 100, "max": 100000, "step": 100, "val": 10000, "unit": " Ω", "f": "function(x){var v = 5 * 10000 / (x + 10000); return 'Vout = 5 x 10,000 / (' + x.toLocaleString() + ' + 10,000) = ' + v.toFixed(2) + ' V';}"}],
            ["p", "<b>Level shifting.</b> A 5 V signal must be reduced to 3.3 V before it goes into a Pico pin. Choose R1 = 1 k&Omega; and R2 = 2 k&Omega;: V<sub>out</sub> = 5 &times; 2 &divide; 3 = <b>3.33 V</b>. That divider is the simple fix mentioned in lesson 2.1."],
            ["p", "<b>The loading catch.</b> A divider's output only holds if what it feeds draws very little current. Suppose a 10 k&Omega; / 10 k&Omega; divider (2.5 V unloaded) feeds a 10 k&Omega; load. The load is in parallel with R2, so the lower half becomes 10k &parallel; 10k = 5 k&Omega;, and V<sub>out</sub> = 5 &times; 5 &divide; (10 + 5) = <b>1.67 V</b>, not 2.5 V. As a rule, the load should be at least ten times larger than R2."],
            ["predict", {"q": "A divider uses R1 = 10 k&Omega; and R2 = 10 k&Omega; on 5 V. What is V<sub>out</sub> with nothing connected?", "opts": ["1.25 V", "2.5 V", "5 V"], "ans": 1, "why": "Equal resistors split the voltage in half: 5 x 10 / 20 = 2.5 V."}],
            ["predict", {"q": "Why does connecting a low-resistance load to a divider lower its output?", "opts": ["The load is in parallel with R2, reducing the lower half's resistance", "The battery runs out faster", "The load adds voltage"], "ans": 0, "why": "The load in parallel with R2 gives a smaller combined resistance, so R2's share of the voltage falls."}]
        ]},
        {"h": "Sensors read through a divider", "b": [
            ["p", "A microcontroller reads voltages, not resistances, so a resistive sensor is placed in a divider. <b>Worked example:</b> a 10 k&Omega; thermistor (as R2, to ground) in series with a fixed 10 k&Omega; resistor (R1) on 5 V. At 25 &deg;C the thermistor is 10 k&Omega; and V<sub>out</sub> = 2.5 V. When it warms and falls to 5 k&Omega;, V<sub>out</sub> = 5 &times; 5 &divide; 15 = <b>1.67 V</b>. When it cools to 20 k&Omega;, V<sub>out</sub> = 5 &times; 20 &divide; 30 = <b>3.33 V</b>. A 10-bit Uno ADC would read 1.67 &divide; 5 &times; 1,024 = 341 in the first case."],
            ["p", "The calculation runs backwards too. The program has the reading, and wants the resistance: <b>R<sub>sensor</sub> = R<sub>fixed</sub> &times; V &divide; (V<sub>in</sub> &minus; V)</b>. With V = 1.67 V: 10,000 &times; 1.67 &divide; 3.33 = <b>5 k&Omega;</b>. The final step, from resistance to temperature, uses the sensor's datasheet curve, which you will use in Unit 3."],
            ["predict", {"q": "A thermistor (R2) and a fixed 10 k&Omega; resistor (R1) form a divider on 5 V. An Uno reads 512. What is the thermistor's resistance?", "opts": ["5 k&Omega;", "10 k&Omega;", "20 k&Omega;"], "ans": 1, "why": "512 of 1,024 is half the supply, 2.5 V. A divider gives half only when the two resistors are equal, so the thermistor is 10 k&Omega;."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the series and parallel resistance of 330 &Omega; and 470 &Omega;, and the current from 5 V in each case."],
            ["hint", "2. Design a divider that turns a 9 V supply into about 3 V using resistors from the E12 list. Show the calculation and the actual output."],
            ["hint", "3. A string of 10 identical bulbs is wired in series and one burns out. Explain what you see, then explain why a house is wired in parallel instead."],
            ["hint", "4. The divider in your design from question 2 feeds a load of 3 k&Omega;. What does the output become? Is the design still good?"]
        ]}
    ]
}

# ---------------------------------------------------------------- 2.6
LESSON_26 = {
    "title": "Batteries and Runtime",
    "deck": "Capacity is how much charge a battery holds, and runtime is how long it lasts under your load. Real batteries lose voltage, capacity and sometimes safety, so a good estimate allows for all three.",
    "sections": [
        {"h": "Capacity: charge and energy", "b": [
            ["p", "A battery's <b>capacity</b> is the charge it can deliver, usually in <b>milliamp-hours (mAh)</b> or amp-hours (Ah). A 2,500 mAh cell can supply 2,500 mA for one hour, or 250 mA for ten hours, or 25 mA for a hundred hours, in the ideal case. Capacity in mAh is <i>charge</i> (current &times; time), so it is not energy: a 3.7 V cell and a 1.5 V cell with the same mAh do not store the same energy."],
            ["p", "<b>Energy = voltage &times; capacity</b>, in <b>watt-hours (Wh)</b>. <b>Worked example.</b> A 3.7 V, 2,500 mAh lithium-ion cell stores 3.7 &times; 2.5 = <b>9.25 Wh</b>. An alkaline AA stores about 1.5 &times; 2.5 = 3.75 Wh. Wh is the fair way to compare batteries with different voltages."],
            ["table", ["Battery", "Nominal voltage", "Typical capacity", "Rechargeable?", "Notes"], [
                ["Alkaline AA", "1.5 V", "about 2,500 mAh at low drain", "No", "Delivers much less under heavy loads"],
                ["NiMH AA", "1.2 V", "about 2,000 mAh", "Yes", "Loses a quarter or more of its charge in a month if left standing (standard types)"],
                ["Lithium-ion 18650", "3.6 to 3.7 V", "2,000 to 3,500 mAh", "Yes", "High energy; needs a protection circuit and a proper charger"],
                ["LiPo pouch cell", "3.7 V", "from 100 mAh to many Ah", "Yes", "Light and thin; can swell if damaged or abused"],
                ["Coin cell CR2032", "3 V", "about 225 mAh", "No", "Very low current only; good for years at microamps"],
                ["9 V alkaline", "9 V", "about 500 mAh", "No", "Six small cells in series; poor for heavy loads"]]],
            ["predict", {"q": "A 3.7 V, 2,000 mAh cell stores how much energy?", "opts": ["2.0 Wh", "7.4 Wh", "74 Wh"], "ans": 1, "why": "Energy = 3.7 V x 2.0 Ah = 7.4 Wh."}]
        ]},
        {"h": "The voltage sags: internal resistance", "b": [
            ["p", "A real battery behaves like a perfect source in series with a small <b>internal resistance</b> r. The voltage at the terminals is V<sub>terminal</sub> = V<sub>open</sub> &minus; I &times; r. <b>Worked example.</b> A fresh alkaline AA is 1.5 V with about 0.3 &Omega; of internal resistance. Supplying 1 A, its terminals show 1.5 &minus; (1 &times; 0.3) = <b>1.2 V</b>, and 1 &times; 1 &times; 0.3 = 0.3 W is lost as heat inside the cell. As the cell empties, r rises, so a weak battery sags more under the same load, which is why a battery can read fine with nothing attached and still fail to run a device."],
            ["svg", _discharge()],
            ["p", "The two shapes explain real behavior. An alkaline cell's voltage falls steadily, so a device can display a decreasing battery level easily. A lithium-ion cell stays almost level near 3.7 V and then falls off a cliff, so a battery gauge must estimate remaining charge from current counting and not just from the voltage. Lithium-ion cells have hard limits: charge no higher than 4.2 V per cell, and do not discharge below about 3.0 V (protection circuits cut off at roughly 2.5 to 3.0 V), because going outside those limits damages the cell."],
            ["predict", {"q": "A cell with 0.5 &Omega; internal resistance and 3.7 V open voltage supplies 400 mA. What is the terminal voltage?", "opts": ["3.5 V", "3.7 V", "3.9 V"], "ans": 0, "why": "Drop = 0.4 A x 0.5 ohm = 0.2 V, so the terminal voltage is 3.7 - 0.2 = 3.5 V."}]
        ]},
        {"h": "Estimating runtime", "b": [
            ["p", "The ideal formula is <b>runtime (hours) = capacity (mAh) &divide; average current (mA)</b>. Real life subtracts from it, so a careful estimate multiplies the capacity by a <b>usable fraction</b>, about 0.7 to 0.8, to allow for the voltage sag, the cutoff voltage and ageing."],
            ["p", "<b>Worked example.</b> A 2,500 mAh lithium-ion cell powers a device that draws 120 mA. The ideal runtime is 2,500 &divide; 120 = 20.8 hours. With 80% usable, the estimate is 2,000 &divide; 120 = <b>16.7 hours</b>."],
            ["p", "Temperature matters. A cold battery has higher internal resistance and delivers less: a lithium-ion cell near freezing can lose a quarter or more of its capacity, and much more far below freezing, which is why phones shut down in a winter cold snap. Stored batteries also discharge themselves slowly: lithium-ion loses a few percent a month, standard NiMH much more."],
            ["p", "Most embedded devices are not on all the time. As in lesson 1.3, the <b>average current</b> depends on the duty cycle. Take a 2,000 mAh battery (80% usable) and a device that draws 100 mA when awake and 0.1 mA asleep. Move the slider and watch what sleeping does."],
            ["slider", {"label": "Percent of the time the device is awake", "min": 0.1, "max": 100, "step": 0.1, "val": 1, "unit": " %", "f": "function(x){var f = x / 100, avg = f * 100 + (1 - f) * 0.1, h = 2000 * 0.8 / avg; return 'Average current ' + avg.toFixed(2) + ' mA, so about ' + h.toFixed(0) + ' hours, which is ' + (h / 24).toFixed(1) + ' days.';}"}],
            ["p", "At 1% awake the battery lasts about 1,456 hours, or <b>61 days</b>. At 100% awake it lasts 16 hours. Sleeping 99% of the time extends the life by a factor of 90."],
            ["predict", {"q": "A 1,000 mAh battery (80% usable) powers a device that averages 50 mA. How long does it last?", "opts": ["8 hours", "16 hours", "20 hours"], "ans": 1, "why": "Usable capacity = 800 mAh. 800 / 50 = 16 hours."}],
            ["predict", {"q": "Why does a phone sometimes shut off in very cold weather even though the battery meter shows charge?", "opts": ["Cold raises internal resistance and lowers available capacity, so the voltage sags below the cutoff", "The phone forgets how much charge it has", "Batteries cannot work below 20 degrees C"], "ans": 0, "why": "In the cold the cell's internal resistance rises and its capacity falls, so under load the terminal voltage can drop below the shutdown threshold."}]
        ]},
        {"h": "Packs: series and parallel", "b": [
            ["p", "Cells are combined in the same two ways as resistors. <b>In series</b> the voltages add and the capacity stays the same. <b>In parallel</b> the voltage stays the same and the capacities add. A pack described as <b>2S2P</b> has two cells in series in each of two parallel strings."],
            ["p", "<b>Worked example.</b> Four 3.7 V, 2,500 mAh cells in 2S2P give 2 &times; 3.7 = <b>7.4 V</b> and 2 &times; 2,500 = <b>5,000 mAh</b>, so the energy is 7.4 &times; 5.0 = <b>37 Wh</b>. Airlines limit the lithium batteries you can carry in a cabin to 100 Wh each without special approval, so this pack is allowed, and a 20 Wh phone battery is far below the limit."],
            ["predict", {"q": "Two 3.7 V, 3,000 mAh cells are wired in parallel. What is the pack?", "opts": ["7.4 V, 3,000 mAh", "3.7 V, 6,000 mAh", "7.4 V, 6,000 mAh"], "ans": 1, "why": "In parallel the voltage stays the same (3.7 V) and the capacities add (6,000 mAh)."}]
        ]},
        {"h": "Charging, and why battery safety matters", "b": [
            ["p", "A lithium-ion cell is charged in two stages, called <b>constant current, constant voltage (CC-CV)</b>. The charger first pushes a fixed current until the cell reaches 4.2 V, then holds 4.2 V while the current tapers off, and stops when the current is small. A charger designed for another chemistry, or no charger at all, can overheat the cell. A good battery pack also has a protection circuit that cuts the cell off from overcharge, deep discharge, excess current, short circuits and high temperature."],
            ["p", "Never charge a non-rechargeable cell such as an alkaline. Stop using any cell that swells, gets hot, or smells of chemicals, because a damaged lithium-ion cell can ignite and burn very hot. Store lithium cells partly charged and away from heat. Lesson 2.7 examines what happens when this goes wrong in real products."],
            ["predict", {"q": "What is the highest voltage a standard lithium-ion cell should be charged to?", "opts": ["3.7 V", "4.2 V", "5.0 V"], "ans": 1, "why": "Charging beyond about 4.2 V per cell damages it and creates a fire risk."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the energy in Wh of a 9 V battery with a 500 mAh capacity and compare it with a 3.7 V, 2,000 mAh cell."],
            ["hint", "2. A sensor node averages 2 mA. How long does a 2,000 mAh pack last at 75% usable capacity? Convert your answer to days."],
            ["hint", "3. Design a pack from 3.7 V, 2,500 mAh cells that supplies about 11 V and at least 5,000 mAh. State the configuration, the energy in Wh, and whether it is allowed in an airline cabin."],
            ["hint", "4. Explain why a device that checks a lithium-ion battery's voltage alone will give a poor battery percentage."]
        ]}
    ]
}

NOTES = {"2.5": LESSON_25, "2.6": LESSON_26}
