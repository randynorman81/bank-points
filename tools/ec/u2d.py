"""Unit 2, lesson 2.7."""
from ec.dia import *

LESSON_27 = {
    "title": "Electrical Safety",
    "deck": "Electricity injures people and starts fires. Fuses, grounding and interlocks exist because someone was hurt first. This lesson teaches the numbers behind them and the routine that keeps your own bench safe.",
    "sections": [
        {"h": "What current does to a body", "b": [
            ["p", "Lesson 2.2 said that current, not voltage, is what injures. The figures below are approximate values for alternating current at power-line frequency passing through an adult's body, taken from the kind of data used in international safety standards (IEC 60479). The real effect depends on the path through the body, how long it lasts, the frequency and the person, so treat the thresholds as guidance and not as a promise of safety."],
            ["table", ["Current through the body", "Typical effect"], [
                ["Under 1 mA", "Barely felt; about the threshold of perception"],
                ["1 to 10 mA", "A tingle, then pain; muscles still obey you"],
                ["About 10 to 20 mA", "The <b>let-go threshold</b>: muscles can clamp onto the conductor so you cannot release it"],
                ["30 to 100 mA through the chest", "Can cause ventricular fibrillation, a chaotic heartbeat that can be fatal"],
                ["Above 100 mA", "Severe burns and cardiac arrest are likely"]]],
            ["p", "How much current flows depends on the voltage and on the body's resistance, through Ohm's law. Dry skin has a resistance of 100 k&Omega; or more. Wet skin or a cut can fall to about 1 k&Omega;. <b>Worked examples.</b> 9 V across dry skin: 9 &divide; 100,000 = <b>0.09 mA</b>, which cannot be felt. 9 V across wet skin: 9 &divide; 1,000 = <b>9 mA</b>, which is noticeable. 120 V across dry skin: 120 &divide; 100,000 = <b>1.2 mA</b>, a hard shock. 120 V across wet skin: 120 &divide; 1,000 = <b>120 mA</b>, which is in the dangerous range."],
            ["p", "This is why standards treat voltages below about 50 V AC or 120 V DC as <b>extra-low voltage</b>: even a worst-case wet contact keeps the current small. It is not that low voltage is magically safe, it is that Ohm's law leaves too little current. The embedded lab is safe for that reason, and it is also why you never open a mains-powered device or a charger case, and why the same circuit can be unsafe when you are wet or the supply is higher."],
            ["predict", {"q": "A person touches a 120 V source with wet hands (about 1 k&Omega;). About what current flows through them?", "opts": ["1.2 mA", "12 mA", "120 mA"], "ans": 2, "why": "I = V / R = 120 / 1,000 = 0.12 A = 120 mA, well into the dangerous range."}],
            ["predict", {"q": "Why is touching both terminals of a 9 V battery with dry fingers harmless?", "opts": ["9 V is below the voltage the body can feel", "The skin's resistance is so high that only about 0.09 mA flows", "Batteries cannot produce current"], "ans": 1, "why": "With 100 kilohms of dry skin resistance, I = 9 / 100,000 = 0.09 mA, far below the threshold of perception."}]
        ]},
        {"h": "Heat, fire and stored energy", "b": [
            ["p", "A wire carrying current becomes warm, because P = I<sup>2</sup>R is dissipated in its resistance. Double the current and the heat is four times larger. Wires, connectors and traces are rated for a maximum current, and exceeding it overheats the insulation and can start a fire. This is the main hazard in a low-voltage device: a short circuit or an overloaded wire, not a shock."],
            ["p", "Parts can also store energy after the power is removed. A capacitor holds energy E = &frac12; &times; C &times; V<sup>2</sup>. <b>Worked examples.</b> A 1,000 &micro;F capacitor at 12 V holds 0.5 &times; 0.001 &times; 144 = <b>0.07 J</b>, which is harmless. A 100 &micro;F capacitor charged to 300 V, like the flash circuit in a camera, holds 0.5 &times; 0.0001 &times; 90,000 = <b>4.5 J</b>, which can hurt even after the camera is unplugged. Because the energy grows with the square of the voltage, high-voltage capacitors are dangerous in a way that small ones are not."],
            ["predict", {"q": "If the current through a wire doubles, what happens to the heat produced in it?", "opts": ["It doubles", "It quadruples", "It stays the same"], "ans": 1, "why": "Heat power = I^2 x R. Doubling I multiplies the power by 2^2 = 4."}]
        ]},
        {"h": "Protection devices", "b": [
            ["table", ["Device", "What it does", "Key facts"], [
                ["Fuse", "A thin conductor that melts when the current is too high, opening the circuit", "Rated in amps and volts. Never replace it with a larger value, or with foil or wire. A <b>slow-blow</b> type tolerates a short surge, such as a motor starting"],
                ["Circuit breaker", "A resettable switch that trips on too much current", "Protects the <b>wiring</b>: 14 AWG wire goes on a 15 A breaker and 12 AWG on a 20 A breaker in US homes"],
                ["GFCI (ground-fault circuit interrupter)", "Compares the current out with the current back and trips if some is leaking, possibly through a person", "Trips at a leakage of about 5 mA, far below the level that causes fibrillation; used near water"],
                ["Resettable fuse (PTC)", "Its resistance rises sharply when it overheats, limiting current, and recovers when cool", "Common on USB ports and battery packs"],
                ["Reverse-polarity diode", "Blocks current if a supply is connected backwards", "Costs about 0.7 V of drop, so some designs use a transistor instead"],
                ["Grounding", "The third prong joins a metal case to earth, so a fault current flows through the ground wire and trips the breaker instead of passing through you", "Double-insulated tools skip it by design, marked with a square inside a square"]]],
            ["p", "<b>Worked example: choosing a fuse.</b> A device draws 1.2 A in normal use. Choose a fuse with margin, so that normal current never heats it, but not so large that a fault is tolerated. A typical guide is about 1.25 times the normal current: 1.2 &times; 1.25 = 1.5 A, so a <b>1.5 A fuse</b>. A 10 A fuse would let a dangerous overload pass; a 1 A fuse would blow in normal use."],
            ["p", "<b>A breaker protects the wire, not the appliance.</b> If a lamp cord is damaged, a 15 A household breaker will not trip until the current reaches 15 A, which is far more than the cord can carry safely. That is why many appliances and power strips contain their own fuses, sized for the device."],
            ["predict", {"q": "A circuit draws 0.8 A normally. Which fuse is the sensible choice?", "opts": ["0.5 A", "1 A", "10 A"], "ans": 1, "why": "0.8 x 1.25 = 1.0 A. A 0.5 A fuse would blow in normal use and a 10 A fuse would not protect the circuit."}],
            ["predict", {"q": "What does the third prong (ground) on a plug do when an internal fault touches the metal case?", "opts": ["Nothing; it is only decoration", "Carries the fault current to earth so the breaker trips and the case does not stay live", "Reduces the voltage to 5 V"], "ans": 1, "why": "The ground path has very low resistance, so a large fault current flows and trips the breaker, keeping the case from staying at a dangerous voltage."}]
        ]},
        {"h": "Interlocks and fail-safe wiring", "b": [
            ["p", "An <b>interlock</b> is a switch that prevents a hazard unless a guard is in place. A microwave oven has two switches in series with the supply, plus a third, a <i>monitor switch</i>, that deliberately short-circuits the supply and blows the fuse if the first two ever fail. The design assumes a switch can fail and adds a backup."],
            ["p", "The same idea applies to <b>emergency stop</b> buttons, which use <b>normally closed</b> contacts: current flows through the button until it is pressed. Pressing it opens the loop and stops the machine. If the cable is cut or the wire falls out, the loop is open too, and the machine stops. A button wired the other way would fail unnoticed when it was needed most. This is the fail-safe idea from lesson 1.4 in a single wire. Workers servicing machinery also use <b>lockout/tagout</b>: they padlock the power source off so nobody can turn it on while they work."],
            ["predict", {"q": "Why does an emergency-stop button use normally closed contacts?", "opts": ["So a broken wire stops the machine instead of leaving it running", "Because normally open contacts are more expensive", "So the button lights up when pressed"], "ans": 0, "why": "With normally closed contacts, any break in the loop, including a cut or loose wire, looks like a stop request."}]
        ]},
        {"h": "The bench routine before you apply power", "b": [
            ["p", "Professionals follow a short routine every time, because the habit matters more than any single rule."],
            ["table", ["Step", "What to do", "Why"], [
                ["1. Prepare", "Clear the bench, dry hands, remove metal jewelry and tie back long hair", "Wet skin lowers body resistance; metal can bridge a supply"],
                ["2. Check the parts", "Confirm every part's voltage and power rating against your calculations, and note polarity on LEDs, capacitors and batteries", "A resistor or capacitor used outside its rating fails, sometimes violently"],
                ["3. Inspect the wiring", "Compare the circuit to the schematic one wire at a time", "Most faults are wiring mistakes"],
                ["4. Continuity test", "With power OFF, measure between + and &minus; in continuity mode. It must NOT beep", "A beep means a short circuit"],
                ["5. Limit the current", "Use a bench supply with the current limit set low, or a series fuse", "A fault then cannot draw an unlimited current"],
                ["6. Power on, and watch", "Switch on and watch, listen and smell for five seconds without touching parts", "Warning signs appear quickly: smoke, a smell, a part warming"],
                ["7. Measure", "Take your readings with one hand, keeping the other away from the circuit", "Keeps current from crossing the chest"],
                ["8. Power off first", "Switch off before changing anything, and discharge large capacitors", "Most shocks happen while rewiring a live circuit"]]],
            ["p", "Step 4 deserves attention. A continuity test takes five seconds and would have prevented a large share of burned wires, blown fuses and ruined boards. Notice also that nothing in the routine depends on being clever: it works because it forces you to look before it can go wrong."],
            ["predict", {"q": "You finish wiring a circuit and switch your meter to continuity to test between the + and &minus; supply points. It beeps. What does that mean?", "opts": ["The circuit is correct and ready", "There is a short circuit between + and -, so do not apply power", "The battery is charged"], "ans": 1, "why": "Continuity between the supply rails means a direct path. Powering it would be a short circuit."}]
        ]},
        {"h": "When protection fails: two real cases", "b": [
            ["p", "<b>A phone recall (2016).</b> A flagship phone was recalled worldwide after reports of batteries overheating and catching fire. The manufacturer's investigation found that one supplier's cell design left too little room, pressing the electrodes together and causing short circuits, and that the replacement batteries from a second supplier had a manufacturing defect. Small internal shorts heat a lithium cell, which can run away to a fire. The case shows that a product can fail from the cell itself even when the rest of the electronics is correct."],
            ["p", "<b>An airliner fleet grounded (2013).</b> After battery fires and smoke incidents on two aircraft in January 2013, regulators grounded the entire fleet of a new airliner type for several months. The fix did not remove the battery. It added layers: changes to the cell and charging system, a sealed steel enclosure around the battery and a vent to carry any smoke outside. Engineers call this <b>defense in depth</b>: assume one protection will fail and put another behind it."],
            ["p", "Both cases connect directly to Units 1 and 2: a safety-critical function, a battery storing energy, a short circuit as the trigger, and protection devices that must be right. They are also why the battery section of lesson 2.6 insisted on proper chargers, limits and protection circuits."],
            ["hint", "Pick one protection device from this lesson and imagine it fails. What second protection should sit behind it? Describe the layers for a hand-held device with a lithium cell."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A technician with wet hands (1 k&Omega;) touches a 24 V supply. Calculate the current, and say whether it is in a dangerous range. Then repeat with 120 V."],
            ["hint", "2. A heater draws 8 A. Choose a sensible fuse and explain your reasoning, including why 20 A would be a poor choice."],
            ["hint", "3. A power strip has a 15 A breaker feeding a lamp cord that can safely carry only 7 A. Explain why the breaker does not protect the cord and what protects it in a well-designed strip."],
            ["hint", "4. Write the bench routine in your own words for a circuit you will build in this course, listing the exact checks for it."]
        ]}
    ]
}

NOTES = {"2.7": LESSON_27}
