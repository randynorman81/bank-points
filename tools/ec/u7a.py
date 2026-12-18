"""Unit 7, lessons 7.1 and 7.2."""
from ec.dia import *
from ec.trace import auto_trace

def _home():
    def box(x, y, w, name, sub, col):
        return rect(x, y, w, 46, col) + label(x + w / 2, y + 20, name, INK, 12, "middle", 700) + label(x + w / 2, y + 36, sub, SOFT, 10, "middle", 400)
    o = box(10, 20, 110, "Sensors", "motion, door, heat", ACC) + box(10, 78, 110, "Lights, locks", "actuators", ACC) + box(10, 136, 110, "Camera, speaker", "Wi-Fi devices", ACC)
    o += box(190, 78, 110, "Hub or router", "local control", AMB)
    o += box(372, 78, 110, "Cloud service", "the maker's servers", LINE) + box(530, 78, 100, "Phone app", "you", OK)
    o += arrow(122, 43, 188, 95, SOFT) + arrow(122, 101, 188, 101, SOFT) + arrow(122, 159, 188, 108, SOFT)
    o += arrow(302, 101, 370, 101, SOFT) + arrow(484, 101, 528, 101, SOFT)
    o += wire([(245, 76), (245, 56), (545, 56), (545, 76)], OK, 2.5, ) if False else ""
    o += label(130, 12, "stays inside the house", AMB, 10.5, "middle", 700) + label(480, 12, "leaves the house", RED, 10.5, "middle", 700)
    o += label(320, 196, "every arrow can fail, and every arrow can carry data out of the house", SOFT, 11.5, "middle", 400)
    return panel(640, 212, "smart home devices connect through a hub or router to the maker's cloud service and to a phone app", o)

def _washer():
    def box(x, y, name, col, w=86):
        return rect(x, y, w, 38, col) + label(x + w / 2, y + 24, name, INK, 12, "middle", 700)
    o = label(320, 18, "each state ends when its sensor condition is met; the door interlock overrides all", INK, 11.5, "middle", 700)
    xs = [14, 118, 222, 326, 430, 534]
    names = [("FILL", ACC), ("HEAT", AMB), ("WASH", ACC), ("DRAIN", ACC), ("SPIN", ACC), ("DONE", OK)]
    for x, (n, c) in zip(xs, names): o += box(x, 44, n, c, 80)
    for i in range(5): o += arrow(xs[i] + 80, 63, xs[i + 1], 63, SOFT)
    conds = ["level OK", "temp OK", "timer", "empty", "timer"]
    for i, c in enumerate(conds): o += label(xs[i] + 98, 40, c, SOFT, 9.5, "middle", 400) if False else label(xs[i] + 92, 108, c, SOFT, 9.5, "middle", 400)
    o += rect(222, 140, 200, 44, RED) + label(322, 160, "PAUSED", INK, 12.5, "middle", 700) + label(322, 176, "door open: motor off", RED, 10, "middle", 400)
    o += arrow(470, 84, 424, 150, RED) + arrow(380, 142, 440, 84, OK)
    o += label(500, 132, "open", RED, 10.5, "middle", 700) + label(385, 128, "closed: resume", OK, 10.5, "end", 700)
    return panel(640, 200, "a washing machine as a state machine with fill, heat, wash, drain, spin and done, and a paused state when the door opens", o)

