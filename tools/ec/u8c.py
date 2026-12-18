"""Unit 8, lessons 8.5 and 8.6."""
from ec.dia import *
from ec.trace import auto_trace

CONTROLLER = 'MIN_GREEN, MAX_GREEN = 8, 20          # seconds a green must last, and the longest it may last\n\nTIMED = {                             # state: (seconds it lasts, the state that follows)\n    \'NS_YELLOW\': (4, \'ALL_RED_1\'),\n    \'ALL_RED_1\': (2, \'EW_GREEN\'),\n    \'EW_YELLOW\': (4, \'ALL_RED_2\'),\n    \'ALL_RED_2\': (2, \'NS_GREEN\'),\n    \'WALK\':      (10, \'EW_GREEN\'),\n}\nLIGHTS = {                            # (north-south, east-west)\n    \'NS_GREEN\': (\'G\', \'R\'), \'NS_YELLOW\': (\'Y\', \'R\'), \'ALL_RED_1\': (\'R\', \'R\'),\n    \'EW_GREEN\': (\'R\', \'G\'), \'EW_YELLOW\': (\'R\', \'Y\'), \'ALL_RED_2\': (\'R\', \'R\'),\n    \'WALK\':     (\'R\', \'R\'),\n}\n\ndef next_state(state, t, other_waiting, ped):\n    """The whole controller: where do we go next, given how long we have been here?"""\n    if state in (\'NS_GREEN\', \'EW_GREEN\'):\n        if t >= MAX_GREEN or (t >= MIN_GREEN and (other_waiting or ped)):\n            return \'NS_YELLOW\' if state == \'NS_GREEN\' else \'EW_YELLOW\'\n        return state\n    if state in TIMED:\n        length, following = TIMED[state]\n        if t >= length:\n            if state == \'ALL_RED_1\' and ped:\n                return \'WALK\'\n            return following\n        return state\n    return \'ALL_RED_1\'                # an impossible state fails safe: everything red\n\ndef conflict_free(state):\n    ns, ew = LIGHTS[state]\n    return not (ns == \'G\' and ew != \'R\') and not (ew == \'G\' and ns != \'R\')\n\nfor s in LIGHTS:                      # tests: no state ever shows two conflicting greens\n    assert conflict_free(s), s\nassert next_state(\'NS_GREEN\', 5, True, False) == \'NS_GREEN\'       # too early to change\nassert next_state(\'NS_GREEN\', 8, True, False) == \'NS_YELLOW\'      # minimum met and a car is waiting\nassert next_state(\'NS_GREEN\', 8, False, False) == \'NS_GREEN\'      # nobody waiting: stay green\nassert next_state(\'NS_GREEN\', 20, False, False) == \'NS_YELLOW\'    # the maximum always ends it\nassert next_state(\'ALL_RED_1\', 2, False, True) == \'WALK\'          # a pedestrian is served\nassert next_state(\'BROKEN\', 0, False, False) == \'ALL_RED_1\'       # nonsense fails safe\n\nstate, t, ped = \'NS_GREEN\', 0, False\ntimeline = []\nfor second in range(1, 41):\n    t += 1\n    if second == 12:\n        ped = True                                  # the pedestrian presses at second 12\n    new = next_state(state, t, second >= 5, ped)    # a car is waiting on the other road from second 5\n    if new != state:\n        timeline.append((second, state, new))\n        state, t = new, 0\n        if state == \'WALK\':\n            ped = False\nfor second, old, new in timeline:\n    print(second, old, \'->\', new)'
SAMPLE_OUTPUT = "8 NS_GREEN -> NS_YELLOW\n12 NS_YELLOW -> ALL_RED_1\n14 ALL_RED_1 -> WALK\n24 WALK -> EW_GREEN\n32 EW_GREEN -> EW_YELLOW\n36 EW_YELLOW -> ALL_RED_2\n38 ALL_RED_2 -> NS_GREEN"

