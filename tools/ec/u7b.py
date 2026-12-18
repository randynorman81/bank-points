"""Unit 7, lessons 7.3 and 7.4."""
import math
from ec.dia import *
from ec.trace import auto_trace

def _voice():
    def box(x, y, w, name, sub, col):
        return rect(x, y, w, 52, col) + label(x + w / 2, y + 22, name, INK, 12, "middle", 700) + label(x + w / 2, y + 40, sub, SOFT, 10, "middle", 400)
    o = rect(8, 40, 400, 100, AMB, "#14110A", 10, 1.5) + label(208, 34, "ON THE DEVICE", AMB, 11, "middle", 700)
    o += box(18, 64, 96, "Microphone", "sound waves", ACC) + box(138, 64, 110, "ADC", "16,000 samples/s", ACC) + box(274, 64, 124, "Wake-word model", "listens, keeps ~1 s", AMB)
    o += arrow(116, 90, 136, 90, SOFT) + arrow(250, 90, 272, 90, SOFT)
    o += rect(432, 40, 200, 100, RED, "#1A0F10", 10, 1.5) + label(532, 34, "LEAVES THE HOUSE", RED, 11, "middle", 700)
    o += box(448, 64, 168, "Cloud speech service", "recognizes, answers, may store", RED)
    o += arrow(400, 90, 446, 90, RED)
    o += label(208, 170, "before: audio analyzed, then discarded", AMB, 11, "middle", 400)
    o += label(532, 170, "after the wake word: sent", RED, 11, "middle", 400)
    return panel(640, 188, "a smart speaker's audio pipeline: the wake-word model runs on the device, and the request is sent to the cloud only after the wake word is heard", o)

def _steps():
    n = 100; x0, W, y0, H = 50, 500, 160, 100
    X = lambda i: round(x0 + i / n * W, 1); Y = lambda g: round(y0 - (g - 0.6) / 1.4 * H, 1)
    def bump(i, c, h, w=4.0): return h * math.exp(-((i - c) / w) ** 2)
    ys = []
    for i in range(n + 1):
        g = 1.0 + bump(i, 12, 0.7) + bump(i, 37, 0.6) + bump(i, 62, 0.8) + bump(i, 87, 0.5) + bump(i, 50, 0.28, 2.5)
        g += 0.03 * math.sin(i * 1.7)
        ys.append(g)
    o = wire([(x0, y0 - H - 6), (x0, y0), (x0 + W + 6, y0)], SOFT, 2)
    o += line(x0, Y(1.4), x0 + W, Y(1.4), RED, 1.5, True) + label(x0 + 8, Y(1.4) - 6, "threshold 1.4 g", RED, 10.5, "start", 700) + label(x0 - 6, Y(1.0) + 4, "1 g", SOFT, 10.5, "end", 400)
    o += wire([(X(i), Y(g)) for i, g in enumerate(ys)], ACC, 2.4)
    for c in (12, 37, 62, 87): o += f'<circle cx="{X(c)}" cy="{Y(ys[c])}" r="5" fill="{OK}"/>'
    o += f'<circle cx="{X(50)}" cy="{Y(ys[50])}" r="5" fill="none" stroke="{AMB}" stroke-width="2"/>' + label(X(50), Y(ys[50]) - 12, "ignored: below the threshold", AMB, 10.5, "middle", 700)
    o += label(320, 18, "acceleration magnitude from a wrist sensor, 50 samples a second (2 s)", INK, 12, "middle", 700) + label(320, 190, "green dots: four peaks above 1.4 g = four steps (about 2 a second)", OK, 11.5, "middle", 700)
    return panel(640, 205, "a wavy acceleration signal with four peaks above a threshold counted as steps and one small bump ignored", o)

