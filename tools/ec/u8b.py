"""Unit 8, lessons 8.3 and 8.4."""
from ec.dia import *
from ec.trace import auto_trace

def _timeline():
    x0, W = 20, 600
    segs = [("NS green", 8, OK), ("NS yellow", 4, AMB), ("all red", 2, RED), ("WALK", 10, ACC), ("EW green", 8, OK), ("EW yellow", 4, AMB), ("all red", 2, RED)]
    total = sum(s[1] for s in segs); x = x0
    o = label(320, 18, "one cycle of the sample controller (seconds in each phase)", INK, 12, "middle", 700)
    for i, (name, sec, col) in enumerate(segs):
        w = sec / total * W
        o += f'<rect x="{round(x, 1)}" y="36" width="{round(w, 1)}" height="40" fill="#10141C" stroke="{col}" stroke-width="2"/>' + label(x + w / 2, 62, str(sec), INK, 14, "middle", 700)
        o += line(x + w / 2, 78, x + w / 2, 88 + (i % 2) * 16, col, 1) + label(x + w / 2, 100 + (i % 2) * 16, name, col, 10.5, "middle", 700)
        x += w
    o += label(320, 142, "total 38 s", SOFT, 12, "middle", 700) + label(320, 160, "all-red intervals let the intersection clear; WALK runs only if a pedestrian asked", SOFT, 11, "middle", 400)
    return panel(640, 176, "a timeline of a traffic signal cycle: north-south green, yellow, all red, walk, east-west green, yellow, all red", o)