def _attack():
    def box(x, y, w, name, sub, col):
        return rect(x, y, w, 50, col) + label(x + w / 2, y + 21, name, INK, 11, "middle", 700) + label(x + w / 2, y + 38, sub, SOFT, 9.5, "middle", 400)
    xs = [6, 134, 262, 390, 518]
    o = box(xs[0], 56, 116, "Internet", "attacker", RED) + box(xs[1], 56, 116, "Cell network", "carrier", LINE) + box(xs[2], 56, 116, "Entertainment", "network service", AMB) + box(xs[3], 56, 116, "Second chip", "can talk to CAN", AMB) + box(xs[4], 56, 116, "Control bus", "brakes, steering", ACC)
    for i in range(4): o += arrow(xs[i] + 118, 81, xs[i + 1] - 2, 81, RED)
    o += label(320, 22, "the attack path, as publicly described: each hop trusted the one before it", RED, 12, "middle", 700)
    notes = [("block the port", "(carrier)"), ("close services", "(least privilege)"), ("signed firmware", "(secure boot)"), ("gateway filter", "(allow-list)")]
    for i, (a1, a2) in enumerate(notes):
        cx = xs[i] + 124
        o += line(cx, 108, cx, 126, OK, 1.5) + label(cx, 140, a1, OK, 10.5, "middle", 700) + label(cx, 155, a2, OK, 10, "middle", 400)
    o += label(320, 184, "green: defenses that each break the chain (defense in depth means several)", OK, 11, "middle", 400)
    return panel(640, 200, "the path from the internet through the cell network and entertainment unit to the control bus, with a defense that could break the chain at each step", o)

GLOSSARY = [
    ["ECU", "Electronic control unit: an embedded computer that controls one part of a vehicle."], ["Tone ring / slip ratio", "A toothed ring read by a wheel-speed sensor; how much a wheel is slower than the car."], ["CAN bus", "A two-wire differential network shared by a car's ECUs."],
    ["Dominant / recessive", "The 0 that overrides, and the 1 that yields, on a CAN bus."], ["Arbitration", "Deciding who sends when two nodes start together: the lower ID wins."], ["Bus load", "The fraction of the bus's capacity in use."],
    ["Inductive loop", "A wire loop in the pavement that detects a vehicle by its effect on inductance."], ["Yellow change / all-red", "Calculated intervals that warn and then clear the intersection."], ["Conflict monitor", "Independent hardware that forces flashing red if conflicting greens appear."],
    ["Actuated signal", "A signal that adjusts its timing using detector inputs."], ["Doppler shift", "The change in echo frequency caused by a moving target: f = 2v / wavelength."], ["Sensor fusion", "Combining sensors, weighted by their certainty, into one better estimate."],
    ["Attack surface", "Every way a system can be reached by an attacker."], ["Trust boundary", "A line where data passes between parts with different levels of trust."], ["Defense in depth", "Several independent protections so that one failure does not breach the system."],
    ["Message authentication", "A check (such as a MAC) that proves a message came from a legitimate sender."], ["Responsible disclosure", "Telling the maker of a flaw before the public."]
]
REVIEW_CARDS = [
    ["Problem 1. Calculate the yellow interval and the all-red interval for 40 mph (17.88 m/s) with a 22 m crossing and a 6 m vehicle.", "Yellow = 1.0 + 17.88 &divide; 6.1 = <b>3.9 s</b>. All-red = (22 + 6) &divide; 17.88 = <b>1.6 s</b>."],
    ["Problem 2. How long does a 108-bit CAN frame take at 125 kb/s?", "108 &divide; 125,000 = <b>864 &micro;s</b>."],
    ["Problem 3. 25 messages of 108 bits are sent every 10 ms on a 500 kb/s bus. What is the load?", "Each takes 216 &micro;s, so 25 &times; 216 &micro;s &divide; 10 ms = <b>54%</b>."],
    ["Problem 4. What Doppler shift does a 77 GHz radar see for a closing speed of 20 m/s?", "2 &times; 20 &divide; 0.0039 = <b>10.3 kHz</b>."],
    ["Problem 5. Stopping distance at 20 m/s with 0.25 s of delay and 8 m/s&sup2; of braking?", "20 &times; 0.25 = 5 m, plus 400 &divide; 16 = 25 m: <b>30 m</b>."],
    ["Problem 6. A pedestrian crossing is 15 m wide. How long does the walking clearance need at 1.07 m/s?", "15 &divide; 1.07 = <b>14.0 s</b>."]
]