RULE_CODE = "rules = [('motion', 'hall light on'), ('door open', 'chime')]\nevents = ['motion', 'door open', 'rain']\nfor event in events:\n    action = 'nothing'\n    for trigger, act in rules:\n        if event == trigger:\n            action = act\n    print(event, '->', action)"
RULE_NOTE = lambda ln, v, out: {0: "Each rule pairs a trigger with an action. This is the whole 'brain' of a simple automation.", 1: "Three events arrive from sensors. Nobody wrote a rule for 'rain'.", 2: "Handle each event in turn.", 3: "Assume nothing happens unless a rule matches.", 4: "Check every rule.", 5: "Does this rule's trigger match the event?", 6: "Yes: remember its action.", 7: "Report what the home does."}.get(ln, "")
LOCK_CODE = "state = 'SPIN'\nfor door_open in [False, True, False]:\n    if state == 'SPIN' and door_open:\n        state = 'PAUSED'\n    elif state == 'PAUSED' and not door_open:\n        state = 'SPIN'\n    print(door_open, state)"
LOCK_NOTE = lambda ln, v, out: {0: "The washer is spinning.", 1: "Read the door switch three times: closed, then open, then closed again.", 2: "Door open while spinning?", 3: "Yes: stop the motor by moving to PAUSED. This is the interlock, written as a state transition.", 4: "Is it paused and the door is shut again?", 5: "Yes: resume spinning.", 6: "Report the door and the state."}.get(ln, "")