def _coverage():
    cx, cy = 320, 120
    def wedge(x, y, ang, spread, length, col, op):
        a1, a2 = math.radians(ang - spread / 2), math.radians(ang + spread / 2)
        p = [(x, y), (x + length * math.cos(a1), y - length * math.sin(a1)), (x + length * math.cos(a2), y - length * math.sin(a2))]
        pts = " ".join(f"{round(a, 1)},{round(b, 1)}" for a, b in p)
        return f'<polygon points="{pts}" fill="{col}" fill-opacity="{op}" stroke="{col}" stroke-width="1.2"/>'
    o = wedge(cx, cy - 26, 90, 10, 105, AMB, 0.35) + wedge(cx, cy - 26, 90, 50, 80, ACC, 0.22)
    for ang, sx, sy in ((45, 1, -1), (135, -1, -1), (-45, 1, 1), (-135, -1, 1)):
        o += wedge(cx + sx * 16, cy + sy * 28, ang, 80, 44, OK, 0.30)
    o += wedge(cx, cy + 28, -90, 70, 38, RED, 0.25) + wedge(cx, cy - 28, 90, 70, 18, RED, 0.25)
    o += f'<rect x="{cx - 17}" y="{cy - 28}" width="34" height="56" rx="8" fill="#151A24" stroke="{INK}" stroke-width="2"/>' + label(cx, cy + 4, "car", INK, 11, "middle", 700)
    for i, (col, txt) in enumerate([(AMB, "long-range radar (narrow, far)"), (ACC, "forward camera (wide, medium range)"), (OK, "corner radars"), (RED, "ultrasonic (parking)")]):
        lx = 40 + (i % 2) * 300; ly = 196 + (i // 2) * 18
        o += f'<rect x="{lx}" y="{ly - 9}" width="12" height="12" fill="{col}" fill-opacity="0.6" stroke="{col}"/>' + label(lx + 20, ly + 1, txt, col, 11, "start", 700)
    return panel(640, 238, "a top view of a car showing coverage cones for long-range radar, forward camera, corner radars and ultrasonic sensors", o)

import math
PED_CODE = "state = 'MAIN_GREEN'\nrequest = False\nfor t in range(1, 8):\n    if t == 2:\n        request = True\n    if state == 'MAIN_GREEN' and request and t >= 4:\n        state = 'MAIN_YELLOW'\n    elif state == 'MAIN_YELLOW':\n        state = 'WALK'\n        request = False\n    elif state == 'WALK' and t >= 6:\n        state = 'MAIN_GREEN'\n    print(t, state)"
PED_NOTE = lambda ln, v, out: {0: "The main road has the green.", 1: "No pedestrian is waiting yet.", 2: "Simulate seven seconds.", 3: "A pedestrian presses the button at second 2.", 4: "The press only sets a flag. It does not change the light.", 5: "The light may change only once the minimum green has run (here, from second 4) and a request is waiting.", 6: "Now it is safe to start the yellow.", 7: "After the yellow, the pedestrians are served.", 8: "The WALK phase begins.", 9: "Clear the request, so the next cycle does not serve it again.", 10: "After the walk interval (until second 6 here), traffic gets its green back.", 11: "Back to the main-road green.", 12: "Report the second and the state."}.get(ln, "")
FUSE_CODE = "radar, radar_sigma = 50.0, 0.5\ncamera, camera_sigma = 51.5, 2.0\nw1 = 1 / radar_sigma ** 2\nw2 = 1 / camera_sigma ** 2\nfused = (radar * w1 + camera * w2) / (w1 + w2)\nprint(round(fused, 2))"
FUSE_NOTE = lambda ln, v, out: {0: "The radar says the car ahead is 50.0 m away, with an uncertainty (standard deviation) of 0.5 m.", 1: "The camera says 51.5 m, but it is less certain: 2.0 m.", 2: "A weight is one over the variance. Small uncertainty means a big weight: 1 / 0.25 = 4.", 3: "The camera's weight is 1 / 4 = 0.25.", 4: "A weighted average: the more certain sensor counts more.", 5: "50.09 m: very close to the radar, nudged slightly toward the camera."}.get(ln, "")

LESSON_83 = {
    "title": "Traffic Lights as State Machines",
    "deck": "A traffic light is a state machine with timed transitions. Adding a vehicle detector and a pedestrian button turns it into a controller that reacts to the world, and the engineering of its timing rests on physics and on one overriding rule: never show conflicting greens.",
    "sections": [
        {"h": "From a timer to a controller", "b": [
            ["p", "A simple light moves through Green, Yellow and Red, and back to Green. Each state holds for a set time. Many old lights work this way, <b>fixed-time</b>, running the same cycle all day. The timer is an input too: the controller reads its clock and decides when the state should change."],
            ["p", "An <b>actuated</b> signal adds sensors. A common one is the <b>inductive loop</b>: a loop of wire cut into the pavement is part of an oscillator circuit. A metal vehicle above it lowers the loop's inductance, which raises the oscillator's frequency, and the controller reads that shift as 'a car is here'. Cameras and radar detectors do the same job without cutting the road. With detectors the controller can end a green early when nobody is waiting, and extend it, up to a maximum, when cars keep coming."]
        ]},
        {"h": "Timing from physics", "b": [
            ["p", "The durations are not guesses. Engineers calculate them. A widely used formula for the <b>yellow change interval</b> is <b>Y = t + v &divide; (2a)</b>, where <i>t</i> is a driver's perception-reaction time (about 1.0 s), <i>v</i> is the approach speed, and <i>a</i> is a comfortable braking deceleration (about 3.05 m/s&sup2;). <b>Worked example.</b> At 35 mph (15.65 m/s): Y = 1.0 + 15.65 &divide; (2 &times; 3.05) = 1.0 + 2.57 = <b>3.6 s</b>."],
            ["p", "The <b>all-red clearance</b> gives the last car time to clear the intersection before the cross street goes green: <b>R = (w + L) &divide; v</b>, where <i>w</i> is the width to cross and <i>L</i> a vehicle's length. For a 20 m crossing and a 6 m vehicle at 15.65 m/s: R = 26 &divide; 15.65 = <b>1.7 s</b>."],
            ["slider", {"label": "Approach speed", "min": 15, "max": 55, "step": 5, "val": 35, "unit": " mph", "f": "function(x){var v = x * 0.44704, y = 1.0 + v / (2 * 3.05), r = (20 + 6) / v; return x + ' mph = ' + v.toFixed(1) + ' m/s.  Yellow = ' + y.toFixed(1) + ' s.  All-red for a 20 m crossing = ' + r.toFixed(1) + ' s.';}"}],
            ["p", "<b>Pedestrians.</b> The walking clearance uses a design walking speed of about 1.07 m/s (3.5 ft/s). To cross an 18 m road takes 18 &divide; 1.07 = <b>16.8 s</b>, which is why a wide road needs a long 'flashing don't walk' interval. <b>Coordination:</b> signals on one street can be timed so cars released from one light meet green at the next, a 'green wave'. With lights 400 m apart and traffic moving at 13.4 m/s (30 mph), the offset between them should be 400 &divide; 13.4 = <b>29.9 s</b>."],
            ["predict", {"q": "Using Y = 1.0 + v / (2 x 3.05), what yellow time suits an approach speed of 20 m/s?", "opts": ["About 4.3 s", "About 2.0 s", "About 8 s"], "ans": 0, "why": "20 / 6.1 = 3.28, plus 1.0 is 4.28 s."}],
            ["predict", {"q": "How long does a pedestrian need to cross a 24 m road at 1.07 m/s?", "opts": ["About 22 s", "About 11 s", "About 45 s"], "ans": 0, "why": "24 / 1.07 = 22.4 s."}]
        ]},
        {"h": "Requests and safe changes", "b": [
            ["p", "A pedestrian button sets a <b>request flag</b>. The controller does not change the light right away. It waits until the minimum green has run and the change is safe, because a light that flips the instant someone presses can trap cars in the intersection, and one that never serves requests teaches people to cross against it. The flag is cleared only once the request has been served."],
            ["trace", auto_trace(PED_CODE, PED_NOTE)],
            ["svg", _timeline()]
        ]},
        {"h": "Safety is a hardware promise", "b": [
            ["p", "Software has bugs, and the one thing a signal must never do is show conflicting greens. So the controller is backed by a separate <b>conflict monitor</b>, a small independent circuit that watches the actual signals going to the lamps. If it ever sees two conflicting greens, or a green with no red where there should be one, it overrides the controller and puts the intersection into <b>flashing red</b> (or flashing yellow on the main road), a safe state that needs no timing at all. This is the principle of lesson 2.7: two independent protections. A controller's own software must also treat an unknown state as unsafe and go to all-red, as the program in lesson 8.6 does."],
            ["predict", {"q": "Why does an intersection controller have a separate conflict monitor instead of relying on its own software?", "opts": ["A software bug must not be able to cause conflicting greens, so an independent check forces a safe state", "To save electricity", "To make the lights brighter"], "ans": 0, "why": "An independent monitor protects against faults in the very software it is watching."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the yellow interval and the all-red interval for 45 mph, a 24 m crossing and a 7 m vehicle."],
            ["hint", "2. An actuated light has a minimum green of 10 s and a maximum of 30 s. Describe what it does when no car arrives after the first 10 s, and when cars keep arriving."],
            ["hint", "3. A 6-lane road is 21 m wide. Calculate the pedestrian crossing time and say how it changes the cycle."],
            ["hint", "4. Why should a pedestrian request be stored, not acted on immediately?"]
        ]}
    ]
}

LESSON_84 = {
    "title": "Sensors for Driving",
    "deck": "A car that helps the driver, or drives itself, needs to know what is around it. It uses several sensors at once, because each has conditions in which it is blind. Combining their answers is an engineering problem with numbers behind it.",
    "sections": [
        {"h": "The sensor toolkit", "b": [
            ["table", ["Sensor", "How it works", "Strengths", "Weaknesses", "Typical range"], [
                ["Radar (77 GHz)", "Radio waves; echo time gives distance, frequency shift gives speed", "Works in rain, fog and dark; measures speed directly", "Coarse shape detail; confused by metal clutter", "to 200 m or more"],
                ["Lidar", "Laser pulses; echo time builds a 3-D point cloud", "Precise shapes and distances", "Costly; affected by heavy rain, fog and dust", "to 100 to 250 m"],
                ["Camera", "Light, read by image-recognition software", "Reads signs, lines and colors; cheap", "Blinded by glare; poor in darkness and fog; needs software to interpret", "to 150 m or more"],
                ["Ultrasonic", "Sound echoes (lesson 3.3)", "Cheap; good at short range", "Only a few meters", "up to about 5 m"],
                ["GNSS and inertial sensors", "Satellite position plus gyroscopes and accelerometers", "Global position and motion", "Satellite signals fail in tunnels and between tall buildings", "global"]]],
            ["svg", _coverage()]
        ]},
        {"h": "The physics, in numbers", "b": [
            ["p", "<b>Radar speed.</b> At 77 GHz, the radio wavelength is &lambda; = c &divide; f = 3 &times; 10<sup>8</sup> &divide; 77 &times; 10<sup>9</sup> = <b>3.9 mm</b>. A target moving toward the radar at speed <i>v</i> shifts the echo frequency by the Doppler shift <b>f<sub>d</sub> = 2v &divide; &lambda;</b>. For a closing speed of 30 m/s: f<sub>d</sub> = 2 &times; 30 &divide; 0.0039 = <b>15.4 kHz</b>. The shift is large and easy to measure, so radar gets speed directly and instantly."],
            ["p", "<b>Lidar timing.</b> Range is c &times; t &divide; 2. An object at 100 m returns the pulse after 2 &times; 100 &divide; (3 &times; 10<sup>8</sup>) = <b>667 ns</b>. To resolve a distance of 10 cm the sensor must measure time to 2 &times; 0.1 &divide; (3 &times; 10<sup>8</sup>) = <b>0.67 ns</b>, a timing precision of two thirds of a billionth of a second."],
            ["p", "<b>Camera detail.</b> A camera with 1,920 pixels across a 60 degree field of view gives 60 &divide; 1,920 = 0.031 degrees per pixel. A car 1.8 m wide at 100 m subtends 1.8 &divide; 100 = 0.018 rad = 1.03 degrees, which is only <b>33 pixels</b> wide. At 200 m it would be about 16. That limits how early software can recognize what it sees. And at 30 frames a second a new image arrives only every 33 ms."],
            ["predict", {"q": "A lidar pulse returns after 400 ns. How far away is the object? (c = 3 x 10^8 m/s)", "opts": ["60 m", "120 m", "30 m"], "ans": 0, "why": "Distance = c x t / 2 = 3e8 x 400e-9 / 2 = 60 m."}],
            ["predict", {"q": "Which sensor measures an object's speed most directly?", "opts": ["Radar, from the Doppler shift", "Ultrasonic", "A camera"], "ans": 0, "why": "Radar reads the frequency shift of the echo, which gives closing speed in a single measurement."}]
        ]},
        {"h": "Sensor fusion", "b": [
            ["p", "Every sensor gives an answer with an uncertainty. <b>Sensor fusion</b> combines them into one answer that is better than any single input. The simplest method is a weighted average where each sensor counts in proportion to how certain it is (weight = 1 &divide; variance). Run it for a radar that says 50.0 m &plusmn; 0.5 and a camera that says 51.5 m &plusmn; 2.0:"],
            ["trace", auto_trace(FUSE_CODE, FUSE_NOTE)],
            ["p", "The fused distance is <b>50.09 m</b>, and its uncertainty falls to 1 &divide; &radic;(4 + 0.25) = <b>0.49 m</b>, better than either sensor alone. Fusion also covers for failures: if the camera is blinded by low sun, the radar and lidar still see the car ahead, and if the radar is confused by a bridge's metal, the camera can say there is no vehicle. Real systems use the more advanced Kalman filter, which also tracks how each object is moving over time, but the principle is the same."]
        ]},
        {"h": "Why latency and range matter: stopping", "b": [
            ["p", "The distance needed to stop is the distance traveled during the system's delay plus the braking distance: <b>d = v &times; t + v<sup>2</sup> &divide; (2a)</b>. At 30 m/s (67 mph), with 8 m/s<sup>2</sup> of braking and a total system delay of 0.2 s (sensing, processing and the brakes starting to act): 30 &times; 0.2 + 900 &divide; 16 = 6 + 56.25 = <b>62 m</b>. An automatic-braking system has to detect and classify an obstacle <i>farther than that</i>, in the worst conditions, and every extra 100 ms of delay costs 3 m at this speed. In the earlier pipeline, a camera frame (33 ms) plus 50 ms of processing plus 100 ms for the brake actuator is 183 ms, or 5.5 m at 30 m/s."],
            ["slider", {"label": "Vehicle speed", "min": 10, "max": 40, "step": 1, "val": 30, "unit": " m/s", "f": "function(x){var d = x * 0.2 + x * x / 16; return 'At ' + x + ' m/s (' + (x * 2.237).toFixed(0) + ' mph): stopping distance = ' + (x * 0.2).toFixed(1) + ' m during the 0.2 s delay + ' + (x * x / 16).toFixed(1) + ' m of braking = ' + d.toFixed(1) + ' m.';}"}],
            ["predict", {"q": "At 20 m/s with 0.2 s of delay and 8 m/s^2 braking, what is the stopping distance?", "opts": ["29 m", "4 m", "50 m"], "ans": 0, "why": "20 x 0.2 = 4 m, plus 400 / 16 = 25 m, total 29 m."}]
        ]},
        {"h": "Levels of automation", "b": [
            ["table", ["Level", "Name", "Who is responsible"], [["0", "No automation", "The driver does everything (warnings may be given)"], ["1", "Driver assistance", "The system helps with steering or speed, not both"], ["2", "Partial automation", "The system steers and controls speed; the driver must supervise at all times"], ["3", "Conditional automation", "The system drives in limited conditions; the driver must take over when asked"], ["4", "High automation", "The system drives itself within a defined area or condition and needs no driver there"], ["5", "Full automation", "The system drives anywhere a person could"]]],
            ["p", "These are the six levels of the SAE J3016 standard. The hard engineering is the boundary between levels 2 and 3, where responsibility passes from the person to the machine, and a handover has to happen reliably in seconds."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Calculate the Doppler shift for a closing speed of 15 m/s at 77 GHz."],
            ["hint", "2. Fuse a lidar reading of 80.0 m (sigma 0.2) with a radar reading of 80.6 m (sigma 0.6). Show the weights and the result."],
            ["hint", "3. Calculate the stopping distance at 25 m/s with 0.3 s of delay and 7 m/s&sup2; of braking."],
            ["hint", "4. List three conditions that defeat a camera, and for each name a sensor in the table that is not affected."]
        ]}
    ]
}

NOTES = {"8.3": LESSON_83, "8.4": LESSON_84}