LESSON_85 = {
    "title": "Case File: Hacking a Moving Car",
    "deck": "In 2015, researchers showed they could control a moving Jeep through its entertainment system. The fix was a software update delivered to over a million vehicles. The case is the clearest lesson there is about what happens when a system built for entertainment is connected to a system that drives the car.",
    "sections": [
        {"h": "The case", "b": [
            ["p", "In 2015, two security researchers, Charlie Miller and Chris Valasek, showed they could reach a Jeep Cherokee's systems over its cellular connection. The entertainment unit was connected to the car's network, so they could send commands to parts that control steering and braking."],
            ["p", "Chrysler recalled about 1.4 million vehicles and released a software update. The case is a lesson about what happens when a system built for entertainment is connected to a system that drives the car. The researchers reported the flaw to the manufacturer before they made it public, a practice called <b>responsible disclosure</b>."]
        ]},
        {"h": "Why it happened", "b": [
            ["p", "The entertainment unit had a network connection, and the car's control network trusted messages from it. A message from a less important part of the car should not be able to control the brakes."],
            ["p", "As publicly described, the attack was a chain. A network service on the entertainment unit could be reached over the cellular network. Once the researchers could run their own code there, they found that a second microcontroller in the unit, one that was connected to the car's internal buses, could be re-programmed. From it they could send messages onto the buses. Because a CAN bus has no way to check who sent a message (lesson 8.2), the receiving control units had no basis for refusing them. In the demonstrations, steering commands worked only at very low speed (for example when reversing). Commands affecting the engine, the transmission and the brakes were also demonstrated, in conditions the researchers controlled."],
            ["svg", _attack()],
            ["p", "Connect this to lesson 8.2. CAN trusts every node on the bus. That was a sensible design in the 1980s, when the only nodes were the car's own parts and nobody imagined a modem. It was never revisited when the car gained a radio link to the outside world."]
        ]},
        {"h": "Thinking like a defender: threat modeling", "b": [
            ["p", "A <b>threat model</b> asks, before the product ships: what are we protecting, who might attack, how could they get in, and what stops them? Start with the entry points."],
            ["table", ["Entry point", "Reach", "Example weakness", "Control"], [
                ["Cellular modem and telematics", "Remote, from anywhere", "An exposed network service", "Close unused ports; carrier filtering; authenticate every command"],
                ["Wi-Fi and Bluetooth", "Nearby", "A weak pairing method", "Strong pairing; limit what the interface can do"],
                ["USB and media ports", "Physical", "Malicious files or updates", "Validate input; signed updates only"],
                ["OBD-II diagnostic port", "Physical, inside the car", "Full access to the buses", "Gateway that restricts what the port can send"],
                ["Key fob and tire-pressure radios", "Nearby radio", "Replayed or forged signals", "Rolling codes; authenticated messages"],
                ["The update path itself", "Remote", "An unsigned update installs anything", "Cryptographic signatures; secure boot"]]],
            ["p", "Rank them by how far away the attacker can be and how much damage a success causes. A remote entry point that reaches the brakes is the worst combination, and that is exactly what the Jeep had."]
        ]},
        {"h": "Defenses, and their costs", "b": [
            ["table", ["Defense", "What it does", "Cost or limit"], [
                ["Network segmentation and a gateway", "Keeps entertainment on a separate bus; the gateway forwards only an allow-list of message IDs", "More hardware and design effort; the allow-list must be right"],
                ["Message authentication", "Each message carries a code that only legitimate senders can compute", "Takes space in the message and processing time"],
                ["Secure boot and signed updates", "A control unit runs only code with a valid manufacturer signature", "Key management for many years"],
                ["Minimizing services", "Fewer open ports and features means fewer ways in", "Fewer conveniences"],
                ["Intrusion detection", "Watches the bus for messages at impossible rates or from the wrong node", "False alarms; must not itself be a risk"]]],
            ["p", "<b>Worked example: what authentication costs.</b> A classic CAN message has 8 data bytes. If 4 of them hold a truncated authentication code, only 4 bytes remain for data, half the capacity, unless the bus is upgraded to CAN FD (up to 64 bytes). The code is strong but not perfect: a 4-byte code can be guessed with probability 1 in 2<sup>32</sup> = 4.29 billion per try. An attacker sending 100 guesses a second would need on average more than a year (4.29 &times; 10<sup>9</sup> &divide; 100 = 4.3 &times; 10<sup>7</sup> s, about 1.4 years), and a receiver that notices a flood of bad codes can raise an alarm. Security is always a balance of strength, cost and what the system can afford."],
            ["p", "<b>The recall.</b> A software fix has to reach every car. Reports at the time said the manufacturer mailed update drives to owners and had dealers install it, and the cellular carrier blocked the vulnerable access on its network as an immediate measure. An over-the-air update (lesson 8.1) would reach cars faster, which is a reason manufacturers want it, and also a reason that the update channel must be protected."],
            ["predict", {"q": "Which defense would stop a message from the entertainment unit from reaching the brake controller, even if the entertainment unit were completely taken over?", "opts": ["A gateway that forwards only allowed message IDs between the buses", "A louder horn", "Making the screen brighter"], "ans": 0, "why": "A gateway with an allow-list enforces the trust boundary in hardware, so a compromised unit cannot send brake messages across it."}],
            ["predict", {"q": "Why is a remote entry point more dangerous than one that needs physical access?", "opts": ["An attacker can use it from far away, at scale, without touching the car", "It is always easier to build", "Physical access is impossible"], "ans": 0, "why": "Remote access removes the need to be near the vehicle, so one flaw can be used against many cars."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Explain in your own words why the Jeep attack succeeded, naming the two design decisions (one about the entertainment unit, one about the bus) that allowed it."],
            ["hint", "2. A 3-byte authentication code is added to an 8-byte CAN message. How many data bytes remain, and what is the chance of guessing the code in one try?"],
            ["hint", "3. List four entry points of a car you know and rank them from most to least dangerous, with a reason for the order."],
            ["hint", "4. A manufacturer is deciding whether to deliver security fixes over the air. Give two benefits and two risks."]
        ]}
    ]
}

LESSON_86 = {
    "title": "Unit Check: Intersection Controller Plan",
    "deck": "This unit ends with a design. Plan an intersection controller with timed states, a pedestrian request, and a safety rule that no two conflicting greens are ever shown. The worked example here is a complete, tested controller that you can read and then adapt to your own plan.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "The specification", "b": [
            ["table", ["Item", "Requirement"], [
                ["Roads", "A north-south road (NS) and an east-west road (EW)"],
                ["Phases", "NS green, NS yellow, all red, EW green, EW yellow, all red, plus a pedestrian WALK phase"],
                ["Timing", "Green at least 8 s and at most 20 s; yellow 4 s; all-red 2 s; WALK 10 s"],
                ["Inputs", "Is a vehicle waiting on the other road? Has a pedestrian pressed the button?"],
                ["Behavior", "A green ends early (after its minimum) if the other road is waiting or a pedestrian asked; otherwise at the maximum. A pedestrian is served after the next all-red."],
                ["Safety", "Never show conflicting greens. A corrupted or unknown state must go to all-red. Verify with tests that run every time."]]]
        ]},
        {"h": "The controller", "b": [
            ["p", "The design uses the ideas of Units 4 and 5: the whole decision is one <b>pure function</b> (lesson 5.3) that takes the current state, how long it has lasted and the inputs and returns the next state. Because it has no side effects it can be tested with asserts, and the same function would run unchanged on a Pico driving real lamps. A dictionary holds the durations and what follows each state (lesson 5.4), and the loop at the bottom only simulates the clock."],
            ["code", "py", CONTROLLER],
            ["p", "I ran this program, and all six asserts passed. Here is what it printed, one line each time the state changed:"],
            ["code", "py", SAMPLE_OUTPUT],
            ["p", "Read the output against the specification. The north-south green ended at second 8, the minimum, because a car was waiting on the other road. The pedestrian pressed at second 12 during the yellow; the controller did not interrupt, finished the yellow and all-red, then served a 10 s WALK at second 14. East-west then got its green at second 24, and ended at second 32, 8 s later, again because a car was waiting. One full cycle took 38 s: 8 + 4 + 2 + 10 + 8 + 4 + 2."]
        ]},
        {"h": "Test plan", "b": [
            ["table", ["#", "Test", "Expected"], [
                ["1", "Every state, run through conflict_free()", "No state shows two conflicting greens"],
                ["2", "NS green at 5 s with a car waiting", "Stays green: minimum not met"],
                ["3", "NS green at 8 s with a car waiting", "Moves to NS yellow"],
                ["4", "NS green at 8 s with nobody waiting", "Stays green"],
                ["5", "NS green at 20 s with nobody waiting", "Moves to yellow: the maximum always ends it"],
                ["6", "Pedestrian pressed during the yellow", "Served in the WALK phase after the all-red; not before"],
                ["7", "An unknown state is passed in", "Returns ALL_RED_1"],
                ["8", "Pedestrian presses repeatedly during WALK", "No effect: one request, one WALK"]]],
            ["p", "Tests 1 to 5 and 7 are the asserts in the program. A <b>real</b> controller adds what software cannot give: a hardware conflict monitor (lesson 8.3) that forces flashing red if the lamps ever disagree with the rules, because the monitor must not share the controller's bugs."],
            ["predict", {"q": "In the sample controller, what happens if a pedestrian presses during NS_GREEN at 3 s?", "opts": ["The light stays green until the 8 s minimum, then changes", "It changes immediately", "The press is ignored forever"], "ans": 0, "why": "The request is remembered, and the green ends only after the minimum green has run, so it moves to yellow at 8 s."}],
            ["predict", {"q": "Why is the controller written as a function that takes the state and returns the next state?", "opts": ["It can be tested without hardware, with asserts", "Functions run faster than loops", "Python requires it"], "ans": 0, "why": "A pure function has no hidden state, so each case can be checked by calling it with chosen inputs."}]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "Review problems with worked answers", "b": [["p", "Try each on paper first, then click the card."], ["cards", REVIEW_CARDS]]},
        {"h": "Unit 8 quiz", "b": [
            ["predict", {"q": "What does the lower CAN ID mean?", "opts": ["Higher priority", "Lower priority", "A slower message"], "ans": 0, "why": "A lower ID has more dominant bits at the start, wins arbitration and is sent first."}],
            ["predict", {"q": "Why does a traffic signal have an all-red interval?", "opts": ["To let the last vehicles clear the intersection before the cross street goes green", "To save power", "To let pedestrians cross"], "ans": 0, "why": "All-red clears vehicles that entered on the yellow before conflicting traffic starts."}],
            ["predict", {"q": "A lidar return arrives after 200 ns. How far is the object?", "opts": ["30 m", "60 m", "15 m"], "ans": 0, "why": "3e8 x 200e-9 / 2 = 30 m."}],
            ["predict", {"q": "Which sensor can be blinded by low-sun glare?", "opts": ["A camera", "Radar", "A wheel-speed sensor"], "ans": 0, "why": "Cameras are blinded by bright light, while radar works regardless of lighting."}],
            ["predict", {"q": "Why did the Jeep attack work?", "opts": ["A network-reachable entertainment unit could send messages to a control bus that trusts every sender", "The brakes had no computer", "The wheels were too fast"], "ans": 0, "why": "Remote reachability plus an unauthenticated shared bus allowed commands to reach safety systems."}],
            ["predict", {"q": "What is a conflict monitor for?", "opts": ["To force flashing red if the lamps show conflicting greens, independent of the controller's software", "To count cars", "To time pedestrians"], "ans": 0, "why": "It is an independent safety backstop against a controller fault."}],
            ["predict", {"q": "A CAN bus is at 70% load. What is the main concern?", "opts": ["Urgent messages may be delayed and little room is left for additions", "The bus will overheat", "Nothing, 70% is always fine"], "ans": 0, "why": "High load leaves little spare capacity, so a burst can delay even important messages."}],
            ["predict", {"q": "At 25 m/s with 0.2 s of delay and 8 m/s^2 braking, the stopping distance is about:", "opts": ["44 m", "25 m", "100 m"], "ans": 0, "why": "25 x 0.2 = 5 m, plus 625 / 16 = 39 m: 44 m."}]
        ]}
    ]
}

NOTES = {"8.5": LESSON_85, "8.6": LESSON_86}
