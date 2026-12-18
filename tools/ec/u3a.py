"""Unit 3, lessons 3.1 and 3.2."""
import math
from ec.dia import *

def _quant():
    x0, y0, W, H = 60, 180, 520, 150
    X = lambda t: round(x0 + t * W, 1)
    Y = lambda v: round(y0 - v / 5.0 * H, 1)
    o = wire([(x0, y0 - H - 8), (x0, y0), (x0 + W + 10, y0)], SOFT, 2)
    for c in range(8): o += text(x0 - 8, round(y0 - (c + 0.5) / 8 * H + 4, 1), str(c), 11, SOFT, "end") + line(x0, Y((c + 1) * 5 / 8), x0 + W, Y((c + 1) * 5 / 8), LINE, 1, True)
    o += text(10, 16, "ADC code", 12, SOFT, "start") + text(x0 + W / 2, y0 + 30, "time", 12, SOFT)
    pts = [(X(i / 200.0), Y(2.5 + 2.2 * math.sin(2 * math.pi * i / 200.0))) for i in range(201)]
    o += wire(pts, ACC, 2.5)
    step = []
    for k in range(16):
        t0, t1 = k / 16.0, (k + 1) / 16.0
        v = 2.5 + 2.2 * math.sin(2 * math.pi * t0)
        code = min(7, int(v / 5 * 8)); level = (code + 0.5) * 5 / 8
        step += [(X(t0), Y(level)), (X(t1), Y(level))]
        o += f'<circle cx="{X(t0)}" cy="{Y(v)}" r="3.5" fill="{AMB}"/>'
    o += wire(step, AMB, 2)
    o += text(x0 + W - 4, 24, "smooth voltage (analog)", 12, ACC, "end", 700) + text(x0 + W - 4, 42, "samples, each rounded to one of 8 codes", 12, AMB, "end", 700)
    return panel(640, 220, "a smooth voltage sampled and rounded to eight levels by a 3-bit converter", o)

def _alias():
    x0, y0, W, H = 40, 100, 560, 70
    X = lambda t: round(x0 + t * W, 1)
    Y = lambda v: round(y0 - v * H, 1)
    o = line(x0, y0, x0 + W, y0, LINE, 1.5, True)
    o += wire([(X(i / 600.0), Y(math.sin(2 * math.pi * 9 * i / 600.0))) for i in range(601)], "#4B7F86", 1.6)
    o += wire([(X(i / 600.0), Y(-math.sin(2 * math.pi * 1 * i / 600.0))) for i in range(601)], AMB, 3)
    for k in range(11): o += f'<circle cx="{X(k / 10.0)}" cy="{Y(math.sin(2 * math.pi * 9 * k / 10.0))}" r="4.5" fill="{INK}"/>'
    o += text(x0, 20, "real signal: 900 Hz (thin line)", 12, "#7DD3DC", "start", 700) + text(x0 + W, 20, "sampled at 1,000 Hz (white dots)", 12, INK, "end", 700)
    o += text(x0 + W / 2, 196, "the dots fit a slow 100 Hz wave (amber): a false signal", 12.5, AMB)
    return panel(640, 210, "samples of a fast wave fall on a slow wave of a different frequency", o)

