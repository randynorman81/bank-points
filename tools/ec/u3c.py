"""Unit 3, lessons 3.5 and 3.6."""
import math
from ec.dia import *

def _noise_plot():
    x0, y0, W, H = 50, 160, 540, 120
    X = lambda i: round(x0 + i / 100.0 * W, 1)
    Y = lambda v: round(y0 - v * H, 1)
    seed = 12345
    raw, filt, y = [], [], 0.3
    for i in range(101):
        seed = (1103515245 * seed + 12345) % (2 ** 31)
        noise = (seed / 2 ** 31 - 0.5) * 0.16
        true = 0.3 if i < 50 else 0.7
        r = true + noise; raw.append(r); y = y + 0.15 * (r - y); filt.append(y)
    o = wire([(x0, y0 - H - 8), (x0, y0), (x0 + W + 6, y0)], SOFT, 2)
    o += wire([(X(0), Y(0.3)), (X(50), Y(0.3)), (X(50), Y(0.7)), (X(100), Y(0.7))], "#4B7F86", 1.8)
    for i, r in enumerate(raw): o += f'<circle cx="{X(i)}" cy="{Y(r)}" r="2.4" fill="{INK}" opacity="0.8"/>'
    o += wire([(X(i), Y(f)) for i, f in enumerate(filt)], AMB, 3.2)
    o += text(x0 + 6, 20, "white dots: raw readings, noisy", 12, INK, "start", 700) + text(x0 + 6, 38, "amber: filtered", 12, AMB, "start", 700) + text(x0 + 6, 56, "thin line: the true value", 12, "#7DD3DC", "start", 700)
    o += text(x0 + W / 2, y0 + 22, "the true value steps up halfway; the filter follows with a delay", 12, SOFT, "middle", 400) + text(x0 + W / 2, y0 + 42, "time (samples)", 12, SOFT)
    return panel(640, 215, "noisy readings smoothed by a filter, which lags behind a step change", o)

def _pipeline():
    names = [("Sense", "sensor"), ("Convert", "ADC"), ("Calibrate", "offset, gain"), ("Filter", "smooth"), ("Validate", "sanity checks"), ("Store", "log file")]
    o = ""
    for i, (a, b) in enumerate(names):
        x = 10 + i * 104
        o += rect(x, 40, 92, 58, ACC if i in (0, 5) else AMB) + label(x + 46, 66, a, INK, 13, "middle", 700) + label(x + 46, 84, b, SOFT, 11, "middle", 400)
        if i < 5: o += arrow(x + 92, 69, x + 104, 69)
    o += label(320, 20, "every reading in a trustworthy log passes through all six stages", INK, 12.5, "middle", 700)
    o += label(320, 126, "each stage removes a different kind of error", SOFT, 11.5, "middle", 400)
    return panel(640, 142, "six stages from sensor to stored log", o)

