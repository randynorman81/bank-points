"""Unit 1, lessons 1.4 and 1.5."""
from ec.dia import *

def _can_bus():
    o = line(40, 120, 600, 120, AMB, 4) + text(320, 112, "one shared network (CAN bus): two wires, many controllers", 12, AD)
    boxes = [("Engine", "ECU"), ("Brakes", "ABS / ESC"), ("Airbag", "controller"), ("Body", "doors, lights"), ("Infotainment", "screen, GPS"), ("Driver", "assist")]
    for i, (a, b) in enumerate(boxes):
        x = 18 + i * 102
        o += rect(x, 30, 92, 54, ACC) + text(x + 46, 54, a, 11.5, INK, "middle", 700) + text(x + 46, 72, b, 10.5, SOFT)
        o += line(x + 46, 84, x + 46, 120, SOFT, 2)
    o += text(320, 160, "Each box has its own sensors and actuators and its own firmware.", 12, MU)
    return svg(640, 175, "six car controllers sharing one network", o)

def _chain():
    labels = [("Key fob", "button"), ("Radio", "signal"), ("Receiver", ""), ("Body", "controller"), ("Lock", "relay"), ("Door", "latch")]
    o = ""
    for i, (t1, t2) in enumerate(labels):
        x = 8 + i * 106
        o += rect(x, 40, 94, 50, ACC if i not in (0, 5) else AMB)
        if t2:
            o += text(x + 47, 62, t1, 12, INK, "middle", 700) + text(x + 47, 79, t2, 12, INK, "middle", 700)
        else:
            o += text(x + 47, 70, t1, 12, INK, "middle", 700)
        if i < 5: o += arrow(x + 94, 65, x + 106, 65)
    o += text(320, 20, "if any link fails, the car does not unlock", 12, MU)
    o += text(55, 115, "weak battery", 11, RD) + text(161, 115, "interference", 11, RD) + text(267, 115, "antenna fault", 11, RD) + text(373, 115, "software bug", 11, RD) + text(479, 115, "stuck relay", 11, RD) + text(585, 115, "worn motor", 11, RD)
    return svg(640, 130, "a chain of six parts between the key fob and the door latch, each with its own failure", o)

