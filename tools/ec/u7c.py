"""Unit 7, lesson 7.5."""
from ec.dia import *
from ec.trace import auto_trace

def _dataflow():
    def box(x, y, w, name, sub, col):
        return rect(x, y, w, 54, col) + label(x + w / 2, y + 24, name, INK, 12, "middle", 700) + label(x + w / 2, y + 42, sub, SOFT, 10, "middle", 400)
    o = rect(6, 38, 230, 118, AMB, "#14110A", 10, 1.5) + label(121, 32, "INSIDE THE HOUSE", AMB, 11, "middle", 700)
    o += box(16, 60, 100, "Camera + mic", "video, audio", ACC) + box(128, 60, 100, "Home Wi-Fi", "router", ACC)
    o += box(16, 108, 212, "Doorbell button + chime", "events", ACC)
    o += rect(260, 38, 374, 118, RED, "#1A0F10", 10, 1.5) + label(447, 32, "OUTSIDE THE HOUSE (trust boundary crossed)", RED, 11, "middle", 700)
    o += box(272, 60, 130, "Maker's cloud", "stores clips, 30 days", RED) + box(418, 60, 106, "Phone app", "you, family", OK) + box(536, 60, 90, "Others?", "partners", LINE)
    o += box(272, 108, 352, "Possible: a cloud analysis service", "people, packages, faces: see the privacy policy", LINE)
    o += arrow(230, 87, 270, 87, SOFT) + arrow(404, 87, 416, 87, SOFT) + arrow(526, 87, 534, 87, SOFT)
    o += label(320, 182, "for every arrow ask: what data, why, how long, who sees it, what protects it", SOFT, 11.5, "middle", 400)
    return panel(640, 198, "a data-flow diagram for a video doorbell showing the camera, the home network, the maker's cloud, the phone app and other possible recipients", o)

RISK_CODE = "devices = [('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]\nfor name, likelihood, impact in devices:\n    print(name, likelihood * impact)"
RISK_NOTE = lambda ln, v, out: {0: "Each device gets a likelihood score and an impact score from 1 (low) to 5 (high).", 1: "Take each device in turn.", 2: "Risk = likelihood times impact, so the highest scores are the ones to fix first."}.get(ln, "")

GLOSSARY = [
    ["Smart-home hub", "A device that joins local devices and often runs rules locally."], ["Trigger, condition, action", "The three parts of an automation rule."], ["Local versus cloud control", "Decisions on the device or hub, versus on the maker's servers."],
    ["Matter / Thread", "A cross-maker smart-home standard and a low-power IP mesh network."], ["Attack surface", "Every way a system can be reached or tricked."], ["Default credentials", "Factory passwords, a cause of mass compromises such as Mirai."],
    ["Interlock", "A rule or device that stops a machine when it would be unsafe."], ["Timeout", "A limit on how long a state may wait for a sensor."], ["Wake word", "The phrase a speaker listens for before it sends audio out."],
    ["False accept / false reject", "Waking when it should not; failing to wake when it should."], ["Data minimization", "Collecting and keeping only what a feature needs."], ["Retention", "How long data is kept."],
    ["PPG", "Photoplethysmography: heart rate measured from reflected light."], ["Clock drift", "A clock slowly gaining or losing time; 20 ppm is 1.7 s a day."], ["Data-flow diagram", "A picture of where data originates, moves, is stored and goes."],
    ["Trust boundary", "A line the data crosses when it leaves a system you control."], ["Likelihood and impact", "How probable a harm is, and how bad; their product is a risk score."], ["Mitigation / residual risk", "A step that lowers risk; what remains afterward."]
]
REVIEW_CARDS = [
    ["Problem 1. A risk has likelihood 4 and impact 3. What is the score, and which band is it in (1 to 5 low, 6 to 12 medium, 13 to 25 high)?", "4 &times; 3 = <b>12</b>, the top of the <b>medium</b> band."],
    ["Problem 2. A camera streams 3 Mb/s for 40 minutes a day and the maker keeps clips for 14 days. How much storage is that per camera?", "40 min = 2,400 s. 3 Mb/s &times; 2,400 s = 7,200 Mb = 900 MB a day. 900 MB &times; 14 = <b>12.6 GB</b>."],
    ["Problem 3. A wake-word model has a false-accept chance of 1 in a million per frame at 50 frames a second. How many false activations a day?", "50 &times; 86,400 = 4.32 million frames. 4.32 million &times; 10<sup>&minus;6</sup> = <b>4.3 a day</b>."],
    ["Problem 4. A washer's motor draws 600 W for 45 minutes. How much energy, in kWh?", "0.6 kW &times; 0.75 h = <b>0.45 kWh</b>."],
    ["Problem 5. A tracker's clock has 50 ppm of error. How many seconds a day does it drift?", "50 &times; 10<sup>&minus;6</sup> &times; 86,400 = <b>4.3 s a day</b>."],
    ["Problem 6. Count the steps in [1.0, 1.6, 1.0, 1.7, 1.5, 1.0] with a threshold of 1.4.", "The peaks above 1.4 that beat both neighbors are 1.6 and 1.7. The 1.5 is next to the higher 1.7, so it is not a peak. <b>2 steps</b>."]
]