LESSON_71 = {
    "title": "The Smart Home",
    "deck": "A smart home is a set of embedded systems that sense, decide and act together through a network. Each device is simple. The engineering questions are where the decisions are made, what still works when the network fails, and how many doors the system opens to the outside.",
    "sections": [
        {"h": "A system of systems", "b": [
            ["p", "A smart home connects <b>sensors</b> (doors, motion, temperature, microphones) and <b>actuators</b> (locks, lights, thermostats, speakers) through a network. Smart devices use the links from Unit 6: Wi-Fi for cameras and speakers that need bandwidth, Bluetooth Low Energy for devices near a phone, and Zigbee, Z-Wave or Thread for low-power sensors and switches that form a mesh. A <b>hub</b> or the router joins them, and most products also connect to the maker's <b>cloud</b> so that a phone app works from anywhere."],
            ["svg", _home()],
            ["p", "A newer standard, <b>Matter</b> (launched in 2022 by the Connectivity Standards Alliance), aims to let devices from different makers work together and to control them locally over Wi-Fi, Thread or Ethernet. Standards matter here because before them each maker's cloud was a separate silo."]
        ]},
        {"h": "Where is the decision made?", "b": [
            ["p", "The same rule can run in three places, and the choice has consequences."],
            ["table", ["Where", "Speed", "Works if the internet is down?", "Privacy", "Example"], [
                ["On the device", "Milliseconds", "Yes", "Best: data stays in the room", "A motion sensor that switches its own light"],
                ["On a local hub", "Tens of milliseconds", "Yes", "Good: data stays in the house", "A hub that runs the hallway rule"],
                ["In the cloud", "Hundreds of milliseconds or more, depending on the path", "No", "Weakest: data leaves the house", "An app rule 'when I leave, lock the door'"]]],
            ["p", "A reasonable test of a design: <b>pull the internet cable and see what still works</b>. A light switch that stops working when a company's server is down, or that is permanently disabled when the company stops supporting the product, is a design failure that a purely local system would not have. For safety functions (a smoke alarm, a lock's physical key, a garage door's reversing sensor) the decision must be local and must never depend on the network."]
        ]},
        {"h": "Automation as rules", "b": [
            ["p", "Most smart-home logic is <b>trigger, condition, action</b>: when the front door opens (trigger) and it is after sunset (condition), turn on the hall light (action). Rules like these are the if-statements of Unit 5, running as a loop over events:"],
            ["trace", auto_trace(RULE_CODE, RULE_NOTE)],
            ["p", "Rules interact, and that is where bugs live. If one rule turns the porch light on at motion and another turns it off at 11 p.m., what happens at 11:05 when something moves? The designer needs a <b>priority</b> or a defined last-writer-wins order, and a way to test the combination, just as the truth tables in 5.2 did. A <b>scene</b> is a named bundle of actions ('movie night': dim the lights, close the blinds, mute the speaker) that runs as one."],
            ["predict", {"q": "A rule turns a light on when motion is detected. Another turns it off at 11 p.m. A third turns it on at sunset. What is the main design problem?", "opts": ["The rules can conflict, so there must be a defined priority", "Lights cannot be controlled by rules", "Motion sensors are too slow"], "ans": 0, "why": "When more than one rule controls the same output, the outcome depends on rule order and priority, and has to be designed and tested."}]
        ]},
        {"h": "Battery life of a sensor", "b": [
            ["p", "A wireless door or temperature sensor runs for years on a coin cell only because it sleeps. <b>Worked example</b> (using the method of lesson 1.3). A Zigbee sensor draws 30 mA for 20 ms to send each report once every 5 minutes (300 s) and 5 &micro;A asleep. The fraction awake is 0.02 &divide; 300 = 0.0000667, and the average current is 0.0000667 &times; 30 + (1 &minus; 0.0000667) &times; 0.005 = 0.0020 + 0.0050 = <b>0.0070 mA</b>. A 225 mAh coin cell lasts 225 &divide; 0.0070 = 32,100 hours, about <b>3.7 years</b>. Notice that sleep current is now bigger than the radio's contribution, so a better sleep mode would help more than a faster radio."],
            ["predict", {"q": "A sensor's average current is 0.007 mA. Its battery is 225 mAh. About how long does the battery last?", "opts": ["About 3.7 years", "About 37 days", "About 37 years"], "ans": 0, "why": "225 / 0.007 = 32,143 hours, which is about 3.7 years."}]
        ]},
        {"h": "More devices, more doors", "b": [
            ["p", "Every connected device is a computer on your network that someone can try to attack, and cheap devices are often shipped with weak protection: a default password that is never changed, no way to update the software, or an open service. In October 2016 the <b>Mirai</b> botnet showed the scale of this: it scanned the internet for cameras and routers that still used their factory passwords, took over hundreds of thousands of them, and used them to flood a DNS provider with traffic, as mentioned in lesson 6.3. The owners usually never noticed."],
            ["table", ["Practice", "Why it helps"], [
                ["Change default passwords at setup, and prefer devices that force it", "Stops the attack Mirai used"],
                ["Keep software updated, and choose makers that publish update policies", "Fixes known flaws; an unsupported device is a permanent risk"],
                ["Put smart devices on a separate (guest or IoT) network", "A compromised bulb then cannot see your laptop"],
                ["Prefer local control; disable features you do not use", "Shrinks what an attacker or a vendor outage can reach"],
                ["Know what each device sends and where", "You cannot protect what you have not mapped; lesson 7.5 builds the map"]]],
            ["predict", {"q": "Why does putting smart bulbs on a separate network help?", "opts": ["A compromised bulb cannot reach your computers on the other network", "It makes the bulbs brighter", "It removes the need for passwords"], "ans": 0, "why": "Network separation limits what an attacker can see and reach from a weak device."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Draw the smart home for your own house or an imagined one, mark each connection technology, and mark which decisions are local and which depend on the cloud."],
            ["hint", "2. Write three trigger-condition-action rules for a front hall, and describe one conflict between them and how you would resolve it."],
            ["hint", "3. A sensor sends a 20 ms, 25 mA report every 10 minutes and sleeps at 4 &micro;A. Calculate the average current and the life on a 225 mAh battery."],
            ["hint", "4. List four things you would check about a new smart camera before buying it, and say which of the practices in the table each one protects."]
        ]}
    ]
}

LESSON_72 = {
    "title": "Appliances as State Machines",
    "deck": "A washing machine moves through a fixed set of stages. Each stage is a state, and a sensor decides when to move on. Interlocks and timeouts, which are state-machine rules and not extra features, keep the machine safe.",
    "sections": [
        {"h": "The washer as a state machine", "b": [
            ["p", "A washer's controller is the state machine of Unit 5: in exactly one state at a time, moving on when a condition is true. Each state drives actuators and each exit condition comes from a sensor or a timer."],
            ["svg", _washer()],
            ["table", ["State", "Actuators on", "Leaves when (sensor or timer)"], [
                ["FILL", "Inlet valve", "A pressure switch says the water level is reached"],
                ["HEAT", "Heating element", "A thermistor reads the set temperature (skipped for a cold wash)"],
                ["WASH", "Motor, alternating direction", "A timer expires"],
                ["DRAIN", "Pump", "The level sensor reports empty"],
                ["SPIN", "Motor at high speed", "A timer expires (and the drum speed is confirmed by a tachometer)"],
                ["DONE", "Beeper", "The door is opened"]]],
            ["p", "Notice that <b>timeouts</b> are part of the design, not just the happy path. If FILL has not ended after, say, ten minutes, the valve or the level sensor has failed and the machine should stop, close the valve and show an error, because an overflowing machine is a flood. Every state that waits for a sensor needs an exit for 'the sensor never answers'."]
        ]},
        {"h": "Interlocks are transitions", "b": [
            ["p", "A washer will not spin unless the door is locked, and it stops if the door is forced open. In the machine this is not an extra feature. It is a <b>transition that exists from every dangerous state</b>: whenever the door opens, go to PAUSED with the motor off, and only resume when the door is closed again. Run it:"],
            ["trace", auto_trace(LOCK_CODE, LOCK_NOTE)],
            ["p", "Real machines also have <b>hardware</b> protection that does not depend on the software being correct: a door lock the controller cannot release while the drum is spinning, and a thermal fuse or cutoff that opens if the heater overheats. As in lesson 2.7, the aim is two independent protections, so one failure does not hurt anyone."],
            ["predict", {"q": "Why is 'door open: stop the motor' described as a state-machine rule?", "opts": ["It is a transition from the dangerous state to a safe one, triggered by a sensor", "Because the door has a battery", "It is a hardware feature only"], "ans": 0, "why": "An interlock is exactly a rule that moves the machine to a safe state when a sensor reading becomes unsafe."}]
        ]},
        {"h": "Energy: where the power goes", "b": [
            ["p", "<b>Worked example: heating water.</b> A front-loading washer fills with about 40 kg of water at 15 &deg;C and heats it to 40 &deg;C. The energy is Q = m &times; c &times; &Delta;T = 40 &times; 4,186 &times; 25 = 4.19 million joules, which is 4.19 &divide; 3.6 = <b>1.16 kWh</b>. A 2 kW element needs 4,186,000 &divide; 2,000 = <b>2,093 s, about 35 minutes</b>, and at 13 cents a kWh costs about 15 cents. By comparison the motor at 500 W for 20 minutes uses 0.5 &times; 20 &divide; 60 = <b>0.17 kWh</b>. Heating dominates, which is why 'cold wash' is the biggest energy saver the controller offers."],
            ["p", "<b>Worked example: microwave power control.</b> A microwave oven's magnetron runs at full power or not at all, so '50% power' means switching it on and off. On a 30 s cycle at 50%, the magnetron runs 15 s and rests 15 s, an average of half its power, which is PWM from lesson 4.5 on a slow timescale. To heat 250 g of water by 60 &deg;C takes 0.25 &times; 4,186 &times; 60 = 62,800 J, and if 700 W reaches the water, that is 62,800 &divide; 700 = <b>90 s</b>."],
            ["predict", {"q": "A microwave at 30% power uses a 20 s cycle. How long is the magnetron on in each cycle?", "opts": ["6 s", "14 s", "30 s"], "ans": 0, "why": "30% of 20 s is 6 s on and 14 s off."}],
            ["predict", {"q": "How much energy does a 2 kW element use in 30 minutes?", "opts": ["1 kWh", "2 kWh", "60 kWh"], "ans": 0, "why": "2 kW x 0.5 h = 1 kWh."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Draw the state diagram for a dishwasher with states FILL, WASH, DRAIN, DRY and DONE, plus a door interlock, and label the exit condition for each."],
            ["hint", "2. For the washer's FILL state, describe a timeout and the safe state it goes to. Why is it needed even though a level sensor exists?"],
            ["hint", "3. Calculate the energy to heat 30 kg of water from 20 to 50 &deg;C in kWh, and the time with a 1.8 kW element."],
            ["hint", "4. A toaster has states IDLE, TOASTING and DONE. List its sensors and inputs, and the safe state if the timer fails."]
        ]}
    ]
}

NOTES = {"7.1": LESSON_71, "7.2": LESSON_72}
