"""Unit 3, lessons 3.3 and 3.4."""
import math
from ec.dia import *

def _echo():
    o = rect(30, 62, 74, 56, ACC) + label(67, 86, "HC-SR04", INK, 12.5, "middle", 700) + label(67, 104, "sensor", SOFT, 11, "middle", 400)
    o += rect(540, 28, 18, 124, AMB, "#3D3517", 3, 2) + label(549, 168, "object", AMB, 12)
    o += arrow(106, 78, 536, 78, ACC) + arrow(536, 102, 106, 102, AMB)
    o += label(320, 68, "40 kHz sound burst goes out", ACC, 12.5, "middle", 700) + label(320, 120, "echo comes back after time t", AMB, 12.5, "middle", 700)
    o += line(106, 138, 536, 138, SOFT, 1.5) + label(320, 156, "distance d", SOFT, 12, "middle", 400)
    o += label(320, 22, "d = (t &times; 343 m/s) &divide; 2   because the sound travels the distance twice", INK, 13, "middle", 700)
    return panel(640, 180, "an ultrasonic sensor sends sound to an object and times the echo", o)

def _targets():
    offs = [([(-8, 4), (6, -7), (4, 9), (-5, -4), (9, 2)], ("accurate", "and precise"), OK),
            ([(32, -22), (38, -26), (35, -18), (29, -24), (36, -21)], ("precise,", "not accurate"), AMB),
            ([(-30, 14), (26, -28), (-14, -32), (34, 20), (4, 36)], ("accurate on average,", "not precise"), AMB),
            ([(44, 20), (-20, 40), (38, -30), (-34, 24), (14, 44)], ("neither", ""), RED)]
    o = ""
    for i, (pts, name, col) in enumerate(offs):
        cx = 85 + i * 155; cy = 85
        for r, f in ((50, "#1B222E"), (34, "#232C3B"), (18, "#2C384A")): o += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{f}" stroke="{LINE}" stroke-width="1"/>'
        o += f'<circle cx="{cx}" cy="{cy}" r="3" fill="{INK}"/>'
        for dx, dy in pts: o += f'<circle cx="{cx + dx}" cy="{cy + dy}" r="4.5" fill="{col}"/>'
        o += label(cx, 152, name[0], col, 11.5, "middle", 700) + label(cx, 168, name[1], col, 11.5, "middle", 700)
    o += label(320, 192, "the centre is the true value; each dot is one reading", SOFT, 11.5, "middle", 400)
    return panel(640, 205, "four targets: accurate and precise, precise but not accurate, accurate but not precise, neither", o)