LESSON_75 = {
    "title": "Unit Check: Smart Home Privacy Audit",
    "deck": "This unit ends with an audit. Pick one device in a home and find out what it senses, what it sends, and what it keeps. This lesson gives you the method and a worked example to follow for your own audit.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "The method", "b": [
            ["p", "A privacy audit is an engineering document: it answers the same few questions for every device and ranks the answers by how much they matter. Five steps: <b>(1) Inventory</b> what the device senses and stores. <b>(2) Map</b> where the data goes. <b>(3) Score</b> the risks. <b>(4) Reduce</b> the biggest ones. <b>(5) Report</b> what you found and what you recommend."]
        ]},
        {"h": "Steps 1 and 2: inventory and data-flow map", "b": [
            ["svg", _dataflow()],
            ["table", ["Data", "Collected by", "Sent to", "Kept for", "Who can see it", "Controls"], [
                ["Video clips", "Camera", "Maker's cloud, your phone", "30 days (a typical plan)", "You, anyone you share with, the maker, possibly staff and partners", "Retention setting; shared-user list; motion zones"],
                ["Audio", "Microphone", "Same", "Same, if enabled", "Same", "A switch to turn audio off"],
                ["Motion and doorbell events", "Camera, button", "Cloud, phone", "Logs, often longer than video", "You, the maker", "Notification settings"],
                ["Account and device details", "Setup", "Cloud", "As long as the account exists", "The maker", "Delete the account"],
                ["Wi-Fi network name and signal", "Setup", "Cloud", "Unclear: check the policy", "The maker", "Use a separate IoT network"]]],
            ["p", "<b>Worked example: how much is stored?</b> A doorbell camera streams video at 2 Mb/s and records 10 motion events a day of 5 minutes each. That is 50 minutes = 3,000 s, and 3,000 &times; 2 = 6,000 Mb = <b>750 MB a day</b>. At 30 days' retention that is 22.5 GB of video of your front yard and street, held on someone else's computer."],
            ["predict", {"q": "A camera streams 2 Mb/s for a total of 50 minutes a day. About how much video is that per day?", "opts": ["About 750 MB", "About 75 MB", "About 7.5 GB"], "ans": 0, "why": "50 min = 3,000 s. 3,000 s x 2 Mb/s = 6,000 Mb = 750 MB."}]
        ]},
        {"h": "Step 3: score the risks", "b": [
            ["p", "Give each risk a <b>likelihood</b> from 1 (rare) to 5 (expected) and an <b>impact</b> from 1 (trivial) to 5 (severe), and multiply. Bands: 1 to 5 low, 6 to 12 medium, 13 to 25 high. Spend effort from the top down."],
            ["trace", auto_trace(RISK_CODE, RISK_NOTE)],
            ["table", ["Risk", "Likelihood", "Impact", "Score", "Band"], [
                ["Video accessed by someone who guesses or reuses the password", "3", "5", "15", "High"],
                ["The maker keeps clips longer than you expect", "4", "3", "12", "Medium"],
                ["A neighbor's or visitor's voice or face is recorded without consent", "5", "3", "15", "High"],
                ["The device stops working when the company's service ends", "3", "2", "6", "Medium"],
                ["Wi-Fi name and location logged", "4", "1", "4", "Low"]]],
            ["p", "A <b>mitigation</b> lowers either factor. <b>Worked example:</b> the first risk scores 3 &times; 5 = 15. Turn on two-factor sign-in and keep the firmware updated, which lowers the likelihood from 3 to 2. Shorten retention to 7 days and limit sharing, which lowers the impact from 5 to 4. The <b>residual risk</b> is 2 &times; 4 = <b>8, medium</b>. Report both numbers, and say what is still left, so a reader can decide whether it is acceptable."],
            ["predict", {"q": "A risk has likelihood 3 and impact 5. A control lowers the likelihood to 2 and the impact to 4. What is the new score?", "opts": ["8", "10", "15"], "ans": 0, "why": "2 x 4 = 8, down from 3 x 5 = 15."}]
        ]},
        {"h": "Rules and principles", "b": [
            ["p", "Several laws shape what a company may do with personal data, and a short overview helps you ask the right questions (this is a general summary, not legal advice). In the United States, <b>COPPA</b> restricts collecting data from children under 13, and <b>FERPA</b> protects student education records. California's <b>CCPA</b> and the European Union's <b>GDPR</b> give residents rights to know what a company holds, to have it deleted, and to opt out of some uses. Behind the details are shared principles: tell people what is collected, collect only what is needed, use it only for the stated purpose, keep it secure, delete it when it is no longer needed, and let people see and delete their own data."]
        ]},
        {"h": "Step 5: the report", "b": [
            ["p", "A good audit report has the device and its purpose; the inventory table; the data-flow diagram; the scored risk table with the top three risks highlighted; the mitigations you recommend, with the residual score for each; and the settings you changed or would change. It states what you could not find out (for example, an unclear retention period) as a finding in its own right: if a company will not say how long it keeps video, that is itself a risk."]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "Review problems with worked answers", "b": [["p", "Try each on paper first, then click the card."], ["cards", REVIEW_CARDS]]},
        {"h": "Unit 7 quiz", "b": [
            ["predict", {"q": "A smart lock stops working when the internet is down. What design flaw is this?", "opts": ["The decision depends on the cloud when it should be local", "The lock is too heavy", "The lock uses Bluetooth"], "ans": 0, "why": "A safety or access function should work locally, without depending on a remote server."}],
            ["predict", {"q": "A washer must not spin with the door open. In state-machine terms, this is:", "opts": ["A transition to a safe state triggered by the door sensor", "A decoration", "A timer"], "ans": 0, "why": "An interlock is a transition that moves the machine to a safe state when a sensor reading becomes unsafe."}],
            ["predict", {"q": "Lowering a wake-word threshold generally causes:", "opts": ["More false accepts", "Fewer false accepts", "No change"], "ans": 0, "why": "A lower threshold accepts weaker matches, so more non-wake sounds trigger the device."}],
            ["predict", {"q": "A tracker's clock drifts 20 ppm. How far after 100 days?", "opts": ["About 173 s", "About 2 s", "About 20 minutes"], "ans": 0, "why": "20e-6 x 86,400 x 100 = 172.8 s."}],
            ["predict", {"q": "A risk is likelihood 5, impact 4. Its score and band?", "opts": ["20, high", "9, medium", "20, medium"], "ans": 0, "why": "5 x 4 = 20, in the 13 to 25 high band."}],
            ["predict", {"q": "Why does data minimization help privacy?", "opts": ["Data that is never collected or kept cannot be leaked or demanded", "It makes data bigger", "It encrypts data"], "ans": 0, "why": "Not holding data removes the risk and the obligation."}],
            ["predict", {"q": "What does a step-counting algorithm count?", "opts": ["Acceleration peaks above a threshold", "Each footprint", "Heartbeats"], "ans": 0, "why": "It infers steps from peaks in the accelerometer signal."}],
            ["predict", {"q": "Which is the strongest protection for a smart camera's video?", "opts": ["Two-factor sign-in, updates and short retention", "A longer camera name", "A louder chime"], "ans": 0, "why": "These lower both the likelihood and the impact of exposure."}]
        ]}
    ]
}

NOTES = {"7.5": LESSON_75}
