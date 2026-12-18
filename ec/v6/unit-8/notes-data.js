/* Notes for the v6 course, Unit 8: On the Road and at the Intersection. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u8.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["8.1"] = {
    "title": "Inside a Car: Control Units",
    "deck": "A modern car is a collection of embedded systems. Each controls one part of the car, and most of them talk to each other. The environment of a car, and what its software is asked to do, are among the harshest in embedded engineering.",
    "sections": [
      {
        "h": "Dozens of computers",
        "b": [
          [
            "p",
            "An <b>electronic control unit (ECU)</b> is an embedded computer that controls one part of a car: the engine, the brakes, the airbags, the doors. A modern car has dozens, and some models have well over a hundred. Their software is reported to run to well over ten million lines of code, and in some vehicles far more."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 238\" role=\"img\" aria-label=\"the control units of a car grouped into powertrain, chassis and safety, body and comfort, driver assistance, and infotainment\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"234\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"10\" width=\"200\" height=\"112\" rx=\"8\" fill=\"#10141C\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"110.0\" y=\"27\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">Powertrain</text><text x=\"110.0\" y=\"46\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">engine control</text><text x=\"110.0\" y=\"63\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">transmission</text><text x=\"110.0\" y=\"80\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">battery (electric cars)</text><rect x=\"222\" y=\"10\" width=\"200\" height=\"112\" rx=\"8\" fill=\"#10141C\" stroke=\"#FCA5A5\" stroke-width=\"1.5\"/><text x=\"322.0\" y=\"27\" font-size=\"12\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">Chassis and safety</text><text x=\"322.0\" y=\"46\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">anti-lock brakes and stability</text><text x=\"322.0\" y=\"63\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">airbags</text><text x=\"322.0\" y=\"80\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">steering assist</text><rect x=\"434\" y=\"10\" width=\"196\" height=\"112\" rx=\"8\" fill=\"#10141C\" stroke=\"#5FD8DF\" stroke-width=\"1.5\"/><text x=\"532.0\" y=\"27\" font-size=\"12\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">Body and comfort</text><text x=\"532.0\" y=\"46\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">doors and locks</text><text x=\"532.0\" y=\"63\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">lights, wipers, windows</text><text x=\"532.0\" y=\"80\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">climate</text><rect x=\"10\" y=\"134\" width=\"300\" height=\"68\" rx=\"8\" fill=\"#10141C\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"151\" font-size=\"12\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">Driver assistance</text><text x=\"160.0\" y=\"170\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">radar, cameras: automatic braking, lane keeping</text><rect x=\"322\" y=\"134\" width=\"308\" height=\"68\" rx=\"8\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"476.0\" y=\"151\" font-size=\"12\" font-weight=\"700\" fill=\"#3A4658\" text-anchor=\"middle\">Infotainment</text><text x=\"476.0\" y=\"170\" font-size=\"11\" font-weight=\"400\" fill=\"#EAEFF6\" text-anchor=\"middle\">screen, audio, navigation, cellular modem</text><text x=\"320\" y=\"222\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">dozens of control units, each with its own sensors and firmware, joined by networks</text></svg>"
          ],
          [
            "table",
            [
              "ECU",
              "Reads",
              "Controls",
              "Timing"
            ],
            [
              [
                "Engine control",
                "Crank position, throttle, oxygen, air temperature",
                "Fuel injectors, spark, throttle",
                "Hard: sub-millisecond"
              ],
              [
                "Anti-lock brakes and stability",
                "Four wheel-speed sensors, steering angle, yaw rate",
                "Brake pressure valves and pump",
                "Hard: many times a second"
              ],
              [
                "Airbag",
                "Crash accelerometers",
                "Inflator igniters",
                "Hard: decision in a few tens of milliseconds"
              ],
              [
                "Body control",
                "Door and key signals, light switches",
                "Locks, lights, windows, wipers",
                "Soft"
              ],
              [
                "Battery management (electric cars)",
                "Voltage and temperature of each cell",
                "Charging, contactors, cooling",
                "Hard for safety limits"
              ],
              [
                "Infotainment and telematics",
                "Touch, voice, GPS, cellular",
                "Screen, speakers, modem",
                "Soft"
              ]
            ]
          ]
        ]
      },
      {
        "h": "Real time, in numbers",
        "b": [
          [
            "p",
            "<b>Engine timing.</b> At 6,000 rpm the crankshaft turns 100 times a second, so one revolution takes 60 &divide; 6,000 = <b>10 ms</b> and one degree of rotation lasts 10 ms &divide; 360 = <b>27.8 &micro;s</b>. The controller fires each spark and injector at a particular crank angle, so a timing error of just 100 &micro;s is 100 &divide; 27.8 = <b>3.6 degrees</b> of crank angle, enough to change the engine's performance and its emissions. That is why engine control cannot run on a general operating system that might pause for a millisecond."
          ],
          [
            "slider",
            {
              "label": "Engine speed",
              "min": 600,
              "max": 8000,
              "step": 100,
              "val": 6000,
              "unit": " rpm",
              "f": "function(x){var rev = 60000 / x; return 'One revolution = ' + rev.toFixed(1) + ' ms; one degree of crank angle = ' + (rev / 360 * 1000).toFixed(1) + ' microseconds; a 100 microsecond timing error is ' + (100 / (rev / 360 * 1000)).toFixed(1) + ' degrees.';}"
            }
          ],
          [
            "p",
            "<b>Wheel speed.</b> Each wheel has a toothed <b>tone ring</b> and a sensor that produces a pulse for every tooth (the pulse-counting sensor of lesson 3.1). With 48 teeth on a wheel whose circumference is 2.0 m, a car at 25 m/s turns the wheel 25 &divide; 2.0 = 12.5 times a second, giving 12.5 &times; 48 = <b>600 pulses a second</b>. The brake controller compares the four wheels. The <b>slip ratio</b> is (vehicle speed &minus; wheel speed) &divide; vehicle speed. If the car is at 25 m/s and one wheel's rim speed is 21 m/s, the slip is (25 &minus; 21) &divide; 25 = <b>16%</b>. Anti-lock braking releases and re-applies pressure to hold the slip near 10 to 20%, where tires grip best, and does it many times a second."
          ],
          [
            "predict",
            {
              "q": "At 3,000 rpm, how long does one engine revolution take?",
              "opts": [
                "20 ms",
                "10 ms",
                "2 ms"
              ],
              "ans": 0,
              "why": "3,000 rpm is 50 revolutions a second, so one takes 1/50 s = 20 ms."
            }
          ],
          [
            "predict",
            {
              "q": "A car travels at 20 m/s and one wheel's rim speed is 16 m/s. What is the slip ratio?",
              "opts": [
                "20%",
                "25%",
                "80%"
              ],
              "ans": 0,
              "why": "(20 - 16) / 20 = 0.20, so 20% slip."
            }
          ]
        ]
      },
      {
        "h": "The environment is hostile",
        "b": [
          [
            "table",
            [
              "Condition",
              "What a car ECU must survive",
              "Compare with"
            ],
            [
              [
                "Temperature",
                "&minus;40 to +125 &deg;C or more (automotive-grade parts, lesson 1.3)",
                "A desk laptop: 10 to 35 &deg;C"
              ],
              [
                "Supply voltage",
                "Nominally 12 V, about 14 V while charging, a dip toward 6 V or lower while the starter cranks, and short spikes of tens of volts when large loads switch off (a 'load dump')",
                "A phone charger: a steady 5 V"
              ],
              [
                "Vibration and moisture",
                "Years of road shock, salt, humidity and condensation",
                "A living room"
              ],
              [
                "Electrical noise",
                "Ignition, motors, radios and wiring running next to each other",
                "A quiet bench"
              ],
              [
                "Lifetime",
                "Fifteen years or more, hundreds of thousands of kilometers, no reboot by a user",
                "A phone: three years"
              ]
            ]
          ],
          [
            "p",
            "Safety-related ECUs follow the standard from lesson 1.4, ISO 26262, which assigns each function an ASIL level from A to D and demands more evidence of correctness at higher levels. A braking system must <b>degrade safely</b>: if the electronics fail, the driver must still have a hydraulic brake. A <b>watchdog timer</b> resets an ECU that stops responding. And updates are now often delivered <b>over the air</b>, which fixes bugs without a visit to the dealer but also creates a path for a mistake, or an attacker, to reach many cars at once."
          ],
          [
            "predict",
            {
              "q": "Why can't engine timing be handled by a program that might pause for a few milliseconds?",
              "opts": [
                "At high rpm one degree of crank angle lasts only tens of microseconds",
                "Engines do not use computers",
                "Milliseconds are too long to measure"
              ],
              "ans": 0,
              "why": "The spark and fuel events are tied to crank angle, and at 6,000 rpm one degree is only 27.8 microseconds, so a millisecond pause is many degrees of error."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. At 4,500 rpm, calculate the revolution time and the duration of one degree of crank angle."
          ],
          [
            "hint",
            "2. A wheel has a tone ring with 60 teeth and a circumference of 1.9 m. How many pulses a second does the sensor produce at 30 m/s?"
          ],
          [
            "hint",
            "3. A car is at 30 m/s and a locked wheel is at 0 m/s. State the slip ratio, and what the ABS controller does."
          ],
          [
            "hint",
            "4. List three ways a car's electronics environment is harsher than a school laptop's, and one engineering response to each."
          ]
        ]
      }
    ],
    "id": "8.1",
    "lessonFile": "8-1.html",
    "codehs": "Unit 8: On the Road and at the Intersection",
    "tags": [
      "Lesson 8.1"
    ]
  };

  D["8.2"] = {
    "title": "The Car's Network: CAN Bus",
    "deck": "ECUs share two wires called the CAN bus. Every device hears every message, and the most important message always gets through first. The design is brilliant for reliability, and, as lesson 8.5 shows, it has no built-in defense against a device that lies.",
    "sections": [
      {
        "h": "Two wires, many nodes",
        "b": [
          [
            "p",
            "<b>CAN</b> (Controller Area Network), developed by Bosch in the 1980s, connects ECUs with a twisted pair, <b>CAN High</b> and <b>CAN Low</b>, as a differential bus like RS-485 in lesson 6.7. Both wires rest at about 2.5 V (a <b>recessive</b> 1). To send a <b>dominant</b> 0, a node drives CAN High up to about 3.5 V and CAN Low down to about 1.5 V. Because one dominant node overrides any number of recessive ones, the bus behaves like a wired AND. A <b>120 &Omega;</b> resistor at each end of the bus absorbs reflections, so a technician measuring across an unpowered bus should find 60 &Omega;. Typical car buses run at 500 kb/s, with CAN FD reaching several Mb/s in its data phase."
          ]
        ]
      },
      {
        "h": "Messages and IDs",
        "b": [
          [
            "p",
            "CAN has no addresses. A message has an <b>ID</b> (11 bits in the standard format, so 2,048 possible IDs) that says <i>what it is about</i>, and every node receives it and decides whether it cares. The data is 0 to 8 bytes (up to 64 in CAN FD), followed by a 15-bit CRC for error checking and an acknowledgement slot."
          ],
          [
            "table",
            [
              "Field",
              "Bits",
              "Job"
            ],
            [
              [
                "Start of frame",
                "1",
                "Wakes receivers"
              ],
              [
                "ID",
                "11",
                "Says what the message is, and sets its priority"
              ],
              [
                "Control (RTR, IDE, reserved, DLC)",
                "7",
                "How many data bytes follow"
              ],
              [
                "Data",
                "0 to 64",
                "The payload"
              ],
              [
                "CRC",
                "15 + 1",
                "Detects errors"
              ],
              [
                "ACK",
                "2",
                "Any receiver that got it correctly pulls a 0"
              ],
              [
                "End of frame",
                "7",
                "Frame over"
              ]
            ]
          ],
          [
            "p",
            "The meaning of the bytes is not in the message. It is in a design document that every maker's engineers agree on. For example, ID 0x1A0 might carry vehicle speed in its first two bytes in units of 0.01 km/h:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "data = bytes([0x0B, 0xB8, 0x00, 0x00])",
                "raw = data[0] * 256 + data[1]",
                "speed = raw * 0.01",
                "print(speed)"
              ],
              "steps": [
                [
                  0,
                  {
                    "data": "b'\\x0b\\xb8\\x00\\x00'"
                  },
                  "",
                  "Four data bytes from a CAN message. By agreement among the designers, the first two bytes carry the vehicle speed."
                ],
                [
                  1,
                  {
                    "data": "b'\\x0b\\xb8\\x00\\x00'",
                    "raw": "3000"
                  },
                  "",
                  "Combine the two bytes into one 16-bit number: 11 x 256 + 184 = 3,000."
                ],
                [
                  2,
                  {
                    "data": "b'\\x0b\\xb8\\x00\\x00'",
                    "raw": "3000",
                    "speed": "30.0"
                  },
                  "",
                  "The designers decided one unit is 0.01 km/h, so scale it."
                ],
                [
                  3,
                  {
                    "data": "b'\\x0b\\xb8\\x00\\x00'",
                    "raw": "3000",
                    "speed": "30.0"
                  },
                  "30.0",
                  "30.0 km/h. Notice that nothing in the message says it is a speed: the meaning lives in a document that every node agrees on."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Worked example: frame time.</b> A standard frame with 8 data bytes is 1 + 11 + 7 + 64 + 16 + 2 + 7 = <b>108 bits</b> (plus a 3-bit gap, and extra stuffed bits: after five identical bits the sender inserts an opposite bit to keep the clock synchronized, adding up to about 20% in the worst case). At 500 kb/s, 108 bits take 108 &divide; 500,000 = <b>216 &micro;s</b>. A message sent every 10 ms therefore uses 216 &micro;s &divide; 10 ms = <b>2.16%</b> of the bus."
          ],
          [
            "slider",
            {
              "label": "Messages on the bus, each 8 bytes, sent every 10 ms (500 kb/s)",
              "min": 1,
              "max": 60,
              "step": 1,
              "val": 20,
              "unit": " messages",
              "f": "function(x){var load = x * 108 / 500000 / 0.010 * 100; return 'Bus load = ' + x + ' x 2.16% = ' + load.toFixed(0) + '%.' + (load > 100 ? ' IMPOSSIBLE: the bus cannot carry this much. Messages would be delayed or lost.' : (load > 50 ? ' Heavy: engineers usually design to keep it below about 50 to 70% so that urgent messages are never late.' : ' Comfortable.'));}"
            }
          ],
          [
            "predict",
            {
              "q": "A CAN message of 108 bits is sent on a 500 kb/s bus. How long does it take?",
              "opts": [
                "216 microseconds",
                "2.16 milliseconds",
                "21.6 microseconds"
              ],
              "ans": 0,
              "why": "108 / 500,000 = 0.000216 s = 216 microseconds."
            }
          ],
          [
            "predict",
            {
              "q": "A bus carries 30 messages, each 108 bits, every 10 ms at 500 kb/s. What is the bus load?",
              "opts": [
                "About 65%",
                "About 30%",
                "About 100%"
              ],
              "ans": 0,
              "why": "Each uses 2.16%, so 30 x 2.16% = 64.8%."
            }
          ]
        ]
      },
      {
        "h": "Arbitration: the lowest ID wins",
        "b": [
          [
            "p",
            "If two nodes start sending at the same moment, there is no collision and no lost message. Each node listens to the bus while it sends its ID. A node that sends a recessive 1 but reads a dominant 0 knows that someone with a <b>lower ID</b> is also sending, so it stops and waits. The winner continues without losing a bit. This is <b>bitwise arbitration</b>, and it gives priority for free: the lower the ID, the more important the message."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 218\" role=\"img\" aria-label=\"CAN arbitration: node A with the lower ID wins at bit 9 while node B withdraws\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"214\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">both nodes send their ID bits together; a dominant 0 beats a 1</text><line x1=\"100\" y1=\"34\" x2=\"100\" y2=\"196\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"131.0\" y=\"206\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">bit 10</text><line x1=\"162\" y1=\"34\" x2=\"162\" y2=\"196\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"193.0\" y=\"206\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">bit 9</text><line x1=\"224\" y1=\"34\" x2=\"224\" y2=\"196\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"255.0\" y=\"206\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">bit 8</text><line x1=\"286\" y1=\"34\" x2=\"286\" y2=\"196\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"317.0\" y=\"206\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">bit 7</text><line x1=\"348\" y1=\"34\" x2=\"348\" y2=\"196\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"379.0\" y=\"206\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">bit 6</text><polyline points=\"100,64 162,64 162,64 224,64 224,64 224,40 286,40 286,40 286,64 348,64 348,64 410,64\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"88\" y=\"58\" font-size=\"12\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"end\">Node A</text><text x=\"418\" y=\"56\" font-size=\"11\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"start\">ID 0x100</text><polyline points=\"100,114 162,114 162,114 162,90 224,90 224,90 286,90 286,90 348,90 348,90 410,90\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"88\" y=\"108\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"end\">Node B</text><text x=\"418\" y=\"106\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">ID 0x200 (stops at bit 9)</text><polyline points=\"100,174 162,174 162,174 224,174 224,174 224,150 286,150 286,150 286,174 348,174 348,174 410,174\" fill=\"none\" stroke=\"#34D399\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"88\" y=\"168\" font-size=\"12\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"end\">Bus</text><text x=\"418\" y=\"166\" font-size=\"11\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">A's bits (A wins)</text><text x=\"193.0\" y=\"82\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">B sends 1 but the bus is 0:</text><text x=\"193.0\" y=\"140\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">B drops out</text></svg>"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "a = 0x100",
                "b = 0x200",
                "winner = None",
                "for bit in range(10, -1, -1):",
                "    abit = (a >> bit) & 1",
                "    bbit = (b >> bit) & 1",
                "    if abit != bbit:",
                "        winner = 'A' if abit == 0 else 'B'",
                "        break",
                "print(winner)"
              ],
              "steps": [
                [
                  0,
                  {
                    "a": "256"
                  },
                  "",
                  "Node A wants to send ID 0x100 (binary 001 0000 0000)."
                ],
                [
                  1,
                  {
                    "a": "256",
                    "b": "512"
                  },
                  "",
                  "Node B wants to send ID 0x200 (binary 010 0000 0000)."
                ],
                [
                  2,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None"
                  },
                  "",
                  "Nobody has won yet."
                ],
                [
                  3,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "10"
                  },
                  "",
                  "Compare the 11 ID bits from the most significant (bit 10) down to the least."
                ],
                [
                  4,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "10",
                    "abit": "0"
                  },
                  "",
                  "The bit that node A puts on the bus."
                ],
                [
                  5,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "10",
                    "abit": "0",
                    "bbit": "0"
                  },
                  "",
                  "The bit that node B puts on the bus."
                ],
                [
                  6,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "10",
                    "abit": "0",
                    "bbit": "0"
                  },
                  "",
                  "When they differ, the node sending 0 (dominant) wins, because a 0 overrides a 1 on the wire."
                ],
                [
                  3,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "0"
                  },
                  "",
                  "Compare the 11 ID bits from the most significant (bit 10) down to the least."
                ],
                [
                  4,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "0"
                  },
                  "",
                  "The bit that node A puts on the bus."
                ],
                [
                  5,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "1"
                  },
                  "",
                  "The bit that node B puts on the bus."
                ],
                [
                  6,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "None",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "1"
                  },
                  "",
                  "When they differ, the node sending 0 (dominant) wins, because a 0 overrides a 1 on the wire."
                ],
                [
                  7,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "A",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "1"
                  },
                  "",
                  "A sent a 0 and B sent a 1, so A wins; B sees a 0 where it sent 1 and stops sending."
                ],
                [
                  8,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "A",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "1"
                  },
                  "",
                  "No more comparing: the winner is decided."
                ],
                [
                  9,
                  {
                    "a": "256",
                    "b": "512",
                    "winner": "A",
                    "bit": "9",
                    "abit": "0",
                    "bbit": "1"
                  },
                  "A",
                  "A wins: the message with the lower ID has priority."
                ]
              ]
            }
          ],
          [
            "p",
            "So a crash signal is given a low ID and can never be delayed by a radio update with a high one. The same property can be abused: a node that sends the lowest possible ID, constantly, wins every arbitration and leaves the bus no room for anyone else. At 500 kb/s, a node sending back-to-back frames of 108 bits needs only 108 &divide; 500,000 = 216 &micro;s per frame to use 100% of the bus, and every other message is then starved. CAN trusts every node on it. That trust is the weakness the next lessons examine."
          ]
        ]
      },
      {
        "h": "Other in-vehicle networks",
        "b": [
          [
            "table",
            [
              "Network",
              "Speed",
              "Cost",
              "Used for"
            ],
            [
              [
                "LIN",
                "up to 19.2 kb/s",
                "Lowest",
                "Seat, mirror and window switches"
              ],
              [
                "CAN",
                "125 kb/s to 1 Mb/s",
                "Low",
                "Powertrain, chassis, body"
              ],
              [
                "CAN FD",
                "up to several Mb/s",
                "Low",
                "Newer high-data-rate control"
              ],
              [
                "FlexRay",
                "10 Mb/s",
                "Higher",
                "Time-triggered safety systems (less used now)"
              ],
              [
                "Automotive Ethernet",
                "100 Mb/s and up",
                "Higher",
                "Cameras, radar data, infotainment, backbones"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "Node A sends ID 0x0C0 and node B sends ID 0x1F0 at the same time. Which message goes first?",
              "opts": [
                "0x0C0, the lower ID",
                "0x1F0, the higher ID",
                "Both are lost"
              ],
              "ans": 0,
              "why": "The lower ID has more leading dominant 0 bits and wins arbitration; the other node waits and retries."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the time of a 108-bit frame at 250 kb/s and at 1 Mb/s, and the bus load of 40 such frames every 20 ms at 500 kb/s."
          ],
          [
            "hint",
            "2. Three nodes send IDs 0x2A0, 0x0F5 and 0x7FF together. Put them in the order the bus will carry them."
          ],
          [
            "hint",
            "3. A message carries the bytes 0x13 0x88 for an engine speed in units of 0.25 rpm. Decode it."
          ],
          [
            "hint",
            "4. Explain why a node that sends constant ID 0x000 messages can disable the whole bus, using the arbitration rule."
          ]
        ]
      }
    ],
    "id": "8.2",
    "lessonFile": "8-2.html",
    "codehs": "Unit 8: On the Road and at the Intersection",
    "tags": [
      "Lesson 8.2"
    ]
  };

  D["8.3"] = {
    "title": "Traffic Lights as State Machines",
    "deck": "A traffic light is a state machine with timed transitions. Adding a vehicle detector and a pedestrian button turns it into a controller that reacts to the world, and the engineering of its timing rests on physics and on one overriding rule: never show conflicting greens.",
    "sections": [
      {
        "h": "From a timer to a controller",
        "b": [
          [
            "p",
            "A simple light moves through Green, Yellow and Red, and back to Green. Each state holds for a set time. Many old lights work this way, <b>fixed-time</b>, running the same cycle all day. The timer is an input too: the controller reads its clock and decides when the state should change."
          ],
          [
            "p",
            "An <b>actuated</b> signal adds sensors. A common one is the <b>inductive loop</b>: a loop of wire cut into the pavement is part of an oscillator circuit. A metal vehicle above it lowers the loop's inductance, which raises the oscillator's frequency, and the controller reads that shift as 'a car is here'. Cameras and radar detectors do the same job without cutting the road. With detectors the controller can end a green early when nobody is waiting, and extend it, up to a maximum, when cars keep coming."
          ]
        ]
      },
      {
        "h": "Timing from physics",
        "b": [
          [
            "p",
            "The durations are not guesses. Engineers calculate them. A widely used formula for the <b>yellow change interval</b> is <b>Y = t + v &divide; (2a)</b>, where <i>t</i> is a driver's perception-reaction time (about 1.0 s), <i>v</i> is the approach speed, and <i>a</i> is a comfortable braking deceleration (about 3.05 m/s&sup2;). <b>Worked example.</b> At 35 mph (15.65 m/s): Y = 1.0 + 15.65 &divide; (2 &times; 3.05) = 1.0 + 2.57 = <b>3.6 s</b>."
          ],
          [
            "p",
            "The <b>all-red clearance</b> gives the last car time to clear the intersection before the cross street goes green: <b>R = (w + L) &divide; v</b>, where <i>w</i> is the width to cross and <i>L</i> a vehicle's length. For a 20 m crossing and a 6 m vehicle at 15.65 m/s: R = 26 &divide; 15.65 = <b>1.7 s</b>."
          ],
          [
            "slider",
            {
              "label": "Approach speed",
              "min": 15,
              "max": 55,
              "step": 5,
              "val": 35,
              "unit": " mph",
              "f": "function(x){var v = x * 0.44704, y = 1.0 + v / (2 * 3.05), r = (20 + 6) / v; return x + ' mph = ' + v.toFixed(1) + ' m/s.  Yellow = ' + y.toFixed(1) + ' s.  All-red for a 20 m crossing = ' + r.toFixed(1) + ' s.';}"
            }
          ],
          [
            "p",
            "<b>Pedestrians.</b> The walking clearance uses a design walking speed of about 1.07 m/s (3.5 ft/s). To cross an 18 m road takes 18 &divide; 1.07 = <b>16.8 s</b>, which is why a wide road needs a long 'flashing don't walk' interval. <b>Coordination:</b> signals on one street can be timed so cars released from one light meet green at the next, a 'green wave'. With lights 400 m apart and traffic moving at 13.4 m/s (30 mph), the offset between them should be 400 &divide; 13.4 = <b>29.9 s</b>."
          ],
          [
            "predict",
            {
              "q": "Using Y = 1.0 + v / (2 x 3.05), what yellow time suits an approach speed of 20 m/s?",
              "opts": [
                "About 4.3 s",
                "About 2.0 s",
                "About 8 s"
              ],
              "ans": 0,
              "why": "20 / 6.1 = 3.28, plus 1.0 is 4.28 s."
            }
          ],
          [
            "predict",
            {
              "q": "How long does a pedestrian need to cross a 24 m road at 1.07 m/s?",
              "opts": [
                "About 22 s",
                "About 11 s",
                "About 45 s"
              ],
              "ans": 0,
              "why": "24 / 1.07 = 22.4 s."
            }
          ]
        ]
      },
      {
        "h": "Requests and safe changes",
        "b": [
          [
            "p",
            "A pedestrian button sets a <b>request flag</b>. The controller does not change the light right away. It waits until the minimum green has run and the change is safe, because a light that flips the instant someone presses can trap cars in the intersection, and one that never serves requests teaches people to cross against it. The flag is cleared only once the request has been served."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "state = 'MAIN_GREEN'",
                "request = False",
                "for t in range(1, 8):",
                "    if t == 2:",
                "        request = True",
                "    if state == 'MAIN_GREEN' and request and t >= 4:",
                "        state = 'MAIN_YELLOW'",
                "    elif state == 'MAIN_YELLOW':",
                "        state = 'WALK'",
                "        request = False",
                "    elif state == 'WALK' and t >= 6:",
                "        state = 'MAIN_GREEN'",
                "    print(t, state)"
              ],
              "steps": [
                [
                  0,
                  {
                    "state": "MAIN_GREEN"
                  },
                  "",
                  "The main road has the green."
                ],
                [
                  1,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False"
                  },
                  "",
                  "No pedestrian is waiting yet."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  10,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "",
                  "After the walk interval (until second 6 here), traffic gets its green back."
                ],
                [
                  12,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "1"
                  },
                  "1 MAIN_GREEN",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "2"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "2"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  4,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "2"
                  },
                  "",
                  "The press only sets a flag. It does not change the light."
                ],
                [
                  5,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "2"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "2"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  10,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "2"
                  },
                  "",
                  "After the walk interval (until second 6 here), traffic gets its green back."
                ],
                [
                  12,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "2"
                  },
                  "2 MAIN_GREEN",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  10,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "",
                  "After the walk interval (until second 6 here), traffic gets its green back."
                ],
                [
                  12,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "3"
                  },
                  "3 MAIN_GREEN",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "4"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "4"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "MAIN_GREEN",
                    "request": "True",
                    "t": "4"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  6,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "4"
                  },
                  "",
                  "Now it is safe to start the yellow."
                ],
                [
                  12,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "4"
                  },
                  "4 MAIN_YELLOW",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "5"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "5"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "5"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "MAIN_YELLOW",
                    "request": "True",
                    "t": "5"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  8,
                  {
                    "state": "WALK",
                    "request": "True",
                    "t": "5"
                  },
                  "",
                  "The WALK phase begins."
                ],
                [
                  9,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "5"
                  },
                  "",
                  "Clear the request, so the next cycle does not serve it again."
                ],
                [
                  12,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "5"
                  },
                  "5 WALK",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  10,
                  {
                    "state": "WALK",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "After the walk interval (until second 6 here), traffic gets its green back."
                ],
                [
                  11,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "6"
                  },
                  "",
                  "Back to the main-road green."
                ],
                [
                  12,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "6"
                  },
                  "6 MAIN_GREEN",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "Simulate seven seconds."
                ],
                [
                  3,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "A pedestrian presses the button at second 2."
                ],
                [
                  5,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "The light may change only once the minimum green has run (here, from second 4) and a request is waiting."
                ],
                [
                  7,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "After the yellow, the pedestrians are served."
                ],
                [
                  10,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "After the walk interval (until second 6 here), traffic gets its green back."
                ],
                [
                  12,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "7 MAIN_GREEN",
                  "Report the second and the state."
                ],
                [
                  2,
                  {
                    "state": "MAIN_GREEN",
                    "request": "False",
                    "t": "7"
                  },
                  "",
                  "Simulate seven seconds."
                ]
              ]
            }
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 176\" role=\"img\" aria-label=\"a timeline of a traffic signal cycle: north-south green, yellow, all red, walk, east-west green, yellow, all red\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"172\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">one cycle of the sample controller (seconds in each phase)</text><rect x=\"20\" y=\"36\" width=\"126.3\" height=\"40\" fill=\"#10141C\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"83.15789473684211\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">8</text><line x1=\"83.15789473684211\" y1=\"78\" x2=\"83.15789473684211\" y2=\"88\" stroke=\"#34D399\" stroke-width=\"1\"/><text x=\"83.15789473684211\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">NS green</text><rect x=\"146.3\" y=\"36\" width=\"63.2\" height=\"40\" fill=\"#10141C\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"177.89473684210526\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">4</text><line x1=\"177.89473684210526\" y1=\"78\" x2=\"177.89473684210526\" y2=\"104\" stroke=\"#FDD877\" stroke-width=\"1\"/><text x=\"177.89473684210526\" y=\"116\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">NS yellow</text><rect x=\"209.5\" y=\"36\" width=\"31.6\" height=\"40\" fill=\"#10141C\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"225.26315789473685\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">2</text><line x1=\"225.26315789473685\" y1=\"78\" x2=\"225.26315789473685\" y2=\"88\" stroke=\"#FCA5A5\" stroke-width=\"1\"/><text x=\"225.26315789473685\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">all red</text><rect x=\"241.1\" y=\"36\" width=\"157.9\" height=\"40\" fill=\"#10141C\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"320.0\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">10</text><line x1=\"320.0\" y1=\"78\" x2=\"320.0\" y2=\"104\" stroke=\"#5FD8DF\" stroke-width=\"1\"/><text x=\"320.0\" y=\"116\" font-size=\"10.5\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">WALK</text><rect x=\"398.9\" y=\"36\" width=\"126.3\" height=\"40\" fill=\"#10141C\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"462.1052631578947\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">8</text><line x1=\"462.1052631578947\" y1=\"78\" x2=\"462.1052631578947\" y2=\"88\" stroke=\"#34D399\" stroke-width=\"1\"/><text x=\"462.1052631578947\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">EW green</text><rect x=\"525.3\" y=\"36\" width=\"63.2\" height=\"40\" fill=\"#10141C\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"556.8421052631578\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">4</text><line x1=\"556.8421052631578\" y1=\"78\" x2=\"556.8421052631578\" y2=\"104\" stroke=\"#FDD877\" stroke-width=\"1\"/><text x=\"556.8421052631578\" y=\"116\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">EW yellow</text><rect x=\"588.4\" y=\"36\" width=\"31.6\" height=\"40\" fill=\"#10141C\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"604.2105263157894\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">2</text><line x1=\"604.2105263157894\" y1=\"78\" x2=\"604.2105263157894\" y2=\"88\" stroke=\"#FCA5A5\" stroke-width=\"1\"/><text x=\"604.2105263157894\" y=\"100\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">all red</text><text x=\"320\" y=\"142\" font-size=\"12\" font-weight=\"700\" fill=\"#8B9AAE\" text-anchor=\"middle\">total 38 s</text><text x=\"320\" y=\"160\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">all-red intervals let the intersection clear; WALK runs only if a pedestrian asked</text></svg>"
          ]
        ]
      },
      {
        "h": "Safety is a hardware promise",
        "b": [
          [
            "p",
            "Software has bugs, and the one thing a signal must never do is show conflicting greens. So the controller is backed by a separate <b>conflict monitor</b>, a small independent circuit that watches the actual signals going to the lamps. If it ever sees two conflicting greens, or a green with no red where there should be one, it overrides the controller and puts the intersection into <b>flashing red</b> (or flashing yellow on the main road), a safe state that needs no timing at all. This is the principle of lesson 2.7: two independent protections. A controller's own software must also treat an unknown state as unsafe and go to all-red, as the program in lesson 8.6 does."
          ],
          [
            "predict",
            {
              "q": "Why does an intersection controller have a separate conflict monitor instead of relying on its own software?",
              "opts": [
                "A software bug must not be able to cause conflicting greens, so an independent check forces a safe state",
                "To save electricity",
                "To make the lights brighter"
              ],
              "ans": 0,
              "why": "An independent monitor protects against faults in the very software it is watching."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the yellow interval and the all-red interval for 45 mph, a 24 m crossing and a 7 m vehicle."
          ],
          [
            "hint",
            "2. An actuated light has a minimum green of 10 s and a maximum of 30 s. Describe what it does when no car arrives after the first 10 s, and when cars keep arriving."
          ],
          [
            "hint",
            "3. A 6-lane road is 21 m wide. Calculate the pedestrian crossing time and say how it changes the cycle."
          ],
          [
            "hint",
            "4. Why should a pedestrian request be stored, not acted on immediately?"
          ]
        ]
      }
    ],
    "id": "8.3",
    "lessonFile": "8-3.html",
    "codehs": "Unit 8: On the Road and at the Intersection",
    "tags": [
      "Lesson 8.3"
    ]
  };

  D["8.4"] = {
    "title": "Sensors for Driving",
    "deck": "A car that helps the driver, or drives itself, needs to know what is around it. It uses several sensors at once, because each has conditions in which it is blind. Combining their answers is an engineering problem with numbers behind it.",
    "sections": [
      {
        "h": "The sensor toolkit",
        "b": [
          [
            "table",
            [
              "Sensor",
              "How it works",
              "Strengths",
              "Weaknesses",
              "Typical range"
            ],
            [
              [
                "Radar (77 GHz)",
                "Radio waves; echo time gives distance, frequency shift gives speed",
                "Works in rain, fog and dark; measures speed directly",
                "Coarse shape detail; confused by metal clutter",
                "to 200 m or more"
              ],
              [
                "Lidar",
                "Laser pulses; echo time builds a 3-D point cloud",
                "Precise shapes and distances",
                "Costly; affected by heavy rain, fog and dust",
                "to 100 to 250 m"
              ],
              [
                "Camera",
                "Light, read by image-recognition software",
                "Reads signs, lines and colors; cheap",
                "Blinded by glare; poor in darkness and fog; needs software to interpret",
                "to 150 m or more"
              ],
              [
                "Ultrasonic",
                "Sound echoes (lesson 3.3)",
                "Cheap; good at short range",
                "Only a few meters",
                "up to about 5 m"
              ],
              [
                "GNSS and inertial sensors",
                "Satellite position plus gyroscopes and accelerometers",
                "Global position and motion",
                "Satellite signals fail in tunnels and between tall buildings",
                "global"
              ]
            ]
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 238\" role=\"img\" aria-label=\"a top view of a car showing coverage cones for long-range radar, forward camera, corner radars and ultrasonic sensors\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"234\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polygon points=\"320,94 329.2,-10.6 310.8,-10.6\" fill=\"#FDD877\" fill-opacity=\"0.35\" stroke=\"#FDD877\" stroke-width=\"1.2\"/><polygon points=\"320,94 353.8,21.5 286.2,21.5\" fill=\"#5FD8DF\" fill-opacity=\"0.22\" stroke=\"#5FD8DF\" stroke-width=\"1.2\"/><polygon points=\"336,92 379.8,88.2 339.8,48.2\" fill=\"#34D399\" fill-opacity=\"0.3\" stroke=\"#34D399\" stroke-width=\"1.2\"/><polygon points=\"304,92 300.2,48.2 260.2,88.2\" fill=\"#34D399\" fill-opacity=\"0.3\" stroke=\"#34D399\" stroke-width=\"1.2\"/><polygon points=\"336,148 339.8,191.8 379.8,151.8\" fill=\"#34D399\" fill-opacity=\"0.3\" stroke=\"#34D399\" stroke-width=\"1.2\"/><polygon points=\"304,148 260.2,151.8 300.2,191.8\" fill=\"#34D399\" fill-opacity=\"0.3\" stroke=\"#34D399\" stroke-width=\"1.2\"/><polygon points=\"320,148 298.2,179.1 341.8,179.1\" fill=\"#FCA5A5\" fill-opacity=\"0.25\" stroke=\"#FCA5A5\" stroke-width=\"1.2\"/><polygon points=\"320,92 330.3,77.3 309.7,77.3\" fill=\"#FCA5A5\" fill-opacity=\"0.25\" stroke=\"#FCA5A5\" stroke-width=\"1.2\"/><rect x=\"303\" y=\"92\" width=\"34\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#EAEFF6\" stroke-width=\"2\"/><text x=\"320\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">car</text><rect x=\"40\" y=\"187\" width=\"12\" height=\"12\" fill=\"#FDD877\" fill-opacity=\"0.6\" stroke=\"#FDD877\"/><text x=\"60\" y=\"197\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">long-range radar (narrow, far)</text><rect x=\"340\" y=\"187\" width=\"12\" height=\"12\" fill=\"#5FD8DF\" fill-opacity=\"0.6\" stroke=\"#5FD8DF\"/><text x=\"360\" y=\"197\" font-size=\"11\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"start\">forward camera (wide, medium range)</text><rect x=\"40\" y=\"205\" width=\"12\" height=\"12\" fill=\"#34D399\" fill-opacity=\"0.6\" stroke=\"#34D399\"/><text x=\"60\" y=\"215\" font-size=\"11\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">corner radars</text><rect x=\"340\" y=\"205\" width=\"12\" height=\"12\" fill=\"#FCA5A5\" fill-opacity=\"0.6\" stroke=\"#FCA5A5\"/><text x=\"360\" y=\"215\" font-size=\"11\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"start\">ultrasonic (parking)</text></svg>"
          ]
        ]
      },
      {
        "h": "The physics, in numbers",
        "b": [
          [
            "p",
            "<b>Radar speed.</b> At 77 GHz, the radio wavelength is &lambda; = c &divide; f = 3 &times; 10<sup>8</sup> &divide; 77 &times; 10<sup>9</sup> = <b>3.9 mm</b>. A target moving toward the radar at speed <i>v</i> shifts the echo frequency by the Doppler shift <b>f<sub>d</sub> = 2v &divide; &lambda;</b>. For a closing speed of 30 m/s: f<sub>d</sub> = 2 &times; 30 &divide; 0.0039 = <b>15.4 kHz</b>. The shift is large and easy to measure, so radar gets speed directly and instantly."
          ],
          [
            "p",
            "<b>Lidar timing.</b> Range is c &times; t &divide; 2. An object at 100 m returns the pulse after 2 &times; 100 &divide; (3 &times; 10<sup>8</sup>) = <b>667 ns</b>. To resolve a distance of 10 cm the sensor must measure time to 2 &times; 0.1 &divide; (3 &times; 10<sup>8</sup>) = <b>0.67 ns</b>, a timing precision of two thirds of a billionth of a second."
          ],
          [
            "p",
            "<b>Camera detail.</b> A camera with 1,920 pixels across a 60 degree field of view gives 60 &divide; 1,920 = 0.031 degrees per pixel. A car 1.8 m wide at 100 m subtends 1.8 &divide; 100 = 0.018 rad = 1.03 degrees, which is only <b>33 pixels</b> wide. At 200 m it would be about 16. That limits how early software can recognize what it sees. And at 30 frames a second a new image arrives only every 33 ms."
          ],
          [
            "predict",
            {
              "q": "A lidar pulse returns after 400 ns. How far away is the object? (c = 3 x 10^8 m/s)",
              "opts": [
                "60 m",
                "120 m",
                "30 m"
              ],
              "ans": 0,
              "why": "Distance = c x t / 2 = 3e8 x 400e-9 / 2 = 60 m."
            }
          ],
          [
            "predict",
            {
              "q": "Which sensor measures an object's speed most directly?",
              "opts": [
                "Radar, from the Doppler shift",
                "Ultrasonic",
                "A camera"
              ],
              "ans": 0,
              "why": "Radar reads the frequency shift of the echo, which gives closing speed in a single measurement."
            }
          ]
        ]
      },
      {
        "h": "Sensor fusion",
        "b": [
          [
            "p",
            "Every sensor gives an answer with an uncertainty. <b>Sensor fusion</b> combines them into one answer that is better than any single input. The simplest method is a weighted average where each sensor counts in proportion to how certain it is (weight = 1 &divide; variance). Run it for a radar that says 50.0 m &plusmn; 0.5 and a camera that says 51.5 m &plusmn; 2.0:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "radar, radar_sigma = 50.0, 0.5",
                "camera, camera_sigma = 51.5, 2.0",
                "w1 = 1 / radar_sigma ** 2",
                "w2 = 1 / camera_sigma ** 2",
                "fused = (radar * w1 + camera * w2) / (w1 + w2)",
                "print(round(fused, 2))"
              ],
              "steps": [
                [
                  0,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5"
                  },
                  "",
                  "The radar says the car ahead is 50.0 m away, with an uncertainty (standard deviation) of 0.5 m."
                ],
                [
                  1,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5",
                    "camera": "51.5",
                    "camera_sigma": "2.0"
                  },
                  "",
                  "The camera says 51.5 m, but it is less certain: 2.0 m."
                ],
                [
                  2,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5",
                    "camera": "51.5",
                    "camera_sigma": "2.0",
                    "w1": "4.0"
                  },
                  "",
                  "A weight is one over the variance. Small uncertainty means a big weight: 1 / 0.25 = 4."
                ],
                [
                  3,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5",
                    "camera": "51.5",
                    "camera_sigma": "2.0",
                    "w1": "4.0",
                    "w2": "0.25"
                  },
                  "",
                  "The camera's weight is 1 / 4 = 0.25."
                ],
                [
                  4,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5",
                    "camera": "51.5",
                    "camera_sigma": "2.0",
                    "w1": "4.0",
                    "w2": "0.25",
                    "fused": "50.0882"
                  },
                  "",
                  "A weighted average: the more certain sensor counts more."
                ],
                [
                  5,
                  {
                    "radar": "50.0",
                    "radar_sigma": "0.5",
                    "camera": "51.5",
                    "camera_sigma": "2.0",
                    "w1": "4.0",
                    "w2": "0.25",
                    "fused": "50.0882"
                  },
                  "50.09",
                  "50.09 m: very close to the radar, nudged slightly toward the camera."
                ]
              ]
            }
          ],
          [
            "p",
            "The fused distance is <b>50.09 m</b>, and its uncertainty falls to 1 &divide; &radic;(4 + 0.25) = <b>0.49 m</b>, better than either sensor alone. Fusion also covers for failures: if the camera is blinded by low sun, the radar and lidar still see the car ahead, and if the radar is confused by a bridge's metal, the camera can say there is no vehicle. Real systems use the more advanced Kalman filter, which also tracks how each object is moving over time, but the principle is the same."
          ]
        ]
      },
      {
        "h": "Why latency and range matter: stopping",
        "b": [
          [
            "p",
            "The distance needed to stop is the distance traveled during the system's delay plus the braking distance: <b>d = v &times; t + v<sup>2</sup> &divide; (2a)</b>. At 30 m/s (67 mph), with 8 m/s<sup>2</sup> of braking and a total system delay of 0.2 s (sensing, processing and the brakes starting to act): 30 &times; 0.2 + 900 &divide; 16 = 6 + 56.25 = <b>62 m</b>. An automatic-braking system has to detect and classify an obstacle <i>farther than that</i>, in the worst conditions, and every extra 100 ms of delay costs 3 m at this speed. In the earlier pipeline, a camera frame (33 ms) plus 50 ms of processing plus 100 ms for the brake actuator is 183 ms, or 5.5 m at 30 m/s."
          ],
          [
            "slider",
            {
              "label": "Vehicle speed",
              "min": 10,
              "max": 40,
              "step": 1,
              "val": 30,
              "unit": " m/s",
              "f": "function(x){var d = x * 0.2 + x * x / 16; return 'At ' + x + ' m/s (' + (x * 2.237).toFixed(0) + ' mph): stopping distance = ' + (x * 0.2).toFixed(1) + ' m during the 0.2 s delay + ' + (x * x / 16).toFixed(1) + ' m of braking = ' + d.toFixed(1) + ' m.';}"
            }
          ],
          [
            "predict",
            {
              "q": "At 20 m/s with 0.2 s of delay and 8 m/s^2 braking, what is the stopping distance?",
              "opts": [
                "29 m",
                "4 m",
                "50 m"
              ],
              "ans": 0,
              "why": "20 x 0.2 = 4 m, plus 400 / 16 = 25 m, total 29 m."
            }
          ]
        ]
      },
      {
        "h": "Levels of automation",
        "b": [
          [
            "table",
            [
              "Level",
              "Name",
              "Who is responsible"
            ],
            [
              [
                "0",
                "No automation",
                "The driver does everything (warnings may be given)"
              ],
              [
                "1",
                "Driver assistance",
                "The system helps with steering or speed, not both"
              ],
              [
                "2",
                "Partial automation",
                "The system steers and controls speed; the driver must supervise at all times"
              ],
              [
                "3",
                "Conditional automation",
                "The system drives in limited conditions; the driver must take over when asked"
              ],
              [
                "4",
                "High automation",
                "The system drives itself within a defined area or condition and needs no driver there"
              ],
              [
                "5",
                "Full automation",
                "The system drives anywhere a person could"
              ]
            ]
          ],
          [
            "p",
            "These are the six levels of the SAE J3016 standard. The hard engineering is the boundary between levels 2 and 3, where responsibility passes from the person to the machine, and a handover has to happen reliably in seconds."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the Doppler shift for a closing speed of 15 m/s at 77 GHz."
          ],
          [
            "hint",
            "2. Fuse a lidar reading of 80.0 m (sigma 0.2) with a radar reading of 80.6 m (sigma 0.6). Show the weights and the result."
          ],
          [
            "hint",
            "3. Calculate the stopping distance at 25 m/s with 0.3 s of delay and 7 m/s&sup2; of braking."
          ],
          [
            "hint",
            "4. List three conditions that defeat a camera, and for each name a sensor in the table that is not affected."
          ]
        ]
      }
    ],
    "id": "8.4",
    "lessonFile": "8-4.html",
    "codehs": "Unit 8: On the Road and at the Intersection",
    "tags": [
      "Lesson 8.4"
    ]
  };

  D["8.5"] = {
    "title": "Case File: Hacking a Moving Car",
    "deck": "In 2015, researchers showed they could control a moving Jeep through its entertainment system. The fix was a software update delivered to over a million vehicles. The case is the clearest lesson there is about what happens when a system built for entertainment is connected to a system that drives the car.",
    "sections": [
      {
        "h": "The case",
        "b": [
          [
            "p",
            "In 2015, two security researchers, Charlie Miller and Chris Valasek, showed they could reach a Jeep Cherokee's systems over its cellular connection. The entertainment unit was connected to the car's network, so they could send commands to parts that control steering and braking."
          ],
          [
            "p",
            "Chrysler recalled about 1.4 million vehicles and released a software update. The case is a lesson about what happens when a system built for entertainment is connected to a system that drives the car. The researchers reported the flaw to the manufacturer before they made it public, a practice called <b>responsible disclosure</b>."
          ]
        ]
      },
      {
        "h": "Why it happened",
        "b": [
          [
            "p",
            "The entertainment unit had a network connection, and the car's control network trusted messages from it. A message from a less important part of the car should not be able to control the brakes."
          ],
          [
            "p",
            "As publicly described, the attack was a chain. A network service on the entertainment unit could be reached over the cellular network. Once the researchers could run their own code there, they found that a second microcontroller in the unit, one that was connected to the car's internal buses, could be re-programmed. From it they could send messages onto the buses. Because a CAN bus has no way to check who sent a message (lesson 8.2), the receiving control units had no basis for refusing them. In the demonstrations, steering commands worked only at very low speed (for example when reversing). Commands affecting the engine, the transmission and the brakes were also demonstrated, in conditions the researchers controlled."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 200\" role=\"img\" aria-label=\"the path from the internet through the cell network and entertainment unit to the control bus, with a defense that could break the chain at each step\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"196\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"56\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"64.0\" y=\"77\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Internet</text><text x=\"64.0\" y=\"94\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">attacker</text><rect x=\"134\" y=\"56\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"192.0\" y=\"77\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Cell network</text><text x=\"192.0\" y=\"94\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">carrier</text><rect x=\"262\" y=\"56\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320.0\" y=\"77\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Entertainment</text><text x=\"320.0\" y=\"94\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">network service</text><rect x=\"390\" y=\"56\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"448.0\" y=\"77\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Second chip</text><text x=\"448.0\" y=\"94\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">can talk to CAN</text><rect x=\"518\" y=\"56\" width=\"116\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"576.0\" y=\"77\" font-size=\"11\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Control bus</text><text x=\"576.0\" y=\"94\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">brakes, steering</text><line x1=\"124\" y1=\"81\" x2=\"132\" y2=\"81\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"252\" y1=\"81\" x2=\"260\" y2=\"81\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"380\" y1=\"81\" x2=\"388\" y2=\"81\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"508\" y1=\"81\" x2=\"516\" y2=\"81\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"22\" font-size=\"12\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">the attack path, as publicly described: each hop trusted the one before it</text><line x1=\"130\" y1=\"108\" x2=\"130\" y2=\"126\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"130\" y=\"140\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">block the port</text><text x=\"130\" y=\"155\" font-size=\"10\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"middle\">(carrier)</text><line x1=\"258\" y1=\"108\" x2=\"258\" y2=\"126\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"258\" y=\"140\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">close services</text><text x=\"258\" y=\"155\" font-size=\"10\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"middle\">(least privilege)</text><line x1=\"386\" y1=\"108\" x2=\"386\" y2=\"126\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"386\" y=\"140\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">signed firmware</text><text x=\"386\" y=\"155\" font-size=\"10\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"middle\">(secure boot)</text><line x1=\"514\" y1=\"108\" x2=\"514\" y2=\"126\" stroke=\"#34D399\" stroke-width=\"1.5\"/><text x=\"514\" y=\"140\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">gateway filter</text><text x=\"514\" y=\"155\" font-size=\"10\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"middle\">(allow-list)</text><text x=\"320\" y=\"184\" font-size=\"11\" font-weight=\"400\" fill=\"#34D399\" text-anchor=\"middle\">green: defenses that each break the chain (defense in depth means several)</text></svg>"
          ],
          [
            "p",
            "Connect this to lesson 8.2. CAN trusts every node on the bus. That was a sensible design in the 1980s, when the only nodes were the car's own parts and nobody imagined a modem. It was never revisited when the car gained a radio link to the outside world."
          ]
        ]
      },
      {
        "h": "Thinking like a defender: threat modeling",
        "b": [
          [
            "p",
            "A <b>threat model</b> asks, before the product ships: what are we protecting, who might attack, how could they get in, and what stops them? Start with the entry points."
          ],
          [
            "table",
            [
              "Entry point",
              "Reach",
              "Example weakness",
              "Control"
            ],
            [
              [
                "Cellular modem and telematics",
                "Remote, from anywhere",
                "An exposed network service",
                "Close unused ports; carrier filtering; authenticate every command"
              ],
              [
                "Wi-Fi and Bluetooth",
                "Nearby",
                "A weak pairing method",
                "Strong pairing; limit what the interface can do"
              ],
              [
                "USB and media ports",
                "Physical",
                "Malicious files or updates",
                "Validate input; signed updates only"
              ],
              [
                "OBD-II diagnostic port",
                "Physical, inside the car",
                "Full access to the buses",
                "Gateway that restricts what the port can send"
              ],
              [
                "Key fob and tire-pressure radios",
                "Nearby radio",
                "Replayed or forged signals",
                "Rolling codes; authenticated messages"
              ],
              [
                "The update path itself",
                "Remote",
                "An unsigned update installs anything",
                "Cryptographic signatures; secure boot"
              ]
            ]
          ],
          [
            "p",
            "Rank them by how far away the attacker can be and how much damage a success causes. A remote entry point that reaches the brakes is the worst combination, and that is exactly what the Jeep had."
          ]
        ]
      },
      {
        "h": "Defenses, and their costs",
        "b": [
          [
            "table",
            [
              "Defense",
              "What it does",
              "Cost or limit"
            ],
            [
              [
                "Network segmentation and a gateway",
                "Keeps entertainment on a separate bus; the gateway forwards only an allow-list of message IDs",
                "More hardware and design effort; the allow-list must be right"
              ],
              [
                "Message authentication",
                "Each message carries a code that only legitimate senders can compute",
                "Takes space in the message and processing time"
              ],
              [
                "Secure boot and signed updates",
                "A control unit runs only code with a valid manufacturer signature",
                "Key management for many years"
              ],
              [
                "Minimizing services",
                "Fewer open ports and features means fewer ways in",
                "Fewer conveniences"
              ],
              [
                "Intrusion detection",
                "Watches the bus for messages at impossible rates or from the wrong node",
                "False alarms; must not itself be a risk"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: what authentication costs.</b> A classic CAN message has 8 data bytes. If 4 of them hold a truncated authentication code, only 4 bytes remain for data, half the capacity, unless the bus is upgraded to CAN FD (up to 64 bytes). The code is strong but not perfect: a 4-byte code can be guessed with probability 1 in 2<sup>32</sup> = 4.29 billion per try. An attacker sending 100 guesses a second would need on average more than a year (4.29 &times; 10<sup>9</sup> &divide; 100 = 4.3 &times; 10<sup>7</sup> s, about 1.4 years), and a receiver that notices a flood of bad codes can raise an alarm. Security is always a balance of strength, cost and what the system can afford."
          ],
          [
            "p",
            "<b>The recall.</b> A software fix has to reach every car. Reports at the time said the manufacturer mailed update drives to owners and had dealers install it, and the cellular carrier blocked the vulnerable access on its network as an immediate measure. An over-the-air update (lesson 8.1) would reach cars faster, which is a reason manufacturers want it, and also a reason that the update channel must be protected."
          ],
          [
            "predict",
            {
              "q": "Which defense would stop a message from the entertainment unit from reaching the brake controller, even if the entertainment unit were completely taken over?",
              "opts": [
                "A gateway that forwards only allowed message IDs between the buses",
                "A louder horn",
                "Making the screen brighter"
              ],
              "ans": 0,
              "why": "A gateway with an allow-list enforces the trust boundary in hardware, so a compromised unit cannot send brake messages across it."
            }
          ],
          [
            "predict",
            {
              "q": "Why is a remote entry point more dangerous than one that needs physical access?",
              "opts": [
                "An attacker can use it from far away, at scale, without touching the car",
                "It is always easier to build",
                "Physical access is impossible"
              ],
              "ans": 0,
              "why": "Remote access removes the need to be near the vehicle, so one flaw can be used against many cars."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Explain in your own words why the Jeep attack succeeded, naming the two design decisions (one about the entertainment unit, one about the bus) that allowed it."
          ],
          [
            "hint",
            "2. A 3-byte authentication code is added to an 8-byte CAN message. How many data bytes remain, and what is the chance of guessing the code in one try?"
          ],
          [
            "hint",
            "3. List four entry points of a car you know and rank them from most to least dangerous, with a reason for the order."
          ],
          [
            "hint",
            "4. A manufacturer is deciding whether to deliver security fixes over the air. Give two benefits and two risks."
          ]
        ]
      }
    ],
    "id": "8.5",
    "lessonFile": "8-5.html",
    "codehs": "Unit 8: On the Road and at the Intersection",
    "tags": [
      "Lesson 8.5"
    ]
  };

  D["8.6"] = {
    "title": "Unit Check: Intersection Controller Plan",
    "deck": "This unit ends with a design. Plan an intersection controller with timed states, a pedestrian request, and a safety rule that no two conflicting greens are ever shown. The worked example here is a complete, tested controller that you can read and then adapt to your own plan.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "The specification",
        "b": [
          [
            "table",
            [
              "Item",
              "Requirement"
            ],
            [
              [
                "Roads",
                "A north-south road (NS) and an east-west road (EW)"
              ],
              [
                "Phases",
                "NS green, NS yellow, all red, EW green, EW yellow, all red, plus a pedestrian WALK phase"
              ],
              [
                "Timing",
                "Green at least 8 s and at most 20 s; yellow 4 s; all-red 2 s; WALK 10 s"
              ],
              [
                "Inputs",
                "Is a vehicle waiting on the other road? Has a pedestrian pressed the button?"
              ],
              [
                "Behavior",
                "A green ends early (after its minimum) if the other road is waiting or a pedestrian asked; otherwise at the maximum. A pedestrian is served after the next all-red."
              ],
              [
                "Safety",
                "Never show conflicting greens. A corrupted or unknown state must go to all-red. Verify with tests that run every time."
              ]
            ]
          ]
        ]
      },
      {
        "h": "The controller",
        "b": [
          [
            "p",
            "The design uses the ideas of Units 4 and 5: the whole decision is one <b>pure function</b> (lesson 5.3) that takes the current state, how long it has lasted and the inputs and returns the next state. Because it has no side effects it can be tested with asserts, and the same function would run unchanged on a Pico driving real lamps. A dictionary holds the durations and what follows each state (lesson 5.4), and the loop at the bottom only simulates the clock."
          ],
          [
            "code",
            "py",
            "MIN_GREEN, MAX_GREEN = 8, 20          # seconds a green must last, and the longest it may last\n\nTIMED = {                             # state: (seconds it lasts, the state that follows)\n    'NS_YELLOW': (4, 'ALL_RED_1'),\n    'ALL_RED_1': (2, 'EW_GREEN'),\n    'EW_YELLOW': (4, 'ALL_RED_2'),\n    'ALL_RED_2': (2, 'NS_GREEN'),\n    'WALK':      (10, 'EW_GREEN'),\n}\nLIGHTS = {                            # (north-south, east-west)\n    'NS_GREEN': ('G', 'R'), 'NS_YELLOW': ('Y', 'R'), 'ALL_RED_1': ('R', 'R'),\n    'EW_GREEN': ('R', 'G'), 'EW_YELLOW': ('R', 'Y'), 'ALL_RED_2': ('R', 'R'),\n    'WALK':     ('R', 'R'),\n}\n\ndef next_state(state, t, other_waiting, ped):\n    \"\"\"The whole controller: where do we go next, given how long we have been here?\"\"\"\n    if state in ('NS_GREEN', 'EW_GREEN'):\n        if t >= MAX_GREEN or (t >= MIN_GREEN and (other_waiting or ped)):\n            return 'NS_YELLOW' if state == 'NS_GREEN' else 'EW_YELLOW'\n        return state\n    if state in TIMED:\n        length, following = TIMED[state]\n        if t >= length:\n            if state == 'ALL_RED_1' and ped:\n                return 'WALK'\n            return following\n        return state\n    return 'ALL_RED_1'                # an impossible state fails safe: everything red\n\ndef conflict_free(state):\n    ns, ew = LIGHTS[state]\n    return not (ns == 'G' and ew != 'R') and not (ew == 'G' and ns != 'R')\n\nfor s in LIGHTS:                      # tests: no state ever shows two conflicting greens\n    assert conflict_free(s), s\nassert next_state('NS_GREEN', 5, True, False) == 'NS_GREEN'       # too early to change\nassert next_state('NS_GREEN', 8, True, False) == 'NS_YELLOW'      # minimum met and a car is waiting\nassert next_state('NS_GREEN', 8, False, False) == 'NS_GREEN'      # nobody waiting: stay green\nassert next_state('NS_GREEN', 20, False, False) == 'NS_YELLOW'    # the maximum always ends it\nassert next_state('ALL_RED_1', 2, False, True) == 'WALK'          # a pedestrian is served\nassert next_state('BROKEN', 0, False, False) == 'ALL_RED_1'       # nonsense fails safe\n\nstate, t, ped = 'NS_GREEN', 0, False\ntimeline = []\nfor second in range(1, 41):\n    t += 1\n    if second == 12:\n        ped = True                                  # the pedestrian presses at second 12\n    new = next_state(state, t, second >= 5, ped)    # a car is waiting on the other road from second 5\n    if new != state:\n        timeline.append((second, state, new))\n        state, t = new, 0\n        if state == 'WALK':\n            ped = False\nfor second, old, new in timeline:\n    print(second, old, '->', new)"
          ],
          [
            "p",
            "I ran this program, and all six asserts passed. Here is what it printed, one line each time the state changed:"
          ],
          [
            "code",
            "py",
            "8 NS_GREEN -> NS_YELLOW\n12 NS_YELLOW -> ALL_RED_1\n14 ALL_RED_1 -> WALK\n24 WALK -> EW_GREEN\n32 EW_GREEN -> EW_YELLOW\n36 EW_YELLOW -> ALL_RED_2\n38 ALL_RED_2 -> NS_GREEN"
          ],
          [
            "p",
            "Read the output against the specification. The north-south green ended at second 8, the minimum, because a car was waiting on the other road. The pedestrian pressed at second 12 during the yellow; the controller did not interrupt, finished the yellow and all-red, then served a 10 s WALK at second 14. East-west then got its green at second 24, and ended at second 32, 8 s later, again because a car was waiting. One full cycle took 38 s: 8 + 4 + 2 + 10 + 8 + 4 + 2."
          ]
        ]
      },
      {
        "h": "Test plan",
        "b": [
          [
            "table",
            [
              "#",
              "Test",
              "Expected"
            ],
            [
              [
                "1",
                "Every state, run through conflict_free()",
                "No state shows two conflicting greens"
              ],
              [
                "2",
                "NS green at 5 s with a car waiting",
                "Stays green: minimum not met"
              ],
              [
                "3",
                "NS green at 8 s with a car waiting",
                "Moves to NS yellow"
              ],
              [
                "4",
                "NS green at 8 s with nobody waiting",
                "Stays green"
              ],
              [
                "5",
                "NS green at 20 s with nobody waiting",
                "Moves to yellow: the maximum always ends it"
              ],
              [
                "6",
                "Pedestrian pressed during the yellow",
                "Served in the WALK phase after the all-red; not before"
              ],
              [
                "7",
                "An unknown state is passed in",
                "Returns ALL_RED_1"
              ],
              [
                "8",
                "Pedestrian presses repeatedly during WALK",
                "No effect: one request, one WALK"
              ]
            ]
          ],
          [
            "p",
            "Tests 1 to 5 and 7 are the asserts in the program. A <b>real</b> controller adds what software cannot give: a hardware conflict monitor (lesson 8.3) that forces flashing red if the lamps ever disagree with the rules, because the monitor must not share the controller's bugs."
          ],
          [
            "predict",
            {
              "q": "In the sample controller, what happens if a pedestrian presses during NS_GREEN at 3 s?",
              "opts": [
                "The light stays green until the 8 s minimum, then changes",
                "It changes immediately",
                "The press is ignored forever"
              ],
              "ans": 0,
              "why": "The request is remembered, and the green ends only after the minimum green has run, so it moves to yellow at 8 s."
            }
          ],
          [
            "predict",
            {
              "q": "Why is the controller written as a function that takes the state and returns the next state?",
              "opts": [
                "It can be tested without hardware, with asserts",
                "Functions run faster than loops",
                "Python requires it"
              ],
              "ans": 0,
              "why": "A pure function has no hidden state, so each case can be checked by calling it with chosen inputs."
            }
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
                "ECU",
                "Electronic control unit: an embedded computer that controls one part of a vehicle."
              ],
              [
                "Tone ring / slip ratio",
                "A toothed ring read by a wheel-speed sensor; how much a wheel is slower than the car."
              ],
              [
                "CAN bus",
                "A two-wire differential network shared by a car's ECUs."
              ],
              [
                "Dominant / recessive",
                "The 0 that overrides, and the 1 that yields, on a CAN bus."
              ],
              [
                "Arbitration",
                "Deciding who sends when two nodes start together: the lower ID wins."
              ],
              [
                "Bus load",
                "The fraction of the bus's capacity in use."
              ],
              [
                "Inductive loop",
                "A wire loop in the pavement that detects a vehicle by its effect on inductance."
              ],
              [
                "Yellow change / all-red",
                "Calculated intervals that warn and then clear the intersection."
              ],
              [
                "Conflict monitor",
                "Independent hardware that forces flashing red if conflicting greens appear."
              ],
              [
                "Actuated signal",
                "A signal that adjusts its timing using detector inputs."
              ],
              [
                "Doppler shift",
                "The change in echo frequency caused by a moving target: f = 2v / wavelength."
              ],
              [
                "Sensor fusion",
                "Combining sensors, weighted by their certainty, into one better estimate."
              ],
              [
                "Attack surface",
                "Every way a system can be reached by an attacker."
              ],
              [
                "Trust boundary",
                "A line where data passes between parts with different levels of trust."
              ],
              [
                "Defense in depth",
                "Several independent protections so that one failure does not breach the system."
              ],
              [
                "Message authentication",
                "A check (such as a MAC) that proves a message came from a legitimate sender."
              ],
              [
                "Responsible disclosure",
                "Telling the maker of a flaw before the public."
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
            "Try each on paper first, then click the card."
          ],
          [
            "cards",
            [
              [
                "Problem 1. Calculate the yellow interval and the all-red interval for 40 mph (17.88 m/s) with a 22 m crossing and a 6 m vehicle.",
                "Yellow = 1.0 + 17.88 &divide; 6.1 = <b>3.9 s</b>. All-red = (22 + 6) &divide; 17.88 = <b>1.6 s</b>."
              ],
              [
                "Problem 2. How long does a 108-bit CAN frame take at 125 kb/s?",
                "108 &divide; 125,000 = <b>864 &micro;s</b>."
              ],
              [
                "Problem 3. 25 messages of 108 bits are sent every 10 ms on a 500 kb/s bus. What is the load?",
                "Each takes 216 &micro;s, so 25 &times; 216 &micro;s &divide; 10 ms = <b>54%</b>."
              ],
              [
                "Problem 4. What Doppler shift does a 77 GHz radar see for a closing speed of 20 m/s?",
                "2 &times; 20 &divide; 0.0039 = <b>10.3 kHz</b>."
              ],
              [
                "Problem 5. Stopping distance at 20 m/s with 0.25 s of delay and 8 m/s&sup2; of braking?",
                "20 &times; 0.25 = 5 m, plus 400 &divide; 16 = 25 m: <b>30 m</b>."
              ],
              [
                "Problem 6. A pedestrian crossing is 15 m wide. How long does the walking clearance need at 1.07 m/s?",
                "15 &divide; 1.07 = <b>14.0 s</b>."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 8 quiz",
        "b": [
          [
            "predict",
            {
              "q": "What does the lower CAN ID mean?",
              "opts": [
                "Higher priority",
                "Lower priority",
                "A slower message"
              ],
              "ans": 0,
              "why": "A lower ID has more dominant bits at the start, wins arbitration and is sent first."
            }
          ],
          [
            "predict",
            {
              "q": "Why does a traffic signal have an all-red interval?",
              "opts": [
                "To let the last vehicles clear the intersection before the cross street goes green",
                "To save power",
                "To let pedestrians cross"
              ],
              "ans": 0,
              "why": "All-red clears vehicles that entered on the yellow before conflicting traffic starts."
            }
          ],
          [
            "predict",
            {
              "q": "A lidar return arrives after 200 ns. How far is the object?",
              "opts": [
                "30 m",
                "60 m",
                "15 m"
              ],
              "ans": 0,
              "why": "3e8 x 200e-9 / 2 = 30 m."
            }
          ],
          [
            "predict",
            {
              "q": "Which sensor can be blinded by low-sun glare?",
              "opts": [
                "A camera",
                "Radar",
                "A wheel-speed sensor"
              ],
              "ans": 0,
              "why": "Cameras are blinded by bright light, while radar works regardless of lighting."
            }
          ],
          [
            "predict",
            {
              "q": "Why did the Jeep attack work?",
              "opts": [
                "A network-reachable entertainment unit could send messages to a control bus that trusts every sender",
                "The brakes had no computer",
                "The wheels were too fast"
              ],
              "ans": 0,
              "why": "Remote reachability plus an unauthenticated shared bus allowed commands to reach safety systems."
            }
          ],
          [
            "predict",
            {
              "q": "What is a conflict monitor for?",
              "opts": [
                "To force flashing red if the lamps show conflicting greens, independent of the controller's software",
                "To count cars",
                "To time pedestrians"
              ],
              "ans": 0,
              "why": "It is an independent safety backstop against a controller fault."
            }
          ],
          [
            "predict",
            {
              "q": "A CAN bus is at 70% load. What is the main concern?",
              "opts": [
                "Urgent messages may be delayed and little room is left for additions",
                "The bus will overheat",
                "Nothing, 70% is always fine"
              ],
              "ans": 0,
              "why": "High load leaves little spare capacity, so a burst can delay even important messages."
            }
          ],
          [
            "predict",
            {
              "q": "At 25 m/s with 0.2 s of delay and 8 m/s^2 braking, the stopping distance is about:",
              "opts": [
                "44 m",
                "25 m",
                "100 m"
              ],
              "ans": 0,
              "why": "25 x 0.2 = 5 m, plus 625 / 16 = 39 m: 44 m."
            }
          ]
        ]
      }
    ],
    "id": "8.6",
    "lessonFile": "8-6.html",
    "codehs": "Unit 8: On the Road and at the Intersection"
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