LESSON_31 = {
    "title": "Analog and Digital Signals",
    "deck": "The physical world is smooth and continuous. Computers only understand numbers. Everything an embedded system does depends on turning one into the other, and the way a sensor presents its signal decides how you read it.",
    "sections": [
        {"h": "Two ways to carry information", "b": [
            ["p", "An <b>analog</b> signal can take any value within a range, and its value is the information. The voltage from a potentiometer can be 1.234 V or 1.235 V, and the difference means something. Temperature, light, sound and position are all analog in the physical world."],
            ["p", "A <b>digital</b> signal is allowed only a few values, usually two, and the information is which one. A pin is HIGH or LOW. Everything between is ignored on purpose. That deliberate ignorance is what makes digital signals so robust, as the noise-margin example below shows."],
            ["p", "Signals can also be sorted by time. A <b>continuous-time</b> signal exists at every instant, while a <b>discrete-time</b> signal is known only at certain moments, such as the instants when a program reads a pin. A computer always works with a signal that is both discrete in time and discrete in value, which is exactly what a digital signal is. Producing one from the real world takes two steps, <b>sampling</b> (choose the instants) and <b>quantizing</b> (round each value to a number), and the rest of this unit is about doing both well."]
        ]},
        {"h": "Four ways a sensor can present its answer", "b": [
            ["table", ["Output type", "How it carries the value", "Examples", "How you read it"], [
                ["Analog voltage", "The voltage is proportional to the quantity", "TMP36 temperature sensor, potentiometer, a photoresistor in a divider, most analog accelerometers", "<code>ADC(26).read_u16()</code> on a Pico, <code>analogRead()</code> on an Uno"],
                ["Digital level", "HIGH or LOW says yes or no", "Pushbutton, tilt switch, PIR motion sensor, a limit switch", "<code>Pin.value()</code>"],
                ["Pulse or frequency", "The width or the rate of pulses carries the value", "Ultrasonic echo (pulse width), flow meters and wheel encoders (pulse rate), PWM-output sensors", "Measure the pulse width with <code>time_pulse_us()</code> or count pulses over a time interval"],
                ["Serial data", "The value is sent as bits in a message", "DS18B20 (one-wire), BME280 and most modern sensors (I<sup>2</sup>C or SPI), GPS (UART)", "A library or a bus read, in Unit 6"]]],
            ["p", "The last row is the trend: more and more sensors contain their own converter and send a finished number. That moves the hard work of Unit 3 inside the chip, but the same errors still apply, and a designer who does not understand them cannot tell a good sensor from a bad one."],
            ["predict", {"q": "A flow meter produces 450 pulses per liter. Which type of output is this?", "opts": ["Analog voltage", "Pulse or frequency", "Serial data"], "ans": 1, "why": "The information is in how many pulses arrive, so it is a pulse (frequency) output."}],
            ["predict", {"q": "Which of these gives a finished number over a bus and needs no ADC on your board?", "opts": ["A potentiometer", "A DS18B20 temperature sensor", "A photoresistor in a divider"], "ans": 1, "why": "The DS18B20 contains its own converter and sends the temperature as digital data."}]
        ]},
        {"h": "Why digital is robust: noise margin", "b": [
            ["p", "Every real wire picks up noise. Suppose a sensor sends 4.8 V for HIGH and 0.2 V for LOW to a 5 V Uno pin, whose thresholds are 3.0 V (HIGH) and 1.5 V (LOW). The <b>noise margin</b> is how much unwanted voltage the signal can pick up before it is misread. For HIGH it is 4.8 &minus; 3.0 = <b>1.8 V</b>. For LOW it is 1.5 &minus; 0.2 = <b>1.3 V</b>. Noise smaller than that has <i>no effect at all</i>: the receiver still sees a clean 1 or 0."],
            ["p", "An analog signal has no such margin. If the same wire carried an analog value, 0.5 V of noise would change the number the program reads, forever. This is the central trade: a digital signal throws away most of the information in exchange for immunity to noise, and an analog signal keeps all of it and carries every error along."],
            ["predict", {"q": "A digital output of 4.8 V feeds a pin whose HIGH threshold is 3.0 V. What is the noise margin for HIGH?", "opts": ["1.2 V", "1.8 V", "4.8 V"], "ans": 1, "why": "Noise margin = signal level - threshold = 4.8 - 3.0 = 1.8 V."}]
        ]},
        {"h": "Digitizing: sampling and quantizing", "b": [
            ["p", "An <i>n</i>-bit converter divides its range into 2<sup>n</sup> steps. One step is the <b>LSB</b> (least significant bit), <b>LSB = V<sub>ref</sub> &divide; 2<sup>n</sup></b>, and it is the smallest change the converter can report. Because the real voltage falls somewhere inside a step, the converter's answer can be wrong by up to half a step, called <b>quantization error</b>, &plusmn;&frac12; LSB."],
            ["svg", _quant()],
            ["table", ["Bits", "Codes", "LSB at 5 V", "Maximum error (&plusmn;&frac12; LSB)"], [
                ["8", "256", "19.5 mV", "&plusmn;9.8 mV"], ["10 (Uno)", "1,024", "4.88 mV", "&plusmn;2.44 mV"], ["12 (Pico)", "4,096", "1.22 mV", "&plusmn;0.61 mV"], ["16", "65,536", "76 &micro;V", "&plusmn;38 &micro;V"]]],
            ["p", "Each extra bit halves the step. For an ideal converter, each bit adds about 6 dB of signal-to-noise ratio, so the best case for <i>n</i> bits is 6.02<i>n</i> + 1.76 dB (62 dB for 10 bits). Real converters do worse, which lesson 3.2 returns to."],
            ["slider", {"label": "Converter resolution on a 5 V range", "min": 1, "max": 16, "step": 1, "val": 10, "unit": " bits", "f": "function(x){var n = Math.pow(2, x), lsb = 5 / n * 1000; return n.toLocaleString() + ' codes, one step = ' + (lsb >= 1 ? lsb.toFixed(2) + ' mV' : (lsb * 1000).toFixed(1) + ' microvolts') + ', maximum quantization error +/- ' + (lsb / 2).toFixed(lsb >= 1 ? 2 : 4) + ' mV';}"}],
            ["predict", {"q": "A 12-bit ADC on a 3.3 V reference: what is the size of one step?", "opts": ["0.81 mV", "3.3 mV", "12 mV"], "ans": 0, "why": "3.3 / 4096 = 0.000806 V = 0.81 mV."}],
            ["predict", {"q": "A converter's maximum quantization error is +/-2.44 mV. What is its step size?", "opts": ["1.22 mV", "2.44 mV", "4.88 mV"], "ans": 2, "why": "The maximum error is half a step, so one step is twice 2.44 mV = 4.88 mV (a 10-bit converter on 5 V)."}]
        ]},
        {"h": "PWM: a digital signal that behaves like an analog one", "b": [
            ["p", "A microcontroller usually cannot output a true analog voltage, but it can switch a pin on and off very fast. In <b>pulse-width modulation (PWM)</b> the pin is HIGH for a fraction of each cycle, the <b>duty cycle</b>. A load that responds slowly, such as an LED seen by the eye, a motor or an RC filter, averages the pulses: <b>average voltage = duty cycle &times; supply voltage</b>."],
            ["p", "<b>Worked example.</b> At 25% duty on a 5 V pin, the average is 0.25 &times; 5 = <b>1.25 V</b>. On an Uno, <code>analogWrite(pin, 64)</code> gives 64 &divide; 255 = 25.1% duty. On the Pico, <code>duty_u16(16384)</code> is 16,384 &divide; 65,535 = 25%, which averages 0.825 V from the 3.3 V pin. The default PWM frequency on an Uno is about 490 Hz on most PWM pins (about 980 Hz on pins 5 and 6). A multimeter set to DC volts shows the average, which is a handy check."],
            ["slider", {"label": "PWM duty cycle on a 3.3 V pin", "min": 0, "max": 100, "step": 1, "val": 25, "unit": " %", "f": "function(x){return 'Average output = ' + (x / 100 * 3.3).toFixed(2) + ' V   (Pico duty_u16 value = ' + Math.round(x / 100 * 65535).toLocaleString() + ')';}"}],
            ["predict", {"q": "A 5 V pin runs PWM at 60% duty. What average voltage would a slow load see?", "opts": ["1.2 V", "3.0 V", "5.0 V"], "ans": 1, "why": "Average = duty x supply = 0.60 x 5 V = 3.0 V."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Classify each as analog voltage, digital level, pulse/frequency, or serial: a doorbell button, a rain gauge that tips and sends a pulse for each 0.2 mm, an air-quality sensor on an I<sup>2</sup>C bus, a microphone through an amplifier."],
            ["hint", "2. A 3.3 V sensor outputs 3.1 V for HIGH to a pin with a 2.0 V HIGH threshold. Calculate the HIGH noise margin and say whether 1 V of noise would cause an error."],
            ["hint", "3. A 16-bit ADC with a 3.3 V range: calculate the step size and the maximum quantization error in microvolts. Would you need such a converter to read a TMP36?"],
            ["hint", "4. Calculate the duty cycle needed for an average of 2.0 V from a 5 V pin, then the Pico <code>duty_u16</code> value for the same duty on a 3.3 V pin that would give 2.0 V."]
        ]}
    ]
}

LESSON_32 = {
    "title": "Sampling and the ADC",
    "deck": "An ADC measures a voltage, many times a second, and stores each measurement as a number. How it does that, what the reference voltage does, and how often you sample decide how much of the truth survives.",
    "sections": [
        {"h": "Inside an ADC: successive approximation", "b": [
            ["p", "Most microcontroller ADCs use <b>successive approximation (SAR)</b>. A SAR converter plays a number-guessing game. It guesses the middle of the range, uses an internal digital-to-analog converter to make that voltage, and asks a comparator whether the input is higher or lower. It keeps the bit if the input is higher and then guesses the next half, one bit per step. An <i>n</i>-bit conversion takes <i>n</i> comparisons."],
            ["p", "Trace a tiny 4-bit converter with a 5 V reference, so each step is 5 &divide; 16 = 0.3125 V, converting an input of 3.2 V. The loop tries the largest bit first, keeping it only if the guess does not exceed the input."],
            ["trace", {"lang": "py", "code": ["vin = 3.2", "code = 0", "for bit in [8, 4, 2, 1]:", "    trial = code + bit", "    if trial * 5 / 16 <= vin:", "        code = trial", "print(code, code * 5 / 16)"], "steps": [
                [0, {"vin": "3.2"}, "", "The input voltage is 3.2 V."],
                [1, {"vin": "3.2", "code": "0"}, "", "Start with no bits set."],
                [2, {"vin": "3.2", "code": "0", "bit": "8"}, "", "Try the biggest bit first: 8."],
                [3, {"vin": "3.2", "code": "0", "bit": "8", "trial": "8"}, "", "Guess code 8, which is voltage 8 x 0.3125 = 2.5 V."],
                [4, {"vin": "3.2", "code": "0", "bit": "8", "trial": "8"}, "", "2.5 V is not above 3.2 V, so the guess is allowed."],
                [5, {"vin": "3.2", "code": "8", "bit": "8", "trial": "8"}, "", "Keep it: code = 8."],
                [2, {"vin": "3.2", "code": "8", "bit": "4"}, "", "Next bit: 4."],
                [3, {"vin": "3.2", "code": "8", "bit": "4", "trial": "12"}, "", "Guess code 12, which is 12 x 0.3125 = 3.75 V."],
                [4, {"vin": "3.2", "code": "8", "bit": "4", "trial": "12"}, "", "3.75 V is above 3.2 V, so this guess is too big and is rejected. The code stays 8."],
                [2, {"vin": "3.2", "code": "8", "bit": "2"}, "", "Next bit: 2."],
                [3, {"vin": "3.2", "code": "8", "bit": "2", "trial": "10"}, "", "Guess code 10, which is 3.125 V."],
                [4, {"vin": "3.2", "code": "8", "bit": "2", "trial": "10"}, "", "3.125 V is not above 3.2 V, so it is allowed."],
                [5, {"vin": "3.2", "code": "10", "bit": "2", "trial": "10"}, "", "Keep it: code = 10."],
                [2, {"vin": "3.2", "code": "10", "bit": "1"}, "", "Last bit: 1."],
                [3, {"vin": "3.2", "code": "10", "bit": "1", "trial": "11"}, "", "Guess code 11, which is 3.4375 V."],
                [4, {"vin": "3.2", "code": "10", "bit": "1", "trial": "11"}, "", "3.4375 V is above 3.2 V, so it is rejected."],
                [6, {"vin": "3.2", "code": "10", "bit": "1", "trial": "11"}, "10 3.125", "The result is code 10, which represents 3.125 V. The true input was 3.2 V, so the error is 0.075 V, smaller than one 0.3125 V step."]]}],
            ["p", "<b>Conversion time.</b> The ATmega328P on an Uno runs its ADC from a 125 kHz clock and needs 13 cycles per conversion: 13 &divide; 125,000 = <b>104 &micro;s</b>, so the maximum is about <b>9,600 samples per second</b>. The RP2040's ADC is much faster, rated at 500,000 samples per second."],
            ["predict", {"q": "How many comparisons does a 12-bit SAR converter need for one result?", "opts": ["12", "144", "4,096"], "ans": 0, "why": "A SAR converter decides one bit per comparison, so a 12-bit result takes 12 comparisons."}]
        ]},
        {"h": "The reference voltage sets what you can see", "b": [
            ["p", "Every ADC reading is a fraction of a <b>reference voltage</b>. The step size is V<sub>ref</sub> &divide; 2<sup>n</sup>, so lowering the reference makes the steps smaller, if the signal still fits. This is one of the cheapest ways to gain resolution."],
            ["p", "<b>Worked example: a TMP36 on an Uno.</b> The sensor gives 10 mV per &deg;C. With the default 5 V reference, one step is 4.88 mV, so the smallest visible change is 4.88 &divide; 10 = <b>0.49 &deg;C</b>. The Uno also has a built-in 1.1 V reference (<code>analogReference(INTERNAL)</code>). Now one step is 1.1 &divide; 1,024 = 1.07 mV, or <b>0.11 &deg;C</b>, four and a half times finer. The cost is range: the TMP36 outputs 1.1 V at (1.1 &minus; 0.5) &divide; 0.01 = 60 &deg;C, so above that the reading clips at 1,023. For a room sensor that is a good trade, but for an engine bay it is not."],
            ["table", ["Converter", "Bits", "Reference", "Speed", "Note"], [
                ["Uno (ATmega328P)", "10", "5 V, or 1.1 V internal", "about 9,600 per second", "Simple and forgiving"],
                ["Pico (RP2040)", "12", "3.3 V", "up to 500,000 per second", "About 9 useful bits: the datasheet quotes an effective resolution of about 8.7 bits"],
                ["External ADS1115", "16", "programmable gain", "up to 860 per second", "Reads small signals precisely over I<sup>2</sup>C"]]],
            ["p", "The Pico row holds a lesson: the bit count on the label is the <i>ideal</i>. Real converters have noise and non-linearity, so the <b>effective number of bits (ENOB)</b> is lower. A 12-bit converter that really delivers 9 bits gives errors eight times larger than its step size suggests. When accuracy matters, an external 16-bit converter can be worth its cost."],
            ["predict", {"q": "A TMP36 is read with the Uno's 1.1 V reference. What is the smallest temperature change one ADC step represents?", "opts": ["0.11 degrees C", "0.49 degrees C", "1.1 degrees C"], "ans": 0, "why": "1.1 V / 1,024 = 1.07 mV per step, and the sensor gives 10 mV per degree, so one step is 0.107 degrees C."}]
        ]},
        {"h": "Sampling: how often is often enough?", "b": [
            ["p", "A converter also decides <i>when</i> it looks. Between two samples the signal is invisible. The <b>Nyquist sampling theorem</b> says that to recover a signal you must sample at more than <b>twice its highest frequency</b>: <b>f<sub>s</sub> &gt; 2 &times; f<sub>max</sub></b>. A 1,000 Hz tone needs more than 2,000 samples per second."],
            ["p", "Sample too slowly and something worse than loss of detail happens. The signal appears as a <b>false, slower signal</b>, called an <b>alias</b>. The apparent frequency is f<sub>alias</sub> = |f &minus; k &times; f<sub>s</sub>|, where k is the whole number that makes the result smallest. <b>Worked examples.</b> A 900 Hz signal sampled at 1,000 Hz appears at |900 &minus; 1,000| = <b>100 Hz</b>. The 60 Hz hum from power wiring, sampled at 50 Hz, appears at |60 &minus; 50| = <b>10 Hz</b>, a slow drift that looks like a real change in your sensor."],
            ["svg", _alias()],
            ["slider", {"label": "True signal frequency, sampled at 1,000 Hz", "min": 10, "max": 1900, "step": 10, "val": 900, "unit": " Hz", "f": "function(x){var a = Math.abs(x - 1000 * Math.round(x / 1000)); if (x < 500) return 'Seen correctly: ' + x + ' Hz is below the 500 Hz Nyquist limit.'; if (x === 500) return 'Exactly at the Nyquist limit: not reliably captured.'; return 'ALIASED: this ' + x + ' Hz signal appears as ' + a + ' Hz.';}"}],
            ["p", "The fix is to filter <i>before</i> sampling. An <b>anti-aliasing filter</b> is a simple RC low-pass filter that removes frequencies above half the sample rate. Its cutoff is <b>f<sub>c</sub> = 1 &divide; (2&pi;RC)</b>. With R = 1 k&Omega; and C = 0.1 &micro;F, f<sub>c</sub> = 1 &divide; (2&pi; &times; 1,000 &times; 0.0000001) = <b>1,592 Hz</b>. Once a signal has been sampled, aliasing cannot be undone, so the filter has to come first."],
            ["predict", {"q": "A signal at 1,300 Hz is sampled at 1,000 Hz. At what frequency does it appear?", "opts": ["300 Hz", "700 Hz", "1,300 Hz"], "ans": 0, "why": "|1300 - 1000| = 300 Hz."}],
            ["predict", {"q": "What is the minimum sample rate to capture a 440 Hz musical note?", "opts": ["220 samples per second", "More than 880 samples per second", "440 samples per second exactly"], "ans": 1, "why": "Nyquist: sample at more than twice the highest frequency, so more than 880 per second."}]
        ]},
        {"h": "The time budget in a real program", "b": [
            ["p", "Your sample rate is set by your loop, not by the converter. A MicroPython loop reading the Pico's ADC takes far longer per sample than the 2 &micro;s the hardware needs, because every line of Python takes microseconds. To sample at an exact rate, time the loop yourself:"],
            ["code", "py", "from machine import ADC\nfrom time import ticks_us, ticks_diff, sleep_us\n\nadc = ADC(26)\nperiod = 1000          # microseconds: 1,000 samples per second\nnext_t = ticks_us()\nwhile True:\n    reading = adc.read_u16()\n    # ... store or process the reading ...\n    next_t += period\n    sleep_us(max(0, ticks_diff(next_t, ticks_us())))"],
            ["p", "Computing the next deadline from the previous one, instead of sleeping a fixed time after each reading, stops small delays from piling up. The rate is then steady, which matters because aliasing and filtering both assume it. In Unit 4 you will write this loop, and in Unit 5 you will use a hardware timer to do it with less jitter."]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Convert a 3.3 V input with a 12-bit ADC and a 3.3 V reference. What code do you expect for 1.65 V, and what is the largest quantization error?"],
            ["hint", "2. Trace the 4-bit converter by hand for an input of 1.0 V. Show each trial and the final code."],
            ["hint", "3. A vibration sensor shakes at 120 Hz. State the lowest legal sample rate, then give the apparent frequency if you sample at 100 Hz."],
            ["hint", "4. Design an RC low-pass filter for a 2,000 Hz sample rate, with a cutoff near 800 Hz. Choose standard values and show the calculation."]
        ]}
    ]
}

NOTES = {"3.1": LESSON_31, "3.2": LESSON_32}