RING_CODE = "pre_roll = [0, 0, 0, 0]\nindex = 0\nfor sample in [11, 12, 13, 14, 15, 16]:\n    pre_roll[index] = sample\n    index = (index + 1) % 4\nprint(pre_roll)"
RING_NOTE = lambda ln, v, out: {0: "A tiny stand-in for the speaker's one-second buffer: it holds only the last four samples.", 1: "Where the next sample goes.", 2: "Audio arrives continuously.", 3: "Each new sample overwrites the oldest one.", 4: "Wrap around: the buffer never grows.", 5: "Only the newest four samples (13 to 16) survive. Anything older is gone, which is the point."}.get(ln, "")
STEP_CODE = "magnitude = [1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]\nsteps = 0\nfor i in range(1, len(magnitude) - 1):\n    if magnitude[i] > 1.4 and magnitude[i] > magnitude[i - 1] and magnitude[i] > magnitude[i + 1]:\n        steps = steps + 1\nprint(steps)"
STEP_NOTE = lambda ln, v, out: {0: "Acceleration readings in g. A resting sensor reads 1.0 (gravity); a footfall makes a spike.", 1: "No steps counted yet.", 2: "Look at each reading that has a neighbour on both sides.", 3: "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau.", 4: "Count it.", 5: "Two peaks (1.6 and 1.7) qualify, so two steps."}.get(ln, "")