LESSON_14 = {
    "title": "A System Tour",
    "deck": "Embedded systems are everywhere and mostly invisible. This lesson gives you a method for taking any product apart on paper, then uses it on a home, a car and a store.",
    "sections": [
        {"h": "A method: take any product apart on paper", "b": [
            ["p", "Engineers do not understand a product by staring at it. They fill in the same template every time, so nothing gets skipped. You will use this template in every unit, and in the assignment for this lesson."],
            ["table", ["Question", "What you write down", "Example for a microwave"], [
                ["1. Inputs", "Every sensor or switch, and the quantity it measures", "Door switch (open or closed), keypad, sometimes a humidity sensor"],
                ["2. Controller", "The chip type and the decision it makes", "Small MCU: if door closed and time left, cook"],
                ["3. Outputs", "Every actuator and what it changes", "Magnetron relay, turntable motor, display, beeper"],
                ["4. Power", "Where energy comes from, and any backup", "Mains power; a clock that forgets after an outage"],
                ["5. Communication", "Any link to other devices or networks", "None on a basic model; Wi-Fi on a smart one"],
                ["6. Consequence of failure", "What the worst realistic failure costs", "Door switch stuck &rarr; radiation exposure risk, so two switches are used"]]],
            ["p", "Question 6 is the one that separates a toy from a safety system. It tells you how much testing, redundancy and documentation the product deserves, and you will use it for the rest of this lesson."]
        ]},
        {"h": "A home", "b": [
            ["table", ["System", "Sensors", "Decision", "Actuators", "Deadline"], [
                ["Refrigerator", "Thermistor inside the cabinet", "Run the compressor above a limit, stop below a lower one (hysteresis)", "Compressor relay, fan", "Soft"],
                ["Smoke alarm", "Photoelectric or ionization chamber, test button", "Alarm if smoke passes a threshold; allow a hush", "Horn, LED", "Hard (life safety)"],
                ["Smart thermostat", "Temperature, humidity, sometimes occupancy", "Follow a schedule, learn habits, apply hysteresis", "Furnace or air-conditioner relay, display", "Soft"],
                ["Garage-door opener", "Remote receiver, limit switches, a photo-eye across the opening", "Open or close; reverse at once if the beam is broken", "Motor, light", "Hard for the reversal"],
                ["Washing machine", "Water-level pressure sensor, motor speed sensor, lid switch", "Step through a cycle; stop if the lid opens", "Pump, valve, motor, lid lock", "Soft, hard for the lid lock"]]],
            ["p", "<b>Worked analysis: the smoke alarm.</b> The decision looks trivial, but it contains a real engineering trade-off. If the threshold is too high, the alarm is late. If it is too low, steam from a shower or smoke from toast sets it off, and people who are tired of false alarms take the battery out. A device that is switched off by its owner protects nobody. So the designer must balance <b>sensitivity</b> against <b>nuisance alarms</b>, and add a hush button so that people are tempted less to disable it. Many real standards require a horn of at least 85 dB at 3 meters (10 feet), which is loud enough to wake a sleeping adult."],
            ["p", "A low battery makes the alarm chirp. That chirp is a <b>self-test result</b> reported to the user. Good embedded designs check themselves and tell somebody before a failure matters."],
            ["predict", {"q": "A smoke alarm is set to be so sensitive that it sounds every time someone cooks. What is the most likely real-world result?", "opts": ["People remove the battery, so the alarm may not work in a real fire", "The alarm becomes more reliable", "Nothing changes"], "ans": 0, "why": "Nuisance alarms lead people to disable the device. Sensitivity has to be balanced against false alarms."}]
        ]},
        {"h": "A car", "b": [
            ["p", "A car is a network of computers. Each one is called an <b>ECU</b> (electronic control unit), and each has its own sensors, actuators and firmware. A modern car has dozens of them, and some models have well over a hundred."],
            ["svg", _can_bus()],
            ["table", ["Controller", "Sensors", "Actuators", "Timing", "If it fails"], [
                ["Engine control", "Crankshaft position, throttle, oxygen, air temperature", "Fuel injectors, spark, throttle motor", "Hard: injection timed in fractions of a millisecond", "Engine runs badly or stops"],
                ["Anti-lock brakes and stability", "Wheel-speed sensors, steering angle, yaw rate", "Brake pressure valves, pump", "Hard: corrections many times per second", "Loss of control in an emergency"],
                ["Airbag", "Accelerometers in the front and sides of the car", "Igniters for the airbag inflators", "Hard: a decision within tens of milliseconds", "Airbag fails to deploy, or deploys when it should not"],
                ["Tire pressure monitoring", "Pressure sensors in each wheel, radio link", "Dashboard warning light", "Soft: updates every minute or so", "Driver is not warned of a low tire"],
                ["Body control", "Door switches, key fob receiver, light switches", "Door locks, lights, wipers, windows", "Soft", "Inconvenience, sometimes security"],
                ["Infotainment", "Touchscreen, microphone, GPS", "Screen, speakers", "Soft", "Annoyance"],
                ["Driver assistance (automatic emergency braking, lane keeping)", "Radar, cameras", "Brakes, steering assist, warnings", "Hard: the whole point is fast reaction", "Late or false intervention"]]],
            ["p", "Since the 1980s these controllers have shared a network called the <b>CAN bus</b>, developed by Bosch, so that one pair of wires carries messages between dozens of units. It is also a security question: if a low-importance unit can talk to a high-importance one, a flaw in the radio or the infotainment screen might reach the brakes. You will return to this in Unit 6 and again in Units 7 and 9."],
            ["p", "<b>Worked example: what a delay costs.</b> A car is at 25 m/s (90 km/h). An automatic-braking controller that decides 10 ms later than it needs to has let the car travel 25 &times; 0.010 = <b>0.25 m</b> farther. On dry road at a typical braking deceleration of about 8 m/s&sup2;, the stopping distance from 25 m/s is v&sup2; &divide; (2a) = 625 &divide; 16 = <b>39 m</b>, so a 10 ms delay is small but real, and a 100 ms delay would add 2.5 m. That is why the software for braking is tested and reviewed far more than the software for the radio."],
            ["predict", {"q": "A car at 25 m/s has a braking controller that is 100 ms slower than planned. How much farther does the car travel before braking begins?", "opts": ["0.25 m", "2.5 m", "25 m"], "ans": 1, "why": "25 m/s x 0.100 s = 2.5 m."}],
            ["predict", {"q": "Which car system is a soft real-time system?", "opts": ["The airbag controller", "The tire-pressure warning light", "Anti-lock braking"], "ans": 1, "why": "A tire-pressure update that arrives a few seconds late does no harm. Airbags and anti-lock brakes have hard deadlines."}]
        ]},
        {"h": "A store", "b": [
            ["p", "A checkout lane is a small network of embedded systems: a barcode scanner, a point-of-sale (POS) terminal, a card reader, a receipt printer, a scale and a cash drawer. The scanner is a nice example because its job contains a hidden piece of mathematics."],
            ["p", "A UPC-A barcode has 12 digits, and the last one is a <b>check digit</b> that lets the scanner catch a misread. To compute it: add the digits in positions 1, 3, 5, 7, 9 and 11, multiply that sum by 3, add the digits in positions 2, 4, 6, 8 and 10, then take the result's remainder when divided by 10 and subtract it from 10 (if that gives 10, the digit is 0)."],
            ["p", "<b>Worked example: 03600029145 and its check digit.</b> Odd positions: 0 + 6 + 0 + 2 + 1 + 5 = 14, and 14 &times; 3 = 42. Even positions: 3 + 0 + 0 + 9 + 4 = 16. Total: 42 + 16 = 58. 58 mod 10 = 8, and 10 &minus; 8 = <b>2</b>. The full code is 036000291452."],
            ["predict", {"q": "Compute the check digit for 04210000526. (Odd positions: 0, 2, 0, 0, 5, 6. Even positions: 4, 1, 0, 0, 2.)", "opts": ["2", "4", "6"], "ans": 1, "why": "Odd sum 13, times 3 = 39. Even sum 7. Total 46. 46 mod 10 = 6, and 10 - 6 = 4."}],
            ["p", "The card reader is a different kind of embedded system: a small secure computer. A chip card does not send your card number. It signs each purchase with a one-time code, and the terminal checks the signature. The terminal also has to be <b>tamper-resistant</b>, because it holds secrets that criminals want. A store's systems therefore combine timing needs (a scan should beep instantly), security needs (card data must never leak) and reliability needs (a lane that fails costs sales every minute it is down)."]
        ]},
        {"h": "Not every failure costs the same", "b": [
            ["p", "Question 6 of the template, the consequence of failure, sorts systems into <b>criticality tiers</b>. The tier decides how much engineering effort is spent."],
            ["table", ["Tier", "A failure causes", "Examples"], [
                ["Safety-critical", "Injury or death", "Airbags, pacemakers, aircraft flight controls, railway signals"],
                ["Mission-critical", "Failure of an expensive or irreplaceable operation", "A satellite, a power-grid controller, a hospital's patient monitor network"],
                ["Business-critical", "Lost money or customers", "Point-of-sale terminals, ATMs, a warehouse conveyor"],
                ["Convenience", "Annoyance", "A smart speaker, a car's media player"]]],
            ["p", "For the top tiers, industries have written standards that tell engineers exactly what evidence they must produce."],
            ["table", ["Domain", "Standard", "What it asks for"], [
                ["Road vehicles", "ISO 26262", "Rate each hazard from ASIL A (least severe) to ASIL D (most severe) and apply stricter methods to higher levels"],
                ["Industrial and general equipment", "IEC 61508", "Safety integrity levels SIL 1 to SIL 4 for electronic safety functions"],
                ["Medical device software", "IEC 62304", "A documented software life cycle, with more rigor for higher-risk software"],
                ["Aircraft software", "DO-178C", "Design assurance levels from A (catastrophic if it fails) to E, with required testing and review"],
                ["Railway software", "EN 50128", "Safety levels and life-cycle evidence for software in railway control"]]],
            ["p", "A key idea in all of them is the <b>safe state</b>: what the system should do when something goes wrong. A railway signal that loses power shows red. An elevator's brakes are held open by electricity, so a power failure clamps them shut. These are <b>fail-safe</b> designs. A <b>watchdog timer</b>, a small hardware counter that resets the processor if the program stops reporting in, is another common tool, and you will program one later in the course."],
            ["predict", {"q": "Under ISO 26262, which risk level is the most severe?", "opts": ["ASIL A", "ASIL D", "SIL 4"], "ans": 1, "why": "ISO 26262 uses ASIL A to D, and D is the highest. SIL 1 to 4 belongs to a different standard, IEC 61508."}],
            ["predict", {"q": "Which standard covers the software inside medical devices?", "opts": ["IEC 62304", "ISO 26262", "DO-178C"], "ans": 0, "why": "IEC 62304 is the medical device software life-cycle standard. ISO 26262 is for cars and DO-178C is for aircraft."}]
        ]},
        {"h": "How one small failure spreads", "b": [
            ["p", "Because every product is a chain of parts, the failure of any link can disable the whole chain. Look at a simple chain, from pressing the key fob to the door lock moving."],
            ["svg", _chain()],
            ["p", "Designers analyze this with a <b>fault tree</b>: start with the failure you fear, such as <i>the door does not unlock</i>, and list every way it could happen. Engineers then ask for each cause: how likely is it, would the user notice, and is there a backup? That is why many cars still have a mechanical key hidden in the fob."],
            ["hint", "Pick one safety-critical device from today's tables. Write its fault chain in five links, name one failure for each link, and say which single link you would make redundant first, and why."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Apply the six-question template to a device you used this morning. Include one number you can find or estimate."],
            ["hint", "2. A garage-door opener reverses within 0.5 s of the photo-eye beam breaking. If the door closes at 0.15 m/s, how far does it travel during that half second, and why does it matter?"],
            ["hint", "3. Explain what a check digit is for, then compute it for 01234567890."],
            ["hint", "4. Sort these into criticality tiers and defend one choice: a hospital infusion pump, a car radio, a bank ATM, a satellite, a toy robot."]
        ]}
    ]
}

# ---------------------------------------------------------------- 1.5
GLOSSARY = [
    ["Embedded system", "A computer built into a larger product to do one fixed job tied to the physical world."],
    ["Firmware", "The program stored in an embedded system's flash memory; changed rarely."],
    ["Microcontroller (MCU)", "A complete small computer on one chip: processor, RAM, flash and I/O."],
    ["Microprocessor (MPU)", "A processor chip that needs separate memory and I/O chips; runs an operating system."],
    ["System on a chip (SoC)", "Processor, graphics, memory controller and radios combined on one chip, as in a phone."],
    ["Single-board computer (SBC)", "A full computer on one board, such as a Raspberry Pi."],
    ["DSP", "Digital signal processor: a chip built for fast repeated multiply-and-add math on signals."],
    ["FPGA", "A chip whose internal circuits can be rewired after manufacture."],
    ["ASIC", "A chip designed for one job; very high design cost, very low cost per unit at volume."],
    ["PLC", "Programmable logic controller: a rugged industrial controller, programmed in ladder logic."],
    ["NRE cost", "Non-recurring engineering cost: the one-time cost of designing something."],
    ["Sensor", "A part that turns a physical quantity into an electrical signal."],
    ["Actuator", "A part that turns an electrical signal into a physical action: motion, light, sound or heat."],
    ["ADC", "Analog-to-digital converter: turns a voltage into a number with 2^n possible values."],
    ["Resolution (step size)", "The smallest voltage change an ADC can report: reference voltage divided by 2^n."],
    ["GPIO", "General-purpose input/output pin that the program can read or drive."],
    ["Flash, SRAM, EEPROM", "Program storage that survives power loss; working memory that does not; small non-volatile storage for settings."],
    ["Peripheral", "A hardware block inside a chip, such as a timer, ADC or serial port, that works alongside the processor."],
    ["Open loop / closed loop", "Control that never checks its result, versus control that measures the result and corrects."],
    ["Setpoint", "The value a closed-loop system is trying to hold, such as 21 &deg;C."],
    ["Hysteresis", "Using two thresholds so an output does not switch back and forth near a single limit."],
    ["Sample rate", "How many readings are taken per second; 1 divided by the loop time."],
    ["Polling / interrupt", "The program repeatedly checking for an event, versus hardware interrupting the program when it happens."],
    ["Real time", "Correctness depends on the answer arriving before a deadline, not on speed alone."],
    ["Hard / soft real time", "Missing the deadline is a failure, versus only lowering quality."],
    ["Duty cycle", "The fraction of time something is on or awake."],
    ["Safety-critical", "A failure can cause injury or death."],
    ["Safe state / fail-safe", "What the system does when something goes wrong, designed to cause no harm."],
    ["Watchdog timer", "A hardware counter that resets the chip if the program stops reporting in."],
    ["ASIL / SIL", "Risk levels from the automotive (ISO 26262) and general (IEC 61508) safety standards."],
    ["Over-the-air (OTA) update", "Replacing firmware through a wireless connection; convenient, but a new source of risk."]
]

FORMULAS = [
    ["Period of a clock", "period = 1 &divide; frequency", "16 MHz &rarr; 62.5 ns"],
    ["ADC step size", "step = reference &divide; 2<sup>n</sup>", "5 V, 10-bit &rarr; 4.88 mV"],
    ["ADC reading to volts", "V = reading &times; reference &divide; 2<sup>n</sup>", "768 on 10-bit, 5 V &rarr; 3.75 V"],
    ["TMP36 temperature", "T (&deg;C) = (V &minus; 0.5) &divide; 0.01", "0.747 V &rarr; 24.7 &deg;C"],
    ["Distance during a delay", "d = speed &times; time", "25 m/s &times; 0.040 s = 1.0 m"],
    ["Percent of memory used", "used &divide; available &times; 100", "12,000 &divide; 32,256 = 37%"],
    ["Average current", "&Sigma; (current &times; fraction of time)", "0.00333 + 0.00500 = 0.00833 mA"],
    ["Battery life", "hours = capacity (mAh) &divide; average current (mA)", "225 &divide; 0.00833 &asymp; 27,000 h"],
    ["Break-even volume", "n = (NRE<sub>A</sub> &minus; NRE<sub>B</sub>) &divide; (unit cost<sub>B</sub> &minus; unit cost<sub>A</sub>)", "1,950,000 &divide; 2.50 = 780,000"],
    ["Noise from averaging", "noise falls by &radic;N", "16 readings &rarr; 4 times less"],
    ["Sample rate", "rate = 1 &divide; loop time", "0.26 s &rarr; 3.8 per second"]
]

REVIEW_CARDS = [
    ["Problem 1. A 10-bit ADC with a 5 V reference returns 256. What is the voltage?", "256 &times; 5 &divide; 1,024 = <b>1.25 V</b>. A quarter of the full scale reads a quarter of the reference."],
    ["Problem 2. A TMP36 outputs 0.85 V. What is the temperature?", "(0.85 &minus; 0.5) &divide; 0.01 = <b>35 &deg;C</b>."],
    ["Problem 3. A 500 mAh battery powers a device that averages 0.25 mA. How long does it last?", "500 &divide; 0.25 = 2,000 hours, which is about <b>83 days</b> (2,000 &divide; 24)."],
    ["Problem 4. Design a thermostat band for a freezer with a setpoint of &minus;18 &deg;C and &plusmn;1 &deg;C of hysteresis.", "Compressor <b>on above &minus;17 &deg;C</b>, <b>off below &minus;19 &deg;C</b>. Inside the band it keeps its current state. A freezer gets warm, so the compressor runs when the temperature is too high."],
    ["Problem 5. A cart rolls at 36 km/h. A controller needs 80 ms to react. How far does it move first?", "36 km/h = 10 m/s. 10 &times; 0.080 = <b>0.8 m</b>."],
    ["Problem 6. A program uses 1,100 bytes of variables on an Uno. What percent of SRAM is that, and would you ship it?", "1,100 &divide; 2,048 = <b>54%</b>. That is under the rough 70&ndash;75% limit, so there is room, but you would keep an eye on it if the program grows."]
]

LESSON_15 = {
    "title": "Unit Check and Glossary",
    "deck": "Use this lesson to consolidate Unit 1: the vocabulary, the formulas, six worked review problems, a model design brief, and a quiz. If you can do all of it, you are ready for Unit 2.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "Glossary", "b": [
            ["p", "These terms are used in every later unit. Know each one well enough to use it correctly in a sentence, not just to recognize it."],
            ["table", ["Term", "Definition"], GLOSSARY]
        ]},
        {"h": "Formula sheet", "b": [
            ["p", "All the calculations from this unit in one place. On tests you will be told which formula to use, but you must be able to apply it with units."],
            ["table", ["Quantity", "Formula", "Example from this unit"], FORMULAS]
        ]},
        {"h": "Review problems with worked answers", "b": [
            ["p", "Try each problem on paper first, then click the card to check. If your answer differs, find the step where you went wrong. That is more useful than getting it right the first time."],
            ["cards", REVIEW_CARDS]
        ]},
        {"h": "A model design brief", "b": [
            ["p", "The assignment for this lesson asks you to write a design brief for a product. Here is a short model, so you can see what a complete answer looks like. The product is a <b>pill dispenser</b> that releases the right pills at the right times and alerts the owner if a dose is missed."],
            ["table", ["Part", "Answer"], [
                ["Job (one sentence)", "Release the scheduled pills on time and warn the owner if a dose is missed."],
                ["Inputs", "Real-time clock, lid switch, a sensor that confirms a pill dropped, a button to acknowledge"],
                ["Outputs", "A motor that rotates the pill carousel, a buzzer, an LED, optionally a Wi-Fi message to a caregiver"],
                ["Constraints", "Must keep time through a power cut (battery backup), a missed alarm is serious, cost must stay low, timing is soft: within a minute is fine"],
                ["Chip", "A low-power MCU with a built-in clock and about 32 KB of flash; a computer running Linux would waste power and cost"],
                ["Backup battery check", "Average 0.05 mA, 1,000 mAh &rarr; 1,000 &divide; 0.05 = 20,000 hours, about 2.3 years (ideal)"],
                ["Safe state", "If the motor jams, stop, sound the alarm and send an alert, rather than dropping more pills. Save the schedule in non-volatile memory so a reset loses nothing. Use a watchdog so a frozen program restarts."],
                ["Criticality tier", "Safety-critical for a missed or doubled dose. If it is sold with medical claims, regulators may expect an IEC 62304 software process."]]],
            ["p", "Notice that every row is either a fact or a number you could defend. A brief full of adjectives such as 'smart' and 'powerful' is not an engineering document."]
        ]},
        {"h": "Unit 1 quiz", "b": [
            ["p", "Eight questions mixing the whole unit. The lesson quiz at the end repeats them and records your score."],
            ["predict", {"q": "Which statement best describes an embedded system?", "opts": ["Any computer smaller than a laptop", "A computer built into a product to do one fixed job tied to the physical world", "A computer with no internet connection"], "ans": 1, "why": "The defining features are a fixed job and a connection to the physical world inside a larger product. Size and connectivity do not decide it."}],
            ["predict", {"q": "A 12-bit ADC on a 3.3 V board reads 1,000. What voltage is that, to two decimal places?", "opts": ["0.24 V", "0.81 V", "1.00 V"], "ans": 1, "why": "1,000 x 3.3 / 4,096 = 0.806 V, which rounds to 0.81 V."}],
            ["predict", {"q": "A thermostat turns the heater on below 20.5 &deg;C and off above 21.5 &deg;C. It reads 21.0 &deg;C and the heater is off. What does it do?", "opts": ["Turns the heater on", "Leaves the heater off", "Turns the heater on briefly"], "ans": 1, "why": "21.0 is inside the band, so the heater keeps its state, and that state is off."}],
            ["predict", {"q": "A device averages 2 mA from a 100 mAh battery. How long does it last?", "opts": ["20 hours", "50 hours", "200 hours"], "ans": 1, "why": "100 / 2 = 50 hours."}],
            ["predict", {"q": "A railway-crossing gate controller loses power. Which behavior is fail-safe?", "opts": ["The gate stays up so cars can cross", "The gate lowers, stopping road traffic", "The gate stays wherever it was"], "ans": 1, "why": "A safe state is the one that cannot cause harm. A lowered gate stops cars from driving into a train's path."}],
            ["predict", {"q": "A car at 30 m/s reacts 50 ms late. How much farther does it travel?", "opts": ["0.15 m", "1.5 m", "15 m"], "ans": 1, "why": "30 x 0.050 = 1.5 m."}],
            ["predict", {"q": "A product will sell 200,000 units. An ASIC would need $2,000,000 of design cost to save $2.50 per unit. Does the ASIC pay for itself?", "opts": ["Yes, because it is cheaper per unit", "No, the saving is only 200,000 x $2.50 = $500,000, less than the design cost", "Yes, because ASICs are always cheaper"], "ans": 1, "why": "The total saving of $500,000 does not cover the $2,000,000 design cost."}],
            ["predict", {"q": "Which of these is a hard real-time requirement?", "opts": ["A smart speaker answering within two seconds", "An anti-lock brake controller releasing pressure on a locking wheel", "A fitness band refreshing its screen"], "ans": 1, "why": "Anti-lock braking has a physical deadline; being late means the wheel has already locked."}]
        ]}
    ]
}

NOTES = {"1.4": LESSON_14, "1.5": LESSON_15}
