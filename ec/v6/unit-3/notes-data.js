/* Notes for the v6 course, Unit 3: Signals and Sensors. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u3.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["3.1"] = {
    "title": "Analog and Digital Signals",
    "deck": "The physical world is smooth and continuous. Computers only understand numbers. Everything an embedded system does depends on turning one into the other, and the way a sensor presents its signal decides how you read it.",
    "sections": [
      {
        "h": "Two ways to carry information",
        "b": [
          [
            "p",
            "An <b>analog</b> signal can take any value within a range, and its value is the information. The voltage from a potentiometer can be 1.234 V or 1.235 V, and the difference means something. Temperature, light, sound and position are all analog in the physical world."
          ],
          [
            "p",
            "A <b>digital</b> signal is allowed only a few values, usually two, and the information is which one. A pin is HIGH or LOW. Everything between is ignored on purpose. That deliberate ignorance is what makes digital signals so robust, as the noise-margin example below shows."
          ],
          [
            "p",
            "Signals can also be sorted by time. A <b>continuous-time</b> signal exists at every instant, while a <b>discrete-time</b> signal is known only at certain moments, such as the instants when a program reads a pin. A computer always works with a signal that is both discrete in time and discrete in value, which is exactly what a digital signal is. Producing one from the real world takes two steps, <b>sampling</b> (choose the instants) and <b>quantizing</b> (round each value to a number), and the rest of this unit is about doing both well."
          ]
        ]
      },
      {
        "h": "Four ways a sensor can present its answer",
        "b": [
          [
            "table",
            [
              "Output type",
              "How it carries the value",
              "Examples",
              "How you read it"
            ],
            [
              [
                "Analog voltage",
                "The voltage is proportional to the quantity",
                "TMP36 temperature sensor, potentiometer, a photoresistor in a divider, most analog accelerometers",
                "<code>ADC(26).read_u16()</code> on a Pico, <code>analogRead()</code> on an Uno"
              ],
              [
                "Digital level",
                "HIGH or LOW says yes or no",
                "Pushbutton, tilt switch, PIR motion sensor, a limit switch",
                "<code>Pin.value()</code>"
              ],
              [
                "Pulse or frequency",
                "The width or the rate of pulses carries the value",
                "Ultrasonic echo (pulse width), flow meters and wheel encoders (pulse rate), PWM-output sensors",
                "Measure the pulse width with <code>time_pulse_us()</code> or count pulses over a time interval"
              ],
              [
                "Serial data",
                "The value is sent as bits in a message",
                "DS18B20 (one-wire), BME280 and most modern sensors (I<sup>2</sup>C or SPI), GPS (UART)",
                "A library or a bus read, in Unit 6"
              ]
            ]
          ],
          [
            "p",
            "The last row is the trend: more and more sensors contain their own converter and send a finished number. That moves the hard work of Unit 3 inside the chip, but the same errors still apply, and a designer who does not understand them cannot tell a good sensor from a bad one."
          ],
          [
            "predict",
            {
              "q": "A flow meter produces 450 pulses per liter. Which type of output is this?",
              "opts": [
                "Analog voltage",
                "Pulse or frequency",
                "Serial data"
              ],
              "ans": 1,
              "why": "The information is in how many pulses arrive, so it is a pulse (frequency) output."
            }
          ],
          [
            "predict",
            {
              "q": "Which of these gives a finished number over a bus and needs no ADC on your board?",
              "opts": [
                "A potentiometer",
                "A DS18B20 temperature sensor",
                "A photoresistor in a divider"
              ],
              "ans": 1,
              "why": "The DS18B20 contains its own converter and sends the temperature as digital data."
            }
          ]
        ]
      },
      {
        "h": "Why digital is robust: noise margin",
        "b": [
          [
            "p",
            "Every real wire picks up noise. Suppose a sensor sends 4.8 V for HIGH and 0.2 V for LOW to a 5 V Uno pin, whose thresholds are 3.0 V (HIGH) and 1.5 V (LOW). The <b>noise margin</b> is how much unwanted voltage the signal can pick up before it is misread. For HIGH it is 4.8 &minus; 3.0 = <b>1.8 V</b>. For LOW it is 1.5 &minus; 0.2 = <b>1.3 V</b>. Noise smaller than that has <i>no effect at all</i>: the receiver still sees a clean 1 or 0."
          ],
          [
            "p",
            "An analog signal has no such margin. If the same wire carried an analog value, 0.5 V of noise would change the number the program reads, forever. This is the central trade: a digital signal throws away most of the information in exchange for immunity to noise, and an analog signal keeps all of it and carries every error along."
          ],
          [
            "predict",
            {
              "q": "A digital output of 4.8 V feeds a pin whose HIGH threshold is 3.0 V. What is the noise margin for HIGH?",
              "opts": [
                "1.2 V",
                "1.8 V",
                "4.8 V"
              ],
              "ans": 1,
              "why": "Noise margin = signal level - threshold = 4.8 - 3.0 = 1.8 V."
            }
          ]
        ]
      },
      {
        "h": "Digitizing: sampling and quantizing",
        "b": [
          [
            "p",
            "An <i>n</i>-bit converter divides its range into 2<sup>n</sup> steps. One step is the <b>LSB</b> (least significant bit), <b>LSB = V<sub>ref</sub> &divide; 2<sup>n</sup></b>, and it is the smallest change the converter can report. Because the real voltage falls somewhere inside a step, the converter's answer can be wrong by up to half a step, called <b>quantization error</b>, &plusmn;&frac12; LSB."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 220\" role=\"img\" aria-label=\"a smooth voltage sampled and rounded to eight levels by a 3-bit converter\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"216\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"60,22 60,180 590,180\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"52\" y=\"174.6\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">0</text><line x1=\"60\" y1=\"161.2\" x2=\"580\" y2=\"161.2\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"155.9\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">1</text><line x1=\"60\" y1=\"142.5\" x2=\"580\" y2=\"142.5\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"137.1\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">2</text><line x1=\"60\" y1=\"123.8\" x2=\"580\" y2=\"123.8\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"118.4\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3</text><line x1=\"60\" y1=\"105.0\" x2=\"580\" y2=\"105.0\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"99.6\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">4</text><line x1=\"60\" y1=\"86.2\" x2=\"580\" y2=\"86.2\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"80.9\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">5</text><line x1=\"60\" y1=\"67.5\" x2=\"580\" y2=\"67.5\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"62.1\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">6</text><line x1=\"60\" y1=\"48.8\" x2=\"580\" y2=\"48.8\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"52\" y=\"43.4\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">7</text><line x1=\"60\" y1=\"30.0\" x2=\"580\" y2=\"30.0\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"10\" y=\"16\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">ADC code</text><text x=\"320.0\" y=\"210\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">time</text><polyline points=\"60.0,105.0 62.6,102.9 65.2,100.9 67.8,98.8 70.4,96.7 73.0,94.7 75.6,92.6 78.2,90.6 80.8,88.6 83.4,86.6 86.0,84.6 88.6,82.6 91.2,80.7 93.8,78.8 96.4,76.9 99.0,75.0 101.6,73.2 104.2,71.4 106.8,69.6 109.4,67.9 112.0,66.2 114.6,64.5 117.2,62.9 119.8,61.4 122.4,59.8 125.0,58.3 127.6,56.9 130.2,55.5 132.8,54.1 135.4,52.8 138.0,51.6 140.6,50.4 143.2,49.3 145.8,48.2 148.4,47.2 151.0,46.2 153.6,45.3 156.2,44.4 158.8,43.6 161.4,42.9 164.0,42.2 166.6,41.6 169.2,41.1 171.8,40.6 174.4,40.2 177.0,39.8 179.6,39.5 182.2,39.3 184.8,39.1 187.4,39.0 190.0,39.0 192.6,39.0 195.2,39.1 197.8,39.3 200.4,39.5 203.0,39.8 205.6,40.2 208.2,40.6 210.8,41.1 213.4,41.6 216.0,42.2 218.6,42.9 221.2,43.6 223.8,44.4 226.4,45.3 229.0,46.2 231.6,47.2 234.2,48.2 236.8,49.3 239.4,50.4 242.0,51.6 244.6,52.8 247.2,54.1 249.8,55.5 252.4,56.9 255.0,58.3 257.6,59.8 260.2,61.4 262.8,62.9 265.4,64.5 268.0,66.2 270.6,67.9 273.2,69.6 275.8,71.4 278.4,73.2 281.0,75.0 283.6,76.9 286.2,78.8 288.8,80.7 291.4,82.6 294.0,84.6 296.6,86.6 299.2,88.6 301.8,90.6 304.4,92.6 307.0,94.7 309.6,96.7 312.2,98.8 314.8,100.9 317.4,102.9 320.0,105.0 322.6,107.1 325.2,109.1 327.8,111.2 330.4,113.3 333.0,115.3 335.6,117.4 338.2,119.4 340.8,121.4 343.4,123.4 346.0,125.4 348.6,127.4 351.2,129.3 353.8,131.2 356.4,133.1 359.0,135.0 361.6,136.8 364.2,138.6 366.8,140.4 369.4,142.1 372.0,143.8 374.6,145.5 377.2,147.1 379.8,148.6 382.4,150.2 385.0,151.7 387.6,153.1 390.2,154.5 392.8,155.9 395.4,157.2 398.0,158.4 400.6,159.6 403.2,160.7 405.8,161.8 408.4,162.8 411.0,163.8 413.6,164.7 416.2,165.6 418.8,166.4 421.4,167.1 424.0,167.8 426.6,168.4 429.2,168.9 431.8,169.4 434.4,169.8 437.0,170.2 439.6,170.5 442.2,170.7 444.8,170.9 447.4,171.0 450.0,171.0 452.6,171.0 455.2,170.9 457.8,170.7 460.4,170.5 463.0,170.2 465.6,169.8 468.2,169.4 470.8,168.9 473.4,168.4 476.0,167.8 478.6,167.1 481.2,166.4 483.8,165.6 486.4,164.7 489.0,163.8 491.6,162.8 494.2,161.8 496.8,160.7 499.4,159.6 502.0,158.4 504.6,157.2 507.2,155.9 509.8,154.5 512.4,153.1 515.0,151.7 517.6,150.2 520.2,148.6 522.8,147.1 525.4,145.5 528.0,143.8 530.6,142.1 533.2,140.4 535.8,138.6 538.4,136.8 541.0,135.0 543.6,133.1 546.2,131.2 548.8,129.3 551.4,127.4 554.0,125.4 556.6,123.4 559.2,121.4 561.8,119.4 564.4,117.4 567.0,115.3 569.6,113.3 572.2,111.2 574.8,109.1 577.4,107.1 580.0,105.0\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"105.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"92.5\" cy=\"79.7\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"125.0\" cy=\"58.3\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"157.5\" cy=\"44.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"190.0\" cy=\"39.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"222.5\" cy=\"44.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"255.0\" cy=\"58.3\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"287.5\" cy=\"79.7\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"320.0\" cy=\"105.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"352.5\" cy=\"130.3\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"385.0\" cy=\"151.7\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"417.5\" cy=\"166.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"450.0\" cy=\"171.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"482.5\" cy=\"166.0\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"515.0\" cy=\"151.7\" r=\"3.5\" fill=\"#FDD877\"/><circle cx=\"547.5\" cy=\"130.3\" r=\"3.5\" fill=\"#FDD877\"/><polyline points=\"60.0,95.6 92.5,95.6 92.5,76.9 125.0,76.9 125.0,58.1 157.5,58.1 157.5,39.4 190.0,39.4 190.0,39.4 222.5,39.4 222.5,39.4 255.0,39.4 255.0,58.1 287.5,58.1 287.5,76.9 320.0,76.9 320.0,95.6 352.5,95.6 352.5,133.1 385.0,133.1 385.0,151.9 417.5,151.9 417.5,170.6 450.0,170.6 450.0,170.6 482.5,170.6 482.5,170.6 515.0,170.6 515.0,151.9 547.5,151.9 547.5,133.1 580.0,133.1\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"576\" y=\"24\" font-size=\"12\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"end\">smooth voltage (analog)</text><text x=\"576\" y=\"42\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"end\">samples, each rounded to one of 8 codes</text></svg>"
          ],
          [
            "table",
            [
              "Bits",
              "Codes",
              "LSB at 5 V",
              "Maximum error (&plusmn;&frac12; LSB)"
            ],
            [
              [
                "8",
                "256",
                "19.5 mV",
                "&plusmn;9.8 mV"
              ],
              [
                "10 (Uno)",
                "1,024",
                "4.88 mV",
                "&plusmn;2.44 mV"
              ],
              [
                "12 (Pico)",
                "4,096",
                "1.22 mV",
                "&plusmn;0.61 mV"
              ],
              [
                "16",
                "65,536",
                "76 &micro;V",
                "&plusmn;38 &micro;V"
              ]
            ]
          ],
          [
            "p",
            "Each extra bit halves the step. For an ideal converter, each bit adds about 6 dB of signal-to-noise ratio, so the best case for <i>n</i> bits is 6.02<i>n</i> + 1.76 dB (62 dB for 10 bits). Real converters do worse, which lesson 3.2 returns to."
          ],
          [
            "slider",
            {
              "label": "Converter resolution on a 5 V range",
              "min": 1,
              "max": 16,
              "step": 1,
              "val": 10,
              "unit": " bits",
              "f": "function(x){var n = Math.pow(2, x), lsb = 5 / n * 1000; return n.toLocaleString() + ' codes, one step = ' + (lsb >= 1 ? lsb.toFixed(2) + ' mV' : (lsb * 1000).toFixed(1) + ' microvolts') + ', maximum quantization error +/- ' + (lsb / 2).toFixed(lsb >= 1 ? 2 : 4) + ' mV';}"
            }
          ],
          [
            "predict",
            {
              "q": "A 12-bit ADC on a 3.3 V reference: what is the size of one step?",
              "opts": [
                "0.81 mV",
                "3.3 mV",
                "12 mV"
              ],
              "ans": 0,
              "why": "3.3 / 4096 = 0.000806 V = 0.81 mV."
            }
          ],
          [
            "predict",
            {
              "q": "A converter's maximum quantization error is +/-2.44 mV. What is its step size?",
              "opts": [
                "1.22 mV",
                "2.44 mV",
                "4.88 mV"
              ],
              "ans": 2,
              "why": "The maximum error is half a step, so one step is twice 2.44 mV = 4.88 mV (a 10-bit converter on 5 V)."
            }
          ]
        ]
      },
      {
        "h": "PWM: a digital signal that behaves like an analog one",
        "b": [
          [
            "p",
            "A microcontroller usually cannot output a true analog voltage, but it can switch a pin on and off very fast. In <b>pulse-width modulation (PWM)</b> the pin is HIGH for a fraction of each cycle, the <b>duty cycle</b>. A load that responds slowly, such as an LED seen by the eye, a motor or an RC filter, averages the pulses: <b>average voltage = duty cycle &times; supply voltage</b>."
          ],
          [
            "p",
            "<b>Worked example.</b> At 25% duty on a 5 V pin, the average is 0.25 &times; 5 = <b>1.25 V</b>. On an Uno, <code>analogWrite(pin, 64)</code> gives 64 &divide; 255 = 25.1% duty. On the Pico, <code>duty_u16(16384)</code> is 16,384 &divide; 65,535 = 25%, which averages 0.825 V from the 3.3 V pin. The default PWM frequency on an Uno is about 490 Hz on most PWM pins (about 980 Hz on pins 5 and 6). A multimeter set to DC volts shows the average, which is a handy check."
          ],
          [
            "slider",
            {
              "label": "PWM duty cycle on a 3.3 V pin",
              "min": 0,
              "max": 100,
              "step": 1,
              "val": 25,
              "unit": " %",
              "f": "function(x){return 'Average output = ' + (x / 100 * 3.3).toFixed(2) + ' V   (Pico duty_u16 value = ' + Math.round(x / 100 * 65535).toLocaleString() + ')';}"
            }
          ],
          [
            "predict",
            {
              "q": "A 5 V pin runs PWM at 60% duty. What average voltage would a slow load see?",
              "opts": [
                "1.2 V",
                "3.0 V",
                "5.0 V"
              ],
              "ans": 1,
              "why": "Average = duty x supply = 0.60 x 5 V = 3.0 V."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Classify each as analog voltage, digital level, pulse/frequency, or serial: a doorbell button, a rain gauge that tips and sends a pulse for each 0.2 mm, an air-quality sensor on an I<sup>2</sup>C bus, a microphone through an amplifier."
          ],
          [
            "hint",
            "2. A 3.3 V sensor outputs 3.1 V for HIGH to a pin with a 2.0 V HIGH threshold. Calculate the HIGH noise margin and say whether 1 V of noise would cause an error."
          ],
          [
            "hint",
            "3. A 16-bit ADC with a 3.3 V range: calculate the step size and the maximum quantization error in microvolts. Would you need such a converter to read a TMP36?"
          ],
          [
            "hint",
            "4. Calculate the duty cycle needed for an average of 2.0 V from a 5 V pin, then the Pico <code>duty_u16</code> value for the same duty on a 3.3 V pin that would give 2.0 V."
          ]
        ]
      }
    ],
    "id": "3.1",
    "lessonFile": "3-1.html",
    "codehs": "Unit 3: Signals and Sensors",
    "tags": [
      "Lesson 3.1"
    ]
  };

  D["3.2"] = {
    "title": "Sampling and the ADC",
    "deck": "An ADC measures a voltage, many times a second, and stores each measurement as a number. How it does that, what the reference voltage does, and how often you sample decide how much of the truth survives.",
    "sections": [
      {
        "h": "Inside an ADC: successive approximation",
        "b": [
          [
            "p",
            "Most microcontroller ADCs use <b>successive approximation (SAR)</b>. A SAR converter plays a number-guessing game. It guesses the middle of the range, uses an internal digital-to-analog converter to make that voltage, and asks a comparator whether the input is higher or lower. It keeps the bit if the input is higher and then guesses the next half, one bit per step. An <i>n</i>-bit conversion takes <i>n</i> comparisons."
          ],
          [
            "p",
            "Trace a tiny 4-bit converter with a 5 V reference, so each step is 5 &divide; 16 = 0.3125 V, converting an input of 3.2 V. The loop tries the largest bit first, keeping it only if the guess does not exceed the input."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "vin = 3.2",
                "code = 0",
                "for bit in [8, 4, 2, 1]:",
                "    trial = code + bit",
                "    if trial * 5 / 16 <= vin:",
                "        code = trial",
                "print(code, code * 5 / 16)"
              ],
              "steps": [
                [
                  0,
                  {
                    "vin": "3.2"
                  },
                  "",
                  "The input voltage is 3.2 V."
                ],
                [
                  1,
                  {
                    "vin": "3.2",
                    "code": "0"
                  },
                  "",
                  "Start with no bits set."
                ],
                [
                  2,
                  {
                    "vin": "3.2",
                    "code": "0",
                    "bit": "8"
                  },
                  "",
                  "Try the biggest bit first: 8."
                ],
                [
                  3,
                  {
                    "vin": "3.2",
                    "code": "0",
                    "bit": "8",
                    "trial": "8"
                  },
                  "",
                  "Guess code 8, which is voltage 8 x 0.3125 = 2.5 V."
                ],
                [
                  4,
                  {
                    "vin": "3.2",
                    "code": "0",
                    "bit": "8",
                    "trial": "8"
                  },
                  "",
                  "2.5 V is not above 3.2 V, so the guess is allowed."
                ],
                [
                  5,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "8",
                    "trial": "8"
                  },
                  "",
                  "Keep it: code = 8."
                ],
                [
                  2,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "4"
                  },
                  "",
                  "Next bit: 4."
                ],
                [
                  3,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "4",
                    "trial": "12"
                  },
                  "",
                  "Guess code 12, which is 12 x 0.3125 = 3.75 V."
                ],
                [
                  4,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "4",
                    "trial": "12"
                  },
                  "",
                  "3.75 V is above 3.2 V, so this guess is too big and is rejected. The code stays 8."
                ],
                [
                  2,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "2"
                  },
                  "",
                  "Next bit: 2."
                ],
                [
                  3,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "2",
                    "trial": "10"
                  },
                  "",
                  "Guess code 10, which is 3.125 V."
                ],
                [
                  4,
                  {
                    "vin": "3.2",
                    "code": "8",
                    "bit": "2",
                    "trial": "10"
                  },
                  "",
                  "3.125 V is not above 3.2 V, so it is allowed."
                ],
                [
                  5,
                  {
                    "vin": "3.2",
                    "code": "10",
                    "bit": "2",
                    "trial": "10"
                  },
                  "",
                  "Keep it: code = 10."
                ],
                [
                  2,
                  {
                    "vin": "3.2",
                    "code": "10",
                    "bit": "1"
                  },
                  "",
                  "Last bit: 1."
                ],
                [
                  3,
                  {
                    "vin": "3.2",
                    "code": "10",
                    "bit": "1",
                    "trial": "11"
                  },
                  "",
                  "Guess code 11, which is 3.4375 V."
                ],
                [
                  4,
                  {
                    "vin": "3.2",
                    "code": "10",
                    "bit": "1",
                    "trial": "11"
                  },
                  "",
                  "3.4375 V is above 3.2 V, so it is rejected."
                ],
                [
                  6,
                  {
                    "vin": "3.2",
                    "code": "10",
                    "bit": "1",
                    "trial": "11"
                  },
                  "10 3.125",
                  "The result is code 10, which represents 3.125 V. The true input was 3.2 V, so the error is 0.075 V, smaller than one 0.3125 V step."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Conversion time.</b> The ATmega328P on an Uno runs its ADC from a 125 kHz clock and needs 13 cycles per conversion: 13 &divide; 125,000 = <b>104 &micro;s</b>, so the maximum is about <b>9,600 samples per second</b>. The RP2040's ADC is much faster, rated at 500,000 samples per second."
          ],
          [
            "predict",
            {
              "q": "How many comparisons does a 12-bit SAR converter need for one result?",
              "opts": [
                "12",
                "144",
                "4,096"
              ],
              "ans": 0,
              "why": "A SAR converter decides one bit per comparison, so a 12-bit result takes 12 comparisons."
            }
          ]
        ]
      },
      {
        "h": "The reference voltage sets what you can see",
        "b": [
          [
            "p",
            "Every ADC reading is a fraction of a <b>reference voltage</b>. The step size is V<sub>ref</sub> &divide; 2<sup>n</sup>, so lowering the reference makes the steps smaller, if the signal still fits. This is one of the cheapest ways to gain resolution."
          ],
          [
            "p",
            "<b>Worked example: a TMP36 on an Uno.</b> The sensor gives 10 mV per &deg;C. With the default 5 V reference, one step is 4.88 mV, so the smallest visible change is 4.88 &divide; 10 = <b>0.49 &deg;C</b>. The Uno also has a built-in 1.1 V reference (<code>analogReference(INTERNAL)</code>). Now one step is 1.1 &divide; 1,024 = 1.07 mV, or <b>0.11 &deg;C</b>, four and a half times finer. The cost is range: the TMP36 outputs 1.1 V at (1.1 &minus; 0.5) &divide; 0.01 = 60 &deg;C, so above that the reading clips at 1,023. For a room sensor that is a good trade, but for an engine bay it is not."
          ],
          [
            "table",
            [
              "Converter",
              "Bits",
              "Reference",
              "Speed",
              "Note"
            ],
            [
              [
                "Uno (ATmega328P)",
                "10",
                "5 V, or 1.1 V internal",
                "about 9,600 per second",
                "Simple and forgiving"
              ],
              [
                "Pico (RP2040)",
                "12",
                "3.3 V",
                "up to 500,000 per second",
                "About 9 useful bits: the datasheet quotes an effective resolution of about 8.7 bits"
              ],
              [
                "External ADS1115",
                "16",
                "programmable gain",
                "up to 860 per second",
                "Reads small signals precisely over I<sup>2</sup>C"
              ]
            ]
          ],
          [
            "p",
            "The Pico row holds a lesson: the bit count on the label is the <i>ideal</i>. Real converters have noise and non-linearity, so the <b>effective number of bits (ENOB)</b> is lower. A 12-bit converter that really delivers 9 bits gives errors eight times larger than its step size suggests. When accuracy matters, an external 16-bit converter can be worth its cost."
          ],
          [
            "predict",
            {
              "q": "A TMP36 is read with the Uno's 1.1 V reference. What is the smallest temperature change one ADC step represents?",
              "opts": [
                "0.11 degrees C",
                "0.49 degrees C",
                "1.1 degrees C"
              ],
              "ans": 0,
              "why": "1.1 V / 1,024 = 1.07 mV per step, and the sensor gives 10 mV per degree, so one step is 0.107 degrees C."
            }
          ]
        ]
      },
      {
        "h": "Sampling: how often is often enough?",
        "b": [
          [
            "p",
            "A converter also decides <i>when</i> it looks. Between two samples the signal is invisible. The <b>Nyquist sampling theorem</b> says that to recover a signal you must sample at more than <b>twice its highest frequency</b>: <b>f<sub>s</sub> &gt; 2 &times; f<sub>max</sub></b>. A 1,000 Hz tone needs more than 2,000 samples per second."
          ],
          [
            "p",
            "Sample too slowly and something worse than loss of detail happens. The signal appears as a <b>false, slower signal</b>, called an <b>alias</b>. The apparent frequency is f<sub>alias</sub> = |f &minus; k &times; f<sub>s</sub>|, where k is the whole number that makes the result smallest. <b>Worked examples.</b> A 900 Hz signal sampled at 1,000 Hz appears at |900 &minus; 1,000| = <b>100 Hz</b>. The 60 Hz hum from power wiring, sampled at 50 Hz, appears at |60 &minus; 50| = <b>10 Hz</b>, a slow drift that looks like a real change in your sensor."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 210\" role=\"img\" aria-label=\"samples of a fast wave fall on a slow wave of a different frequency\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"206\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"100\" x2=\"600\" y2=\"100\" stroke=\"#3A4658\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><polyline points=\"40.0,100.0 40.9,93.4 41.9,86.9 42.8,80.5 43.7,74.2 44.7,68.2 45.6,62.5 46.5,57.1 47.5,52.1 48.4,47.5 49.3,43.4 50.3,39.7 51.2,36.7 52.1,34.1 53.1,32.2 54.0,30.9 54.9,30.1 55.9,30.0 56.8,30.6 57.7,31.7 58.7,33.4 59.6,35.8 60.5,38.7 61.5,42.1 62.4,46.1 63.3,50.5 64.3,55.4 65.2,60.7 66.1,66.3 67.1,72.2 68.0,78.4 68.9,84.7 69.9,91.2 70.8,97.8 71.7,104.4 72.7,111.0 73.6,117.4 74.5,123.7 75.5,129.8 76.4,135.6 77.3,141.1 78.3,146.3 79.2,151.0 80.1,155.3 81.1,159.1 82.0,162.4 82.9,165.1 83.9,167.2 84.8,168.8 85.7,169.7 86.7,170.0 87.6,169.7 88.5,168.8 89.5,167.2 90.4,165.1 91.3,162.4 92.3,159.1 93.2,155.3 94.1,151.0 95.1,146.3 96.0,141.1 96.9,135.6 97.9,129.8 98.8,123.7 99.7,117.4 100.7,111.0 101.6,104.4 102.5,97.8 103.5,91.2 104.4,84.7 105.3,78.4 106.3,72.2 107.2,66.3 108.1,60.7 109.1,55.4 110.0,50.5 110.9,46.1 111.9,42.1 112.8,38.7 113.7,35.8 114.7,33.4 115.6,31.7 116.5,30.6 117.5,30.0 118.4,30.1 119.3,30.9 120.3,32.2 121.2,34.1 122.1,36.7 123.1,39.7 124.0,43.4 124.9,47.5 125.9,52.1 126.8,57.1 127.7,62.5 128.7,68.2 129.6,74.2 130.5,80.5 131.5,86.9 132.4,93.4 133.3,100.0 134.3,106.6 135.2,113.1 136.1,119.5 137.1,125.8 138.0,131.8 138.9,137.5 139.9,142.9 140.8,147.9 141.7,152.5 142.7,156.6 143.6,160.3 144.5,163.3 145.5,165.9 146.4,167.8 147.3,169.1 148.3,169.9 149.2,170.0 150.1,169.4 151.1,168.3 152.0,166.6 152.9,164.2 153.9,161.3 154.8,157.9 155.7,153.9 156.7,149.5 157.6,144.6 158.5,139.3 159.5,133.7 160.4,127.8 161.3,121.6 162.3,115.3 163.2,108.8 164.1,102.2 165.1,95.6 166.0,89.0 166.9,82.6 167.9,76.3 168.8,70.2 169.7,64.4 170.7,58.9 171.6,53.7 172.5,49.0 173.5,44.7 174.4,40.9 175.3,37.6 176.3,34.9 177.2,32.8 178.1,31.2 179.1,30.3 180.0,30.0 180.9,30.3 181.9,31.2 182.8,32.8 183.7,34.9 184.7,37.6 185.6,40.9 186.5,44.7 187.5,49.0 188.4,53.7 189.3,58.9 190.3,64.4 191.2,70.2 192.1,76.3 193.1,82.6 194.0,89.0 194.9,95.6 195.9,102.2 196.8,108.8 197.7,115.3 198.7,121.6 199.6,127.8 200.5,133.7 201.5,139.3 202.4,144.6 203.3,149.5 204.3,153.9 205.2,157.9 206.1,161.3 207.1,164.2 208.0,166.6 208.9,168.3 209.9,169.4 210.8,170.0 211.7,169.9 212.7,169.1 213.6,167.8 214.5,165.9 215.5,163.3 216.4,160.3 217.3,156.6 218.3,152.5 219.2,147.9 220.1,142.9 221.1,137.5 222.0,131.8 222.9,125.8 223.9,119.5 224.8,113.1 225.7,106.6 226.7,100.0 227.6,93.4 228.5,86.9 229.5,80.5 230.4,74.2 231.3,68.2 232.3,62.5 233.2,57.1 234.1,52.1 235.1,47.5 236.0,43.4 236.9,39.7 237.9,36.7 238.8,34.1 239.7,32.2 240.7,30.9 241.6,30.1 242.5,30.0 243.5,30.6 244.4,31.7 245.3,33.4 246.3,35.8 247.2,38.7 248.1,42.1 249.1,46.1 250.0,50.5 250.9,55.4 251.9,60.7 252.8,66.3 253.7,72.2 254.7,78.4 255.6,84.7 256.5,91.2 257.5,97.8 258.4,104.4 259.3,111.0 260.3,117.4 261.2,123.7 262.1,129.8 263.1,135.6 264.0,141.1 264.9,146.3 265.9,151.0 266.8,155.3 267.7,159.1 268.7,162.4 269.6,165.1 270.5,167.2 271.5,168.8 272.4,169.7 273.3,170.0 274.3,169.7 275.2,168.8 276.1,167.2 277.1,165.1 278.0,162.4 278.9,159.1 279.9,155.3 280.8,151.0 281.7,146.3 282.7,141.1 283.6,135.6 284.5,129.8 285.5,123.7 286.4,117.4 287.3,111.0 288.3,104.4 289.2,97.8 290.1,91.2 291.1,84.7 292.0,78.4 292.9,72.2 293.9,66.3 294.8,60.7 295.7,55.4 296.7,50.5 297.6,46.1 298.5,42.1 299.5,38.7 300.4,35.8 301.3,33.4 302.3,31.7 303.2,30.6 304.1,30.0 305.1,30.1 306.0,30.9 306.9,32.2 307.9,34.1 308.8,36.7 309.7,39.7 310.7,43.4 311.6,47.5 312.5,52.1 313.5,57.1 314.4,62.5 315.3,68.2 316.3,74.2 317.2,80.5 318.1,86.9 319.1,93.4 320.0,100.0 320.9,106.6 321.9,113.1 322.8,119.5 323.7,125.8 324.7,131.8 325.6,137.5 326.5,142.9 327.5,147.9 328.4,152.5 329.3,156.6 330.3,160.3 331.2,163.3 332.1,165.9 333.1,167.8 334.0,169.1 334.9,169.9 335.9,170.0 336.8,169.4 337.7,168.3 338.7,166.6 339.6,164.2 340.5,161.3 341.5,157.9 342.4,153.9 343.3,149.5 344.3,144.6 345.2,139.3 346.1,133.7 347.1,127.8 348.0,121.6 348.9,115.3 349.9,108.8 350.8,102.2 351.7,95.6 352.7,89.0 353.6,82.6 354.5,76.3 355.5,70.2 356.4,64.4 357.3,58.9 358.3,53.7 359.2,49.0 360.1,44.7 361.1,40.9 362.0,37.6 362.9,34.9 363.9,32.8 364.8,31.2 365.7,30.3 366.7,30.0 367.6,30.3 368.5,31.2 369.5,32.8 370.4,34.9 371.3,37.6 372.3,40.9 373.2,44.7 374.1,49.0 375.1,53.7 376.0,58.9 376.9,64.4 377.9,70.2 378.8,76.3 379.7,82.6 380.7,89.0 381.6,95.6 382.5,102.2 383.5,108.8 384.4,115.3 385.3,121.6 386.3,127.8 387.2,133.7 388.1,139.3 389.1,144.6 390.0,149.5 390.9,153.9 391.9,157.9 392.8,161.3 393.7,164.2 394.7,166.6 395.6,168.3 396.5,169.4 397.5,170.0 398.4,169.9 399.3,169.1 400.3,167.8 401.2,165.9 402.1,163.3 403.1,160.3 404.0,156.6 404.9,152.5 405.9,147.9 406.8,142.9 407.7,137.5 408.7,131.8 409.6,125.8 410.5,119.5 411.5,113.1 412.4,106.6 413.3,100.0 414.3,93.4 415.2,86.9 416.1,80.5 417.1,74.2 418.0,68.2 418.9,62.5 419.9,57.1 420.8,52.1 421.7,47.5 422.7,43.4 423.6,39.7 424.5,36.7 425.5,34.1 426.4,32.2 427.3,30.9 428.3,30.1 429.2,30.0 430.1,30.6 431.1,31.7 432.0,33.4 432.9,35.8 433.9,38.7 434.8,42.1 435.7,46.1 436.7,50.5 437.6,55.4 438.5,60.7 439.5,66.3 440.4,72.2 441.3,78.4 442.3,84.7 443.2,91.2 444.1,97.8 445.1,104.4 446.0,111.0 446.9,117.4 447.9,123.7 448.8,129.8 449.7,135.6 450.7,141.1 451.6,146.3 452.5,151.0 453.5,155.3 454.4,159.1 455.3,162.4 456.3,165.1 457.2,167.2 458.1,168.8 459.1,169.7 460.0,170.0 460.9,169.7 461.9,168.8 462.8,167.2 463.7,165.1 464.7,162.4 465.6,159.1 466.5,155.3 467.5,151.0 468.4,146.3 469.3,141.1 470.3,135.6 471.2,129.8 472.1,123.7 473.1,117.4 474.0,111.0 474.9,104.4 475.9,97.8 476.8,91.2 477.7,84.7 478.7,78.4 479.6,72.2 480.5,66.3 481.5,60.7 482.4,55.4 483.3,50.5 484.3,46.1 485.2,42.1 486.1,38.7 487.1,35.8 488.0,33.4 488.9,31.7 489.9,30.6 490.8,30.0 491.7,30.1 492.7,30.9 493.6,32.2 494.5,34.1 495.5,36.7 496.4,39.7 497.3,43.4 498.3,47.5 499.2,52.1 500.1,57.1 501.1,62.5 502.0,68.2 502.9,74.2 503.9,80.5 504.8,86.9 505.7,93.4 506.7,100.0 507.6,106.6 508.5,113.1 509.5,119.5 510.4,125.8 511.3,131.8 512.3,137.5 513.2,142.9 514.1,147.9 515.1,152.5 516.0,156.6 516.9,160.3 517.9,163.3 518.8,165.9 519.7,167.8 520.7,169.1 521.6,169.9 522.5,170.0 523.5,169.4 524.4,168.3 525.3,166.6 526.3,164.2 527.2,161.3 528.1,157.9 529.1,153.9 530.0,149.5 530.9,144.6 531.9,139.3 532.8,133.7 533.7,127.8 534.7,121.6 535.6,115.3 536.5,108.8 537.5,102.2 538.4,95.6 539.3,89.0 540.3,82.6 541.2,76.3 542.1,70.2 543.1,64.4 544.0,58.9 544.9,53.7 545.9,49.0 546.8,44.7 547.7,40.9 548.7,37.6 549.6,34.9 550.5,32.8 551.5,31.2 552.4,30.3 553.3,30.0 554.3,30.3 555.2,31.2 556.1,32.8 557.1,34.9 558.0,37.6 558.9,40.9 559.9,44.7 560.8,49.0 561.7,53.7 562.7,58.9 563.6,64.4 564.5,70.2 565.5,76.3 566.4,82.6 567.3,89.0 568.3,95.6 569.2,102.2 570.1,108.8 571.1,115.3 572.0,121.6 572.9,127.8 573.9,133.7 574.8,139.3 575.7,144.6 576.7,149.5 577.6,153.9 578.5,157.9 579.5,161.3 580.4,164.2 581.3,166.6 582.3,168.3 583.2,169.4 584.1,170.0 585.1,169.9 586.0,169.1 586.9,167.8 587.9,165.9 588.8,163.3 589.7,160.3 590.7,156.6 591.6,152.5 592.5,147.9 593.5,142.9 594.4,137.5 595.3,131.8 596.3,125.8 597.2,119.5 598.1,113.1 599.1,106.6 600.0,100.0\" fill=\"none\" stroke=\"#4B7F86\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"40.0,100.0 40.9,100.7 41.9,101.5 42.8,102.2 43.7,102.9 44.7,103.7 45.6,104.4 46.5,105.1 47.5,105.9 48.4,106.6 49.3,107.3 50.3,108.0 51.2,108.8 52.1,109.5 53.1,110.2 54.0,111.0 54.9,111.7 55.9,112.4 56.8,113.1 57.7,113.8 58.7,114.6 59.6,115.3 60.5,116.0 61.5,116.7 62.4,117.4 63.3,118.1 64.3,118.8 65.2,119.5 66.1,120.2 67.1,120.9 68.0,121.6 68.9,122.3 69.9,123.0 70.8,123.7 71.7,124.4 72.7,125.1 73.6,125.8 74.5,126.4 75.5,127.1 76.4,127.8 77.3,128.5 78.3,129.1 79.2,129.8 80.1,130.5 81.1,131.1 82.0,131.8 82.9,132.4 83.9,133.1 84.8,133.7 85.7,134.4 86.7,135.0 87.6,135.6 88.5,136.3 89.5,136.9 90.4,137.5 91.3,138.1 92.3,138.7 93.2,139.3 94.1,139.9 95.1,140.5 96.0,141.1 96.9,141.7 97.9,142.3 98.8,142.9 99.7,143.5 100.7,144.1 101.6,144.6 102.5,145.2 103.5,145.7 104.4,146.3 105.3,146.8 106.3,147.4 107.2,147.9 108.1,148.5 109.1,149.0 110.0,149.5 110.9,150.0 111.9,150.5 112.8,151.0 113.7,151.5 114.7,152.0 115.6,152.5 116.5,153.0 117.5,153.5 118.4,153.9 119.3,154.4 120.3,154.9 121.2,155.3 122.1,155.8 123.1,156.2 124.0,156.6 124.9,157.1 125.9,157.5 126.8,157.9 127.7,158.3 128.7,158.7 129.6,159.1 130.5,159.5 131.5,159.9 132.4,160.3 133.3,160.6 134.3,161.0 135.2,161.3 136.1,161.7 137.1,162.0 138.0,162.4 138.9,162.7 139.9,163.0 140.8,163.3 141.7,163.6 142.7,163.9 143.6,164.2 144.5,164.5 145.5,164.8 146.4,165.1 147.3,165.4 148.3,165.6 149.2,165.9 150.1,166.1 151.1,166.3 152.0,166.6 152.9,166.8 153.9,167.0 154.8,167.2 155.7,167.4 156.7,167.6 157.6,167.8 158.5,168.0 159.5,168.2 160.4,168.3 161.3,168.5 162.3,168.6 163.2,168.8 164.1,168.9 165.1,169.0 166.0,169.1 166.9,169.2 167.9,169.4 168.8,169.4 169.7,169.5 170.7,169.6 171.6,169.7 172.5,169.8 173.5,169.8 174.4,169.9 175.3,169.9 176.3,169.9 177.2,170.0 178.1,170.0 179.1,170.0 180.0,170.0 180.9,170.0 181.9,170.0 182.8,170.0 183.7,169.9 184.7,169.9 185.6,169.9 186.5,169.8 187.5,169.8 188.4,169.7 189.3,169.6 190.3,169.5 191.2,169.4 192.1,169.4 193.1,169.2 194.0,169.1 194.9,169.0 195.9,168.9 196.8,168.8 197.7,168.6 198.7,168.5 199.6,168.3 200.5,168.2 201.5,168.0 202.4,167.8 203.3,167.6 204.3,167.4 205.2,167.2 206.1,167.0 207.1,166.8 208.0,166.6 208.9,166.3 209.9,166.1 210.8,165.9 211.7,165.6 212.7,165.4 213.6,165.1 214.5,164.8 215.5,164.5 216.4,164.2 217.3,163.9 218.3,163.6 219.2,163.3 220.1,163.0 221.1,162.7 222.0,162.4 222.9,162.0 223.9,161.7 224.8,161.3 225.7,161.0 226.7,160.6 227.6,160.3 228.5,159.9 229.5,159.5 230.4,159.1 231.3,158.7 232.3,158.3 233.2,157.9 234.1,157.5 235.1,157.1 236.0,156.6 236.9,156.2 237.9,155.8 238.8,155.3 239.7,154.9 240.7,154.4 241.6,153.9 242.5,153.5 243.5,153.0 244.4,152.5 245.3,152.0 246.3,151.5 247.2,151.0 248.1,150.5 249.1,150.0 250.0,149.5 250.9,149.0 251.9,148.5 252.8,147.9 253.7,147.4 254.7,146.8 255.6,146.3 256.5,145.7 257.5,145.2 258.4,144.6 259.3,144.1 260.3,143.5 261.2,142.9 262.1,142.3 263.1,141.7 264.0,141.1 264.9,140.5 265.9,139.9 266.8,139.3 267.7,138.7 268.7,138.1 269.6,137.5 270.5,136.9 271.5,136.3 272.4,135.6 273.3,135.0 274.3,134.4 275.2,133.7 276.1,133.1 277.1,132.4 278.0,131.8 278.9,131.1 279.9,130.5 280.8,129.8 281.7,129.1 282.7,128.5 283.6,127.8 284.5,127.1 285.5,126.4 286.4,125.8 287.3,125.1 288.3,124.4 289.2,123.7 290.1,123.0 291.1,122.3 292.0,121.6 292.9,120.9 293.9,120.2 294.8,119.5 295.7,118.8 296.7,118.1 297.6,117.4 298.5,116.7 299.5,116.0 300.4,115.3 301.3,114.6 302.3,113.8 303.2,113.1 304.1,112.4 305.1,111.7 306.0,111.0 306.9,110.2 307.9,109.5 308.8,108.8 309.7,108.0 310.7,107.3 311.6,106.6 312.5,105.9 313.5,105.1 314.4,104.4 315.3,103.7 316.3,102.9 317.2,102.2 318.1,101.5 319.1,100.7 320.0,100.0 320.9,99.3 321.9,98.5 322.8,97.8 323.7,97.1 324.7,96.3 325.6,95.6 326.5,94.9 327.5,94.1 328.4,93.4 329.3,92.7 330.3,92.0 331.2,91.2 332.1,90.5 333.1,89.8 334.0,89.0 334.9,88.3 335.9,87.6 336.8,86.9 337.7,86.2 338.7,85.4 339.6,84.7 340.5,84.0 341.5,83.3 342.4,82.6 343.3,81.9 344.3,81.2 345.2,80.5 346.1,79.8 347.1,79.1 348.0,78.4 348.9,77.7 349.9,77.0 350.8,76.3 351.7,75.6 352.7,74.9 353.6,74.2 354.5,73.6 355.5,72.9 356.4,72.2 357.3,71.5 358.3,70.9 359.2,70.2 360.1,69.5 361.1,68.9 362.0,68.2 362.9,67.6 363.9,66.9 364.8,66.3 365.7,65.6 366.7,65.0 367.6,64.4 368.5,63.7 369.5,63.1 370.4,62.5 371.3,61.9 372.3,61.3 373.2,60.7 374.1,60.1 375.1,59.5 376.0,58.9 376.9,58.3 377.9,57.7 378.8,57.1 379.7,56.5 380.7,55.9 381.6,55.4 382.5,54.8 383.5,54.3 384.4,53.7 385.3,53.2 386.3,52.6 387.2,52.1 388.1,51.5 389.1,51.0 390.0,50.5 390.9,50.0 391.9,49.5 392.8,49.0 393.7,48.5 394.7,48.0 395.6,47.5 396.5,47.0 397.5,46.5 398.4,46.1 399.3,45.6 400.3,45.1 401.2,44.7 402.1,44.2 403.1,43.8 404.0,43.4 404.9,42.9 405.9,42.5 406.8,42.1 407.7,41.7 408.7,41.3 409.6,40.9 410.5,40.5 411.5,40.1 412.4,39.7 413.3,39.4 414.3,39.0 415.2,38.7 416.1,38.3 417.1,38.0 418.0,37.6 418.9,37.3 419.9,37.0 420.8,36.7 421.7,36.4 422.7,36.1 423.6,35.8 424.5,35.5 425.5,35.2 426.4,34.9 427.3,34.6 428.3,34.4 429.2,34.1 430.1,33.9 431.1,33.7 432.0,33.4 432.9,33.2 433.9,33.0 434.8,32.8 435.7,32.6 436.7,32.4 437.6,32.2 438.5,32.0 439.5,31.8 440.4,31.7 441.3,31.5 442.3,31.4 443.2,31.2 444.1,31.1 445.1,31.0 446.0,30.9 446.9,30.8 447.9,30.6 448.8,30.6 449.7,30.5 450.7,30.4 451.6,30.3 452.5,30.2 453.5,30.2 454.4,30.1 455.3,30.1 456.3,30.1 457.2,30.0 458.1,30.0 459.1,30.0 460.0,30.0 460.9,30.0 461.9,30.0 462.8,30.0 463.7,30.1 464.7,30.1 465.6,30.1 466.5,30.2 467.5,30.2 468.4,30.3 469.3,30.4 470.3,30.5 471.2,30.6 472.1,30.6 473.1,30.8 474.0,30.9 474.9,31.0 475.9,31.1 476.8,31.2 477.7,31.4 478.7,31.5 479.6,31.7 480.5,31.8 481.5,32.0 482.4,32.2 483.3,32.4 484.3,32.6 485.2,32.8 486.1,33.0 487.1,33.2 488.0,33.4 488.9,33.7 489.9,33.9 490.8,34.1 491.7,34.4 492.7,34.6 493.6,34.9 494.5,35.2 495.5,35.5 496.4,35.8 497.3,36.1 498.3,36.4 499.2,36.7 500.1,37.0 501.1,37.3 502.0,37.6 502.9,38.0 503.9,38.3 504.8,38.7 505.7,39.0 506.7,39.4 507.6,39.7 508.5,40.1 509.5,40.5 510.4,40.9 511.3,41.3 512.3,41.7 513.2,42.1 514.1,42.5 515.1,42.9 516.0,43.4 516.9,43.8 517.9,44.2 518.8,44.7 519.7,45.1 520.7,45.6 521.6,46.1 522.5,46.5 523.5,47.0 524.4,47.5 525.3,48.0 526.3,48.5 527.2,49.0 528.1,49.5 529.1,50.0 530.0,50.5 530.9,51.0 531.9,51.5 532.8,52.1 533.7,52.6 534.7,53.2 535.6,53.7 536.5,54.3 537.5,54.8 538.4,55.4 539.3,55.9 540.3,56.5 541.2,57.1 542.1,57.7 543.1,58.3 544.0,58.9 544.9,59.5 545.9,60.1 546.8,60.7 547.7,61.3 548.7,61.9 549.6,62.5 550.5,63.1 551.5,63.7 552.4,64.4 553.3,65.0 554.3,65.6 555.2,66.3 556.1,66.9 557.1,67.6 558.0,68.2 558.9,68.9 559.9,69.5 560.8,70.2 561.7,70.9 562.7,71.5 563.6,72.2 564.5,72.9 565.5,73.6 566.4,74.2 567.3,74.9 568.3,75.6 569.2,76.3 570.1,77.0 571.1,77.7 572.0,78.4 572.9,79.1 573.9,79.8 574.8,80.5 575.7,81.2 576.7,81.9 577.6,82.6 578.5,83.3 579.5,84.0 580.4,84.7 581.3,85.4 582.3,86.2 583.2,86.9 584.1,87.6 585.1,88.3 586.0,89.0 586.9,89.8 587.9,90.5 588.8,91.2 589.7,92.0 590.7,92.7 591.6,93.4 592.5,94.1 593.5,94.9 594.4,95.6 595.3,96.3 596.3,97.1 597.2,97.8 598.1,98.5 599.1,99.3 600.0,100.0\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"100.0\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"96.0\" cy=\"141.1\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"152.0\" cy=\"166.6\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"208.0\" cy=\"166.6\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"264.0\" cy=\"141.1\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"320.0\" cy=\"100.0\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"376.0\" cy=\"58.9\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"432.0\" cy=\"33.4\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"488.0\" cy=\"33.4\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"544.0\" cy=\"58.9\" r=\"4.5\" fill=\"#EAEFF6\"/><circle cx=\"600.0\" cy=\"100.0\" r=\"4.5\" fill=\"#EAEFF6\"/><text x=\"40\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#7DD3DC\" text-anchor=\"start\">real signal: 900 Hz (thin line)</text><text x=\"600\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"end\">sampled at 1,000 Hz (white dots)</text><text x=\"320.0\" y=\"196\" font-size=\"12.5\" font-weight=\"400\" fill=\"#FDD877\" text-anchor=\"middle\">the dots fit a slow 100 Hz wave (amber): a false signal</text></svg>"
          ],
          [
            "slider",
            {
              "label": "True signal frequency, sampled at 1,000 Hz",
              "min": 10,
              "max": 1900,
              "step": 10,
              "val": 900,
              "unit": " Hz",
              "f": "function(x){var a = Math.abs(x - 1000 * Math.round(x / 1000)); if (x < 500) return 'Seen correctly: ' + x + ' Hz is below the 500 Hz Nyquist limit.'; if (x === 500) return 'Exactly at the Nyquist limit: not reliably captured.'; return 'ALIASED: this ' + x + ' Hz signal appears as ' + a + ' Hz.';}"
            }
          ],
          [
            "p",
            "The fix is to filter <i>before</i> sampling. An <b>anti-aliasing filter</b> is a simple RC low-pass filter that removes frequencies above half the sample rate. Its cutoff is <b>f<sub>c</sub> = 1 &divide; (2&pi;RC)</b>. With R = 1 k&Omega; and C = 0.1 &micro;F, f<sub>c</sub> = 1 &divide; (2&pi; &times; 1,000 &times; 0.0000001) = <b>1,592 Hz</b>. Once a signal has been sampled, aliasing cannot be undone, so the filter has to come first."
          ],
          [
            "predict",
            {
              "q": "A signal at 1,300 Hz is sampled at 1,000 Hz. At what frequency does it appear?",
              "opts": [
                "300 Hz",
                "700 Hz",
                "1,300 Hz"
              ],
              "ans": 0,
              "why": "|1300 - 1000| = 300 Hz."
            }
          ],
          [
            "predict",
            {
              "q": "What is the minimum sample rate to capture a 440 Hz musical note?",
              "opts": [
                "220 samples per second",
                "More than 880 samples per second",
                "440 samples per second exactly"
              ],
              "ans": 1,
              "why": "Nyquist: sample at more than twice the highest frequency, so more than 880 per second."
            }
          ]
        ]
      },
      {
        "h": "The time budget in a real program",
        "b": [
          [
            "p",
            "Your sample rate is set by your loop, not by the converter. A MicroPython loop reading the Pico's ADC takes far longer per sample than the 2 &micro;s the hardware needs, because every line of Python takes microseconds. To sample at an exact rate, time the loop yourself:"
          ],
          [
            "code",
            "py",
            "from machine import ADC\nfrom time import ticks_us, ticks_diff, sleep_us\n\nadc = ADC(26)\nperiod = 1000          # microseconds: 1,000 samples per second\nnext_t = ticks_us()\nwhile True:\n    reading = adc.read_u16()\n    # ... store or process the reading ...\n    next_t += period\n    sleep_us(max(0, ticks_diff(next_t, ticks_us())))"
          ],
          [
            "p",
            "Computing the next deadline from the previous one, instead of sleeping a fixed time after each reading, stops small delays from piling up. The rate is then steady, which matters because aliasing and filtering both assume it. In Unit 4 you will write this loop, and in Unit 5 you will use a hardware timer to do it with less jitter."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Convert a 3.3 V input with a 12-bit ADC and a 3.3 V reference. What code do you expect for 1.65 V, and what is the largest quantization error?"
          ],
          [
            "hint",
            "2. Trace the 4-bit converter by hand for an input of 1.0 V. Show each trial and the final code."
          ],
          [
            "hint",
            "3. A vibration sensor shakes at 120 Hz. State the lowest legal sample rate, then give the apparent frequency if you sample at 100 Hz."
          ],
          [
            "hint",
            "4. Design an RC low-pass filter for a 2,000 Hz sample rate, with a cutoff near 800 Hz. Choose standard values and show the calculation."
          ]
        ]
      }
    ],
    "id": "3.2",
    "lessonFile": "3-2.html",
    "codehs": "Unit 3: Signals and Sensors",
    "tags": [
      "Lesson 3.2"
    ]
  };

  D["3.3"] = {
    "title": "Light and Distance Sensors",
    "deck": "Light sensors and distance sensors sit in phones, parking garages and robot vacuums. Each converts a physical quantity into something a pin can read, and each has conditions under which it quietly lies.",
    "sections": [
      {
        "h": "Light: the photoresistor and its divider",
        "b": [
          [
            "p",
            "A <b>photoresistor</b> (LDR, light-dependent resistor) changes resistance with light: roughly from a megohm in darkness to a few kilohms in bright light. Following lesson 2.5, you place it in a voltage divider so the ADC sees a voltage. With the LDR on the ground side (R2) and a fixed resistor above it, <b>more light means a lower voltage</b>."
          ],
          [
            "p",
            "<b>Choosing the fixed resistor.</b> Suppose the LDR is 1 k&Omega; in bright light and 100 k&Omega; in the dark. To get the widest swing, pick the fixed resistor near the geometric mean of the extremes: &radic;(1,000 &times; 100,000) = <b>10 k&Omega;</b>. On 5 V the output is then 5 &times; 100 &divide; 110 = <b>4.55 V</b> in the dark and 5 &times; 1 &divide; 11 = <b>0.45 V</b> in bright light, a swing of 4.1 V that uses most of the ADC range. By contrast, a 100 &Omega; fixed resistor would give 5 &times; 100,000 &divide; 100,100 = 4.995 V in the dark and 5 &times; 1,000 &divide; 1,100 = 4.545 V in bright light, a swing of only 0.45 V, about one ninth as useful."
          ],
          [
            "p",
            "The LDR is slow, taking tens of milliseconds to respond, and its resistance is not linear in lux. A <b>photodiode</b> or <b>phototransistor</b> responds in microseconds and is better for fast signals such as remote controls. Typical light levels span a huge range, which is why sensors respond on a logarithmic scale:"
          ],
          [
            "table",
            [
              "Situation",
              "Illuminance (approximate)"
            ],
            [
              [
                "Moonlit night",
                "0.1 to 1 lux"
              ],
              [
                "Dim indoor room",
                "50 to 100 lux"
              ],
              [
                "Office lighting",
                "300 to 500 lux"
              ],
              [
                "Overcast day outdoors",
                "1,000 to 10,000 lux"
              ],
              [
                "Direct sunlight",
                "up to about 100,000 lux"
              ]
            ]
          ],
          [
            "code",
            "py",
            "from machine import ADC\nfrom time import sleep\n\nldr = ADC(26)\nlamp_on = False\nwhile True:\n    # LDR is on the ground side, so more light = lower voltage: flip it to make 'brightness'\n    brightness = 100 - ldr.read_u16() * 100 // 65535\n    if brightness < 30:        # turn on below 30%\n        lamp_on = True\n    elif brightness > 40:      # turn off above 40%  (hysteresis, as in lesson 1.2)\n        lamp_on = False\n    sleep(0.1)"
          ],
          [
            "predict",
            {
              "q": "An LDR is 1 k&Omega; in bright light and 100 k&Omega; in the dark. Which fixed resistor gives the widest voltage swing in a divider?",
              "opts": [
                "100 &Omega;",
                "10 k&Omega;",
                "1 M&Omega;"
              ],
              "ans": 1,
              "why": "The geometric mean of 1 k and 100 k is 10 k, which spreads the output across most of the ADC range."
            }
          ]
        ]
      },
      {
        "h": "Distance: timing an echo",
        "b": [
          [
            "p",
            "An <b>ultrasonic</b> sensor such as the HC-SR04 sends a 40 kHz sound burst, too high for people to hear, and measures how long the echo takes to return. The program sends a 10 &micro;s pulse on the TRIG pin, and the sensor answers with a pulse on ECHO whose <b>width</b> equals the round-trip time."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 180\" role=\"img\" aria-label=\"an ultrasonic sensor sends sound to an object and times the echo\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"176\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"62\" width=\"74\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"67\" y=\"86\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">HC-SR04</text><text x=\"67\" y=\"104\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">sensor</text><rect x=\"540\" y=\"28\" width=\"18\" height=\"124\" rx=\"3\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"549\" y=\"168\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">object</text><line x1=\"106\" y1=\"78\" x2=\"536\" y2=\"78\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"536\" y1=\"102\" x2=\"106\" y2=\"102\" stroke=\"#FDD877\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"68\" font-size=\"12.5\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">40 kHz sound burst goes out</text><text x=\"320\" y=\"120\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">echo comes back after time t</text><line x1=\"106\" y1=\"138\" x2=\"536\" y2=\"138\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"320\" y=\"156\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">distance d</text><text x=\"320\" y=\"22\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">d = (t &times; 343 m/s) &divide; 2   because the sound travels the distance twice</text></svg>"
          ],
          [
            "p",
            "The speed of sound depends on temperature: <b>c = 331.3 + 0.606 &times; T</b> m/s, with T in &deg;C. That gives 343.4 m/s at 20 &deg;C. <b>Worked example.</b> An echo of 5.8 ms at 20 &deg;C is a round trip of 0.0058 &times; 343 = 1.99 m, so the object is at <b>d = 1.99 &divide; 2 = 0.995 m</b>, about one meter. The sensor works from 2 cm to about 4 m, so valid echo times run from 2 &times; 0.02 &divide; 343 = <b>117 &micro;s</b> to 2 &times; 4 &divide; 343 = <b>23 ms</b>."
          ],
          [
            "slider",
            {
              "label": "Echo pulse width (round trip, at 20 &deg;C)",
              "min": 100,
              "max": 24000,
              "step": 50,
              "val": 5800,
              "unit": " µs",
              "f": "function(x){var d = x * 0.0343 / 2; return 'Distance = ' + x.toLocaleString() + ' us x 0.0343 cm/us / 2 = ' + d.toFixed(1) + ' cm' + (d < 2 ? '   (closer than the 2 cm minimum)' : (d > 400 ? '   (beyond the 4 m maximum)' : ''));}"
            }
          ],
          [
            "code",
            "py",
            "from machine import Pin, time_pulse_us\nfrom time import sleep_us, sleep\n\ntrig = Pin(3, Pin.OUT)\necho = Pin(2, Pin.IN)\n\ndef distance_cm():\n    trig.value(0); sleep_us(2)\n    trig.value(1); sleep_us(10)       # 10 microsecond trigger pulse\n    trig.value(0)\n    t = time_pulse_us(echo, 1, 30000)  # echo width in microseconds, give up after 30 ms\n    if t < 0:\n        return None                     # no echo: nothing in range\n    return t * 0.0343 / 2               # 343 m/s = 0.0343 cm per microsecond, halved for the round trip\n\nwhile True:\n    print(distance_cm())\n    sleep(0.1)"
          ],
          [
            "p",
            "<b>Where it lies.</b> Temperature: assuming 343 m/s when the air is actually at 0 &deg;C (331.3 m/s) makes every distance 3.5% too long, which is 3.5 cm at 1 m. Soft surfaces such as clothing and foam absorb the sound. Angled surfaces bounce the echo away from the sensor, and the beam is wide, about 15 degrees, so a nearby object off to the side can be detected instead of the one you wanted. Two ultrasonic sensors close together can hear each other's pulses."
          ],
          [
            "warn",
            "The HC-SR04 is a 5 V part, and its ECHO pin outputs 5 V. Connecting it straight to a Pico pin breaks lesson 2.1's rule. Use a divider such as 1 k&Omega; and 2 k&Omega; (giving 3.3 V), or buy the 3.3 V version."
          ],
          [
            "predict",
            {
              "q": "An echo arrives after 11.6 ms (round trip) at 20 &deg;C. About how far is the object?",
              "opts": [
                "1 m",
                "2 m",
                "4 m"
              ],
              "ans": 1,
              "why": "Distance = 0.0116 s x 343 m/s / 2 = 1.99 m."
            }
          ],
          [
            "predict",
            {
              "q": "Why can an ultrasonic sensor read too long a distance on a cold day if the program assumes 343 m/s?",
              "opts": [
                "Sound travels slower in cold air, so the echo takes longer and the program overestimates the distance",
                "Cold air absorbs the signal",
                "The sensor battery weakens"
              ],
              "ans": 0,
              "why": "In colder air the speed of sound is lower, so the echo takes longer than the program expects for a given distance."
            }
          ]
        ]
      },
      {
        "h": "Choosing a distance sensor",
        "b": [
          [
            "table",
            [
              "Sensor",
              "Range",
              "Output",
              "Strength",
              "Weakness"
            ],
            [
              [
                "Ultrasonic (HC-SR04)",
                "2 cm to about 4 m",
                "Pulse width",
                "Cheap; works in the dark",
                "Wide beam; soft or angled surfaces; temperature"
              ],
              [
                "Infrared analog (Sharp type)",
                "about 10 to 80 cm",
                "Analog voltage, not linear (falls as distance grows)",
                "Narrow beam; fast",
                "Surface color and bright ambient light; needs a conversion formula"
              ],
              [
                "Laser time-of-flight (VL53L0X)",
                "up to about 2 m",
                "I<sup>2</sup>C digital value in millimeters",
                "Millimeter resolution; small",
                "Direct sunlight; very reflective or dark surfaces"
              ]
            ]
          ],
          [
            "p",
            "Engineers pick by writing the requirements first: the range, the accuracy needed, how fast it must respond, the power, the interface and the environment (outdoors, dust, sunlight). A robot vacuum indoors might use infrared; a parking sensor in a bumper uses ultrasonic because it tolerates dirt and works in rain; a drone landing aid might use a laser sensor for millimeter accuracy at low height."
          ],
          [
            "predict",
            {
              "q": "Which sensor is the best fit for a parking assist in a car bumper that must work in rain, dirt and darkness?",
              "opts": [
                "An ultrasonic sensor",
                "A bare photoresistor",
                "A laser time-of-flight sensor in sunlight"
              ],
              "ans": 0,
              "why": "Ultrasonic sensors are cheap and robust against dirt and darkness; direct sunlight is a problem for laser sensors."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. An LDR measures 2 k&Omega; in a lit room and 200 k&Omega; in the dark. Choose a fixed resistor, calculate the dark and bright voltages on 3.3 V, and the 12-bit ADC reading in each case."
          ],
          [
            "hint",
            "2. An ultrasonic sensor reads an echo of 8,000 &micro;s. Calculate the distance at 20 &deg;C and at 0 &deg;C, and the difference between the two answers."
          ],
          [
            "hint",
            "3. List three situations in which an ultrasonic sensor might report the wrong distance, and say how you would detect or avoid each."
          ],
          [
            "hint",
            "4. A smart light must turn on below 30% brightness and off above 40%. Explain what goes wrong if both thresholds are 35%."
          ]
        ]
      }
    ],
    "id": "3.3",
    "lessonFile": "3-3.html",
    "codehs": "Unit 3: Signals and Sensors",
    "tags": [
      "Lesson 3.3"
    ]
  };

  D["3.4"] = {
    "title": "Temperature and Calibration",
    "deck": "A sensor's raw number is not a temperature until you convert it. Calibration is how you find that conversion, check it against the truth, and know how far to trust it.",
    "sections": [
      {
        "h": "Temperature sensor families",
        "b": [
          [
            "table",
            [
              "Type",
              "What changes",
              "Typical performance",
              "Notes"
            ],
            [
              [
                "NTC thermistor",
                "Resistance falls as temperature rises",
                "Very sensitive; needs a formula; roughly &plusmn;0.2 to 1 &deg;C when calibrated",
                "Cheap; fast; strongly non-linear; narrow range"
              ],
              [
                "RTD (Pt100 or Pt1000)",
                "Platinum wire: 0.385 &Omega;/&deg;C for a Pt100",
                "Accurate and stable",
                "Small signal; precise measurement circuit; costly"
              ],
              [
                "Thermocouple",
                "Two metals make a tiny voltage (about 41 &micro;V/&deg;C for type K)",
                "Very wide range, to over 1,000 &deg;C",
                "Needs an amplifier and a reference junction"
              ],
              [
                "Analog IC (TMP36, LM35)",
                "Output voltage proportional to temperature",
                "About &plusmn;1 to 2 &deg;C; 10 mV per &deg;C",
                "Easy; limited range"
              ],
              [
                "Digital IC (DS18B20)",
                "Converts internally and sends a number",
                "&plusmn;0.5 &deg;C from &minus;10 to +85 &deg;C; 12-bit, 0.0625 &deg;C steps",
                "Simple; slower (conversion takes up to 750 ms)"
              ],
              [
                "DHT11 (humidity too)",
                "Digital, over one wire",
                "&plusmn;2 &deg;C and &plusmn;5% humidity; at most one reading a second",
                "Very cheap and rough"
              ]
            ]
          ],
          [
            "p",
            "Notice that the DS18B20 resolves 0.0625 &deg;C but is only accurate to &plusmn;0.5 &deg;C. That difference, between how finely a sensor reports and how right it is, is the subject of this lesson."
          ]
        ]
      },
      {
        "h": "Accuracy, precision and resolution",
        "b": [
          [
            "svg",
            "<svg viewBox=\"0 0 640 205\" role=\"img\" aria-label=\"four targets: accurate and precise, precise but not accurate, accurate but not precise, neither\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"201\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><circle cx=\"85\" cy=\"85\" r=\"50\" fill=\"#1B222E\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"85\" cy=\"85\" r=\"34\" fill=\"#232C3B\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"85\" cy=\"85\" r=\"18\" fill=\"#2C384A\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"85\" cy=\"85\" r=\"3\" fill=\"#EAEFF6\"/><circle cx=\"77\" cy=\"89\" r=\"4.5\" fill=\"#34D399\"/><circle cx=\"91\" cy=\"78\" r=\"4.5\" fill=\"#34D399\"/><circle cx=\"89\" cy=\"94\" r=\"4.5\" fill=\"#34D399\"/><circle cx=\"80\" cy=\"81\" r=\"4.5\" fill=\"#34D399\"/><circle cx=\"94\" cy=\"87\" r=\"4.5\" fill=\"#34D399\"/><text x=\"85\" y=\"152\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">accurate</text><text x=\"85\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">and precise</text><circle cx=\"240\" cy=\"85\" r=\"50\" fill=\"#1B222E\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"240\" cy=\"85\" r=\"34\" fill=\"#232C3B\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"240\" cy=\"85\" r=\"18\" fill=\"#2C384A\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"240\" cy=\"85\" r=\"3\" fill=\"#EAEFF6\"/><circle cx=\"272\" cy=\"63\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"278\" cy=\"59\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"275\" cy=\"67\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"269\" cy=\"61\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"276\" cy=\"64\" r=\"4.5\" fill=\"#FDD877\"/><text x=\"240\" y=\"152\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">precise,</text><text x=\"240\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">not accurate</text><circle cx=\"395\" cy=\"85\" r=\"50\" fill=\"#1B222E\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"395\" cy=\"85\" r=\"34\" fill=\"#232C3B\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"395\" cy=\"85\" r=\"18\" fill=\"#2C384A\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"395\" cy=\"85\" r=\"3\" fill=\"#EAEFF6\"/><circle cx=\"365\" cy=\"99\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"421\" cy=\"57\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"381\" cy=\"53\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"429\" cy=\"105\" r=\"4.5\" fill=\"#FDD877\"/><circle cx=\"399\" cy=\"121\" r=\"4.5\" fill=\"#FDD877\"/><text x=\"395\" y=\"152\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">accurate on average,</text><text x=\"395\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">not precise</text><circle cx=\"550\" cy=\"85\" r=\"50\" fill=\"#1B222E\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"550\" cy=\"85\" r=\"34\" fill=\"#232C3B\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"550\" cy=\"85\" r=\"18\" fill=\"#2C384A\" stroke=\"#3A4658\" stroke-width=\"1\"/><circle cx=\"550\" cy=\"85\" r=\"3\" fill=\"#EAEFF6\"/><circle cx=\"594\" cy=\"105\" r=\"4.5\" fill=\"#FCA5A5\"/><circle cx=\"530\" cy=\"125\" r=\"4.5\" fill=\"#FCA5A5\"/><circle cx=\"588\" cy=\"55\" r=\"4.5\" fill=\"#FCA5A5\"/><circle cx=\"516\" cy=\"109\" r=\"4.5\" fill=\"#FCA5A5\"/><circle cx=\"564\" cy=\"129\" r=\"4.5\" fill=\"#FCA5A5\"/><text x=\"550\" y=\"152\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">neither</text><text x=\"550\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\"></text><text x=\"320\" y=\"192\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the centre is the true value; each dot is one reading</text></svg>"
          ],
          [
            "table",
            [
              "Word",
              "Meaning",
              "Fixed by"
            ],
            [
              [
                "Accuracy",
                "How close the readings are to the true value on average",
                "Calibration"
              ],
              [
                "Precision",
                "How close repeated readings are to each other (low scatter)",
                "Filtering and a quieter circuit"
              ],
              [
                "Resolution",
                "The smallest change the system can report",
                "More ADC bits or a lower reference"
              ]
            ]
          ],
          [
            "p",
            "These are independent. A sensor can be extremely precise and consistently wrong (the second target), which is the dangerous case because every repeated reading agrees, so it looks trustworthy. High resolution does not imply either: a display showing 0.001 &deg;C is not more accurate than one showing 0.1 &deg;C."
          ],
          [
            "predict",
            {
              "q": "A thermometer always reads 2.0 degrees C too high, with almost no variation between readings. Which description is correct?",
              "opts": [
                "Precise but not accurate",
                "Accurate but not precise",
                "Neither"
              ],
              "ans": 0,
              "why": "The readings are tightly grouped (precise) but offset from the true value (not accurate)."
            }
          ]
        ]
      },
      {
        "h": "Turning a thermistor's resistance into a temperature",
        "b": [
          [
            "p",
            "A thermistor's resistance is not a straight line in temperature. The standard model is the <b>Beta equation</b>: <b>1 &divide; T = 1 &divide; T<sub>0</sub> + (1 &divide; &beta;) &times; ln(R &divide; R<sub>0</sub>)</b>, with temperatures in <b>kelvin</b> (K = &deg;C + 273.15), R<sub>0</sub> the resistance at T<sub>0</sub> (usually 10 k&Omega; at 25 &deg;C = 298.15 K), and &beta; a constant from the datasheet, typically about 3,950 K."
          ],
          [
            "p",
            "<b>Worked example.</b> A 10 k&Omega; thermistor with &beta; = 3,950 measures 5 k&Omega;. Then 1 &divide; T = 1 &divide; 298.15 + ln(0.5) &divide; 3,950 = 0.0033540 &minus; 0.0001755 = 0.0031785, so T = 314.6 K = <b>41.5 &deg;C</b>. A resistance of 20 k&Omega; gives 10.2 &deg;C. From lesson 2.5, the program first converts the ADC reading to a resistance with R = R<sub>fixed</sub> &times; V &divide; (V<sub>in</sub> &minus; V), then to a temperature:"
          ],
          [
            "code",
            "py",
            "import math\n\ndef thermistor_c(r_ohms, r0=10000, t0=298.15, beta=3950):\n    inv_t = 1 / t0 + math.log(r_ohms / r0) / beta\n    return 1 / inv_t - 273.15\n\nprint(thermistor_c(10000))   # 25.0\nprint(thermistor_c(5000))    # 41.46"
          ],
          [
            "slider",
            {
              "label": "Thermistor resistance (10 k&Omega; at 25 &deg;C, &beta; = 3,950)",
              "min": 1000,
              "max": 40000,
              "step": 250,
              "val": 10000,
              "unit": " Ω",
              "f": "function(x){var t = 1 / (1 / 298.15 + Math.log(x / 10000) / 3950) - 273.15; return 'Temperature = ' + t.toFixed(1) + ' degrees C';}"
            }
          ],
          [
            "predict",
            {
              "q": "As an NTC thermistor warms up, what happens to its resistance and to the voltage across it in a divider where it is the lower resistor?",
              "opts": [
                "Resistance falls and the divider voltage falls",
                "Resistance rises and the divider voltage falls",
                "Resistance falls and the divider voltage rises"
              ],
              "ans": 0,
              "why": "NTC means resistance falls as temperature rises, so the lower resistor's share of the voltage falls too."
            }
          ]
        ]
      },
      {
        "h": "Calibration: offset and gain",
        "b": [
          [
            "p",
            "<b>Calibration</b> compares a sensor with a trusted reference and builds a correction. The simplest correction is an <b>offset</b>: if the sensor reads 2 &deg;C high everywhere, subtract 2. More often the error also grows with the reading, a <b>gain</b> error, so you need <b>two-point calibration</b> at two known values."
          ],
          [
            "p",
            "A reliable reference at 0 &deg;C is an ice bath: crushed ice with just enough water to make a slush, stirred, which holds 0 &deg;C closely. For a second point, use a reference thermometer in warm water. <b>Worked example.</b> Your sensor reads 1.5 &deg;C in the ice bath (true 0.0) and 98.0 &deg;C where a reference thermometer says 100.0 (suppose hot water at high temperature). The gain is the true span divided by the measured span: (100.0 &minus; 0.0) &divide; (98.0 &minus; 1.5) = <b>1.0363</b>. The correction is <b>corrected = (raw &minus; 1.5) &times; 1.0363 + 0.0</b>. Test it: a raw reading of 50.0 becomes (50.0 &minus; 1.5) &times; 1.0363 = <b>50.26 &deg;C</b>, so the sensor was 0.26 &deg;C low there. The formula has to be checked with a <i>third</i> reference point that you did not use to build it. If it is still correct, you can trust the model."
          ],
          [
            "code",
            "py",
            "RAW_LOW, TRUE_LOW = 1.5, 0.0\nRAW_HIGH, TRUE_HIGH = 98.0, 100.0\nGAIN = (TRUE_HIGH - TRUE_LOW) / (RAW_HIGH - RAW_LOW)\n\ndef corrected(raw):\n    return (raw - RAW_LOW) * GAIN + TRUE_LOW\n\nprint(corrected(50.0))    # 50.26"
          ],
          [
            "predict",
            {
              "q": "Using a two-point calibration, a sensor reads 2.0 when the true value is 0 and 82.0 when the true value is 80. What is the gain?",
              "opts": [
                "0.975",
                "1.000",
                "1.025"
              ],
              "ans": 1,
              "why": "Gain = (80 - 0) / (82 - 2) = 80 / 80 = 1.000. The error was a pure offset of 2."
            }
          ]
        ]
      },
      {
        "h": "Errors you create yourself: self-heating",
        "b": [
          [
            "p",
            "Measuring changes the thing measured. Current flowing through a thermistor heats it. In the divider from lesson 2.5 (10 k&Omega; + 10 k&Omega; on 5 V) the current is 5 &divide; 20,000 = 0.25 mA, so the thermistor dissipates P = I<sup>2</sup>R = (0.00025)<sup>2</sup> &times; 10,000 = <b>0.625 mW</b>. A typical thermistor in still air warms by about 1 &deg;C for every 1 to 2 mW, so it reads roughly <b>0.3 to 0.6 &deg;C too warm</b>. Fixes: use a larger fixed resistor, power the divider only while sampling (a free GPIO pin makes a good switched supply), or choose a lower supply voltage."
          ],
          [
            "predict",
            {
              "q": "Which change reduces thermistor self-heating?",
              "opts": [
                "Using a lower divider current, for example by using larger resistors",
                "Using a smaller fixed resistor",
                "Sampling more often with the divider always on"
              ],
              "ans": 0,
              "why": "Self-heating power is I^2 x R, so a lower current greatly reduces it."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Convert a thermistor resistance of 15 k&Omega; to a temperature using the Beta equation (10 k&Omega; at 25 &deg;C, &beta; = 3,950). Show each step."
          ],
          [
            "hint",
            "2. A sensor reads 0.8 in an ice bath and 99.0 at a true 100.0. Find the gain, write the correction, and correct a raw reading of 40.0."
          ],
          [
            "hint",
            "3. Explain, with a drawing of targets, why a sensor can be precise but not accurate. Which of the two can calibration fix, and which can averaging fix?"
          ],
          [
            "hint",
            "4. A DS18B20 reports 0.0625 &deg;C steps and is rated &plusmn;0.5 &deg;C. A coworker says the sensor knows the temperature to 0.06 &deg;C. Explain what is wrong with that claim."
          ]
        ]
      }
    ],
    "id": "3.4",
    "lessonFile": "3-4.html",
    "codehs": "Unit 3: Signals and Sensors",
    "tags": [
      "Lesson 3.4"
    ]
  };

  D["3.5"] = {
    "title": "Noise and Filtering",
    "deck": "Every sensor reading jitters. Noise is the random part of the error. Filtering reduces it, but every filter trades smoothness for delay, so the right filter depends on how fast the real value can change.",
    "sections": [
      {
        "h": "Where noise comes from, and how to measure it",
        "b": [
          [
            "p",
            "<b>Noise</b> is unwanted variation in a signal. Some is built into the physics: every resistor makes a small random <b>thermal noise</b> voltage, and every ADC has <b>quantization noise</b> from rounding. Much more comes from the surroundings: motors and relays that switch large currents, power-supply ripple, radio transmitters, and the 50 or 60 Hz hum from mains wiring. A long, unshielded sensor wire works as an antenna and picks up all of it."
          ],
          [
            "p",
            "To put a number on noise, take many readings of a value that is not changing and calculate the <b>standard deviation</b> &sigma;, the typical distance of a reading from the mean. <b>Worked example.</b> A light sensor in a steady room gives 512, 515, 509, 511, 514, 510, 513, 512. The mean is 4,096 &divide; 8 = <b>512.0</b>. The deviations are 0, +3, &minus;3, &minus;1, +2, &minus;2, +1, 0, and their squares add to 28. With <i>n</i> &minus; 1 = 7: &sigma; = &radic;(28 &divide; 7) = <b>2.0 counts</b>. On a 5 V, 10-bit ADC (4.88 mV per count) that is about 9.8 mV of noise. That is two LSBs of jitter on every reading."
          ],
          [
            "predict",
            {
              "q": "A steady signal gives readings 100, 104, 96, 100 (mean 100). What is the sample standard deviation? (Squares of deviations: 0, 16, 16, 0.)",
              "opts": [
                "About 3.3",
                "About 4.0",
                "About 8.0"
              ],
              "ans": 0,
              "why": "Sum of squares = 32. Divide by n - 1 = 3 to get 10.67. The square root is 3.27."
            }
          ]
        ]
      },
      {
        "h": "Averaging: the moving average",
        "b": [
          [
            "p",
            "A <b>moving average</b> replaces each reading with the mean of the last <i>N</i> readings. Random noise partly cancels, and it falls by a factor of &radic;<i>N</i>: with &sigma; = 2 counts, <i>N</i> = 16 gives 2 &divide; 4 = <b>0.5 counts</b>."
          ],
          [
            "code",
            "py",
            "class MovingAverage:\n    def __init__(self, n):\n        self.n = n\n        self.buf = []\n\n    def add(self, x):\n        self.buf.append(x)\n        if len(self.buf) > self.n:\n            self.buf.pop(0)          # drop the oldest reading\n        return sum(self.buf) / len(self.buf)"
          ],
          [
            "p",
            "The price is <b>lag</b>. The average of the last <i>N</i> readings describes the middle of that window, so the output is about (<i>N</i> &minus; 1) &divide; 2 samples behind the truth. At 100 samples per second, <i>N</i> = 10 lags by 4.5 samples = <b>45 ms</b>. Use the slider to see both effects. For slow signals such as room temperature, lag is irrelevant and you can average heavily. For a balancing robot, 45 ms of lag could make it fall over."
          ],
          [
            "slider",
            {
              "label": "Averaging window, noise of 2 counts, 100 samples per second",
              "min": 1,
              "max": 64,
              "step": 1,
              "val": 16,
              "unit": " readings",
              "f": "function(x){return 'Noise falls from 2.00 to ' + (2 / Math.sqrt(x)).toFixed(2) + ' counts.  The output lags the truth by about ' + ((x - 1) / 2 * 10).toFixed(0) + ' ms.';}"
            }
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 215\" role=\"img\" aria-label=\"noisy readings smoothed by a filter, which lags behind a step change\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"211\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"50,32 50,160 596,160\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"50.0,124.0 320.0,124.0 320.0,76.0 590.0,76.0\" fill=\"none\" stroke=\"#4B7F86\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"121.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"55.4\" cy=\"127.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"60.8\" cy=\"120.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"66.2\" cy=\"131.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"71.6\" cy=\"123.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"77.0\" cy=\"124.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"82.4\" cy=\"122.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"87.8\" cy=\"126.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"93.2\" cy=\"128.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"98.6\" cy=\"126.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"104.0\" cy=\"117.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"109.4\" cy=\"130.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"114.8\" cy=\"127.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"120.2\" cy=\"121.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"125.6\" cy=\"118.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"131.0\" cy=\"114.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"136.4\" cy=\"118.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"141.8\" cy=\"124.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"147.2\" cy=\"123.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"152.6\" cy=\"121.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"158.0\" cy=\"128.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"163.4\" cy=\"120.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"168.8\" cy=\"119.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"174.2\" cy=\"114.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"179.6\" cy=\"127.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"185.0\" cy=\"125.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"190.4\" cy=\"120.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"195.8\" cy=\"119.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"201.2\" cy=\"130.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"206.6\" cy=\"133.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"212.0\" cy=\"118.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"217.4\" cy=\"132.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"222.8\" cy=\"122.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"228.2\" cy=\"128.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"233.6\" cy=\"122.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"239.0\" cy=\"123.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"244.4\" cy=\"126.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"249.8\" cy=\"130.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"255.2\" cy=\"121.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"260.6\" cy=\"119.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"266.0\" cy=\"127.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"271.4\" cy=\"114.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"276.8\" cy=\"117.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"282.2\" cy=\"126.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"287.6\" cy=\"120.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"293.0\" cy=\"131.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"298.4\" cy=\"121.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"303.8\" cy=\"123.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"309.2\" cy=\"120.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"314.6\" cy=\"116.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"320.0\" cy=\"78.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"325.4\" cy=\"69.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"330.8\" cy=\"73.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"336.2\" cy=\"85.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"341.6\" cy=\"78.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"347.0\" cy=\"83.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"352.4\" cy=\"74.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"357.8\" cy=\"78.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"363.2\" cy=\"82.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"368.6\" cy=\"70.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"374.0\" cy=\"84.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"379.4\" cy=\"84.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"384.8\" cy=\"81.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"390.2\" cy=\"68.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"395.6\" cy=\"75.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"401.0\" cy=\"76.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"406.4\" cy=\"78.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"411.8\" cy=\"83.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"417.2\" cy=\"76.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"422.6\" cy=\"79.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"428.0\" cy=\"78.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"433.4\" cy=\"83.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"438.8\" cy=\"67.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"444.2\" cy=\"70.4\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"449.6\" cy=\"77.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"455.0\" cy=\"74.7\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"460.4\" cy=\"85.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"465.8\" cy=\"67.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"471.2\" cy=\"82.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"476.6\" cy=\"78.9\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"482.0\" cy=\"71.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"487.4\" cy=\"71.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"492.8\" cy=\"69.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"498.2\" cy=\"82.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"503.6\" cy=\"72.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"509.0\" cy=\"84.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"514.4\" cy=\"66.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"519.8\" cy=\"85.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"525.2\" cy=\"82.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"530.6\" cy=\"66.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"536.0\" cy=\"72.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"541.4\" cy=\"84.8\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"546.8\" cy=\"81.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"552.2\" cy=\"73.3\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"557.6\" cy=\"82.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"563.0\" cy=\"68.1\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"568.4\" cy=\"77.2\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"573.8\" cy=\"69.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"579.2\" cy=\"76.0\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"584.6\" cy=\"82.5\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><circle cx=\"590.0\" cy=\"70.6\" r=\"2.4\" fill=\"#EAEFF6\" opacity=\"0.8\"/><polyline points=\"50.0,123.6 55.4,124.2 60.8,123.7 66.2,124.8 71.6,124.7 77.0,124.6 82.4,124.2 87.8,124.6 93.2,125.2 98.6,125.4 104.0,124.2 109.4,125.1 114.8,125.5 120.2,124.9 125.6,123.9 131.0,122.5 136.4,121.9 141.8,122.3 147.2,122.4 152.6,122.3 158.0,123.3 163.4,122.8 168.8,122.4 174.2,121.2 179.6,122.1 185.0,122.6 190.4,122.2 195.8,121.8 201.2,123.0 206.6,124.6 212.0,123.7 217.4,125.1 222.8,124.6 228.2,125.3 233.6,124.9 239.0,124.7 244.4,124.9 249.8,125.7 255.2,125.0 260.6,124.2 266.0,124.8 271.4,123.3 276.8,122.4 282.2,123.0 287.6,122.5 293.0,123.8 298.4,123.6 303.8,123.5 309.2,123.0 314.6,122.0 320.0,115.4 325.4,108.5 330.8,103.3 336.2,100.6 341.6,97.3 347.0,95.2 352.4,92.1 357.8,90.1 363.2,89.0 368.6,86.2 374.0,85.9 379.4,85.6 384.8,85.0 390.2,82.5 395.6,81.4 401.0,80.6 406.4,80.3 411.8,80.8 417.2,80.2 422.6,80.1 428.0,79.9 433.4,80.4 438.8,78.4 444.2,77.2 449.6,77.2 455.0,76.9 460.4,78.1 465.8,76.5 471.2,77.4 476.6,77.6 482.0,76.6 487.4,75.9 492.8,75.0 498.2,76.0 503.6,75.5 509.0,76.8 514.4,75.3 519.8,76.8 525.2,77.6 530.6,76.0 536.0,75.4 541.4,76.9 546.8,77.5 552.2,76.9 557.6,77.7 563.0,76.3 568.4,76.4 573.8,75.3 579.2,75.4 584.6,76.5 590.0,75.6\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"56\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"start\">white dots: raw readings, noisy</text><text x=\"56\" y=\"38\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">amber: filtered</text><text x=\"56\" y=\"56\" font-size=\"12\" font-weight=\"700\" fill=\"#7DD3DC\" text-anchor=\"start\">thin line: the true value</text><text x=\"320.0\" y=\"182\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the true value steps up halfway; the filter follows with a delay</text><text x=\"320.0\" y=\"202\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">time (samples)</text></svg>"
          ],
          [
            "predict",
            {
              "q": "Noise on a sensor is 3 counts. After averaging 9 readings, about how large is it?",
              "opts": [
                "1 count",
                "3 counts",
                "27 counts"
              ],
              "ans": 0,
              "why": "Noise falls by the square root of N: 3 / sqrt(9) = 1 count."
            }
          ],
          [
            "predict",
            {
              "q": "A moving average of 10 readings at 100 samples per second is used. About how far behind a sudden change does its output run?",
              "opts": [
                "4.5 ms",
                "45 ms",
                "450 ms"
              ],
              "ans": 1,
              "why": "The lag is (10 - 1) / 2 = 4.5 samples, and each sample is 10 ms, so about 45 ms."
            }
          ]
        ]
      },
      {
        "h": "Exponential smoothing: a filter with one number of memory",
        "b": [
          [
            "p",
            "A moving average has to remember <i>N</i> readings. An <b>exponential filter</b> remembers one number, the previous output: <b>y = y + &alpha; &times; (x &minus; y)</b>. The new output moves a fraction &alpha; (between 0 and 1) of the way toward the new reading. A small &alpha; smooths strongly and responds slowly. A large &alpha; responds quickly and smooths little. Trace it with &alpha; = 0.25 as the reading steps from 100 to 120."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "y = 100",
                "for x in [100, 120, 120, 120]:",
                "    y = y + 0.25 * (x - y)",
                "    print(round(y, 2))"
              ],
              "steps": [
                [
                  0,
                  {
                    "y": "100"
                  },
                  "",
                  "The filter output starts at 100."
                ],
                [
                  1,
                  {
                    "y": "100",
                    "x": "100"
                  },
                  "",
                  "First reading: 100, no change yet."
                ],
                [
                  2,
                  {
                    "y": "100.0",
                    "x": "100"
                  },
                  "",
                  "Move 0.25 of the way from 100 to 100: nothing changes."
                ],
                [
                  3,
                  {
                    "y": "100.0",
                    "x": "100"
                  },
                  "100.0",
                  "Output 100.0."
                ],
                [
                  1,
                  {
                    "y": "100.0",
                    "x": "120"
                  },
                  "",
                  "The input jumps to 120."
                ],
                [
                  2,
                  {
                    "y": "105.0",
                    "x": "120"
                  },
                  "",
                  "y = 100 + 0.25 x (120 - 100) = 105. Only a quarter of the jump appears."
                ],
                [
                  3,
                  {
                    "y": "105.0",
                    "x": "120"
                  },
                  "105.0",
                  "Output 105.0."
                ],
                [
                  1,
                  {
                    "y": "105.0",
                    "x": "120"
                  },
                  "",
                  "Still 120."
                ],
                [
                  2,
                  {
                    "y": "108.75",
                    "x": "120"
                  },
                  "",
                  "y = 105 + 0.25 x 15 = 108.75."
                ],
                [
                  3,
                  {
                    "y": "108.75",
                    "x": "120"
                  },
                  "108.75",
                  "Output 108.75."
                ],
                [
                  1,
                  {
                    "y": "108.75",
                    "x": "120"
                  },
                  "",
                  "Still 120."
                ],
                [
                  2,
                  {
                    "y": "111.5625",
                    "x": "120"
                  },
                  "",
                  "y = 108.75 + 0.25 x 11.25 = 111.5625."
                ],
                [
                  3,
                  {
                    "y": "111.5625",
                    "x": "120"
                  },
                  "111.56",
                  "Output 111.56. It creeps toward 120, closing a quarter of the gap each time."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Median filter.</b> Averages are hurt by spikes. A median filter outputs the middle value of the last few readings after sorting them. <b>Worked example:</b> the readings 10, 12, 11, 40, 12 contain a one-sample spike. The mean is 85 &divide; 5 = <b>17</b>, which is wrong. The median is the middle of 10, 11, 12, 12, 40, which is <b>12</b>, and the spike has no effect at all. Use a median when the noise comes as occasional wild readings, and an average when it is a continuous small jitter."
          ],
          [
            "predict",
            {
              "q": "What is the median of 10, 12, 11, 40, 12?",
              "opts": [
                "11",
                "12",
                "17"
              ],
              "ans": 1,
              "why": "Sorted: 10, 11, 12, 12, 40. The middle value is 12."
            }
          ],
          [
            "predict",
            {
              "q": "In y = y + a(x - y), what does a larger a (for example 0.8 instead of 0.1) do?",
              "opts": [
                "Smooths more and responds more slowly",
                "Smooths less and responds more quickly",
                "Has no effect on the response"
              ],
              "ans": 1,
              "why": "A larger a moves the output more of the way to each new reading, so there is less smoothing but less lag."
            }
          ]
        ]
      },
      {
        "h": "Switch bounce and hardware filtering",
        "b": [
          [
            "p",
            "A mechanical switch does not close cleanly. For a few milliseconds, typically 1 to 10 and sometimes up to about 20, the contacts bounce and the pin sees a burst of HIGH and LOW. A program that counts presses reads one press as many. <b>Debouncing</b> accepts a change only when it has held steady long enough:"
          ],
          [
            "code",
            "py",
            "from machine import Pin\nfrom time import ticks_ms, ticks_diff\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlast_raw = 1\nlast_change = ticks_ms()\nstable = 1\n\ndef read_debounced():\n    global last_raw, last_change, stable\n    raw = button.value()\n    if raw != last_raw:                 # the pin moved: restart the timer\n        last_raw = raw\n        last_change = ticks_ms()\n    elif ticks_diff(ticks_ms(), last_change) > 30:\n        stable = raw                    # it has held still for 30 ms: accept it\n    return stable"
          ],
          [
            "p",
            "Filtering can also be done in <b>hardware</b>. An RC low-pass filter passes slow changes and blocks fast ones, with cutoff <b>f<sub>c</sub> = 1 &divide; (2&pi;RC)</b>. A 10 k&Omega; resistor and a 0.1 &micro;F capacitor give f<sub>c</sub> = 1 &divide; (2&pi; &times; 10,000 &times; 0.0000001) = <b>159 Hz</b>, which strips most electrical noise from a slow sensor. Related habits that cost almost nothing: put a 0.1 &micro;F <b>decoupling capacitor</b> across the supply pins of every chip, keep sensor wires short, use twisted or shielded cable for long runs, and keep sensor wiring away from motor wiring."
          ],
          [
            "predict",
            {
              "q": "A switch bounces for up to 10 ms. Which debounce time is sensible?",
              "opts": [
                "1 ms",
                "30 ms",
                "3 seconds"
              ],
              "ans": 1,
              "why": "30 ms comfortably covers the bounce without making the button feel slow. 1 ms is too short; 3 seconds would miss quick presses."
            }
          ],
          [
            "predict",
            {
              "q": "What is the cutoff of an RC filter with R = 10 k&Omega; and C = 0.1 &micro;F?",
              "opts": [
                "16 Hz",
                "159 Hz",
                "1,590 Hz"
              ],
              "ans": 1,
              "why": "fc = 1 / (2 pi x 10,000 x 0.0000001) = 159 Hz."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Eight readings of a steady sensor are 300, 304, 298, 301, 297, 303, 299, 298. Calculate the mean and the standard deviation."
          ],
          [
            "hint",
            "2. A temperature sensor is sampled once a second and its noise is 4 counts. How many readings must be averaged to bring the noise to 1 count, and how long is the lag? Is that acceptable for a room thermostat?"
          ],
          [
            "hint",
            "3. A sensor stays at 50 but occasionally jumps to 255 for one reading. Choose a filter and justify it, and say why a moving average would be a poor choice."
          ],
          [
            "hint",
            "4. Choose R and C for an RC filter with a cutoff near 50 Hz. Show the calculation and say what you would use it for."
          ]
        ]
      }
    ],
    "id": "3.5",
    "lessonFile": "3-5.html",
    "codehs": "Unit 3: Signals and Sensors",
    "tags": [
      "Lesson 3.5"
    ]
  };

  D["3.6"] = {
    "title": "Unit Check: Build a Sensor Log",
    "deck": "This unit ends with a plan: pick a sensor, convert it, calibrate it, filter it, check it, and log readings you can trust. This lesson ties the whole unit into one pipeline and one report.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "From sensor to trustworthy log: the pipeline",
        "b": [
          [
            "svg",
            "<svg viewBox=\"0 0 640 142\" role=\"img\" aria-label=\"six stages from sensor to stored log\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"138\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"56\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Sense</text><text x=\"56\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">sensor</text><line x1=\"102\" y1=\"69\" x2=\"114\" y2=\"69\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"114\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"160\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Convert</text><text x=\"160\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">ADC</text><line x1=\"206\" y1=\"69\" x2=\"218\" y2=\"69\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"218\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"264\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Calibrate</text><text x=\"264\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">offset, gain</text><line x1=\"310\" y1=\"69\" x2=\"322\" y2=\"69\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"322\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"368\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Filter</text><text x=\"368\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">smooth</text><line x1=\"414\" y1=\"69\" x2=\"426\" y2=\"69\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"426\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"472\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Validate</text><text x=\"472\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">sanity checks</text><line x1=\"518\" y1=\"69\" x2=\"530\" y2=\"69\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"530\" y=\"40\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"576\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Store</text><text x=\"576\" y=\"84\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">log file</text><text x=\"320\" y=\"20\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">every reading in a trustworthy log passes through all six stages</text><text x=\"320\" y=\"126\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">each stage removes a different kind of error</text></svg>"
          ],
          [
            "table",
            [
              "Stage",
              "Job",
              "What can go wrong",
              "How you check"
            ],
            [
              [
                "Sense",
                "Turn the quantity into a signal",
                "Wrong sensor for the range; self-heating; sensor in the wrong place",
                "Compare with a reference at a known point"
              ],
              [
                "Convert",
                "Sample and quantize",
                "Aliasing, too few bits, wrong reference",
                "Check the sample rate and the LSB against the signal"
              ],
              [
                "Calibrate",
                "Remove offset and gain error",
                "Calibrated at the wrong points; drift over time",
                "Test at a third point not used for the fit"
              ],
              [
                "Filter",
                "Reduce noise",
                "Too much lag; spikes smeared by an average",
                "Step the input and watch the response"
              ],
              [
                "Validate",
                "Reject impossible data",
                "A stuck sensor or a loose wire logged as real",
                "Range, rate-of-change and stuck-value tests"
              ],
              [
                "Store",
                "Record with time and units",
                "Lost timestamps; flash worn out by constant writes",
                "Read the file back and check the first and last rows"
              ]
            ]
          ]
        ]
      },
      {
        "h": "Plan before you log",
        "b": [
          [
            "p",
            "A good log starts with a plan that answers six questions: <b>what</b> quantity, with <b>which</b> sensor and range, at what <b>interval</b>, with what <b>resolution</b> and accuracy, for how <b>long</b>, and <b>where</b> the data is kept. The interval comes from the physics (room temperature changes over minutes, so a reading a minute is plenty, and Nyquist says you should sample at least twice as fast as the fastest change you care about). The accuracy comes from the purpose: a classroom comfort log needs &plusmn;0.5 &deg;C, a fermentation controller might need &plusmn;0.1 &deg;C."
          ],
          [
            "p",
            "<b>Worked example: storage.</b> One reading a minute for 30 days is 30 &times; 24 &times; 60 = <b>43,200 readings</b>. As a text line such as <code>2026-12-04 14:07:00,21.3</code>, each reading is about 25 bytes, so 43,200 &times; 25 = <b>1.08 MB</b>, more than half of a Pico's 2 MB of flash. Storing numbers in binary (a 4-byte time and a 4-byte float is 8 bytes) needs 43,200 &times; 8 = <b>346 KB</b>, or you could write to an SD card. Flash also wears out (a flash sector survives about 100,000 erases), so write in batches, not once per reading."
          ],
          [
            "table",
            [
              "time",
              "raw_adc",
              "temp_c",
              "status"
            ],
            [
              [
                "2026-12-04 14:07:00",
                "31650",
                "21.3",
                "ok"
              ],
              [
                "2026-12-04 14:08:00",
                "31662",
                "21.3",
                "ok"
              ],
              [
                "2026-12-04 14:09:00",
                "0",
                "&minus;999",
                "stuck: rejected"
              ]
            ]
          ],
          [
            "p",
            "Notice that the log stores the <b>raw</b> value as well as the corrected one. If you later improve the calibration, you can recompute every row. Notice the status column too: bad data is flagged and kept, not silently deleted."
          ]
        ]
      },
      {
        "h": "Validate before you trust",
        "b": [
          [
            "p",
            "Three cheap tests catch most bad data. A <b>range check</b> rejects values outside what is physically possible for the sensor (a TMP36 cannot honestly report 500 &deg;C). A <b>rate-of-change check</b> rejects jumps faster than the quantity can really move (room temperature does not change 10 &deg;C in a second). A <b>stuck-value check</b> flags many identical readings in a row, which usually means a disconnected sensor reading a constant 0 or full scale."
          ],
          [
            "code",
            "py",
            "LOW, HIGH = -10.0, 60.0         # plausible range for a room sensor, in degrees C\nMAX_STEP = 2.0                 # largest believable change between readings\n\ndef check(value, previous, same_count):\n    if not (LOW <= value <= HIGH):\n        return 'out of range'\n    if previous is not None and abs(value - previous) > MAX_STEP:\n        return 'jump'\n    if same_count >= 20:\n        return 'stuck'\n    return 'ok'"
          ]
        ]
      },
      {
        "h": "Reporting with honest uncertainty",
        "b": [
          [
            "p",
            "A result without an uncertainty is not a measurement. List every error source in an <b>error budget</b> and combine them. For independent errors, add the <i>squares</i> and take the square root (<b>root-sum-square, RSS</b>), because it is unlikely that every error is at its worst at the same time. <b>Worked example.</b> A DS18B20 logger: sensor tolerance &plusmn;0.5 &deg;C, calibration residual &plusmn;0.2 &deg;C, self-heating &plusmn;0.05 &deg;C. Worst case: 0.5 + 0.2 + 0.05 = <b>0.75 &deg;C</b>. RSS: &radic;(0.25 + 0.04 + 0.0025) = <b>0.54 &deg;C</b>. Both agree that the sensor dominates, so a better ADC or more averaging would not improve the log."
          ],
          [
            "p",
            "Then report to a sensible number of digits. A mean of 21.3476 &deg;C with &plusmn;0.5 &deg;C of uncertainty should be written <b>21.3 &plusmn; 0.5 &deg;C</b>. The extra digits claim a precision the sensor does not have. Summarize a log with the number of readings, the mean, the minimum, the maximum, and the standard deviation."
          ]
        ]
      },
      {
        "h": "Glossary",
        "b": [
          [
            "table",
            [
              "Term",
              "Definition"
            ],
            [
              [
                "Analog / digital",
                "A signal that can take any value in a range, versus one limited to a few values (usually two)."
              ],
              [
                "Sampling",
                "Measuring a signal at chosen instants in time."
              ],
              [
                "Quantization",
                "Rounding a measured value to the nearest of a fixed set of codes."
              ],
              [
                "LSB",
                "Least significant bit: one step of an ADC, equal to the reference voltage divided by 2^n."
              ],
              [
                "Resolution / ENOB",
                "The smallest change a converter can report; effective number of bits is the resolution it really achieves after noise."
              ],
              [
                "Reference voltage",
                "The voltage that corresponds to the top of an ADC's range."
              ],
              [
                "SAR ADC",
                "A converter that finds the code one bit at a time by comparing the input with trial voltages."
              ],
              [
                "Nyquist rate",
                "Twice the highest frequency in a signal, the minimum sample rate to capture it."
              ],
              [
                "Aliasing",
                "A signal sampled too slowly appearing as a false, lower frequency."
              ],
              [
                "Anti-aliasing filter",
                "A low-pass filter placed before the ADC to remove frequencies above half the sample rate."
              ],
              [
                "PWM / duty cycle",
                "Switching a pin on and off rapidly; the duty cycle is the fraction of time it is on, and the average voltage is duty times supply."
              ],
              [
                "Noise margin",
                "How much unwanted voltage a digital signal can pick up before being misread."
              ],
              [
                "Accuracy / precision",
                "Closeness to the true value, versus closeness of repeated readings to each other."
              ],
              [
                "Calibration",
                "Comparing a sensor with a reference and building a correction (offset and gain)."
              ],
              [
                "Two-point calibration",
                "Calibrating at two known values to find both an offset and a gain."
              ],
              [
                "NTC thermistor",
                "A resistor whose resistance falls as temperature rises."
              ],
              [
                "Beta equation",
                "A model that converts thermistor resistance to temperature using a constant beta."
              ],
              [
                "Self-heating",
                "Warming of a sensor by the current used to measure it, creating a reading error."
              ],
              [
                "Time of flight",
                "Finding distance by timing how long a signal takes to go out and return."
              ],
              [
                "Standard deviation",
                "A measure of the typical spread of readings about their mean; used as the size of the noise."
              ],
              [
                "Moving average",
                "A filter that outputs the mean of the last N readings; reduces noise by the square root of N but adds lag."
              ],
              [
                "Exponential filter",
                "A filter y = y + a(x - y) that moves a fraction a toward each new reading."
              ],
              [
                "Median filter",
                "A filter that outputs the middle of the last few readings; removes isolated spikes."
              ],
              [
                "Debounce",
                "Ignoring the rapid on/off chatter of a mechanical switch until it has been steady long enough."
              ],
              [
                "Low-pass filter",
                "A filter that passes slow changes and blocks fast ones; an RC filter has cutoff 1/(2 pi RC)."
              ],
              [
                "Stuck-at fault",
                "A sensor or input that reports the same value regardless of the real quantity."
              ],
              [
                "Error budget",
                "A list of all error sources and their sizes, combined to give the total uncertainty."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Formula sheet",
        "b": [
          [
            "table",
            [
              "Quantity",
              "Formula",
              "Example from this unit"
            ],
            [
              [
                "ADC step (LSB)",
                "V<sub>ref</sub> &divide; 2<sup>n</sup>",
                "5 V, 10 bits &rarr; 4.88 mV"
              ],
              [
                "Quantization error",
                "&plusmn;&frac12; LSB",
                "&plusmn;2.44 mV at 10 bits, 5 V"
              ],
              [
                "ADC reading to volts",
                "V = reading &times; V<sub>ref</sub> &divide; 2<sup>n</sup>",
                "620 on 10 bits, 3.3 V &rarr; 2.00 V"
              ],
              [
                "Nyquist rate",
                "f<sub>s</sub> &gt; 2 &times; f<sub>max</sub>",
                "440 Hz needs more than 880 samples/s"
              ],
              [
                "Alias frequency",
                "|f &minus; k &times; f<sub>s</sub>|",
                "900 Hz at 1,000 Hz &rarr; 100 Hz"
              ],
              [
                "RC cutoff",
                "f<sub>c</sub> = 1 &divide; (2&pi;RC)",
                "10 k&Omega;, 0.1 &micro;F &rarr; 159 Hz"
              ],
              [
                "PWM average",
                "duty &times; V<sub>supply</sub>",
                "25% of 5 V &rarr; 1.25 V"
              ],
              [
                "Speed of sound",
                "c = 331.3 + 0.606 T (m/s)",
                "20 &deg;C &rarr; 343.4 m/s"
              ],
              [
                "Echo distance",
                "d = (t &times; c) &divide; 2",
                "5.8 ms &rarr; 0.995 m"
              ],
              [
                "Thermistor Beta equation",
                "1/T = 1/T<sub>0</sub> + ln(R/R<sub>0</sub>)/&beta;",
                "5 k&Omega; (10 k at 25 &deg;C, &beta; 3,950) &rarr; 41.5 &deg;C"
              ],
              [
                "Two-point gain",
                "(true<sub>2</sub> &minus; true<sub>1</sub>) &divide; (raw<sub>2</sub> &minus; raw<sub>1</sub>)",
                "100 &divide; 96.5 = 1.0363"
              ],
              [
                "Averaging noise",
                "&sigma; &divide; &radic;N",
                "2 counts, N = 16 &rarr; 0.5"
              ],
              [
                "Moving-average lag",
                "(N &minus; 1) &divide; 2 samples",
                "N = 10 at 100 Hz &rarr; 45 ms"
              ],
              [
                "Log storage",
                "readings &times; bytes per row",
                "43,200 &times; 8 B = 346 KB"
              ],
              [
                "Combined error (independent)",
                "&radic;(e<sub>1</sub><sup>2</sup> + e<sub>2</sub><sup>2</sup> + &hellip;)",
                "&radic;(0.5<sup>2</sup> + 0.2<sup>2</sup> + 0.05<sup>2</sup>) = 0.54 &deg;C"
              ]
            ]
          ]
        ]
      },
      {
        "h": "Review problems with worked answers",
        "b": [
          [
            "p",
            "Try each problem on paper first, then click the card to check."
          ],
          [
            "cards",
            [
              [
                "Problem 1. A 10-bit ADC with a 3.3 V reference returns 620. What voltage is that?",
                "620 &times; 3.3 &divide; 1,024 = <b>2.00 V</b>."
              ],
              [
                "Problem 2. A 900 Hz tone is sampled at 800 Hz. At what frequency does it appear?",
                "|900 &minus; 800| = <b>100 Hz</b>. It is aliased because 900 Hz is above the 400 Hz Nyquist limit."
              ],
              [
                "Problem 3. An ultrasonic sensor reports an echo of 3.5 ms at 20 &deg;C. How far is the object?",
                "0.0035 &times; 343 &divide; 2 = <b>0.60 m</b>."
              ],
              [
                "Problem 4. A sensor reads 0.5 when the truth is 0 and 49.0 when the truth is 50. Find the gain and correct a raw reading of 30.0.",
                "Gain = 50 &divide; (49.0 &minus; 0.5) = 1.0309. Corrected = (30.0 &minus; 0.5) &times; 1.0309 = <b>30.41</b>."
              ],
              [
                "Problem 5. Noise is 3 counts at 50 samples per second. You average 9 readings. What is the new noise and the lag?",
                "Noise = 3 &divide; &radic;9 = <b>1 count</b>. Lag = (9 &minus; 1) &divide; 2 = 4 samples = 4 &times; 20 ms = <b>80 ms</b>."
              ],
              [
                "Problem 6. Error sources are &plusmn;0.4, &plusmn;0.3 and &plusmn;0.1 &deg;C. Give the worst-case and the combined (root-sum-square) error.",
                "Worst case = 0.4 + 0.3 + 0.1 = <b>0.8 &deg;C</b>. Combined = &radic;(0.16 + 0.09 + 0.01) = &radic;0.26 = <b>0.51 &deg;C</b>."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 3 quiz",
        "b": [
          [
            "predict",
            {
              "q": "A 12-bit ADC with a 3.3 V reference reads 2,048. What voltage is that?",
              "opts": [
                "1.65 V",
                "2.05 V",
                "3.30 V"
              ],
              "ans": 0,
              "why": "2,048 is half of 4,096, so the voltage is half of 3.3 V = 1.65 V."
            }
          ],
          [
            "predict",
            {
              "q": "A signal at 700 Hz is sampled at 1,000 Hz. What frequency appears?",
              "opts": [
                "300 Hz",
                "700 Hz",
                "1,700 Hz"
              ],
              "ans": 0,
              "why": "|700 - 1000| = 300 Hz. 700 Hz is above the 500 Hz Nyquist limit, so it aliases."
            }
          ],
          [
            "predict",
            {
              "q": "In a divider with the LDR on the ground side, what happens to the output voltage as it gets brighter?",
              "opts": [
                "It falls",
                "It rises",
                "It stays the same"
              ],
              "ans": 0,
              "why": "The LDR's resistance falls in bright light, so its share of the voltage falls."
            }
          ],
          [
            "predict",
            {
              "q": "A sensor reads the same value 2 degrees too high every time. Which fixes this?",
              "opts": [
                "Averaging more readings",
                "Calibration with an offset",
                "A higher-resolution ADC"
              ],
              "ans": 1,
              "why": "A constant error is an offset. Averaging reduces random noise, not a fixed error."
            }
          ],
          [
            "predict",
            {
              "q": "A one-sample spike is contaminating a sensor. Which filter removes it cleanly?",
              "opts": [
                "A moving average",
                "A median filter",
                "A wider ADC"
              ],
              "ans": 1,
              "why": "A median ignores isolated extreme values, while an average gets pulled toward them."
            }
          ],
          [
            "predict",
            {
              "q": "A 5 V PWM pin runs at 80% duty. What average voltage appears across a slow load?",
              "opts": [
                "1.0 V",
                "4.0 V",
                "5.0 V"
              ],
              "ans": 1,
              "why": "0.80 x 5 V = 4.0 V."
            }
          ],
          [
            "predict",
            {
              "q": "An RC filter has R = 1 k&Omega; and C = 1 &micro;F. What is its cutoff?",
              "opts": [
                "16 Hz",
                "159 Hz",
                "1,590 Hz"
              ],
              "ans": 1,
              "why": "fc = 1 / (2 pi x 1,000 x 0.000001) = 159 Hz."
            }
          ],
          [
            "predict",
            {
              "q": "Which statement about a logger's error budget is true?",
              "opts": [
                "Combine independent errors by root-sum-square, and expect the largest to dominate",
                "Always add all errors directly",
                "Only the ADC resolution matters"
              ],
              "ans": 0,
              "why": "Independent errors combine as the square root of the sum of squares, and the biggest source usually dominates the result."
            }
          ]
        ]
      }
    ],
    "id": "3.6",
    "lessonFile": "3-6.html",
    "codehs": "Unit 3: Signals and Sensors"
  };

  /* End-of-lesson text and quiz, built from each lesson's predict blocks. */
  Object.keys(D).forEach(function (k) {
    var L = D[k];
    if (!L.end) L.end = ["Lesson complete", "Submit your answers in Google Classroom."];
    if (!L.quiz) {
      L.quiz = [];
      L.sections.forEach(function (s) {
        s.b.forEach(function (b) {
          if (b[0] === "predict") {
            var p = b[1], q = p.q;
            if (p.code) q += "<br><code>" + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</code>";
            L.quiz.push([q, p.opts, p.ans, p.why]);
          }
        });
      });
    }
  });
})();