LESSON_73 = {
    "title": "Voice Assistants and the Microphone",
    "deck": "A smart speaker listens for its wake word. What it does after that depends on where the processing happens, and on what the company keeps. A device with a microphone in the home has to answer three questions: what does it hear, what does it keep, and who can ask for it?",
    "sections": [
        {"h": "The case", "b": [
            ["p", "In a 2015 murder case in Arkansas, prosecutors asked Amazon for recordings from an Echo smart speaker in the home. Amazon first refused, citing free-speech concerns. Later it handed over data after the defendant agreed to release it."],
            ["p", "The case shows the question every smart speaker raises: what does it hear, what does it keep, and who can ask for it? The rest of this lesson gives you the engineering needed to answer each part."]
        ]},
        {"h": "How a wake word works", "b": [
            ["p", "A speaker runs a small program that listens for the wake word, such as an assistant's name. It processes the sound on the device and does not send it out until the wake word is heard. Once it hears the word, it records the request and sends it to a cloud server for the answer."],
            ["svg", _voice()],
            ["p", "Under the hood this takes four steps. A microphone and an <b>ADC</b> (lesson 3.2) turn sound into numbers, typically 16,000 samples a second at 16 bits, which is <b>32,000 bytes a second</b> (1.92 MB a minute). A small <b>wake-word model</b>, often a compact neural network on a low-power chip, examines short frames of that audio, about every 20 ms, and scores how much each sounds like the wake word. The audio is held only in a short <b>ring buffer</b>, the structure from lesson 5.4, so that the first syllable is not lost: a one-second buffer is 32,000 bytes. When the score passes a threshold, the device starts streaming the request to the cloud, where a much larger model does the speech recognition. Many designs add a second, stronger check of the wake word before anything is stored."],
            ["trace", auto_trace(RING_CODE, RING_NOTE)]
        ]},
        {"h": "False accepts and false rejects", "b": [
            ["p", "A threshold trades two kinds of error. A <b>false accept</b> is waking when nobody said the word (the speaker hears a television advertisement, and records). A <b>false reject</b> is ignoring a real command, and frustrates the owner. Lowering the threshold reduces rejects and increases accepts. For a microphone in a bedroom, false accepts matter most, because each one is a recording nobody intended."],
            ["p", "<b>Worked example.</b> The model scores 50 frames a second. If the chance of a false accept on any one frame is 1 in 10 million (10<sup>&minus;7</sup>), then there are 50 &times; 86,400 = 4.32 million frames a day, and the expected number of false wake-ups is 4.32 million &times; 10<sup>&minus;7</sup> = <b>0.43 a day</b>, roughly one every two days. Improve the model tenfold and it drops to once in three weeks. That tiny per-frame probability is why such systems need extremely accurate models, and why a household still sees occasional false activations."],
            ["slider", {"label": "False-accept probability per frame (as a power of ten)", "min": 4, "max": 10, "step": 1, "val": 7, "unit": "", "f": "function(x){var d = 50 * 86400 * Math.pow(10, -x); return 'p = 1 in 10^' + x + ' per frame: about ' + (d >= 1 ? d.toFixed(1) + ' false wake-ups a day' : '1 false wake-up every ' + (1 / d).toFixed(1) + ' days') + '.';}"}],
            ["predict", {"q": "A wake-word model checks 50 frames per second and has a false-accept chance of 1 in 10 million per frame. About how many false activations a day?", "opts": ["About 0.4", "About 43", "About 4,300"], "ans": 0, "why": "50 x 86,400 = 4.32 million frames, times 10^-7, is about 0.43 per day."}],
            ["predict", {"q": "Lowering a wake-word threshold makes which error more common?", "opts": ["False accepts", "False rejects", "Neither"], "ans": 0, "why": "A lower threshold accepts weaker matches, so more sounds that are not the wake word wake the device."}]
        ]},
        {"h": "What is kept, and who can ask", "b": [
            ["p", "After the wake word, the request goes to the company's servers, where the audio (and the text it was turned into) may be stored in your account. Questions an engineer, and a user, should be able to answer: How long is it kept, and can you delete it? Is a human ever allowed to listen to samples (several companies disclosed in 2019 that contractors did)? Is there a <b>hardware mute switch</b> that disconnects the microphone electrically, so that no software fault can override it? What does it do when the network is down?"],
            ["p", "The Arkansas case shows the last question. Data that a company holds can be requested by legal process, such as a warrant or a subpoena, and companies decide whether to comply. Data that was never stored cannot be handed over. This is the argument for <b>data minimization</b>: collect only what the feature needs, keep it for as long as the feature needs it, and make deletion real. Security researchers have also shown that speakers can be triggered by sounds people cannot hear, which is one more reason the wake word is not authentication."],
            ["table", ["Question", "Where to find the answer"], [["What does the device hear?", "The product's privacy page and its settings: wake word on device, or always streaming?"], ["What does it keep?", "The account's voice history page, and the retention settings"], ["Who can ask for it?", "The company's published law-enforcement request policy and transparency report"]]],
            ["predict", {"q": "What does a hardware mute switch provide that a software mute does not?", "opts": ["The microphone is physically disconnected, so no software fault can turn it on", "A louder speaker", "Faster responses"], "ans": 0, "why": "A hardware switch removes the signal path itself, so it does not depend on the software being correct."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate how many bytes of audio one 6-second spoken request takes at 16 kHz and 16 bits, before compression, and the size of a 2-second pre-roll buffer."],
            ["hint", "2. A model has a false-accept chance of 1 in 100 million per frame at 50 frames a second. How many false activations a year?"],
            ["hint", "3. Explain, in terms of the device pipeline, why it matters that the wake-word model runs on the device and not in the cloud."],
            ["hint", "4. Write three design rules for a smart speaker that follow from the principle of data minimization."]
        ]}
    ]
}

LESSON_74 = {
    "title": "Wearables and the Data They Keep",
    "deck": "A fitness tracker records your heart rate, steps and sleep all day. That data can tell a story about where you were and when. To judge such a story you need to know how the sensors work, what they actually measure, and how they can be wrong.",
    "sections": [
        {"h": "The case", "b": [
            ["p", "In 2015 in Connecticut, a man said he was at home when his wife was killed. Investigators used data from her Fitbit, which had recorded her activity that morning, as part of the evidence about what happened. The data was compared with the story he had told."],
            ["p", "A wearable is a sensor you wear all day. Its data is detailed, continuous, and personal. To weigh data like this, you have to understand what the device really measures."]
        ]},
        {"h": "What it records", "b": [
            ["p", "A wearable's accelerometer counts steps, its optical sensor reads heart rate, and its clock time-stamps each sample. Together, these can show when you were moving, resting, or asleep."],
            ["table", ["Sensor", "What it measures", "What it can reveal"], [["Accelerometer", "motion and steps", "when you were active"], ["Optical heart sensor", "pulse", "stress, sleep, illness"], ["GPS (some models)", "location", "where you went"]]],
            ["p", "<b>Steps are inferred, not counted.</b> The accelerometer measures acceleration in three directions, 50 or more times a second, and the device's software computes the total magnitude. Walking produces a rhythmic peak at each footfall, and the algorithm counts peaks that are above a threshold and higher than their neighbors. Trace it on a short signal:"],
            ["trace", auto_trace(STEP_CODE, STEP_NOTE)],
            ["svg", _steps()],
            ["p", "Because it counts <i>motion</i> that looks like walking, it can be fooled: pushing a stroller, riding on a bumpy road, or waving an arm while standing still can all add steps, and a slow shuffle that never passes the threshold can add none. Typical consumer step counts are good for trends and unreliable for exact counts. <b>Sampling:</b> walking is about 2 steps a second, so at 50 samples a second there are 25 samples per step, plenty to see each peak (the Nyquist rule of lesson 3.2 asks for far fewer)."],
            ["predict", {"q": "In the step-counting method, a reading counts as a step when it is above the threshold and which other condition holds?", "opts": ["It is higher than both of its neighbors", "It is lower than its neighbors", "It is exactly 1.0 g"], "ans": 0, "why": "The algorithm looks for peaks: values above the threshold and higher than the readings on either side."}]
        ]},
        {"h": "Heart rate from light", "b": [
            ["p", "The optical heart sensor, <b>photoplethysmography (PPG)</b>, shines a green LED into the skin and measures the reflected light with a photodiode. Each heartbeat briefly changes the blood volume under the sensor, and so changes the light slightly, a small wave on top of a large steady level. The rate is found by counting the waves. A heart rate of 180 beats per minute is 3 Hz, so the sensor must sample well above 6 Hz, and wearables use about 25 to 100 Hz to resolve the shape."],
            ["p", "The wave is tiny, so <b>motion</b> swamps it. Arm movement changes the light as much as a pulse does, so devices use the accelerometer to subtract motion, and heart-rate readings during vigorous exercise are the least reliable. Dark skin, tattoos, a loose strap and cold hands all change the signal. A tracker reports a number with great confidence even when the underlying signal is poor, which is why a reading is evidence to be weighed, not a measurement to be trusted blindly."],
            ["predict", {"q": "A heart rate of 150 beats per minute is how many hertz?", "opts": ["2.5 Hz", "25 Hz", "150 Hz"], "ans": 0, "why": "150 beats per minute / 60 = 2.5 beats per second = 2.5 Hz."}]
        ]},
        {"h": "Time stamps", "b": [
            ["p", "A clock error or a device that is not worn can make the data look wrong. Investigators must check the device's clock and the company's records before trusting a timeline."],
            ["p", "<b>Worked example.</b> A small crystal clock may be off by 20 parts per million, which is 20 &times; 10<sup>&minus;6</sup> &times; 86,400 = <b>1.7 seconds a day</b>. That is nothing for a step count, but over a year, without correction, it is about 10 minutes. Wearables normally set their clock from the phone each time they sync, and if a sync is missed, the time stamps of that period carry the drift. If a device's clock is 10 minutes slow, an event the data places at 9:00 really happened at 9:10, which could move it from before an important moment to after it. Timelines are also affected by the time zone, by the moment the data was uploaded versus recorded, and by whether the device was being worn."],
            ["p", "<b>Data volume and battery.</b> One heart-rate value a second as a 4-byte number is 4 &times; 86,400 = 345,600 bytes, about <b>346 KB a day</b>, or 126 MB a year, before step counts, sleep stages and location. A 300 mAh battery at an average 1 mA lasts 300 hours, 12.5 days, which is why most wearables must be charged every week or two."],
            ["predict", {"q": "A wearable's clock is 10 minutes slow. It shows an event at 9:00. When did it really happen?", "opts": ["9:10", "8:50", "9:00"], "ans": 0, "why": "A slow clock lags behind real time, so the real time is later than the stamp: 9:10."}]
        ]},
        {"h": "What this means for privacy and evidence", "b": [
            ["p", "Because the data is continuous and personal, it reveals much more than any one number: a sleep pattern shows when someone is home, a heart rate with a sudden rise shows stress or exertion, and GPS shows where someone has been. In the United States, health-privacy law (HIPAA) mostly covers healthcare providers and insurers, not most consumer device makers, so the company's own privacy policy is often the main rule that applies. As evidence, wearable data is a set of measurements that must be interpreted, and the questions to ask are the ones in this lesson: what does the sensor really measure, how accurate is it, was it worn, is the clock correct, and has the data been changed on its way from the device to the record?"]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Use the step algorithm on [1.0, 1.5, 1.0, 1.2, 1.8, 1.0, 1.45, 1.0] with the threshold 1.4. How many steps?"],
            ["hint", "2. Explain three ways a step counter can report steps that did not happen, or miss steps that did."],
            ["hint", "3. A tracker's clock gains 30 seconds a week. How far off is it after a year without syncing?"],
            ["hint", "4. List four questions you would ask before relying on a wearable's data to decide what happened during a particular hour."]
        ]}
    ]
}

NOTES = {"7.3": LESSON_73, "7.4": LESSON_74}