LESSON_35 = {
    "title": "Noise and Filtering",
    "deck": "Every sensor reading jitters. Noise is the random part of the error. Filtering reduces it, but every filter trades smoothness for delay, so the right filter depends on how fast the real value can change.",
    "sections": [
        {"h": "Where noise comes from, and how to measure it", "b": [
            ["p", "<b>Noise</b> is unwanted variation in a signal. Some is built into the physics: every resistor makes a small random <b>thermal noise</b> voltage, and every ADC has <b>quantization noise</b> from rounding. Much more comes from the surroundings: motors and relays that switch large currents, power-supply ripple, radio transmitters, and the 50 or 60 Hz hum from mains wiring. A long, unshielded sensor wire works as an antenna and picks up all of it."],
            ["p", "To put a number on noise, take many readings of a value that is not changing and calculate the <b>standard deviation</b> &sigma;, the typical distance of a reading from the mean. <b>Worked example.</b> A light sensor in a steady room gives 512, 515, 509, 511, 514, 510, 513, 512. The mean is 4,096 &divide; 8 = <b>512.0</b>. The deviations are 0, +3, &minus;3, &minus;1, +2, &minus;2, +1, 0, and their squares add to 28. With <i>n</i> &minus; 1 = 7: &sigma; = &radic;(28 &divide; 7) = <b>2.0 counts</b>. On a 5 V, 10-bit ADC (4.88 mV per count) that is about 9.8 mV of noise. That is two LSBs of jitter on every reading."],
            ["predict", {"q": "A steady signal gives readings 100, 104, 96, 100 (mean 100). What is the sample standard deviation? (Squares of deviations: 0, 16, 16, 0.)", "opts": ["About 3.3", "About 4.0", "About 8.0"], "ans": 0, "why": "Sum of squares = 32. Divide by n - 1 = 3 to get 10.67. The square root is 3.27."}]
        ]},
        {"h": "Averaging: the moving average", "b": [
            ["p", "A <b>moving average</b> replaces each reading with the mean of the last <i>N</i> readings. Random noise partly cancels, and it falls by a factor of &radic;<i>N</i>: with &sigma; = 2 counts, <i>N</i> = 16 gives 2 &divide; 4 = <b>0.5 counts</b>."],
            ["code", "py", "class MovingAverage:\n    def __init__(self, n):\n        self.n = n\n        self.buf = []\n\n    def add(self, x):\n        self.buf.append(x)\n        if len(self.buf) > self.n:\n            self.buf.pop(0)          # drop the oldest reading\n        return sum(self.buf) / len(self.buf)"],
            ["p", "The price is <b>lag</b>. The average of the last <i>N</i> readings describes the middle of that window, so the output is about (<i>N</i> &minus; 1) &divide; 2 samples behind the truth. At 100 samples per second, <i>N</i> = 10 lags by 4.5 samples = <b>45 ms</b>. Use the slider to see both effects. For slow signals such as room temperature, lag is irrelevant and you can average heavily. For a balancing robot, 45 ms of lag could make it fall over."],
            ["slider", {"label": "Averaging window, noise of 2 counts, 100 samples per second", "min": 1, "max": 64, "step": 1, "val": 16, "unit": " readings", "f": "function(x){return 'Noise falls from 2.00 to ' + (2 / Math.sqrt(x)).toFixed(2) + ' counts.  The output lags the truth by about ' + ((x - 1) / 2 * 10).toFixed(0) + ' ms.';}"}],
            ["svg", _noise_plot()],
            ["predict", {"q": "Noise on a sensor is 3 counts. After averaging 9 readings, about how large is it?", "opts": ["1 count", "3 counts", "27 counts"], "ans": 0, "why": "Noise falls by the square root of N: 3 / sqrt(9) = 1 count."}],
            ["predict", {"q": "A moving average of 10 readings at 100 samples per second is used. About how far behind a sudden change does its output run?", "opts": ["4.5 ms", "45 ms", "450 ms"], "ans": 1, "why": "The lag is (10 - 1) / 2 = 4.5 samples, and each sample is 10 ms, so about 45 ms."}]
        ]},
        {"h": "Exponential smoothing: a filter with one number of memory", "b": [
            ["p", "A moving average has to remember <i>N</i> readings. An <b>exponential filter</b> remembers one number, the previous output: <b>y = y + &alpha; &times; (x &minus; y)</b>. The new output moves a fraction &alpha; (between 0 and 1) of the way toward the new reading. A small &alpha; smooths strongly and responds slowly. A large &alpha; responds quickly and smooths little. Trace it with &alpha; = 0.25 as the reading steps from 100 to 120."],
            ["trace", {"lang": "py", "code": ["y = 100", "for x in [100, 120, 120, 120]:", "    y = y + 0.25 * (x - y)", "    print(round(y, 2))"], "steps": [
                [0, {"y": "100"}, "", "The filter output starts at 100."],
                [1, {"y": "100", "x": "100"}, "", "First reading: 100, no change yet."],
                [2, {"y": "100.0", "x": "100"}, "", "Move 0.25 of the way from 100 to 100: nothing changes."],
                [3, {"y": "100.0", "x": "100"}, "100.0", "Output 100.0."],
                [1, {"y": "100.0", "x": "120"}, "", "The input jumps to 120."],
                [2, {"y": "105.0", "x": "120"}, "", "y = 100 + 0.25 x (120 - 100) = 105. Only a quarter of the jump appears."],
                [3, {"y": "105.0", "x": "120"}, "105.0", "Output 105.0."],
                [1, {"y": "105.0", "x": "120"}, "", "Still 120."],
                [2, {"y": "108.75", "x": "120"}, "", "y = 105 + 0.25 x 15 = 108.75."],
                [3, {"y": "108.75", "x": "120"}, "108.75", "Output 108.75."],
                [1, {"y": "108.75", "x": "120"}, "", "Still 120."],
                [2, {"y": "111.5625", "x": "120"}, "", "y = 108.75 + 0.25 x 11.25 = 111.5625."],
                [3, {"y": "111.5625", "x": "120"}, "111.56", "Output 111.56. It creeps toward 120, closing a quarter of the gap each time."]]}],
            ["p", "<b>Median filter.</b> Averages are hurt by spikes. A median filter outputs the middle value of the last few readings after sorting them. <b>Worked example:</b> the readings 10, 12, 11, 40, 12 contain a one-sample spike. The mean is 85 &divide; 5 = <b>17</b>, which is wrong. The median is the middle of 10, 11, 12, 12, 40, which is <b>12</b>, and the spike has no effect at all. Use a median when the noise comes as occasional wild readings, and an average when it is a continuous small jitter."],
            ["predict", {"q": "What is the median of 10, 12, 11, 40, 12?", "opts": ["11", "12", "17"], "ans": 1, "why": "Sorted: 10, 11, 12, 12, 40. The middle value is 12."}],
            ["predict", {"q": "In y = y + a(x - y), what does a larger a (for example 0.8 instead of 0.1) do?", "opts": ["Smooths more and responds more slowly", "Smooths less and responds more quickly", "Has no effect on the response"], "ans": 1, "why": "A larger a moves the output more of the way to each new reading, so there is less smoothing but less lag."}]
        ]},
        {"h": "Switch bounce and hardware filtering", "b": [
            ["p", "A mechanical switch does not close cleanly. For a few milliseconds, typically 1 to 10 and sometimes up to about 20, the contacts bounce and the pin sees a burst of HIGH and LOW. A program that counts presses reads one press as many. <b>Debouncing</b> accepts a change only when it has held steady long enough:"],
            ["code", "py", "from machine import Pin\nfrom time import ticks_ms, ticks_diff\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlast_raw = 1\nlast_change = ticks_ms()\nstable = 1\n\ndef read_debounced():\n    global last_raw, last_change, stable\n    raw = button.value()\n    if raw != last_raw:                 # the pin moved: restart the timer\n        last_raw = raw\n        last_change = ticks_ms()\n    elif ticks_diff(ticks_ms(), last_change) > 30:\n        stable = raw                    # it has held still for 30 ms: accept it\n    return stable"],
            ["p", "Filtering can also be done in <b>hardware</b>. An RC low-pass filter passes slow changes and blocks fast ones, with cutoff <b>f<sub>c</sub> = 1 &divide; (2&pi;RC)</b>. A 10 k&Omega; resistor and a 0.1 &micro;F capacitor give f<sub>c</sub> = 1 &divide; (2&pi; &times; 10,000 &times; 0.0000001) = <b>159 Hz</b>, which strips most electrical noise from a slow sensor. Related habits that cost almost nothing: put a 0.1 &micro;F <b>decoupling capacitor</b> across the supply pins of every chip, keep sensor wires short, use twisted or shielded cable for long runs, and keep sensor wiring away from motor wiring."],
            ["predict", {"q": "A switch bounces for up to 10 ms. Which debounce time is sensible?", "opts": ["1 ms", "30 ms", "3 seconds"], "ans": 1, "why": "30 ms comfortably covers the bounce without making the button feel slow. 1 ms is too short; 3 seconds would miss quick presses."}],
            ["predict", {"q": "What is the cutoff of an RC filter with R = 10 k&Omega; and C = 0.1 &micro;F?", "opts": ["16 Hz", "159 Hz", "1,590 Hz"], "ans": 1, "why": "fc = 1 / (2 pi x 10,000 x 0.0000001) = 159 Hz."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Eight readings of a steady sensor are 300, 304, 298, 301, 297, 303, 299, 298. Calculate the mean and the standard deviation."],
            ["hint", "2. A temperature sensor is sampled once a second and its noise is 4 counts. How many readings must be averaged to bring the noise to 1 count, and how long is the lag? Is that acceptable for a room thermostat?"],
            ["hint", "3. A sensor stays at 50 but occasionally jumps to 255 for one reading. Choose a filter and justify it, and say why a moving average would be a poor choice."],
            ["hint", "4. Choose R and C for an RC filter with a cutoff near 50 Hz. Show the calculation and say what you would use it for."]
        ]}
    ]
}

GLOSSARY = [
    ["Analog / digital", "A signal that can take any value in a range, versus one limited to a few values (usually two)."],
    ["Sampling", "Measuring a signal at chosen instants in time."],
    ["Quantization", "Rounding a measured value to the nearest of a fixed set of codes."],
    ["LSB", "Least significant bit: one step of an ADC, equal to the reference voltage divided by 2^n."],
    ["Resolution / ENOB", "The smallest change a converter can report; effective number of bits is the resolution it really achieves after noise."],
    ["Reference voltage", "The voltage that corresponds to the top of an ADC's range."],
    ["SAR ADC", "A converter that finds the code one bit at a time by comparing the input with trial voltages."],
    ["Nyquist rate", "Twice the highest frequency in a signal, the minimum sample rate to capture it."],
    ["Aliasing", "A signal sampled too slowly appearing as a false, lower frequency."],
    ["Anti-aliasing filter", "A low-pass filter placed before the ADC to remove frequencies above half the sample rate."],
    ["PWM / duty cycle", "Switching a pin on and off rapidly; the duty cycle is the fraction of time it is on, and the average voltage is duty times supply."],
    ["Noise margin", "How much unwanted voltage a digital signal can pick up before being misread."],
    ["Accuracy / precision", "Closeness to the true value, versus closeness of repeated readings to each other."],
    ["Calibration", "Comparing a sensor with a reference and building a correction (offset and gain)."],
    ["Two-point calibration", "Calibrating at two known values to find both an offset and a gain."],
    ["NTC thermistor", "A resistor whose resistance falls as temperature rises."],
    ["Beta equation", "A model that converts thermistor resistance to temperature using a constant beta."],
    ["Self-heating", "Warming of a sensor by the current used to measure it, creating a reading error."],
    ["Time of flight", "Finding distance by timing how long a signal takes to go out and return."],
    ["Standard deviation", "A measure of the typical spread of readings about their mean; used as the size of the noise."],
    ["Moving average", "A filter that outputs the mean of the last N readings; reduces noise by the square root of N but adds lag."],
    ["Exponential filter", "A filter y = y + a(x - y) that moves a fraction a toward each new reading."],
    ["Median filter", "A filter that outputs the middle of the last few readings; removes isolated spikes."],
    ["Debounce", "Ignoring the rapid on/off chatter of a mechanical switch until it has been steady long enough."],
    ["Low-pass filter", "A filter that passes slow changes and blocks fast ones; an RC filter has cutoff 1/(2 pi RC)."],
    ["Stuck-at fault", "A sensor or input that reports the same value regardless of the real quantity."],
    ["Error budget", "A list of all error sources and their sizes, combined to give the total uncertainty."]
]

FORMULAS = [
    ["ADC step (LSB)", "V<sub>ref</sub> &divide; 2<sup>n</sup>", "5 V, 10 bits &rarr; 4.88 mV"],
    ["Quantization error", "&plusmn;&frac12; LSB", "&plusmn;2.44 mV at 10 bits, 5 V"],
    ["ADC reading to volts", "V = reading &times; V<sub>ref</sub> &divide; 2<sup>n</sup>", "620 on 10 bits, 3.3 V &rarr; 2.00 V"],
    ["Nyquist rate", "f<sub>s</sub> &gt; 2 &times; f<sub>max</sub>", "440 Hz needs more than 880 samples/s"],
    ["Alias frequency", "|f &minus; k &times; f<sub>s</sub>|", "900 Hz at 1,000 Hz &rarr; 100 Hz"],
    ["RC cutoff", "f<sub>c</sub> = 1 &divide; (2&pi;RC)", "10 k&Omega;, 0.1 &micro;F &rarr; 159 Hz"],
    ["PWM average", "duty &times; V<sub>supply</sub>", "25% of 5 V &rarr; 1.25 V"],
    ["Speed of sound", "c = 331.3 + 0.606 T (m/s)", "20 &deg;C &rarr; 343.4 m/s"],
    ["Echo distance", "d = (t &times; c) &divide; 2", "5.8 ms &rarr; 0.995 m"],
    ["Thermistor Beta equation", "1/T = 1/T<sub>0</sub> + ln(R/R<sub>0</sub>)/&beta;", "5 k&Omega; (10 k at 25 &deg;C, &beta; 3,950) &rarr; 41.5 &deg;C"],
    ["Two-point gain", "(true<sub>2</sub> &minus; true<sub>1</sub>) &divide; (raw<sub>2</sub> &minus; raw<sub>1</sub>)", "100 &divide; 96.5 = 1.0363"],
    ["Averaging noise", "&sigma; &divide; &radic;N", "2 counts, N = 16 &rarr; 0.5"],
    ["Moving-average lag", "(N &minus; 1) &divide; 2 samples", "N = 10 at 100 Hz &rarr; 45 ms"],
    ["Log storage", "readings &times; bytes per row", "43,200 &times; 8 B = 346 KB"],
    ["Combined error (independent)", "&radic;(e<sub>1</sub><sup>2</sup> + e<sub>2</sub><sup>2</sup> + &hellip;)", "&radic;(0.5<sup>2</sup> + 0.2<sup>2</sup> + 0.05<sup>2</sup>) = 0.54 &deg;C"]
]

REVIEW_CARDS = [
    ["Problem 1. A 10-bit ADC with a 3.3 V reference returns 620. What voltage is that?", "620 &times; 3.3 &divide; 1,024 = <b>2.00 V</b>."],
    ["Problem 2. A 900 Hz tone is sampled at 800 Hz. At what frequency does it appear?", "|900 &minus; 800| = <b>100 Hz</b>. It is aliased because 900 Hz is above the 400 Hz Nyquist limit."],
    ["Problem 3. An ultrasonic sensor reports an echo of 3.5 ms at 20 &deg;C. How far is the object?", "0.0035 &times; 343 &divide; 2 = <b>0.60 m</b>."],
    ["Problem 4. A sensor reads 0.5 when the truth is 0 and 49.0 when the truth is 50. Find the gain and correct a raw reading of 30.0.", "Gain = 50 &divide; (49.0 &minus; 0.5) = 1.0309. Corrected = (30.0 &minus; 0.5) &times; 1.0309 = <b>30.41</b>."],
    ["Problem 5. Noise is 3 counts at 50 samples per second. You average 9 readings. What is the new noise and the lag?", "Noise = 3 &divide; &radic;9 = <b>1 count</b>. Lag = (9 &minus; 1) &divide; 2 = 4 samples = 4 &times; 20 ms = <b>80 ms</b>."],
    ["Problem 6. Error sources are &plusmn;0.4, &plusmn;0.3 and &plusmn;0.1 &deg;C. Give the worst-case and the combined (root-sum-square) error.", "Worst case = 0.4 + 0.3 + 0.1 = <b>0.8 &deg;C</b>. Combined = &radic;(0.16 + 0.09 + 0.01) = &radic;0.26 = <b>0.51 &deg;C</b>."]
]

LESSON_36 = {
    "title": "Unit Check: Build a Sensor Log",
    "deck": "This unit ends with a plan: pick a sensor, convert it, calibrate it, filter it, check it, and log readings you can trust. This lesson ties the whole unit into one pipeline and one report.",
    "tags": ["Unit check"],
    "sections": [
        {"h": "From sensor to trustworthy log: the pipeline", "b": [
            ["svg", _pipeline()],
            ["table", ["Stage", "Job", "What can go wrong", "How you check"], [
                ["Sense", "Turn the quantity into a signal", "Wrong sensor for the range; self-heating; sensor in the wrong place", "Compare with a reference at a known point"],
                ["Convert", "Sample and quantize", "Aliasing, too few bits, wrong reference", "Check the sample rate and the LSB against the signal"],
                ["Calibrate", "Remove offset and gain error", "Calibrated at the wrong points; drift over time", "Test at a third point not used for the fit"],
                ["Filter", "Reduce noise", "Too much lag; spikes smeared by an average", "Step the input and watch the response"],
                ["Validate", "Reject impossible data", "A stuck sensor or a loose wire logged as real", "Range, rate-of-change and stuck-value tests"],
                ["Store", "Record with time and units", "Lost timestamps; flash worn out by constant writes", "Read the file back and check the first and last rows"]]]
        ]},
        {"h": "Plan before you log", "b": [
            ["p", "A good log starts with a plan that answers six questions: <b>what</b> quantity, with <b>which</b> sensor and range, at what <b>interval</b>, with what <b>resolution</b> and accuracy, for how <b>long</b>, and <b>where</b> the data is kept. The interval comes from the physics (room temperature changes over minutes, so a reading a minute is plenty, and Nyquist says you should sample at least twice as fast as the fastest change you care about). The accuracy comes from the purpose: a classroom comfort log needs &plusmn;0.5 &deg;C, a fermentation controller might need &plusmn;0.1 &deg;C."],
            ["p", "<b>Worked example: storage.</b> One reading a minute for 30 days is 30 &times; 24 &times; 60 = <b>43,200 readings</b>. As a text line such as <code>2026-12-04 14:07:00,21.3</code>, each reading is about 25 bytes, so 43,200 &times; 25 = <b>1.08 MB</b>, more than half of a Pico's 2 MB of flash. Storing numbers in binary (a 4-byte time and a 4-byte float is 8 bytes) needs 43,200 &times; 8 = <b>346 KB</b>, or you could write to an SD card. Flash also wears out (a flash sector survives about 100,000 erases), so write in batches, not once per reading."],
            ["table", ["time", "raw_adc", "temp_c", "status"], [["2026-12-04 14:07:00", "31650", "21.3", "ok"], ["2026-12-04 14:08:00", "31662", "21.3", "ok"], ["2026-12-04 14:09:00", "0", "&minus;999", "stuck: rejected"]]],
            ["p", "Notice that the log stores the <b>raw</b> value as well as the corrected one. If you later improve the calibration, you can recompute every row. Notice the status column too: bad data is flagged and kept, not silently deleted."]
        ]},
        {"h": "Validate before you trust", "b": [
            ["p", "Three cheap tests catch most bad data. A <b>range check</b> rejects values outside what is physically possible for the sensor (a TMP36 cannot honestly report 500 &deg;C). A <b>rate-of-change check</b> rejects jumps faster than the quantity can really move (room temperature does not change 10 &deg;C in a second). A <b>stuck-value check</b> flags many identical readings in a row, which usually means a disconnected sensor reading a constant 0 or full scale."],
            ["code", "py", "LOW, HIGH = -10.0, 60.0         # plausible range for a room sensor, in degrees C\nMAX_STEP = 2.0                 # largest believable change between readings\n\ndef check(value, previous, same_count):\n    if not (LOW <= value <= HIGH):\n        return 'out of range'\n    if previous is not None and abs(value - previous) > MAX_STEP:\n        return 'jump'\n    if same_count >= 20:\n        return 'stuck'\n    return 'ok'"]
        ]},
        {"h": "Reporting with honest uncertainty", "b": [
            ["p", "A result without an uncertainty is not a measurement. List every error source in an <b>error budget</b> and combine them. For independent errors, add the <i>squares</i> and take the square root (<b>root-sum-square, RSS</b>), because it is unlikely that every error is at its worst at the same time. <b>Worked example.</b> A DS18B20 logger: sensor tolerance &plusmn;0.5 &deg;C, calibration residual &plusmn;0.2 &deg;C, self-heating &plusmn;0.05 &deg;C. Worst case: 0.5 + 0.2 + 0.05 = <b>0.75 &deg;C</b>. RSS: &radic;(0.25 + 0.04 + 0.0025) = <b>0.54 &deg;C</b>. Both agree that the sensor dominates, so a better ADC or more averaging would not improve the log."],
            ["p", "Then report to a sensible number of digits. A mean of 21.3476 &deg;C with &plusmn;0.5 &deg;C of uncertainty should be written <b>21.3 &plusmn; 0.5 &deg;C</b>. The extra digits claim a precision the sensor does not have. Summarize a log with the number of readings, the mean, the minimum, the maximum, and the standard deviation."]
        ]},
        {"h": "Glossary", "b": [["table", ["Term", "Definition"], GLOSSARY]]},
        {"h": "Formula sheet", "b": [["table", ["Quantity", "Formula", "Example from this unit"], FORMULAS]]},
        {"h": "Review problems with worked answers", "b": [
            ["p", "Try each problem on paper first, then click the card to check."],
            ["cards", REVIEW_CARDS]
        ]},
        {"h": "Unit 3 quiz", "b": [
            ["predict", {"q": "A 12-bit ADC with a 3.3 V reference reads 2,048. What voltage is that?", "opts": ["1.65 V", "2.05 V", "3.30 V"], "ans": 0, "why": "2,048 is half of 4,096, so the voltage is half of 3.3 V = 1.65 V."}],
            ["predict", {"q": "A signal at 700 Hz is sampled at 1,000 Hz. What frequency appears?", "opts": ["300 Hz", "700 Hz", "1,700 Hz"], "ans": 0, "why": "|700 - 1000| = 300 Hz. 700 Hz is above the 500 Hz Nyquist limit, so it aliases."}],
            ["predict", {"q": "In a divider with the LDR on the ground side, what happens to the output voltage as it gets brighter?", "opts": ["It falls", "It rises", "It stays the same"], "ans": 0, "why": "The LDR's resistance falls in bright light, so its share of the voltage falls."}],
            ["predict", {"q": "A sensor reads the same value 2 degrees too high every time. Which fixes this?", "opts": ["Averaging more readings", "Calibration with an offset", "A higher-resolution ADC"], "ans": 1, "why": "A constant error is an offset. Averaging reduces random noise, not a fixed error."}],
            ["predict", {"q": "A one-sample spike is contaminating a sensor. Which filter removes it cleanly?", "opts": ["A moving average", "A median filter", "A wider ADC"], "ans": 1, "why": "A median ignores isolated extreme values, while an average gets pulled toward them."}],
            ["predict", {"q": "A 5 V PWM pin runs at 80% duty. What average voltage appears across a slow load?", "opts": ["1.0 V", "4.0 V", "5.0 V"], "ans": 1, "why": "0.80 x 5 V = 4.0 V."}],
            ["predict", {"q": "An RC filter has R = 1 k&Omega; and C = 1 &micro;F. What is its cutoff?", "opts": ["16 Hz", "159 Hz", "1,590 Hz"], "ans": 1, "why": "fc = 1 / (2 pi x 1,000 x 0.000001) = 159 Hz."}],
            ["predict", {"q": "Which statement about a logger's error budget is true?", "opts": ["Combine independent errors by root-sum-square, and expect the largest to dominate", "Always add all errors directly", "Only the ADC resolution matters"], "ans": 0, "why": "Independent errors combine as the square root of the sum of squares, and the biggest source usually dominates the result."}]
        ]}
    ]
}

NOTES = {"3.5": LESSON_35, "3.6": LESSON_36}