LESSON_33 = {
    "title": "Light and Distance Sensors",
    "deck": "Light sensors and distance sensors sit in phones, parking garages and robot vacuums. Each converts a physical quantity into something a pin can read, and each has conditions under which it quietly lies.",
    "sections": [
        {"h": "Light: the photoresistor and its divider", "b": [
            ["p", "A <b>photoresistor</b> (LDR, light-dependent resistor) changes resistance with light: roughly from a megohm in darkness to a few kilohms in bright light. Following lesson 2.5, you place it in a voltage divider so the ADC sees a voltage. With the LDR on the ground side (R2) and a fixed resistor above it, <b>more light means a lower voltage</b>."],
            ["p", "<b>Choosing the fixed resistor.</b> Suppose the LDR is 1 k&Omega; in bright light and 100 k&Omega; in the dark. To get the widest swing, pick the fixed resistor near the geometric mean of the extremes: &radic;(1,000 &times; 100,000) = <b>10 k&Omega;</b>. On 5 V the output is then 5 &times; 100 &divide; 110 = <b>4.55 V</b> in the dark and 5 &times; 1 &divide; 11 = <b>0.45 V</b> in bright light, a swing of 4.1 V that uses most of the ADC range. By contrast, a 100 &Omega; fixed resistor would give 5 &times; 100,000 &divide; 100,100 = 4.995 V in the dark and 5 &times; 1,000 &divide; 1,100 = 4.545 V in bright light, a swing of only 0.45 V, about one ninth as useful."],
            ["p", "The LDR is slow, taking tens of milliseconds to respond, and its resistance is not linear in lux. A <b>photodiode</b> or <b>phototransistor</b> responds in microseconds and is better for fast signals such as remote controls. Typical light levels span a huge range, which is why sensors respond on a logarithmic scale:"],
            ["table", ["Situation", "Illuminance (approximate)"], [["Moonlit night", "0.1 to 1 lux"], ["Dim indoor room", "50 to 100 lux"], ["Office lighting", "300 to 500 lux"], ["Overcast day outdoors", "1,000 to 10,000 lux"], ["Direct sunlight", "up to about 100,000 lux"]]],
            ["code", "py", "from machine import ADC\nfrom time import sleep\n\nldr = ADC(26)\nlamp_on = False\nwhile True:\n    # LDR is on the ground side, so more light = lower voltage: flip it to make 'brightness'\n    brightness = 100 - ldr.read_u16() * 100 // 65535\n    if brightness < 30:        # turn on below 30%\n        lamp_on = True\n    elif brightness > 40:      # turn off above 40%  (hysteresis, as in lesson 1.2)\n        lamp_on = False\n    sleep(0.1)"],
            ["predict", {"q": "An LDR is 1 k&Omega; in bright light and 100 k&Omega; in the dark. Which fixed resistor gives the widest voltage swing in a divider?", "opts": ["100 &Omega;", "10 k&Omega;", "1 M&Omega;"], "ans": 1, "why": "The geometric mean of 1 k and 100 k is 10 k, which spreads the output across most of the ADC range."}]
        ]},
        {"h": "Distance: timing an echo", "b": [
            ["p", "An <b>ultrasonic</b> sensor such as the HC-SR04 sends a 40 kHz sound burst, too high for people to hear, and measures how long the echo takes to return. The program sends a 10 &micro;s pulse on the TRIG pin, and the sensor answers with a pulse on ECHO whose <b>width</b> equals the round-trip time."],
            ["svg", _echo()],
            ["p", "The speed of sound depends on temperature: <b>c = 331.3 + 0.606 &times; T</b> m/s, with T in &deg;C. That gives 343.4 m/s at 20 &deg;C. <b>Worked example.</b> An echo of 5.8 ms at 20 &deg;C is a round trip of 0.0058 &times; 343 = 1.99 m, so the object is at <b>d = 1.99 &divide; 2 = 0.995 m</b>, about one meter. The sensor works from 2 cm to about 4 m, so valid echo times run from 2 &times; 0.02 &divide; 343 = <b>117 &micro;s</b> to 2 &times; 4 &divide; 343 = <b>23 ms</b>."],
            ["slider", {"label": "Echo pulse width (round trip, at 20 &deg;C)", "min": 100, "max": 24000, "step": 50, "val": 5800, "unit": " µs", "f": "function(x){var d = x * 0.0343 / 2; return 'Distance = ' + x.toLocaleString() + ' us x 0.0343 cm/us / 2 = ' + d.toFixed(1) + ' cm' + (d < 2 ? '   (closer than the 2 cm minimum)' : (d > 400 ? '   (beyond the 4 m maximum)' : ''));}"}],
            ["code", "py", "from machine import Pin, time_pulse_us\nfrom time import sleep_us, sleep\n\ntrig = Pin(3, Pin.OUT)\necho = Pin(2, Pin.IN)\n\ndef distance_cm():\n    trig.value(0); sleep_us(2)\n    trig.value(1); sleep_us(10)       # 10 microsecond trigger pulse\n    trig.value(0)\n    t = time_pulse_us(echo, 1, 30000)  # echo width in microseconds, give up after 30 ms\n    if t < 0:\n        return None                     # no echo: nothing in range\n    return t * 0.0343 / 2               # 343 m/s = 0.0343 cm per microsecond, halved for the round trip\n\nwhile True:\n    print(distance_cm())\n    sleep(0.1)"],
            ["p", "<b>Where it lies.</b> Temperature: assuming 343 m/s when the air is actually at 0 &deg;C (331.3 m/s) makes every distance 3.5% too long, which is 3.5 cm at 1 m. Soft surfaces such as clothing and foam absorb the sound. Angled surfaces bounce the echo away from the sensor, and the beam is wide, about 15 degrees, so a nearby object off to the side can be detected instead of the one you wanted. Two ultrasonic sensors close together can hear each other's pulses."],
            ["warn", "The HC-SR04 is a 5 V part, and its ECHO pin outputs 5 V. Connecting it straight to a Pico pin breaks lesson 2.1's rule. Use a divider such as 1 k&Omega; and 2 k&Omega; (giving 3.3 V), or buy the 3.3 V version."],
            ["predict", {"q": "An echo arrives after 11.6 ms (round trip) at 20 &deg;C. About how far is the object?", "opts": ["1 m", "2 m", "4 m"], "ans": 1, "why": "Distance = 0.0116 s x 343 m/s / 2 = 1.99 m."}],
            ["predict", {"q": "Why can an ultrasonic sensor read too long a distance on a cold day if the program assumes 343 m/s?", "opts": ["Sound travels slower in cold air, so the echo takes longer and the program overestimates the distance", "Cold air absorbs the signal", "The sensor battery weakens"], "ans": 0, "why": "In colder air the speed of sound is lower, so the echo takes longer than the program expects for a given distance."}]
        ]},
        {"h": "Choosing a distance sensor", "b": [
            ["table", ["Sensor", "Range", "Output", "Strength", "Weakness"], [
                ["Ultrasonic (HC-SR04)", "2 cm to about 4 m", "Pulse width", "Cheap; works in the dark", "Wide beam; soft or angled surfaces; temperature"],
                ["Infrared analog (Sharp type)", "about 10 to 80 cm", "Analog voltage, not linear (falls as distance grows)", "Narrow beam; fast", "Surface color and bright ambient light; needs a conversion formula"],
                ["Laser time-of-flight (VL53L0X)", "up to about 2 m", "I<sup>2</sup>C digital value in millimeters", "Millimeter resolution; small", "Direct sunlight; very reflective or dark surfaces"]]],
            ["p", "Engineers pick by writing the requirements first: the range, the accuracy needed, how fast it must respond, the power, the interface and the environment (outdoors, dust, sunlight). A robot vacuum indoors might use infrared; a parking sensor in a bumper uses ultrasonic because it tolerates dirt and works in rain; a drone landing aid might use a laser sensor for millimeter accuracy at low height."],
            ["predict", {"q": "Which sensor is the best fit for a parking assist in a car bumper that must work in rain, dirt and darkness?", "opts": ["An ultrasonic sensor", "A bare photoresistor", "A laser time-of-flight sensor in sunlight"], "ans": 0, "why": "Ultrasonic sensors are cheap and robust against dirt and darkness; direct sunlight is a problem for laser sensors."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. An LDR measures 2 k&Omega; in a lit room and 200 k&Omega; in the dark. Choose a fixed resistor, calculate the dark and bright voltages on 3.3 V, and the 12-bit ADC reading in each case."],
            ["hint", "2. An ultrasonic sensor reads an echo of 8,000 &micro;s. Calculate the distance at 20 &deg;C and at 0 &deg;C, and the difference between the two answers."],
            ["hint", "3. List three situations in which an ultrasonic sensor might report the wrong distance, and say how you would detect or avoid each."],
            ["hint", "4. A smart light must turn on below 30% brightness and off above 40%. Explain what goes wrong if both thresholds are 35%."]
        ]}
    ]
}

LESSON_34 = {
    "title": "Temperature and Calibration",
    "deck": "A sensor's raw number is not a temperature until you convert it. Calibration is how you find that conversion, check it against the truth, and know how far to trust it.",
    "sections": [
        {"h": "Temperature sensor families", "b": [
            ["table", ["Type", "What changes", "Typical performance", "Notes"], [
                ["NTC thermistor", "Resistance falls as temperature rises", "Very sensitive; needs a formula; roughly &plusmn;0.2 to 1 &deg;C when calibrated", "Cheap; fast; strongly non-linear; narrow range"],
                ["RTD (Pt100 or Pt1000)", "Platinum wire: 0.385 &Omega;/&deg;C for a Pt100", "Accurate and stable", "Small signal; precise measurement circuit; costly"],
                ["Thermocouple", "Two metals make a tiny voltage (about 41 &micro;V/&deg;C for type K)", "Very wide range, to over 1,000 &deg;C", "Needs an amplifier and a reference junction"],
                ["Analog IC (TMP36, LM35)", "Output voltage proportional to temperature", "About &plusmn;1 to 2 &deg;C; 10 mV per &deg;C", "Easy; limited range"],
                ["Digital IC (DS18B20)", "Converts internally and sends a number", "&plusmn;0.5 &deg;C from &minus;10 to +85 &deg;C; 12-bit, 0.0625 &deg;C steps", "Simple; slower (conversion takes up to 750 ms)"],
                ["DHT11 (humidity too)", "Digital, over one wire", "&plusmn;2 &deg;C and &plusmn;5% humidity; at most one reading a second", "Very cheap and rough"]]],
            ["p", "Notice that the DS18B20 resolves 0.0625 &deg;C but is only accurate to &plusmn;0.5 &deg;C. That difference, between how finely a sensor reports and how right it is, is the subject of this lesson."]
        ]},
        {"h": "Accuracy, precision and resolution", "b": [
            ["svg", _targets()],
            ["table", ["Word", "Meaning", "Fixed by"], [
                ["Accuracy", "How close the readings are to the true value on average", "Calibration"],
                ["Precision", "How close repeated readings are to each other (low scatter)", "Filtering and a quieter circuit"],
                ["Resolution", "The smallest change the system can report", "More ADC bits or a lower reference"]]],
            ["p", "These are independent. A sensor can be extremely precise and consistently wrong (the second target), which is the dangerous case because every repeated reading agrees, so it looks trustworthy. High resolution does not imply either: a display showing 0.001 &deg;C is not more accurate than one showing 0.1 &deg;C."],
            ["predict", {"q": "A thermometer always reads 2.0 degrees C too high, with almost no variation between readings. Which description is correct?", "opts": ["Precise but not accurate", "Accurate but not precise", "Neither"], "ans": 0, "why": "The readings are tightly grouped (precise) but offset from the true value (not accurate)."}]
        ]},
        {"h": "Turning a thermistor's resistance into a temperature", "b": [
            ["p", "A thermistor's resistance is not a straight line in temperature. The standard model is the <b>Beta equation</b>: <b>1 &divide; T = 1 &divide; T<sub>0</sub> + (1 &divide; &beta;) &times; ln(R &divide; R<sub>0</sub>)</b>, with temperatures in <b>kelvin</b> (K = &deg;C + 273.15), R<sub>0</sub> the resistance at T<sub>0</sub> (usually 10 k&Omega; at 25 &deg;C = 298.15 K), and &beta; a constant from the datasheet, typically about 3,950 K."],
            ["p", "<b>Worked example.</b> A 10 k&Omega; thermistor with &beta; = 3,950 measures 5 k&Omega;. Then 1 &divide; T = 1 &divide; 298.15 + ln(0.5) &divide; 3,950 = 0.0033540 &minus; 0.0001755 = 0.0031785, so T = 314.6 K = <b>41.5 &deg;C</b>. A resistance of 20 k&Omega; gives 10.2 &deg;C. From lesson 2.5, the program first converts the ADC reading to a resistance with R = R<sub>fixed</sub> &times; V &divide; (V<sub>in</sub> &minus; V), then to a temperature:"],
            ["code", "py", "import math\n\ndef thermistor_c(r_ohms, r0=10000, t0=298.15, beta=3950):\n    inv_t = 1 / t0 + math.log(r_ohms / r0) / beta\n    return 1 / inv_t - 273.15\n\nprint(thermistor_c(10000))   # 25.0\nprint(thermistor_c(5000))    # 41.46"],
            ["slider", {"label": "Thermistor resistance (10 k&Omega; at 25 &deg;C, &beta; = 3,950)", "min": 1000, "max": 40000, "step": 250, "val": 10000, "unit": " Ω", "f": "function(x){var t = 1 / (1 / 298.15 + Math.log(x / 10000) / 3950) - 273.15; return 'Temperature = ' + t.toFixed(1) + ' degrees C';}"}],
            ["predict", {"q": "As an NTC thermistor warms up, what happens to its resistance and to the voltage across it in a divider where it is the lower resistor?", "opts": ["Resistance falls and the divider voltage falls", "Resistance rises and the divider voltage falls", "Resistance falls and the divider voltage rises"], "ans": 0, "why": "NTC means resistance falls as temperature rises, so the lower resistor's share of the voltage falls too."}]
        ]},
        {"h": "Calibration: offset and gain", "b": [
            ["p", "<b>Calibration</b> compares a sensor with a trusted reference and builds a correction. The simplest correction is an <b>offset</b>: if the sensor reads 2 &deg;C high everywhere, subtract 2. More often the error also grows with the reading, a <b>gain</b> error, so you need <b>two-point calibration</b> at two known values."],
            ["p", "A reliable reference at 0 &deg;C is an ice bath: crushed ice with just enough water to make a slush, stirred, which holds 0 &deg;C closely. For a second point, use a reference thermometer in warm water. <b>Worked example.</b> Your sensor reads 1.5 &deg;C in the ice bath (true 0.0) and 98.0 &deg;C where a reference thermometer says 100.0 (suppose hot water at high temperature). The gain is the true span divided by the measured span: (100.0 &minus; 0.0) &divide; (98.0 &minus; 1.5) = <b>1.0363</b>. The correction is <b>corrected = (raw &minus; 1.5) &times; 1.0363 + 0.0</b>. Test it: a raw reading of 50.0 becomes (50.0 &minus; 1.5) &times; 1.0363 = <b>50.26 &deg;C</b>, so the sensor was 0.26 &deg;C low there. The formula has to be checked with a <i>third</i> reference point that you did not use to build it. If it is still correct, you can trust the model."],
            ["code", "py", "RAW_LOW, TRUE_LOW = 1.5, 0.0\nRAW_HIGH, TRUE_HIGH = 98.0, 100.0\nGAIN = (TRUE_HIGH - TRUE_LOW) / (RAW_HIGH - RAW_LOW)\n\ndef corrected(raw):\n    return (raw - RAW_LOW) * GAIN + TRUE_LOW\n\nprint(corrected(50.0))    # 50.26"],
            ["predict", {"q": "Using a two-point calibration, a sensor reads 2.0 when the true value is 0 and 82.0 when the true value is 80. What is the gain?", "opts": ["0.975", "1.000", "1.025"], "ans": 1, "why": "Gain = (80 - 0) / (82 - 2) = 80 / 80 = 1.000. The error was a pure offset of 2."}]
        ]},
        {"h": "Errors you create yourself: self-heating", "b": [
            ["p", "Measuring changes the thing measured. Current flowing through a thermistor heats it. In the divider from lesson 2.5 (10 k&Omega; + 10 k&Omega; on 5 V) the current is 5 &divide; 20,000 = 0.25 mA, so the thermistor dissipates P = I<sup>2</sup>R = (0.00025)<sup>2</sup> &times; 10,000 = <b>0.625 mW</b>. A typical thermistor in still air warms by about 1 &deg;C for every 1 to 2 mW, so it reads roughly <b>0.3 to 0.6 &deg;C too warm</b>. Fixes: use a larger fixed resistor, power the divider only while sampling (a free GPIO pin makes a good switched supply), or choose a lower supply voltage."],
            ["predict", {"q": "Which change reduces thermistor self-heating?", "opts": ["Using a lower divider current, for example by using larger resistors", "Using a smaller fixed resistor", "Sampling more often with the divider always on"], "ans": 0, "why": "Self-heating power is I^2 x R, so a lower current greatly reduces it."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Convert a thermistor resistance of 15 k&Omega; to a temperature using the Beta equation (10 k&Omega; at 25 &deg;C, &beta; = 3,950). Show each step."],
            ["hint", "2. A sensor reads 0.8 in an ice bath and 99.0 at a true 100.0. Find the gain, write the correction, and correct a raw reading of 40.0."],
            ["hint", "3. Explain, with a drawing of targets, why a sensor can be precise but not accurate. Which of the two can calibration fix, and which can averaging fix?"],
            ["hint", "4. A DS18B20 reports 0.0625 &deg;C steps and is rated &plusmn;0.5 &deg;C. A coworker says the sensor knows the temperature to 0.06 &deg;C. Explain what is wrong with that claim."]
        ]}
    ]
}

NOTES = {"3.3": LESSON_33, "3.4": LESSON_34}
