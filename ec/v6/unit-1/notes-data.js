/* Notes for the v6 course, Unit 1: What Embedded Systems Are and Why They Matter. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u1.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["1.1"] = {
    "title": "What Makes a Computer Embedded?",
    "deck": "A laptop can run almost any program. The computer inside a microwave can run exactly one. That difference, and the engineering limits that come with it, is what this course is about.",
    "sections": [
      {
        "h": "Two kinds of computers",
        "b": [
          [
            "p",
            "A <b>general-purpose computer</b>, such as a laptop or a phone, is built to run programs nobody has written yet. Install a game, a spreadsheet or a compiler and the same hardware does all three. What the machine does is decided by the person using it, at the moment they use it."
          ],
          [
            "p",
            "An <b>embedded system</b> is a computer built into a larger product to do one specific job as part of that product. The microwave's computer runs the timer, reads the door switch and switches the magnetron. It cannot run apps, and nobody expects it to. What it does was decided by an engineer before the product left the factory."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 520 150\" role=\"img\" aria-label=\"General-purpose computer runs many apps; embedded system does one job\"><rect x=\"10\" y=\"10\" width=\"240\" height=\"130\" rx=\"10\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"130\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">General-purpose</text><text x=\"130\" y=\"62\" font-size=\"12.5\" fill=\"#B7C3D4\" text-anchor=\"middle\">many apps</text><text x=\"130\" y=\"100\" font-size=\"12.5\" fill=\"#8B9AAE\" text-anchor=\"middle\">laptop, phone</text><rect x=\"270\" y=\"10\" width=\"240\" height=\"130\" rx=\"10\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"390\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Embedded</text><text x=\"390\" y=\"62\" font-size=\"12.5\" fill=\"#B7C3D4\" text-anchor=\"middle\">one job</text><text x=\"390\" y=\"100\" font-size=\"12.5\" fill=\"#8B9AAE\" text-anchor=\"middle\">microwave, car brake</text></svg>"
          ],
          [
            "p",
            "Notice that the embedded system is not defined by being small or cheap, although it usually is. It is defined by its <b>job</b>: a fixed function, tightly connected to the physical world, built into something that is not primarily sold as a computer. Nobody buys a washing machine to own a computer. They buy it to get clothes clean, and the computer is a hidden part that makes that happen."
          ],
          [
            "hint",
            "Before you read on, write down one device in your pocket or bag that contains an embedded system and one that contains a general-purpose computer. Which was harder to decide?"
          ]
        ]
      },
      {
        "h": "A working definition, and where it blurs",
        "b": [
          [
            "p",
            "Engineers use four questions to decide whether a computer is embedded. None of them is a perfect test, but together they sort almost everything."
          ],
          [
            "table",
            [
              "Question",
              "Embedded system",
              "General-purpose computer"
            ],
            [
              [
                "Who chooses the job?",
                "The manufacturer, once, at design time",
                "The user, any time"
              ],
              [
                "How does the software change?",
                "Rarely; a firmware update, if at all",
                "Constantly; apps are installed and removed"
              ],
              [
                "What does it connect to?",
                "Sensors and actuators in the physical world",
                "Screen, keyboard, storage and network"
              ],
              [
                "What does a failure cost?",
                "Possibly injury, damage or a recall",
                "Usually lost time or lost work"
              ]
            ]
          ],
          [
            "p",
            "The boundary is blurry on purpose. A smart TV runs a full operating system and installs apps, yet it is sold as a television. A modern phone is a general-purpose computer that contains many embedded systems: the touchscreen controller, the battery-management chip, the cellular modem and the fingerprint reader each run their own fixed program on their own chip. The useful habit is to ask the four questions about each component, not about the product as a whole."
          ],
          [
            "predict",
            {
              "q": "A fingerprint-reader chip inside a phone has its own processor and runs one fixed program that was installed at the factory. How should an engineer classify that chip?",
              "opts": [
                "General-purpose, because it is inside a phone",
                "Embedded, because it has one fixed job inside a larger product",
                "Neither, because it is too small to be a computer"
              ],
              "ans": 1,
              "why": "Classify each component by its own job. The phone is general-purpose as a whole, but this chip has one fixed function and nobody installs apps on it."
            }
          ]
        ]
      },
      {
        "h": "How much computer is that?",
        "b": [
          [
            "p",
            "The two kinds of computer sit at very different points on the scale. The table gives typical figures from manufacturer datasheets. The microcontrollers are the chips you will program in this course."
          ],
          [
            "table",
            [
              "Computer",
              "Processor",
              "Clock",
              "RAM",
              "Program storage",
              "Operating system"
            ],
            [
              [
                "Arduino Uno (ATmega328P)",
                "8-bit AVR",
                "16 MHz",
                "2 KB",
                "32 KB flash",
                "none"
              ],
              [
                "Raspberry Pi Pico (RP2040)",
                "dual-core 32-bit Arm Cortex-M0+",
                "up to 133 MHz",
                "264 KB",
                "2 MB flash on the board",
                "none (your MicroPython is the firmware)"
              ],
              [
                "Raspberry Pi 4",
                "quad-core 64-bit Arm Cortex-A72",
                "1.5 GHz",
                "1 to 8 GB",
                "microSD card",
                "Linux"
              ],
              [
                "Typical laptop",
                "multi-core 64-bit",
                "2 to 5 GHz",
                "8 to 32 GB",
                "256 GB or more",
                "Windows, macOS or Linux"
              ]
            ]
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 660 230\" role=\"img\" aria-label=\"RAM of four computers on a log scale\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><text x=\"330\" y=\"20\" font-size=\"13\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">RAM on a log scale: each step to the right is 10&times; more</text><text x=\"10\" y=\"60\" font-size=\"12.5\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">Arduino Uno (ATmega328P)</text><rect x=\"210\" y=\"40\" width=\"109.23\" height=\"28\" rx=\"4\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"327.23\" y=\"59\" font-size=\"13\" font-weight=\"700\" fill=\"#0E7490\" text-anchor=\"start\">2 KB</text><text x=\"10\" y=\"106\" font-size=\"12.5\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">Raspberry Pi Pico (RP2040)</text><rect x=\"210\" y=\"86\" width=\"178.85999999999999\" height=\"28\" rx=\"4\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"396.86\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#0E7490\" text-anchor=\"start\">264 KB</text><text x=\"10\" y=\"152\" font-size=\"12.5\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">Raspberry Pi 4 (2 GB)</text><rect x=\"210\" y=\"132\" width=\"307.89\" height=\"28\" rx=\"4\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"525.89\" y=\"151\" font-size=\"13\" font-weight=\"700\" fill=\"#9A6700\" text-anchor=\"start\">2 GB</text><text x=\"10\" y=\"198\" font-size=\"12.5\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">Typical laptop</text><rect x=\"210\" y=\"178\" width=\"337.59000000000003\" height=\"28\" rx=\"4\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"555.59\" y=\"197\" font-size=\"13\" font-weight=\"700\" fill=\"#9A6700\" text-anchor=\"start\">16 GB</text></svg>"
          ],
          [
            "p",
            "<b>Worked example.</b> How many Arduino Uno memories fit inside a 16 GB laptop? Convert both to bytes using powers of two. 16 GB is 2<sup>4</sup> &times; 2<sup>30</sup> = 2<sup>34</sup> bytes. 2 KB is 2 &times; 2<sup>10</sup> = 2<sup>11</sup> bytes. Divide: 2<sup>34</sup> &divide; 2<sup>11</sup> = 2<sup>23</sup> = 8,388,608. The laptop has more than eight million times as much memory, and yet the Uno is enough to run a thermostat, a traffic light or a garage-door controller."
          ],
          [
            "predict",
            {
              "q": "About how many times more RAM does a 16 GB laptop have than an Arduino Uno with 2 KB?",
              "opts": [
                "About 8 thousand times",
                "About 8 million times",
                "About 8 billion times"
              ],
              "ans": 1,
              "why": "16 GB is 2^34 bytes and 2 KB is 2^11 bytes. 2^34 / 2^11 = 2^23, which is about 8.4 million."
            }
          ],
          [
            "p",
            "Speed is the other half of the story. The time for one clock cycle is the reciprocal of the clock frequency, so <b>period = 1 &divide; frequency</b>. Try the slider: at 16 MHz one cycle lasts 62.5 nanoseconds, and at 133 MHz it lasts 7.5 nanoseconds."
          ],
          [
            "slider",
            {
              "label": "Clock speed",
              "min": 1,
              "max": 4000,
              "step": 1,
              "val": 16,
              "unit": " MHz",
              "f": "function(x){return 'One clock cycle lasts ' + (1000 / x).toFixed(2) + ' ns, and the chip can run up to ' + (x * 1000000).toLocaleString() + ' cycles every second.';}"
            }
          ],
          [
            "warn",
            "Common mistake: assuming a faster, bigger chip is a better embedded design. A bigger chip costs more, uses more power and has more that can fail. Engineers choose the <i>smallest</i> chip that does the job with room to spare."
          ]
        ]
      },
      {
        "h": "The five constraints that shape every design",
        "b": [
          [
            "p",
            "A laptop designer can throw hardware at a problem. An embedded designer almost never can, because every product has limits that the customer will never see but that decide every choice. Five of them come up again and again."
          ],
          [
            "table",
            [
              "Constraint",
              "Why it matters",
              "Example"
            ],
            [
              [
                "Cost",
                "A saving of a few cents is multiplied by every unit sold",
                "A toy sells millions, so a 10-cent cheaper chip is worth real money"
              ],
              [
                "Power",
                "Batteries run out and heat has to go somewhere",
                "A smoke alarm must run for years on one battery"
              ],
              [
                "Size",
                "The computer has to fit in the product",
                "A hearing aid fits its processor, battery and microphone in a space smaller than your thumb"
              ],
              [
                "Timing",
                "The system must react within a deadline",
                "An airbag controller has milliseconds to decide"
              ],
              [
                "Reliability and safety",
                "Nobody can reboot it or fix it in the field",
                "A pacemaker runs untouched for years inside a person"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: why cents matter.</b> A manufacturer finds a microcontroller that costs 10 cents less and still does the job. The product sells 2,000,000 units a year. The saving is 2,000,000 &times; $0.10 = <b>$200,000 every year</b>, from one part number. This is why embedded engineers argue over a few kilobytes of memory."
          ],
          [
            "predict",
            {
              "q": "A design change saves $0.05 per unit on a product that sells 3,000,000 units. What is the total saving?",
              "opts": [
                "$15,000",
                "$150,000",
                "$1,500,000"
              ],
              "ans": 1,
              "why": "3,000,000 x $0.05 = $150,000."
            }
          ]
        ]
      },
      {
        "h": "Real time means a deadline, not a high speed",
        "b": [
          [
            "p",
            "A system is <b>real time</b> if the correctness of its answer depends on <i>when</i> it arrives as well as on <i>what</i> it is. A correct decision that arrives late is a wrong decision."
          ],
          [
            "table",
            [
              "Kind",
              "What a missed deadline means",
              "Examples"
            ],
            [
              [
                "Hard real time",
                "The system has failed, possibly dangerously",
                "Airbag controller, anti-lock brakes, pacemaker, flight controls"
              ],
              [
                "Soft real time",
                "Quality gets worse but the system still works",
                "Video playback dropping a frame, a thermostat display updating a second late"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: turning time into distance.</b> A car is traveling at 90 km/h. That is 90,000 m &divide; 3,600 s = <b>25 m/s</b>. If the stability controller takes 40 ms to react, the car moves 25 &times; 0.040 = <b>1.0 m</b> before the correction begins. If the same controller were delayed by a full second, the car would travel 25 m, which is about six car lengths. Deadlines in embedded systems are set by physics, not by preference."
          ],
          [
            "predict",
            {
              "q": "A car travels at 25 m/s. A controller takes 40 ms to respond. How far does the car move before the response starts?",
              "opts": [
                "0.1 m",
                "1.0 m",
                "10 m"
              ],
              "ans": 1,
              "why": "Distance = speed x time = 25 m/s x 0.040 s = 1.0 m."
            }
          ],
          [
            "predict",
            {
              "q": "A video doorbell occasionally shows one frame a fraction of a second late. Is this a hard or a soft real-time failure?",
              "opts": [
                "Hard, because any late frame is a failure",
                "Soft, because the quality drops but the doorbell still works",
                "Neither, because video is not real time"
              ],
              "ans": 1,
              "why": "Nothing dangerous happens and the doorbell keeps working, so the deadline is soft."
            }
          ],
          [
            "warn",
            "Common mistake: thinking real time means fast. A system with a one-second deadline that always answers in 0.9 seconds is real time. A system that answers in 1 millisecond on average but sometimes takes 3 seconds is not."
          ]
        ]
      },
      {
        "h": "Firmware: the program nobody sees",
        "b": [
          [
            "p",
            "The program inside an embedded system is called <b>firmware</b>. It is stored in <b>flash</b> memory, which keeps its contents with the power off, and the processor runs it from the moment power arrives. A small controller's whole firmware might be this short:"
          ],
          [
            "code",
            "py",
            "# firmware for a very simple toaster (pseudocode in Python style)\nwhile True:\n    if lever_down() and not door_open():\n        heater_on()\n        wait(timer_seconds)\n        heater_off()\n        lever_up()"
          ],
          [
            "p",
            "That is the entire product behavior, and each line touches the physical world. Flash memory can only be rewritten a limited number of times: the ATmega328P datasheet specifies 10,000 write and erase cycles for its flash. A phone app can be updated daily. Firmware is updated rarely, because every update is a risk. A failed update can leave a device that will not start, which engineers call <b>bricking</b> it."
          ],
          [
            "p",
            "This leads to the question that the whole course returns to: <b>who decides what the system does, and what happens when that decision is wrong?</b> The engineer decides once, long before the situation arises, and the device has to cope with every situation the engineer imagined and many they did not."
          ],
          [
            "hint",
            "Pick a product that gets over-the-air software updates, such as a car, a thermostat or a TV. Who benefits from being able to update it, and what new risks does that ability create?"
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "p",
            "These are the kind of questions the unit check and the practice test will ask. Answer them in full sentences before you move on."
          ],
          [
            "hint",
            "1. Give two reasons a washing machine is an embedded system and a school laptop is not, using the four questions in this lesson."
          ],
          [
            "hint",
            "2. A thermostat costs $25 and has a $1.20 controller. Explain why the designers might refuse to upgrade to a $6 controller that is 100 times faster."
          ],
          [
            "hint",
            "3. A robot arm in a factory must stop within 20 ms when a guard door opens. A technician says the controller is fast enough because it runs at 200 MHz. Explain what is wrong with that argument."
          ]
        ]
      }
    ],
    "id": "1.1",
    "lessonFile": "1-1.html",
    "codehs": "Unit 1: What Embedded Systems Are and Why They Matter",
    "tags": [
      "Lesson 1.1"
    ]
  };

  D["1.2"] = {
    "title": "Sense, Decide, Act",
    "deck": "Almost every embedded system is a loop: measure the world, decide what to do, and change the world. This lesson turns that sentence into numbers you can calculate.",
    "sections": [
      {
        "h": "The loop, and why it never stops",
        "b": [
          [
            "p",
            "Inputs come from <b>sensors</b>, which turn a physical quantity such as heat, light or position into an electrical signal. The program is the <b>decision</b>. The outputs go to <b>actuators</b>, which turn an electrical signal back into something physical: motion, light, sound or heat."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 560 110\" role=\"img\" aria-label=\"Sensor, then Decision, then Output\"><rect x=\"10\" y=\"30\" width=\"150\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"85\" y=\"55\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Sense</text><text x=\"85\" y=\"74\" font-size=\"12\" fill=\"#B7C3D4\" text-anchor=\"middle\">input</text><rect x=\"205\" y=\"30\" width=\"150\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"280\" y=\"55\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Decide</text><text x=\"280\" y=\"74\" font-size=\"12\" fill=\"#B7C3D4\" text-anchor=\"middle\">the program</text><rect x=\"400\" y=\"30\" width=\"150\" height=\"56\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"475\" y=\"55\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Act</text><text x=\"475\" y=\"74\" font-size=\"12\" fill=\"#B7C3D4\" text-anchor=\"middle\">output</text><path d=\"M166 58 H196\" stroke=\"#8B9AAE\" stroke-width=\"2.5\"/><path d=\"M361 58 H391\" stroke=\"#8B9AAE\" stroke-width=\"2.5\"/></svg>"
          ],
          [
            "p",
            "The key word is <i>loop</i>. A laptop program usually starts, does a job and ends. Embedded firmware starts when power arrives and then runs this cycle until power is removed, many times per second. The actuator changes the world, the sensor sees the change, and the cycle begins again. Engineers call that <b>feedback</b>."
          ],
          [
            "p",
            "<b>Open loop</b> versus <b>closed loop</b> is the first design decision. A toaster that pops up after a fixed time is open loop: it never checks the toast. A thermostat is closed loop: it keeps measuring the room and corrects its action based on what it sees."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 580 240\" role=\"img\" aria-label=\"closed loop: sensor, controller, actuator, physical process, back to the sensor\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"20\" y=\"60\" width=\"130\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"85\" y=\"85\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Sensor</text><text x=\"85\" y=\"105\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">measures the world</text><rect x=\"205\" y=\"60\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"280\" y=\"85\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Controller</text><text x=\"280\" y=\"105\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">compares, decides</text><rect x=\"410\" y=\"60\" width=\"130\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"475\" y=\"85\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Actuator</text><text x=\"475\" y=\"105\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">changes the world</text><rect x=\"205\" y=\"170\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"280\" y=\"192\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Physical process</text><text x=\"280\" y=\"209\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">room, motor, car</text><line x1=\"150\" y1=\"90\" x2=\"205\" y2=\"90\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"355\" y1=\"90\" x2=\"410\" y2=\"90\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"475\" y1=\"120\" x2=\"475\" y2=\"195\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"475\" y1=\"195\" x2=\"355\" y2=\"195\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"205\" y1=\"195\" x2=\"85\" y2=\"195\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"85\" y1=\"195\" x2=\"85\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"280\" y=\"30\" font-size=\"12\" font-weight=\"400\" fill=\"#9A6700\" text-anchor=\"middle\">setpoint (what you want)</text><line x1=\"280\" y1=\"38\" x2=\"280\" y2=\"58\" stroke=\"#FDD877\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"560\" y=\"160\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\"></text></svg>"
          ],
          [
            "predict",
            {
              "q": "A basic toaster heats for a fixed number of seconds and then pops up, no matter how brown the bread is. What kind of control is that?",
              "opts": [
                "Closed loop, because it has a timer",
                "Open loop, because nothing measures the result",
                "Neither, because it has no processor"
              ],
              "ans": 1,
              "why": "Nothing measures the toast, so the output is never corrected by the result. That is open loop."
            }
          ]
        ]
      },
      {
        "h": "Sensing: from physical quantity to a number",
        "b": [
          [
            "p",
            "A microcontroller only understands numbers, so a sensor's voltage has to be converted. The chip that does it is an <b>analog-to-digital converter</b> (ADC). An <i>n</i>-bit ADC divides the range from 0 V to its reference voltage into 2<sup>n</sup> steps."
          ],
          [
            "table",
            [
              "Board",
              "ADC",
              "Steps",
              "Reference",
              "Size of one step"
            ],
            [
              [
                "Arduino Uno",
                "10-bit",
                "1,024 (0 to 1,023)",
                "5 V",
                "5 &divide; 1,024 = 4.88 mV"
              ],
              [
                "Raspberry Pi Pico",
                "12-bit",
                "4,096 (0 to 4,095)",
                "3.3 V",
                "3.3 &divide; 4,096 = 0.81 mV"
              ]
            ]
          ],
          [
            "p",
            "The Pico's MicroPython function <code>read_u16()</code> scales the 12-bit result up to a 16-bit range, 0 to 65,535, so the same code works on boards with different converters. The formula to get back to volts is <b>voltage = reading &times; reference &divide; number of steps</b>."
          ],
          [
            "p",
            "<b>Worked example: a temperature sensor.</b> The TMP36 sensor outputs 0.5 V at 0 &deg;C and adds 10 mV for every degree, so <b>T = (V &minus; 0.5) &divide; 0.01</b>. An Uno reads 153 on its 10-bit ADC. Step 1: V = 153 &times; 5 &divide; 1,024 = 0.747 V. Step 2: T = (0.747 &minus; 0.5) &divide; 0.01 = <b>24.7 &deg;C</b>. Move the slider to see how the number the program sees becomes the temperature."
          ],
          [
            "slider",
            {
              "label": "ADC reading (Uno, 10-bit)",
              "min": 0,
              "max": 1023,
              "step": 1,
              "val": 153,
              "unit": "",
              "f": "function(x){return (x * 5 / 1024).toFixed(3) + ' V, which is ' + (((x * 5 / 1024) - 0.5) * 100).toFixed(1) + ' degrees C on a TMP36';}"
            }
          ],
          [
            "predict",
            {
              "q": "A 10-bit ADC with a 5 V reference returns 768. What voltage is that?",
              "opts": [
                "2.50 V",
                "3.75 V",
                "4.80 V"
              ],
              "ans": 1,
              "why": "768 x 5 / 1024 = 3.75 V."
            }
          ],
          [
            "predict",
            {
              "q": "How many different values can a 12-bit ADC report?",
              "opts": [
                "1,024",
                "4,096",
                "65,536"
              ],
              "ans": 1,
              "why": "2^12 = 4,096 values, from 0 to 4,095."
            }
          ],
          [
            "predict",
            {
              "q": "A TMP36 outputs 0.62 V. What is the temperature? (T = (V - 0.5) / 0.01)",
              "opts": [
                "12 degrees C",
                "62 degrees C",
                "120 degrees C"
              ],
              "ans": 0,
              "why": "(0.62 - 0.5) / 0.01 = 12 degrees C."
            }
          ],
          [
            "warn",
            "Common mistake: forgetting that the sensor's own formula comes from its datasheet. Each sensor has a different offset and scale, and using the wrong one gives a confident, wrong number."
          ]
        ]
      },
      {
        "h": "Deciding: thresholds and hysteresis",
        "b": [
          [
            "p",
            "The simplest decision is a <b>threshold</b>: if the temperature is below 21 &deg;C, turn the heater on. This has a flaw. When the temperature is exactly around 21 &deg;C, noise makes the reading wobble above and below the line, and the heater switches on and off many times a second. That wears out the relay and wastes energy."
          ],
          [
            "p",
            "The fix is <b>hysteresis</b>: use two thresholds. Turn the heater <i>on</i> below 20.5 &deg;C and <i>off</i> above 21.5 &deg;C. In between, the heater keeps doing whatever it was already doing. The <b>setpoint</b> is 21 &deg;C and the band is &plusmn;0.5 &deg;C."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 215\" role=\"img\" aria-label=\"temperature rising and falling between 20.5 and 21.5 degrees as the heater switches\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><line x1=\"60\" y1=\"63.33333333333334\" x2=\"530\" y2=\"63.33333333333334\" stroke=\"#FCA5A5\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"54\" y=\"67.33333333333334\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"end\">21.5</text><text x=\"534\" y=\"67.33333333333334\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"start\">off above</text><line x1=\"60\" y1=\"106.66666666666667\" x2=\"530\" y2=\"106.66666666666667\" stroke=\"#34D399\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"54\" y=\"110.66666666666667\" font-size=\"11\" font-weight=\"400\" fill=\"#047857\" text-anchor=\"end\">20.5</text><text x=\"534\" y=\"110.66666666666667\" font-size=\"11\" font-weight=\"400\" fill=\"#047857\" text-anchor=\"start\">on below</text><polyline points=\"60.0,119.7 96.2,102.3 132.3,85.0 168.5,63.3 195.6,59.0 240.8,76.3 286.0,93.7 322.1,106.7 340.2,111.0 385.4,93.7 430.6,76.3 466.7,63.3 493.8,59.0 530.0,72.0\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"54\" y=\"28\" font-size=\"11\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"end\">&deg;C</text><text x=\"120\" y=\"178\" font-size=\"12\" font-weight=\"400\" fill=\"#047857\" text-anchor=\"middle\">heater ON</text><text x=\"255\" y=\"178\" font-size=\"12\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">heater OFF</text><text x=\"415\" y=\"178\" font-size=\"12\" font-weight=\"400\" fill=\"#047857\" text-anchor=\"middle\">heater ON</text><text x=\"295.0\" y=\"202\" font-size=\"11\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">time</text></svg>"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "heating = False",
                "for temp in [20.2, 20.8, 21.7, 21.2]:",
                "    if temp < 20.5:",
                "        heating = True",
                "    elif temp > 21.5:",
                "        heating = False",
                "    print(temp, heating)"
              ],
              "steps": [
                [
                  0,
                  {
                    "heating": "False"
                  },
                  "",
                  "The heater starts off."
                ],
                [
                  1,
                  {
                    "heating": "False",
                    "temp": "20.2"
                  },
                  "",
                  "First reading: 20.2 degrees."
                ],
                [
                  2,
                  {
                    "heating": "False",
                    "temp": "20.2"
                  },
                  "",
                  "20.2 is below 20.5, so the first test is true."
                ],
                [
                  3,
                  {
                    "heating": "True",
                    "temp": "20.2"
                  },
                  "",
                  "Heater on."
                ],
                [
                  6,
                  {
                    "heating": "True",
                    "temp": "20.2"
                  },
                  "20.2 True",
                  "Print the reading and the heater state."
                ],
                [
                  1,
                  {
                    "heating": "True",
                    "temp": "20.8"
                  },
                  "",
                  "Second reading: 20.8 degrees."
                ],
                [
                  2,
                  {
                    "heating": "True",
                    "temp": "20.8"
                  },
                  "",
                  "20.8 is not below 20.5, so the first test is false."
                ],
                [
                  4,
                  {
                    "heating": "True",
                    "temp": "20.8"
                  },
                  "",
                  "20.8 is not above 21.5 either, so nothing changes. This is the hysteresis band."
                ],
                [
                  6,
                  {
                    "heating": "True",
                    "temp": "20.8"
                  },
                  "20.8 True",
                  "The heater is still on even though 20.8 is above 20.5."
                ],
                [
                  1,
                  {
                    "heating": "True",
                    "temp": "21.7"
                  },
                  "",
                  "Third reading: 21.7 degrees."
                ],
                [
                  4,
                  {
                    "heating": "True",
                    "temp": "21.7"
                  },
                  "",
                  "21.7 is above 21.5, so the elif test is true."
                ],
                [
                  5,
                  {
                    "heating": "False",
                    "temp": "21.7"
                  },
                  "",
                  "Heater off."
                ],
                [
                  6,
                  {
                    "heating": "False",
                    "temp": "21.7"
                  },
                  "21.7 False",
                  "Print."
                ],
                [
                  1,
                  {
                    "heating": "False",
                    "temp": "21.2"
                  },
                  "",
                  "Fourth reading: 21.2 degrees."
                ],
                [
                  4,
                  {
                    "heating": "False",
                    "temp": "21.2"
                  },
                  "",
                  "21.2 is inside the band, so nothing changes."
                ],
                [
                  6,
                  {
                    "heating": "False",
                    "temp": "21.2"
                  },
                  "21.2 False",
                  "The heater stays off even though 21.2 is below the 21.5 limit. The band stops it from switching back on too soon."
                ]
              ]
            }
          ],
          [
            "predict",
            {
              "q": "The heater is ON and the thermostat reads 21.0 &deg;C. Using the 20.5 / 21.5 band, what does the heater do?",
              "opts": [
                "Turns off, because 21.0 is above the 20.5 turn-on point",
                "Stays on, because 21.0 has not reached the 21.5 turn-off point",
                "Turns off, because 21.0 equals the setpoint"
              ],
              "ans": 1,
              "why": "Inside the band the heater keeps its previous state. It only turns off above 21.5."
            }
          ],
          [
            "hint",
            "Try it on paper: use the same code with readings 20.4, 21.0, 21.6, 21.0, 20.4. What is the heater state after each reading?"
          ]
        ]
      },
      {
        "h": "Acting: what a pin can and cannot do",
        "b": [
          [
            "p",
            "A microcontroller pin makes a voltage, but only a tiny current. An Arduino Uno pin is rated for about 20 mA in normal use and an absolute maximum of 40 mA, and a Pico pin supplies 4 mA by default and up to 12 mA when configured. That is enough for an LED or to drive a transistor, but a motor, a relay coil or a heating element needs far more. The pin therefore switches a <b>driver</b> (a transistor, a relay or a motor driver chip), and the driver switches the big current from a separate supply."
          ],
          [
            "p",
            "<b>Worked example: an LED resistor.</b> An LED with a forward voltage of about 2.0 V and a target current of 10 mA, on a 5 V pin, needs a resistor of R = (5 &minus; 2.0) &divide; 0.010 = <b>300 &Omega;</b>. The next standard value is 330 &Omega;, which gives 9.1 mA. You will build this in Unit 2."
          ],
          [
            "predict",
            {
              "q": "Why can't an Arduino pin drive a 500 mA motor directly?",
              "opts": [
                "The pin can only supply a few tens of milliamps, so a driver must switch the motor's current",
                "The pin outputs the wrong kind of voltage",
                "Motors cannot be controlled digitally"
              ],
              "ans": 0,
              "why": "A pin is rated for tens of milliamps at most. A transistor or motor driver switches the larger current."
            }
          ]
        ]
      },
      {
        "h": "How often should the loop run?",
        "b": [
          [
            "p",
            "Every loop takes time, and that time sets how quickly the system can notice change. If a loop reads the sensor, makes a decision and then waits 250 ms, it samples about four times a second. <b>Sample rate = 1 &divide; loop time</b>. A room's temperature changes over minutes, so one reading a second is plenty. The speed of a motor shaft changes in milliseconds, so it needs hundreds or thousands of readings a second."
          ],
          [
            "p",
            "A reliable rule of thumb is to sample at least <b>twice as fast as the fastest change you need to see</b>. A signal that wiggles 20 times a second is invisible to a loop that samples 10 times a second."
          ],
          [
            "p",
            "Sensors are noisy, so single readings can jump. Averaging <i>N</i> independent readings reduces random noise by a factor of &radic;<i>N</i>. Sixteen readings give four times less noise, at the price of a slower response. That trade, speed against smoothness, appears in every sensor system."
          ],
          [
            "predict",
            {
              "q": "A loop reads a sensor, spends 10 ms on work and then waits 250 ms. About how many readings does it take per second?",
              "opts": [
                "About 4",
                "About 25",
                "About 250"
              ],
              "ans": 0,
              "why": "The loop takes 260 ms, so 1 / 0.26 is about 3.8 readings per second."
            }
          ],
          [
            "predict",
            {
              "q": "Averaging 16 independent readings reduces random noise by about what factor?",
              "opts": [
                "2",
                "4",
                "16"
              ],
              "ans": 1,
              "why": "Noise falls by the square root of N, and the square root of 16 is 4."
            }
          ],
          [
            "p",
            "In the next units you will meet two ways to wait for input. With <b>polling</b>, the program keeps checking. With an <b>interrupt</b>, the hardware stops the program when something happens. Polling is simple but can miss a fast event if the loop is busy, and interrupts are fast but harder to get right."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Pick a device in your kitchen. Name the sensor, the quantity it measures, the decision and the actuator. Is it open loop or closed loop, and how do you know?"
          ],
          [
            "hint",
            "2. A water-tank controller turns the pump on at 30 cm and off at 80 cm. Explain what this band does that a single threshold at 55 cm would not."
          ],
          [
            "hint",
            "3. A 12-bit ADC on a 3.3 V board reads 2,048. Calculate the voltage and show each step."
          ],
          [
            "hint",
            "4. A sensor loop samples at 5 Hz. A machine vibrates at 8 Hz. Will this loop see the vibration correctly? Use the twice-as-fast rule to explain."
          ]
        ]
      }
    ],
    "id": "1.2",
    "lessonFile": "1-2.html",
    "codehs": "Unit 1: What Embedded Systems Are and Why They Matter",
    "tags": [
      "Lesson 1.2"
    ]
  };

  D["1.3"] = {
    "title": "The Hardware Family",
    "deck": "Embedded systems run on very different chips, from a few cents to hundreds of dollars. Choosing one is an engineering calculation with real numbers, not a matter of taste.",
    "sections": [
      {
        "h": "The chips you will meet",
        "b": [
          [
            "p",
            "Engineers do not ask which chip is best. They ask which chip is <i>enough</i>, at the lowest cost and power, with a safe margin. Learn the family first."
          ],
          [
            "table",
            [
              "Type",
              "What it is",
              "Runs an OS?",
              "Typical use",
              "Main trade-off"
            ],
            [
              [
                "Microcontroller (MCU)",
                "A whole small computer on one chip: processor, RAM, flash and I/O pins",
                "Usually no",
                "Appliances, toys, sensors, car body parts",
                "Little memory and speed, but cheap, low power and predictable"
              ],
              [
                "Microprocessor (MPU)",
                "A processor only; memory and I/O are separate chips",
                "Yes",
                "Routers, set-top boxes, industrial displays",
                "More capable, but more chips, more power and a more complex board"
              ],
              [
                "System on a chip (SoC)",
                "Processor, graphics, memory controller and radios on one chip",
                "Yes",
                "Phones, tablets, smart TVs",
                "Powerful and compact, but costly to design around and hard to repair"
              ],
              [
                "Single-board computer (SBC)",
                "A complete small computer on one board, such as a Raspberry Pi",
                "Yes",
                "Prototypes, kiosks, home servers",
                "Easy to start with, but power-hungry and not meant for mass production"
              ],
              [
                "Digital signal processor (DSP)",
                "A processor built for fast repeated multiply-and-add math on signals",
                "Sometimes",
                "Audio effects, radio, radar",
                "Excellent at signals, awkward at general programs"
              ],
              [
                "FPGA",
                "A chip whose internal circuits can be rewired after it is made",
                "No (it is the hardware)",
                "High-speed signal handling, prototyping chips",
                "Very fast and flexible, but costly and difficult to program"
              ],
              [
                "ASIC",
                "A chip designed for exactly one job",
                "No",
                "A camera's image processor, a bitcoin miner",
                "Cheapest and fastest per unit at huge volume, but enormous design cost"
              ],
              [
                "PLC",
                "A rugged industrial controller programmed in ladder logic",
                "A small real-time one",
                "Factory lines, elevators, water plants",
                "Built for noise, heat and decades of service, not for speed or low cost"
              ]
            ]
          ],
          [
            "match",
            [
              [
                "Microcontroller",
                "A whole computer on one chip, no OS"
              ],
              [
                "SoC",
                "Processor, graphics and radios in one phone chip"
              ],
              [
                "FPGA",
                "Rewire its circuits after it is manufactured"
              ],
              [
                "ASIC",
                "Designed for one job; pays off at huge volume"
              ],
              [
                "PLC",
                "Rugged controller for a factory line"
              ],
              [
                "DSP",
                "Fast multiply-and-add for audio and radio"
              ]
            ]
          ]
        ]
      },
      {
        "h": "What is inside a microcontroller",
        "b": [
          [
            "p",
            "An MCU is small enough that you can name every part. The <b>processor core</b> runs the instructions. <b>Memory</b> holds the program and the data, and three kinds matter:"
          ],
          [
            "table",
            [
              "Memory",
              "Keeps data with power off?",
              "Holds",
              "Notes"
            ],
            [
              [
                "Flash",
                "Yes",
                "Your program (firmware)",
                "Rewritten only a limited number of times; the ATmega328P is rated for 10,000"
              ],
              [
                "SRAM",
                "No",
                "Variables while the program runs",
                "Fast, but small: 2 KB on an Uno"
              ],
              [
                "EEPROM",
                "Yes",
                "A few settings, such as a calibration value",
                "Small and slow to write, but survives power loss"
              ]
            ]
          ],
          [
            "p",
            "Around the core sit the <b>peripherals</b>: pins for digital input and output (GPIO), timers that count without the program's help, an ADC for analog signals, and ports for talking to other chips. You will use all of them in later units. Because they are built into the chip, they work at the same time as the processor, and that is why an MCU can read a sensor, blink a light and count a pulse together."
          ],
          [
            "p",
            "Chips are also described by their <b>word size</b>. An 8-bit chip like the ATmega328P handles numbers 8 bits at a time, so adding two 16-bit numbers takes several steps. A 32-bit chip like the RP2040 does it in one. Word size is not a quality score, though. The 8-bit chip costs less and uses less power, and many products never need more."
          ],
          [
            "p",
            "<b>Worked example: will my program fit?</b> The Arduino software reports the size of every program it builds. Suppose a program uses 12,000 bytes of program storage and 900 bytes of variables. The Uno has 32,256 bytes available for programs (32 KB, minus 512 bytes used by its bootloader) and 2,048 bytes of SRAM. Flash used = 12,000 &divide; 32,256 = <b>37%</b>. SRAM used = 900 &divide; 2,048 = <b>44%</b>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 175\" role=\"img\" aria-label=\"flash is 37 percent used and SRAM is 44 percent used\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><text x=\"330\" y=\"20\" font-size=\"13\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">A compile report for a small program on an Arduino Uno</text><text x=\"10\" y=\"62\" font-size=\"13\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">Flash (program)</text><rect x=\"150\" y=\"44\" width=\"400\" height=\"26\" rx=\"4\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"44\" width=\"148.8\" height=\"26\" rx=\"4\" fill=\"#1F3A44\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"560\" y=\"62\" font-size=\"14\" font-weight=\"700\" fill=\"#0E7490\" text-anchor=\"start\">37%</text><text x=\"10\" y=\"112\" font-size=\"13\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"start\">SRAM (variables)</text><rect x=\"150\" y=\"94\" width=\"400\" height=\"26\" rx=\"4\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"94\" width=\"175.6\" height=\"26\" rx=\"4\" fill=\"#3D3517\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"560\" y=\"112\" font-size=\"14\" font-weight=\"700\" fill=\"#9A6700\" text-anchor=\"start\">44%</text><text x=\"150\" y=\"145\" font-size=\"12\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"start\">12,000 of 32,256 bytes</text><text x=\"150\" y=\"160\" font-size=\"12\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"start\">900 of 2,048 bytes</text></svg>"
          ],
          [
            "p",
            "Engineers leave a margin. Running out of SRAM does not stop the program politely. The stack and the variables run into each other and the program behaves strangely, with no error message. A common rule is to stay below about 70&ndash;75% of RAM."
          ],
          [
            "predict",
            {
              "q": "A program uses 12,000 bytes of an Uno's 32,256 bytes of flash. About what percent of flash is used?",
              "opts": [
                "12%",
                "37%",
                "63%"
              ],
              "ans": 1,
              "why": "12,000 / 32,256 = 0.372, which is 37%."
            }
          ],
          [
            "predict",
            {
              "q": "Which memory holds your variables while the program runs and loses them when power is removed?",
              "opts": [
                "Flash",
                "SRAM",
                "EEPROM"
              ],
              "ans": 1,
              "why": "SRAM is fast working memory that is erased when power is off. Flash and EEPROM keep their contents."
            }
          ]
        ]
      },
      {
        "h": "Reading a datasheet",
        "b": [
          [
            "p",
            "Every chip comes with a <b>datasheet</b>, a document from the manufacturer that lists exactly what it can do. Professionals read the same few numbers first:"
          ],
          [
            "table",
            [
              "Look for",
              "Why it matters"
            ],
            [
              [
                "Operating voltage",
                "A 3.3 V chip damaged by 5 V is a classic beginner failure"
              ],
              [
                "Maximum clock speed",
                "Sets how fast one instruction can run"
              ],
              [
                "Flash and RAM size",
                "Decides whether your program fits"
              ],
              [
                "Current per pin, and total",
                "Decides what a pin can drive without a driver"
              ],
              [
                "Active and sleep current",
                "Decides battery life"
              ],
              [
                "Temperature range",
                "Decides where the product can be used"
              ],
              [
                "Peripherals (ADC bits, timers, interfaces)",
                "Decides whether the chip can talk to your sensors"
              ]
            ]
          ],
          [
            "p",
            "Temperature range comes in standard grades. A <b>commercial</b> part is rated 0 to 70 &deg;C, an <b>industrial</b> part &minus;40 to 85 &deg;C, and an <b>automotive</b> part up to 125 &deg;C or more. A chip that works on a desk can fail inside an engine bay or a car parked in summer sun, and the datasheet is where you find out before it matters."
          ]
        ]
      },
      {
        "h": "Battery life: a calculation you will use all year",
        "b": [
          [
            "p",
            "A battery stores charge, measured in <b>milliamp-hours</b> (mAh). A device that draws a steady current <i>I</i> lasts <b>life (hours) = capacity (mAh) &divide; current (mA)</b>. A CR2032 coin cell holds about 225 mAh."
          ],
          [
            "p",
            "Most embedded devices do not draw a steady current. A sensor wakes up, measures, sends a reading and goes back to sleep. Then you use the <b>average current</b>: add each current multiplied by the fraction of time it is drawn."
          ],
          [
            "p",
            "<b>Worked example.</b> A sensor draws 10 mA for 20 ms once every 60 seconds, and 5 &micro;A (0.005 mA) while asleep. Fraction awake = 0.020 &divide; 60 = 0.000333. Average current = 0.000333 &times; 10 + (1 &minus; 0.000333) &times; 0.005 = 0.00333 + 0.00500 = <b>0.00833 mA</b>. Life = 225 &divide; 0.00833 = 27,000 hours, which is about <b>3.1 years</b>. If it did not sleep and drew 10 mA all the time, the same battery would last 225 &divide; 10 = 22.5 hours."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 178\" role=\"img\" aria-label=\"current draw is tiny while asleep with short spikes while awake\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><line x1=\"60\" y1=\"140\" x2=\"600\" y2=\"140\" stroke=\"#56616F\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"140\" stroke=\"#56616F\" stroke-width=\"1.5\"/><text x=\"52\" y=\"28\" font-size=\"11\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"end\">10 mA</text><text x=\"52\" y=\"143\" font-size=\"11\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"end\">5 &micro;A</text><polyline points=\"60,136 150,136 150,30 162,30 162,136 360,136 360,30 372,30 372,136 580,136\" fill=\"none\" stroke=\"#0E7490\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"20\" font-size=\"11\" font-weight=\"400\" fill=\"#0E7490\" text-anchor=\"middle\">awake: 20 ms</text><text x=\"261\" y=\"122\" font-size=\"12\" font-weight=\"400\" fill=\"#1B2433\" text-anchor=\"middle\">asleep most of the minute</text><text x=\"365\" y=\"20\" font-size=\"11\" font-weight=\"400\" fill=\"#0E7490\" text-anchor=\"middle\">awake again</text><text x=\"330\" y=\"165\" font-size=\"11\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">time (one pulse every 60 seconds; the pulses are not drawn to scale)</text></svg>"
          ],
          [
            "slider",
            {
              "label": "Time awake every minute",
              "min": 1,
              "max": 5000,
              "step": 1,
              "val": 20,
              "unit": " ms",
              "f": "function(x){var fr=x/60000,avg=fr*10+(1-fr)*0.005;return 'Average current ' + avg.toFixed(4) + ' mA, so a 225 mAh coin cell lasts about ' + (225/avg/8760).toFixed(2) + ' years (ideal, with no battery self-discharge).';}"
            }
          ],
          [
            "p",
            "Notice what the slider shows. Staying awake 1 second a minute instead of 20 milliseconds cuts the life from 3 years to about 2 months. This is why firmware engineers obsess over how long a chip is awake. Real batteries also lose charge by themselves and deliver less in the cold, so the calculation is an upper limit."
          ],
          [
            "predict",
            {
              "q": "A device draws an average of 0.01 mA from a 225 mAh battery. About how long does the battery last?",
              "opts": [
                "About 2.6 months",
                "About 2.6 years",
                "About 26 years"
              ],
              "ans": 1,
              "why": "225 / 0.01 = 22,500 hours, and 22,500 / 8,760 hours per year is about 2.6 years."
            }
          ]
        ]
      },
      {
        "h": "Choosing a chip: two tools",
        "b": [
          [
            "p",
            "<b>Tool 1: a decision matrix.</b> List the requirements, give each a weight for how much it matters, score each candidate from 1 to 5, and add up weight &times; score. Suppose the product is a battery-powered soil moisture sensor. Cost is worth 3, power 5, speed 1 and ease of development 2."
          ],
          [
            "table",
            [
              "Candidate",
              "Cost (&times;3)",
              "Power (&times;5)",
              "Speed (&times;1)",
              "Ease (&times;2)",
              "Total (max 55)"
            ],
            [
              [
                "Microcontroller",
                "5 &rarr; 15",
                "5 &rarr; 25",
                "2 &rarr; 2",
                "4 &rarr; 8",
                "<b>50</b>"
              ],
              [
                "Single-board computer",
                "2 &rarr; 6",
                "1 &rarr; 5",
                "5 &rarr; 5",
                "5 &rarr; 10",
                "26"
              ],
              [
                "FPGA",
                "2 &rarr; 6",
                "3 &rarr; 15",
                "5 &rarr; 5",
                "1 &rarr; 2",
                "28"
              ]
            ]
          ],
          [
            "p",
            "The matrix does not pick the answer for you. It makes your reasoning visible, so a teammate can argue with a weight instead of with a feeling. Change the weights and the winner can change, and that tells you which requirement the decision really depends on."
          ],
          [
            "p",
            "<b>Tool 2: break-even volume.</b> A custom chip costs a lot to design once, called the <b>NRE</b> (non-recurring engineering) cost, and then a small amount per chip. A standard microcontroller costs little to design around and more per chip. Use these hypothetical numbers. ASIC: NRE $2,000,000 and $1.50 per unit. MCU: NRE $50,000 and $4.00 per unit. They cost the same when 2,000,000 + 1.50<i>n</i> = 50,000 + 4.00<i>n</i>. Subtract: 1,950,000 = 2.50<i>n</i>, so <i>n</i> = <b>780,000 units</b>. Below that volume the microcontroller is cheaper. Above it, the ASIC wins."
          ],
          [
            "predict",
            {
              "q": "Using the break-even example, a product will sell about 100,000 units in its lifetime. Which design is cheaper overall?",
              "opts": [
                "The ASIC, because it costs less per unit",
                "The microcontroller, because 100,000 is below the break-even volume of 780,000",
                "They cost the same"
              ],
              "ans": 1,
              "why": "Below 780,000 units the design-cost saving of the microcontroller outweighs the ASIC's lower unit price."
            }
          ],
          [
            "predict",
            {
              "q": "A factory conveyor must run for 20 years in a dusty, electrically noisy plant, and technicians will program it in ladder logic. What is the best fit?",
              "opts": [
                "A PLC",
                "A phone SoC",
                "A DSP"
              ],
              "ans": 0,
              "why": "PLCs are built for exactly this: rugged, long-lived and programmed in ladder logic."
            }
          ],
          [
            "predict",
            {
              "q": "A phone chip design will be built into 50 million products. Which kind of chip can justify millions of dollars of design cost to save a few cents each?",
              "opts": [
                "An ASIC or a custom SoC",
                "A breadboard",
                "An SBC"
              ],
              "ans": 0,
              "why": "At very high volume, a design cost spread over millions of units becomes small per unit, so a custom chip pays off."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Why would a smoke alarm use an MCU and not a Raspberry Pi? Give three reasons from this lesson, at least one with a number."
          ],
          [
            "hint",
            "2. A program uses 1,500 bytes of variables on an Uno. Calculate the percent of SRAM used and say whether you would be comfortable shipping it."
          ],
          [
            "hint",
            "3. A pet-tracker draws 40 mA for 2 seconds every 10 minutes and 20 &micro;A the rest of the time. Calculate the average current and the life on a 1,000 mAh battery. Show each step."
          ],
          [
            "hint",
            "4. Change one weight in the decision matrix above so the single-board computer wins. What does that tell you about the product?"
          ]
        ]
      }
    ],
    "id": "1.3",
    "lessonFile": "1-3.html",
    "codehs": "Unit 1: What Embedded Systems Are and Why They Matter",
    "tags": [
      "Lesson 1.3"
    ]
  };

  D["1.4"] = {
    "title": "A System Tour",
    "deck": "Embedded systems are everywhere and mostly invisible. This lesson gives you a method for taking any product apart on paper, then uses it on a home, a car and a store.",
    "sections": [
      {
        "h": "A method: take any product apart on paper",
        "b": [
          [
            "p",
            "Engineers do not understand a product by staring at it. They fill in the same template every time, so nothing gets skipped. You will use this template in every unit, and in the assignment for this lesson."
          ],
          [
            "table",
            [
              "Question",
              "What you write down",
              "Example for a microwave"
            ],
            [
              [
                "1. Inputs",
                "Every sensor or switch, and the quantity it measures",
                "Door switch (open or closed), keypad, sometimes a humidity sensor"
              ],
              [
                "2. Controller",
                "The chip type and the decision it makes",
                "Small MCU: if door closed and time left, cook"
              ],
              [
                "3. Outputs",
                "Every actuator and what it changes",
                "Magnetron relay, turntable motor, display, beeper"
              ],
              [
                "4. Power",
                "Where energy comes from, and any backup",
                "Mains power; a clock that forgets after an outage"
              ],
              [
                "5. Communication",
                "Any link to other devices or networks",
                "None on a basic model; Wi-Fi on a smart one"
              ],
              [
                "6. Consequence of failure",
                "What the worst realistic failure costs",
                "Door switch stuck &rarr; radiation exposure risk, so two switches are used"
              ]
            ]
          ],
          [
            "p",
            "Question 6 is the one that separates a toy from a safety system. It tells you how much testing, redundancy and documentation the product deserves, and you will use it for the rest of this lesson."
          ]
        ]
      },
      {
        "h": "A home",
        "b": [
          [
            "table",
            [
              "System",
              "Sensors",
              "Decision",
              "Actuators",
              "Deadline"
            ],
            [
              [
                "Refrigerator",
                "Thermistor inside the cabinet",
                "Run the compressor above a limit, stop below a lower one (hysteresis)",
                "Compressor relay, fan",
                "Soft"
              ],
              [
                "Smoke alarm",
                "Photoelectric or ionization chamber, test button",
                "Alarm if smoke passes a threshold; allow a hush",
                "Horn, LED",
                "Hard (life safety)"
              ],
              [
                "Smart thermostat",
                "Temperature, humidity, sometimes occupancy",
                "Follow a schedule, learn habits, apply hysteresis",
                "Furnace or air-conditioner relay, display",
                "Soft"
              ],
              [
                "Garage-door opener",
                "Remote receiver, limit switches, a photo-eye across the opening",
                "Open or close; reverse at once if the beam is broken",
                "Motor, light",
                "Hard for the reversal"
              ],
              [
                "Washing machine",
                "Water-level pressure sensor, motor speed sensor, lid switch",
                "Step through a cycle; stop if the lid opens",
                "Pump, valve, motor, lid lock",
                "Soft, hard for the lid lock"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked analysis: the smoke alarm.</b> The decision looks trivial, but it contains a real engineering trade-off. If the threshold is too high, the alarm is late. If it is too low, steam from a shower or smoke from toast sets it off, and people who are tired of false alarms take the battery out. A device that is switched off by its owner protects nobody. So the designer must balance <b>sensitivity</b> against <b>nuisance alarms</b>, and add a hush button so that people are tempted less to disable it. Many real standards require a horn of at least 85 dB at 3 meters (10 feet), which is loud enough to wake a sleeping adult."
          ],
          [
            "p",
            "A low battery makes the alarm chirp. That chirp is a <b>self-test result</b> reported to the user. Good embedded designs check themselves and tell somebody before a failure matters."
          ],
          [
            "predict",
            {
              "q": "A smoke alarm is set to be so sensitive that it sounds every time someone cooks. What is the most likely real-world result?",
              "opts": [
                "People remove the battery, so the alarm may not work in a real fire",
                "The alarm becomes more reliable",
                "Nothing changes"
              ],
              "ans": 0,
              "why": "Nuisance alarms lead people to disable the device. Sensitivity has to be balanced against false alarms."
            }
          ]
        ]
      },
      {
        "h": "A car",
        "b": [
          [
            "p",
            "A car is a network of computers. Each one is called an <b>ECU</b> (electronic control unit), and each has its own sensors, actuators and firmware. A modern car has dozens of them, and some models have well over a hundred."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 175\" role=\"img\" aria-label=\"six car controllers sharing one network\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><line x1=\"40\" y1=\"120\" x2=\"600\" y2=\"120\" stroke=\"#FDD877\" stroke-width=\"4\"/><text x=\"320\" y=\"112\" font-size=\"12\" font-weight=\"400\" fill=\"#9A6700\" text-anchor=\"middle\">one shared network (CAN bus): two wires, many controllers</text><rect x=\"18\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"64\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Engine</text><text x=\"64\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">ECU</text><line x1=\"64\" y1=\"84\" x2=\"64\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><rect x=\"120\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"166\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Brakes</text><text x=\"166\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">ABS / ESC</text><line x1=\"166\" y1=\"84\" x2=\"166\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><rect x=\"222\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"268\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Airbag</text><text x=\"268\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">controller</text><line x1=\"268\" y1=\"84\" x2=\"268\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><rect x=\"324\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"370\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Body</text><text x=\"370\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">doors, lights</text><line x1=\"370\" y1=\"84\" x2=\"370\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><rect x=\"426\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"472\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Infotainment</text><text x=\"472\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">screen, GPS</text><line x1=\"472\" y1=\"84\" x2=\"472\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><rect x=\"528\" y=\"30\" width=\"92\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"574\" y=\"54\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Driver</text><text x=\"574\" y=\"72\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">assist</text><line x1=\"574\" y1=\"84\" x2=\"574\" y2=\"120\" stroke=\"#8B9AAE\" stroke-width=\"2\"/><text x=\"320\" y=\"160\" font-size=\"12\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">Each box has its own sensors and actuators and its own firmware.</text></svg>"
          ],
          [
            "table",
            [
              "Controller",
              "Sensors",
              "Actuators",
              "Timing",
              "If it fails"
            ],
            [
              [
                "Engine control",
                "Crankshaft position, throttle, oxygen, air temperature",
                "Fuel injectors, spark, throttle motor",
                "Hard: injection timed in fractions of a millisecond",
                "Engine runs badly or stops"
              ],
              [
                "Anti-lock brakes and stability",
                "Wheel-speed sensors, steering angle, yaw rate",
                "Brake pressure valves, pump",
                "Hard: corrections many times per second",
                "Loss of control in an emergency"
              ],
              [
                "Airbag",
                "Accelerometers in the front and sides of the car",
                "Igniters for the airbag inflators",
                "Hard: a decision within tens of milliseconds",
                "Airbag fails to deploy, or deploys when it should not"
              ],
              [
                "Tire pressure monitoring",
                "Pressure sensors in each wheel, radio link",
                "Dashboard warning light",
                "Soft: updates every minute or so",
                "Driver is not warned of a low tire"
              ],
              [
                "Body control",
                "Door switches, key fob receiver, light switches",
                "Door locks, lights, wipers, windows",
                "Soft",
                "Inconvenience, sometimes security"
              ],
              [
                "Infotainment",
                "Touchscreen, microphone, GPS",
                "Screen, speakers",
                "Soft",
                "Annoyance"
              ],
              [
                "Driver assistance (automatic emergency braking, lane keeping)",
                "Radar, cameras",
                "Brakes, steering assist, warnings",
                "Hard: the whole point is fast reaction",
                "Late or false intervention"
              ]
            ]
          ],
          [
            "p",
            "Since the 1980s these controllers have shared a network called the <b>CAN bus</b>, developed by Bosch, so that one pair of wires carries messages between dozens of units. It is also a security question: if a low-importance unit can talk to a high-importance one, a flaw in the radio or the infotainment screen might reach the brakes. You will return to this in Unit 6 and again in Units 7 and 9."
          ],
          [
            "p",
            "<b>Worked example: what a delay costs.</b> A car is at 25 m/s (90 km/h). An automatic-braking controller that decides 10 ms later than it needs to has let the car travel 25 &times; 0.010 = <b>0.25 m</b> farther. On dry road at a typical braking deceleration of about 8 m/s&sup2;, the stopping distance from 25 m/s is v&sup2; &divide; (2a) = 625 &divide; 16 = <b>39 m</b>, so a 10 ms delay is small but real, and a 100 ms delay would add 2.5 m. That is why the software for braking is tested and reviewed far more than the software for the radio."
          ],
          [
            "predict",
            {
              "q": "A car at 25 m/s has a braking controller that is 100 ms slower than planned. How much farther does the car travel before braking begins?",
              "opts": [
                "0.25 m",
                "2.5 m",
                "25 m"
              ],
              "ans": 1,
              "why": "25 m/s x 0.100 s = 2.5 m."
            }
          ],
          [
            "predict",
            {
              "q": "Which car system is a soft real-time system?",
              "opts": [
                "The airbag controller",
                "The tire-pressure warning light",
                "Anti-lock braking"
              ],
              "ans": 1,
              "why": "A tire-pressure update that arrives a few seconds late does no harm. Airbags and anti-lock brakes have hard deadlines."
            }
          ]
        ]
      },
      {
        "h": "A store",
        "b": [
          [
            "p",
            "A checkout lane is a small network of embedded systems: a barcode scanner, a point-of-sale (POS) terminal, a card reader, a receipt printer, a scale and a cash drawer. The scanner is a nice example because its job contains a hidden piece of mathematics."
          ],
          [
            "p",
            "A UPC-A barcode has 12 digits, and the last one is a <b>check digit</b> that lets the scanner catch a misread. To compute it: add the digits in positions 1, 3, 5, 7, 9 and 11, multiply that sum by 3, add the digits in positions 2, 4, 6, 8 and 10, then take the result's remainder when divided by 10 and subtract it from 10 (if that gives 10, the digit is 0)."
          ],
          [
            "p",
            "<b>Worked example: 03600029145 and its check digit.</b> Odd positions: 0 + 6 + 0 + 2 + 1 + 5 = 14, and 14 &times; 3 = 42. Even positions: 3 + 0 + 0 + 9 + 4 = 16. Total: 42 + 16 = 58. 58 mod 10 = 8, and 10 &minus; 8 = <b>2</b>. The full code is 036000291452."
          ],
          [
            "predict",
            {
              "q": "Compute the check digit for 04210000526. (Odd positions: 0, 2, 0, 0, 5, 6. Even positions: 4, 1, 0, 0, 2.)",
              "opts": [
                "2",
                "4",
                "6"
              ],
              "ans": 1,
              "why": "Odd sum 13, times 3 = 39. Even sum 7. Total 46. 46 mod 10 = 6, and 10 - 6 = 4."
            }
          ],
          [
            "p",
            "The card reader is a different kind of embedded system: a small secure computer. A chip card does not send your card number. It signs each purchase with a one-time code, and the terminal checks the signature. The terminal also has to be <b>tamper-resistant</b>, because it holds secrets that criminals want. A store's systems therefore combine timing needs (a scan should beep instantly), security needs (card data must never leak) and reliability needs (a lane that fails costs sales every minute it is down)."
          ]
        ]
      },
      {
        "h": "Not every failure costs the same",
        "b": [
          [
            "p",
            "Question 6 of the template, the consequence of failure, sorts systems into <b>criticality tiers</b>. The tier decides how much engineering effort is spent."
          ],
          [
            "table",
            [
              "Tier",
              "A failure causes",
              "Examples"
            ],
            [
              [
                "Safety-critical",
                "Injury or death",
                "Airbags, pacemakers, aircraft flight controls, railway signals"
              ],
              [
                "Mission-critical",
                "Failure of an expensive or irreplaceable operation",
                "A satellite, a power-grid controller, a hospital's patient monitor network"
              ],
              [
                "Business-critical",
                "Lost money or customers",
                "Point-of-sale terminals, ATMs, a warehouse conveyor"
              ],
              [
                "Convenience",
                "Annoyance",
                "A smart speaker, a car's media player"
              ]
            ]
          ],
          [
            "p",
            "For the top tiers, industries have written standards that tell engineers exactly what evidence they must produce."
          ],
          [
            "table",
            [
              "Domain",
              "Standard",
              "What it asks for"
            ],
            [
              [
                "Road vehicles",
                "ISO 26262",
                "Rate each hazard from ASIL A (least severe) to ASIL D (most severe) and apply stricter methods to higher levels"
              ],
              [
                "Industrial and general equipment",
                "IEC 61508",
                "Safety integrity levels SIL 1 to SIL 4 for electronic safety functions"
              ],
              [
                "Medical device software",
                "IEC 62304",
                "A documented software life cycle, with more rigor for higher-risk software"
              ],
              [
                "Aircraft software",
                "DO-178C",
                "Design assurance levels from A (catastrophic if it fails) to E, with required testing and review"
              ],
              [
                "Railway software",
                "EN 50128",
                "Safety levels and life-cycle evidence for software in railway control"
              ]
            ]
          ],
          [
            "p",
            "A key idea in all of them is the <b>safe state</b>: what the system should do when something goes wrong. A railway signal that loses power shows red. An elevator's brakes are held open by electricity, so a power failure clamps them shut. These are <b>fail-safe</b> designs. A <b>watchdog timer</b>, a small hardware counter that resets the processor if the program stops reporting in, is another common tool, and you will program one later in the course."
          ],
          [
            "predict",
            {
              "q": "Under ISO 26262, which risk level is the most severe?",
              "opts": [
                "ASIL A",
                "ASIL D",
                "SIL 4"
              ],
              "ans": 1,
              "why": "ISO 26262 uses ASIL A to D, and D is the highest. SIL 1 to 4 belongs to a different standard, IEC 61508."
            }
          ],
          [
            "predict",
            {
              "q": "Which standard covers the software inside medical devices?",
              "opts": [
                "IEC 62304",
                "ISO 26262",
                "DO-178C"
              ],
              "ans": 0,
              "why": "IEC 62304 is the medical device software life-cycle standard. ISO 26262 is for cars and DO-178C is for aircraft."
            }
          ]
        ]
      },
      {
        "h": "How one small failure spreads",
        "b": [
          [
            "p",
            "Because every product is a chain of parts, the failure of any link can disable the whole chain. Look at a simple chain, from pressing the key fob to the door lock moving."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 130\" role=\"img\" aria-label=\"a chain of six parts between the key fob and the door latch, each with its own failure\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"8\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"55\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Key fob</text><text x=\"55\" y=\"79\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">button</text><line x1=\"102\" y1=\"65\" x2=\"114\" y2=\"65\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"114\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"161\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Radio</text><text x=\"161\" y=\"79\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">signal</text><line x1=\"208\" y1=\"65\" x2=\"220\" y2=\"65\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"220\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"267\" y=\"70\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Receiver</text><line x1=\"314\" y1=\"65\" x2=\"326\" y2=\"65\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"326\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"373\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Body</text><text x=\"373\" y=\"79\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">controller</text><line x1=\"420\" y1=\"65\" x2=\"432\" y2=\"65\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"432\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"479\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Lock</text><text x=\"479\" y=\"79\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">relay</text><line x1=\"526\" y1=\"65\" x2=\"538\" y2=\"65\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"538\" y=\"40\" width=\"94\" height=\"50\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"585\" y=\"62\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Door</text><text x=\"585\" y=\"79\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">latch</text><text x=\"320\" y=\"20\" font-size=\"12\" font-weight=\"400\" fill=\"#56616F\" text-anchor=\"middle\">if any link fails, the car does not unlock</text><text x=\"55\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">weak battery</text><text x=\"161\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">interference</text><text x=\"267\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">antenna fault</text><text x=\"373\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">software bug</text><text x=\"479\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">stuck relay</text><text x=\"585\" y=\"115\" font-size=\"11\" font-weight=\"400\" fill=\"#B42318\" text-anchor=\"middle\">worn motor</text></svg>"
          ],
          [
            "p",
            "Designers analyze this with a <b>fault tree</b>: start with the failure you fear, such as <i>the door does not unlock</i>, and list every way it could happen. Engineers then ask for each cause: how likely is it, would the user notice, and is there a backup? That is why many cars still have a mechanical key hidden in the fob."
          ],
          [
            "hint",
            "Pick one safety-critical device from today's tables. Write its fault chain in five links, name one failure for each link, and say which single link you would make redundant first, and why."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Apply the six-question template to a device you used this morning. Include one number you can find or estimate."
          ],
          [
            "hint",
            "2. A garage-door opener reverses within 0.5 s of the photo-eye beam breaking. If the door closes at 0.15 m/s, how far does it travel during that half second, and why does it matter?"
          ],
          [
            "hint",
            "3. Explain what a check digit is for, then compute it for 01234567890."
          ],
          [
            "hint",
            "4. Sort these into criticality tiers and defend one choice: a hospital infusion pump, a car radio, a bank ATM, a satellite, a toy robot."
          ]
        ]
      }
    ],
    "id": "1.4",
    "lessonFile": "1-4.html",
    "codehs": "Unit 1: What Embedded Systems Are and Why They Matter",
    "tags": [
      "Lesson 1.4"
    ]
  };

  D["1.5"] = {
    "title": "Unit Check and Glossary",
    "deck": "Use this lesson to consolidate Unit 1: the vocabulary, the formulas, six worked review problems, a model design brief, and a quiz. If you can do all of it, you are ready for Unit 2.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "Glossary",
        "b": [
          [
            "p",
            "These terms are used in every later unit. Know each one well enough to use it correctly in a sentence, not just to recognize it."
          ],
          [
            "table",
            [
              "Term",
              "Definition"
            ],
            [
              [
                "Embedded system",
                "A computer built into a larger product to do one fixed job tied to the physical world."
              ],
              [
                "Firmware",
                "The program stored in an embedded system's flash memory; changed rarely."
              ],
              [
                "Microcontroller (MCU)",
                "A complete small computer on one chip: processor, RAM, flash and I/O."
              ],
              [
                "Microprocessor (MPU)",
                "A processor chip that needs separate memory and I/O chips; runs an operating system."
              ],
              [
                "System on a chip (SoC)",
                "Processor, graphics, memory controller and radios combined on one chip, as in a phone."
              ],
              [
                "Single-board computer (SBC)",
                "A full computer on one board, such as a Raspberry Pi."
              ],
              [
                "DSP",
                "Digital signal processor: a chip built for fast repeated multiply-and-add math on signals."
              ],
              [
                "FPGA",
                "A chip whose internal circuits can be rewired after manufacture."
              ],
              [
                "ASIC",
                "A chip designed for one job; very high design cost, very low cost per unit at volume."
              ],
              [
                "PLC",
                "Programmable logic controller: a rugged industrial controller, programmed in ladder logic."
              ],
              [
                "NRE cost",
                "Non-recurring engineering cost: the one-time cost of designing something."
              ],
              [
                "Sensor",
                "A part that turns a physical quantity into an electrical signal."
              ],
              [
                "Actuator",
                "A part that turns an electrical signal into a physical action: motion, light, sound or heat."
              ],
              [
                "ADC",
                "Analog-to-digital converter: turns a voltage into a number with 2^n possible values."
              ],
              [
                "Resolution (step size)",
                "The smallest voltage change an ADC can report: reference voltage divided by 2^n."
              ],
              [
                "GPIO",
                "General-purpose input/output pin that the program can read or drive."
              ],
              [
                "Flash, SRAM, EEPROM",
                "Program storage that survives power loss; working memory that does not; small non-volatile storage for settings."
              ],
              [
                "Peripheral",
                "A hardware block inside a chip, such as a timer, ADC or serial port, that works alongside the processor."
              ],
              [
                "Open loop / closed loop",
                "Control that never checks its result, versus control that measures the result and corrects."
              ],
              [
                "Setpoint",
                "The value a closed-loop system is trying to hold, such as 21 &deg;C."
              ],
              [
                "Hysteresis",
                "Using two thresholds so an output does not switch back and forth near a single limit."
              ],
              [
                "Sample rate",
                "How many readings are taken per second; 1 divided by the loop time."
              ],
              [
                "Polling / interrupt",
                "The program repeatedly checking for an event, versus hardware interrupting the program when it happens."
              ],
              [
                "Real time",
                "Correctness depends on the answer arriving before a deadline, not on speed alone."
              ],
              [
                "Hard / soft real time",
                "Missing the deadline is a failure, versus only lowering quality."
              ],
              [
                "Duty cycle",
                "The fraction of time something is on or awake."
              ],
              [
                "Safety-critical",
                "A failure can cause injury or death."
              ],
              [
                "Safe state / fail-safe",
                "What the system does when something goes wrong, designed to cause no harm."
              ],
              [
                "Watchdog timer",
                "A hardware counter that resets the chip if the program stops reporting in."
              ],
              [
                "ASIL / SIL",
                "Risk levels from the automotive (ISO 26262) and general (IEC 61508) safety standards."
              ],
              [
                "Over-the-air (OTA) update",
                "Replacing firmware through a wireless connection; convenient, but a new source of risk."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Formula sheet",
        "b": [
          [
            "p",
            "All the calculations from this unit in one place. On tests you will be told which formula to use, but you must be able to apply it with units."
          ],
          [
            "table",
            [
              "Quantity",
              "Formula",
              "Example from this unit"
            ],
            [
              [
                "Period of a clock",
                "period = 1 &divide; frequency",
                "16 MHz &rarr; 62.5 ns"
              ],
              [
                "ADC step size",
                "step = reference &divide; 2<sup>n</sup>",
                "5 V, 10-bit &rarr; 4.88 mV"
              ],
              [
                "ADC reading to volts",
                "V = reading &times; reference &divide; 2<sup>n</sup>",
                "768 on 10-bit, 5 V &rarr; 3.75 V"
              ],
              [
                "TMP36 temperature",
                "T (&deg;C) = (V &minus; 0.5) &divide; 0.01",
                "0.747 V &rarr; 24.7 &deg;C"
              ],
              [
                "Distance during a delay",
                "d = speed &times; time",
                "25 m/s &times; 0.040 s = 1.0 m"
              ],
              [
                "Percent of memory used",
                "used &divide; available &times; 100",
                "12,000 &divide; 32,256 = 37%"
              ],
              [
                "Average current",
                "&Sigma; (current &times; fraction of time)",
                "0.00333 + 0.00500 = 0.00833 mA"
              ],
              [
                "Battery life",
                "hours = capacity (mAh) &divide; average current (mA)",
                "225 &divide; 0.00833 &asymp; 27,000 h"
              ],
              [
                "Break-even volume",
                "n = (NRE<sub>A</sub> &minus; NRE<sub>B</sub>) &divide; (unit cost<sub>B</sub> &minus; unit cost<sub>A</sub>)",
                "1,950,000 &divide; 2.50 = 780,000"
              ],
              [
                "Noise from averaging",
                "noise falls by &radic;N",
                "16 readings &rarr; 4 times less"
              ],
              [
                "Sample rate",
                "rate = 1 &divide; loop time",
                "0.26 s &rarr; 3.8 per second"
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
            "Try each problem on paper first, then click the card to check. If your answer differs, find the step where you went wrong. That is more useful than getting it right the first time."
          ],
          [
            "cards",
            [
              [
                "Problem 1. A 10-bit ADC with a 5 V reference returns 256. What is the voltage?",
                "256 &times; 5 &divide; 1,024 = <b>1.25 V</b>. A quarter of the full scale reads a quarter of the reference."
              ],
              [
                "Problem 2. A TMP36 outputs 0.85 V. What is the temperature?",
                "(0.85 &minus; 0.5) &divide; 0.01 = <b>35 &deg;C</b>."
              ],
              [
                "Problem 3. A 500 mAh battery powers a device that averages 0.25 mA. How long does it last?",
                "500 &divide; 0.25 = 2,000 hours, which is about <b>83 days</b> (2,000 &divide; 24)."
              ],
              [
                "Problem 4. Design a thermostat band for a freezer with a setpoint of &minus;18 &deg;C and &plusmn;1 &deg;C of hysteresis.",
                "Compressor <b>on above &minus;17 &deg;C</b>, <b>off below &minus;19 &deg;C</b>. Inside the band it keeps its current state. A freezer gets warm, so the compressor runs when the temperature is too high."
              ],
              [
                "Problem 5. A cart rolls at 36 km/h. A controller needs 80 ms to react. How far does it move first?",
                "36 km/h = 10 m/s. 10 &times; 0.080 = <b>0.8 m</b>."
              ],
              [
                "Problem 6. A program uses 1,100 bytes of variables on an Uno. What percent of SRAM is that, and would you ship it?",
                "1,100 &divide; 2,048 = <b>54%</b>. That is under the rough 70&ndash;75% limit, so there is room, but you would keep an eye on it if the program grows."
              ]
            ]
          ]
        ]
      },
      {
        "h": "A model design brief",
        "b": [
          [
            "p",
            "The assignment for this lesson asks you to write a design brief for a product. Here is a short model, so you can see what a complete answer looks like. The product is a <b>pill dispenser</b> that releases the right pills at the right times and alerts the owner if a dose is missed."
          ],
          [
            "table",
            [
              "Part",
              "Answer"
            ],
            [
              [
                "Job (one sentence)",
                "Release the scheduled pills on time and warn the owner if a dose is missed."
              ],
              [
                "Inputs",
                "Real-time clock, lid switch, a sensor that confirms a pill dropped, a button to acknowledge"
              ],
              [
                "Outputs",
                "A motor that rotates the pill carousel, a buzzer, an LED, optionally a Wi-Fi message to a caregiver"
              ],
              [
                "Constraints",
                "Must keep time through a power cut (battery backup), a missed alarm is serious, cost must stay low, timing is soft: within a minute is fine"
              ],
              [
                "Chip",
                "A low-power MCU with a built-in clock and about 32 KB of flash; a computer running Linux would waste power and cost"
              ],
              [
                "Backup battery check",
                "Average 0.05 mA, 1,000 mAh &rarr; 1,000 &divide; 0.05 = 20,000 hours, about 2.3 years (ideal)"
              ],
              [
                "Safe state",
                "If the motor jams, stop, sound the alarm and send an alert, rather than dropping more pills. Save the schedule in non-volatile memory so a reset loses nothing. Use a watchdog so a frozen program restarts."
              ],
              [
                "Criticality tier",
                "Safety-critical for a missed or doubled dose. If it is sold with medical claims, regulators may expect an IEC 62304 software process."
              ]
            ]
          ],
          [
            "p",
            "Notice that every row is either a fact or a number you could defend. A brief full of adjectives such as 'smart' and 'powerful' is not an engineering document."
          ]
        ]
      },
      {
        "h": "Unit 1 quiz",
        "b": [
          [
            "p",
            "Eight questions mixing the whole unit. The lesson quiz at the end repeats them and records your score."
          ],
          [
            "predict",
            {
              "q": "Which statement best describes an embedded system?",
              "opts": [
                "Any computer smaller than a laptop",
                "A computer built into a product to do one fixed job tied to the physical world",
                "A computer with no internet connection"
              ],
              "ans": 1,
              "why": "The defining features are a fixed job and a connection to the physical world inside a larger product. Size and connectivity do not decide it."
            }
          ],
          [
            "predict",
            {
              "q": "A 12-bit ADC on a 3.3 V board reads 1,000. What voltage is that, to two decimal places?",
              "opts": [
                "0.24 V",
                "0.81 V",
                "1.00 V"
              ],
              "ans": 1,
              "why": "1,000 x 3.3 / 4,096 = 0.806 V, which rounds to 0.81 V."
            }
          ],
          [
            "predict",
            {
              "q": "A thermostat turns the heater on below 20.5 &deg;C and off above 21.5 &deg;C. It reads 21.0 &deg;C and the heater is off. What does it do?",
              "opts": [
                "Turns the heater on",
                "Leaves the heater off",
                "Turns the heater on briefly"
              ],
              "ans": 1,
              "why": "21.0 is inside the band, so the heater keeps its state, and that state is off."
            }
          ],
          [
            "predict",
            {
              "q": "A device averages 2 mA from a 100 mAh battery. How long does it last?",
              "opts": [
                "20 hours",
                "50 hours",
                "200 hours"
              ],
              "ans": 1,
              "why": "100 / 2 = 50 hours."
            }
          ],
          [
            "predict",
            {
              "q": "A railway-crossing gate controller loses power. Which behavior is fail-safe?",
              "opts": [
                "The gate stays up so cars can cross",
                "The gate lowers, stopping road traffic",
                "The gate stays wherever it was"
              ],
              "ans": 1,
              "why": "A safe state is the one that cannot cause harm. A lowered gate stops cars from driving into a train's path."
            }
          ],
          [
            "predict",
            {
              "q": "A car at 30 m/s reacts 50 ms late. How much farther does it travel?",
              "opts": [
                "0.15 m",
                "1.5 m",
                "15 m"
              ],
              "ans": 1,
              "why": "30 x 0.050 = 1.5 m."
            }
          ],
          [
            "predict",
            {
              "q": "A product will sell 200,000 units. An ASIC would need $2,000,000 of design cost to save $2.50 per unit. Does the ASIC pay for itself?",
              "opts": [
                "Yes, because it is cheaper per unit",
                "No, the saving is only 200,000 x $2.50 = $500,000, less than the design cost",
                "Yes, because ASICs are always cheaper"
              ],
              "ans": 1,
              "why": "The total saving of $500,000 does not cover the $2,000,000 design cost."
            }
          ],
          [
            "predict",
            {
              "q": "Which of these is a hard real-time requirement?",
              "opts": [
                "A smart speaker answering within two seconds",
                "An anti-lock brake controller releasing pressure on a locking wheel",
                "A fitness band refreshing its screen"
              ],
              "ans": 1,
              "why": "Anti-lock braking has a physical deadline; being late means the wheel has already locked."
            }
          ]
        ]
      }
    ],
    "id": "1.5",
    "lessonFile": "1-5.html",
    "codehs": "Unit 1: What Embedded Systems Are and Why They Matter"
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
