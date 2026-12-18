/* Notes for the v6 course, Unit 4: Python I: Inputs, Outputs and Timing. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u4.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["4.1"] = {
    "title": "Blink an LED",
    "deck": "Your first embedded Python program turns a light on and off. Every program in this unit is a version of this one: set up the pins, then repeat forever.",
    "sections": [
      {
        "h": "A program that never stops",
        "b": [
          [
            "p",
            "A program on your laptop starts, does a job and ends. A program on a microcontroller is different. The Pico runs the file <code>main.py</code> as soon as power arrives, and the program normally <b>never ends</b>: it loops until power is removed, because a thermostat that stopped running would be a broken thermostat. This is the sense-decide-act loop from lesson 1.2, written in code."
          ],
          [
            "p",
            "Every program in this unit has the same two-part shape. <b>Setup</b> runs once: import the tools, configure each pin as an input or an output. The <b>loop</b> then repeats forever: read inputs, decide, set outputs. You will recognize this structure in every embedded program you read, in any language."
          ],
          [
            "p",
            "In this course you run MicroPython on a Raspberry Pi Pico inside the Wokwi simulator, which behaves like the real board. The code is the same on either. Stop a running program with the stop button (on a real board, Ctrl-C), which raises a <code>KeyboardInterrupt</code> and returns you to the prompt."
          ]
        ]
      },
      {
        "h": "Pins and the circuit",
        "b": [
          [
            "p",
            "The Pico has 26 usable <b>GPIO</b> (general-purpose input/output) pins named GP0 to GP22 and GP26 to GP28. The name GP15 is a <i>logical</i> name: it is physical pin 20 on the board. Always use the GP number in code and check the pinout diagram when you wire."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 460 186\" role=\"img\" aria-label=\"a Pico pin drives a red LED through a 330 ohm resistor to ground\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"456\" height=\"182\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"60\" y=\"28\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">GP15</text><text x=\"60\" y=\"46\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">(physical pin 20)</text><polyline points=\"60,56 60,80 110,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,80 118.0,80 122.0,71 130.0,89 138.0,71 146.0,89 154.0,71 162.0,89 166.0,80 174,80\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"174,80 214,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"214,80 228,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"228,68 228,92 252,80\" fill=\"none\" stroke=\"#FCA5A5\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><line x1=\"252\" y1=\"68\" x2=\"252\" y2=\"92\" stroke=\"#FCA5A5\" stroke-width=\"2.4\"/><polyline points=\"252,80 266,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M236 64 l8 -8 M244 66 l8 -8\" stroke=\"#FCA5A5\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><polyline points=\"266,80 330,80 330,110\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"330,110 330,118\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"318,118 342,118\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"322,124 338,124\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"326,130 334,130\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"142\" y=\"108\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">330 &Omega;</text><text x=\"240\" y=\"108\" font-size=\"12\" font-weight=\"600\" fill=\"#FCA5A5\" text-anchor=\"middle\">red LED</text><text x=\"60\" y=\"132\" font-size=\"12\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">3.3 V when HIGH</text><text x=\"330\" y=\"150\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">GND</text><text x=\"200\" y=\"170\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">I = (3.3 &minus; 2.0) &divide; 330 = 3.9 mA, close to the pin's 4 mA default</text></svg>"
          ],
          [
            "p",
            "A pin set as an output is driven to 3.3 V for <code>value(1)</code> (HIGH) and to 0 V for <code>value(0)</code> (LOW). With a red LED (about 2.0 V) and a 330 &Omega; resistor, lesson 2.3's formula gives I = (3.3 &minus; 2.0) &divide; 330 = <b>3.9 mA</b>, which is within the Pico's 4 mA default drive and bright enough to see."
          ]
        ]
      },
      {
        "h": "The blink program, line by line",
        "b": [
          [
            "code",
            "py",
            "from machine import Pin   # tools for controlling pins\nfrom time import sleep      # sleep(n) pauses for n seconds\n\nled = Pin(15, Pin.OUT)      # GP15 is an output, named led\n\nwhile True:                 # repeat forever\n    led.value(1)            # pin HIGH: LED on\n    sleep(0.5)              # wait half a second\n    led.value(0)            # pin LOW: LED off\n    sleep(0.5)"
          ],
          [
            "table",
            [
              "Line",
              "What it does",
              "What goes wrong without it"
            ],
            [
              [
                "<code>from machine import Pin</code>",
                "Loads the <code>Pin</code> tool from the <code>machine</code> module, which controls hardware",
                "<code>NameError: name 'Pin' isn't defined</code>"
              ],
              [
                "<code>led = Pin(15, Pin.OUT)</code>",
                "Sets pin GP15 as an output and gives it a name",
                "The pin stays an input and the LED never lights"
              ],
              [
                "<code>while True:</code>",
                "Repeats the indented block forever",
                "The program runs once, then ends"
              ],
              [
                "The indentation (four spaces)",
                "Shows which lines belong inside the loop",
                "<code>IndentationError</code>, or lines running at the wrong time"
              ],
              [
                "<code>sleep(0.5)</code>",
                "Holds the program still for 0.5 s, so a human can see each state",
                "The LED flicks too fast to see"
              ]
            ]
          ],
          [
            "p",
            "Python marks blocks by <b>indentation</b>, not by braces. All the lines of the loop body must be indented by the same amount (four spaces is the convention), and mixing tabs and spaces causes an error. A shortcut for turning the LED over is <code>led.toggle()</code>, which flips HIGH to LOW and back. Trace the idea in plain Python:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "led_on = False",
                "for i in range(4):",
                "    led_on = not led_on",
                "    print(i, led_on)"
              ],
              "steps": [
                [
                  0,
                  {
                    "led_on": "False"
                  },
                  "",
                  "The LED is off to start."
                ],
                [
                  1,
                  {
                    "led_on": "False",
                    "i": "0"
                  },
                  "",
                  "The loop runs four times."
                ],
                [
                  2,
                  {
                    "led_on": "True",
                    "i": "0"
                  },
                  "",
                  "not flips True to False or False to True: this is what led.toggle() does."
                ],
                [
                  3,
                  {
                    "led_on": "True",
                    "i": "0"
                  },
                  "0 True",
                  "Print the loop number and the new state."
                ],
                [
                  1,
                  {
                    "led_on": "True",
                    "i": "1"
                  },
                  "",
                  "The loop runs four times."
                ],
                [
                  2,
                  {
                    "led_on": "False",
                    "i": "1"
                  },
                  "",
                  "not flips True to False or False to True: this is what led.toggle() does."
                ],
                [
                  3,
                  {
                    "led_on": "False",
                    "i": "1"
                  },
                  "1 False",
                  "Print the loop number and the new state."
                ],
                [
                  1,
                  {
                    "led_on": "False",
                    "i": "2"
                  },
                  "",
                  "The loop runs four times."
                ],
                [
                  2,
                  {
                    "led_on": "True",
                    "i": "2"
                  },
                  "",
                  "not flips True to False or False to True: this is what led.toggle() does."
                ],
                [
                  3,
                  {
                    "led_on": "True",
                    "i": "2"
                  },
                  "2 True",
                  "Print the loop number and the new state."
                ],
                [
                  1,
                  {
                    "led_on": "True",
                    "i": "3"
                  },
                  "",
                  "The loop runs four times."
                ],
                [
                  2,
                  {
                    "led_on": "False",
                    "i": "3"
                  },
                  "",
                  "not flips True to False or False to True: this is what led.toggle() does."
                ],
                [
                  3,
                  {
                    "led_on": "False",
                    "i": "3"
                  },
                  "3 False",
                  "Print the loop number and the new state."
                ],
                [
                  1,
                  {
                    "led_on": "False",
                    "i": "3"
                  },
                  "",
                  "The loop runs four times."
                ]
              ]
            }
          ],
          [
            "predict",
            {
              "q": "In the blink program, what does the line led.value(0) do?",
              "opts": [
                "Turns the LED on",
                "Sets the pin LOW, which turns the LED off",
                "Waits zero seconds"
              ],
              "ans": 1,
              "why": "value(0) drives the pin to 0 V, so no current flows through the LED and it goes off."
            }
          ]
        ]
      },
      {
        "h": "Timing: period, frequency and duty",
        "b": [
          [
            "p",
            "The blink has a <b>period</b>, the time of one full on-and-off cycle: 0.5 + 0.5 = <b>1.0 s</b>. Its <b>frequency</b> is the reciprocal, 1 &divide; 1.0 = <b>1 Hz</b>. Its <b>duty cycle</b> is the fraction of the period spent on: 0.5 &divide; 1.0 = <b>50%</b>. These are the same three ideas you met with PWM in lesson 3.1, and they describe every repeating signal."
          ],
          [
            "p",
            "<b>Worked example.</b> Change the on time to 0.2 s and the off time to 0.8 s. The period is still 0.2 + 0.8 = 1.0 s, so the frequency is still 1 Hz, but the duty is now 0.2 &divide; 1.0 = <b>20%</b>, and the LED looks like a short flash once a second, like a security camera light. A blink at 5 Hz needs a period of 1 &divide; 5 = 0.2 s, so 0.1 s on and 0.1 s off."
          ],
          [
            "p",
            "<code>sleep</code> is not perfectly exact. The loop also takes a few microseconds to run its own lines, so a 1.000 s blink actually takes 1.000 s plus a tiny overhead, and over a minute the blinks drift from a perfect clock. For a blink that does not matter. For a timing-critical job you will use a hardware timer, as in Unit 5."
          ],
          [
            "predict",
            {
              "q": "An LED is on for 0.3 s and off for 0.7 s, repeatedly. What are its frequency and duty cycle?",
              "opts": [
                "1 Hz and 30%",
                "0.5 Hz and 70%",
                "1 Hz and 70%"
              ],
              "ans": 0,
              "why": "Period = 0.3 + 0.7 = 1.0 s, so 1 Hz. The duty is on-time divided by the period, 0.3 / 1.0 = 30%."
            }
          ],
          [
            "predict",
            {
              "q": "What sleep values give a 5 Hz blink with 50% duty?",
              "opts": [
                "0.5 s on, 0.5 s off",
                "0.1 s on, 0.1 s off",
                "0.2 s on, 0.2 s off"
              ],
              "ans": 1,
              "why": "5 Hz means a period of 0.2 s, split into 0.1 s on and 0.1 s off."
            }
          ]
        ]
      },
      {
        "h": "Reading error messages",
        "b": [
          [
            "p",
            "You will make mistakes, and the error message tells you what and where. Read it from the <b>bottom up</b>: the last line names the error type and the reason, and the line above says where."
          ],
          [
            "table",
            [
              "Error",
              "Usually means",
              "Example"
            ],
            [
              [
                "SyntaxError",
                "The code breaks the language's grammar",
                "A missing bracket: <code>sleep(0.5</code>"
              ],
              [
                "IndentationError",
                "Lines are not indented consistently",
                "A loop body indented by 3 spaces on one line and 4 on the next"
              ],
              [
                "NameError",
                "A name is used before it is defined, or is mistyped",
                "Writing <code>Led.value(1)</code> when you named it <code>led</code>"
              ],
              [
                "TypeError",
                "A value of the wrong type was used",
                "<code>sleep('1')</code>, a string instead of a number"
              ],
              [
                "KeyboardInterrupt",
                "You stopped the program",
                "Pressing the stop button"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "A program prints NameError: name 'ledd' isn't defined. What is the most likely cause?",
              "opts": [
                "A typo: the pin was named led but the code uses ledd",
                "The LED is broken",
                "The sleep time is too long"
              ],
              "ans": 0,
              "why": "NameError means the program used a name it never defined. A misspelled variable is the usual cause."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write the loop for an LED that is on 0.1 s and off 1.9 s. State its period, its frequency and its duty cycle."
          ],
          [
            "hint",
            "2. GP15 drives an LED through a resistor. Calculate the LED current for a 220 &Omega; resistor and a 1 k&Omega; resistor with a 2.0 V LED on the 3.3 V pin. Which is brighter, and does either exceed the 4 mA default drive?"
          ],
          [
            "hint",
            "3. Explain why a microcontroller program normally ends in <code>while True:</code> and a laptop script does not."
          ],
          [
            "hint",
            "4. The error <code>IndentationError: unexpected indent</code> appears. Describe two ways it can happen and how you would fix each."
          ]
        ]
      }
    ],
    "id": "4.1",
    "lessonFile": "4-1.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.1"
    ]
  };

  D["4.2"] = {
    "title": "Read a Button",
    "deck": "Output sends a signal out. Input reads one in. A button is the simplest input, and the way a microcontroller reads one shows how digital inputs work.",
    "sections": [
      {
        "h": "A pin that reads",
        "b": [
          [
            "p",
            "A pin set as an <b>input</b> measures the voltage on it and reports a 0 or a 1. A button joins two points when you press it. But a button on its own has a problem: when it is not pressed, the pin is connected to nothing at all. An unconnected input is <b>floating</b>: it picks up electrical noise from the air and your hand and reads randomly 0 or 1, so the program cannot trust it."
          ],
          [
            "p",
            "The fix is a <b>pull-up resistor</b>: a resistor from the pin to 3.3 V that holds the pin HIGH whenever nothing else is driving it. The button then connects the pin to ground. The Pico has these resistors built in (roughly 50 to 80 k&Omega;), switched on with <code>Pin.PULL_UP</code>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 235\" role=\"img\" aria-label=\"a button with a pull-up resistor: the pin reads 1 until the button is pressed, then 0\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"231\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"110\" y=\"20\" font-size=\"13\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">3.3 V</text><polyline points=\"110,26 110,40\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,40 110,47.5 101,51.2 119,58.8 101,66.2 119,73.8 101,81.2 119,88.8 110,92.5 110,100\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"150\" y=\"74\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"start\">pull-up</text><text x=\"150\" y=\"90\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">(inside the Pico, about 50 to 80 k&Omega;)</text><polyline points=\"110,100 110,116\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"116\" r=\"3.5\" fill=\"#7DD3DC\"/><polyline points=\"110,116 200,116\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"208\" y=\"120\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"start\">GP14 reads the voltage here</text><polyline points=\"110,116 110,130\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,130 110,144\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"144\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"110\" cy=\"166\" r=\"3.5\" fill=\"#7DD3DC\"/><polyline points=\"110,166 110,180\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,166 96,148\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,180 110,190\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,190 110,198\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"98,198 122,198\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"102,204 118,204\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"106,210 114,210\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"80\" y=\"164\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"end\">button</text><text x=\"210\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">not pressed: pull-up holds the pin at 3.3 V, reads 1</text><text x=\"210\" y=\"192\" font-size=\"11.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"start\">pressed: button ties the pin to GND, reads 0</text></svg>"
          ],
          [
            "code",
            "py",
            "from machine import Pin\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)   # input, with the internal pull-up resistor on"
          ],
          [
            "p",
            "<b>Worked example: why the pull-up is large.</b> When the button is pressed, current flows from 3.3 V through the pull-up to ground. With an external 10 k&Omega; pull-up that is 3.3 &divide; 10,000 = <b>0.33 mA</b>. With the internal resistor of about 50 k&Omega; it is only 3.3 &divide; 50,000 = <b>66 &micro;A</b>. A large resistor wastes almost no power, and it is still small enough to pull the pin firmly HIGH when nothing else is driving it."
          ]
        ]
      },
      {
        "h": "Active-low: pressed reads 0",
        "b": [
          [
            "p",
            "With a pull-up, the pin reads <b>1 when the button is released</b> and <b>0 when it is pressed</b>. A signal whose active state is LOW is called <b>active-low</b>. It surprises everyone at first, but it is the usual way to wire a button because the pull-up is built in and one side of the button can go straight to ground."
          ],
          [
            "code",
            "py",
            "from machine import Pin\nfrom time import sleep\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\n\nwhile True:\n    if button.value() == 0:     # 0 means PRESSED\n        led.value(1)\n    else:\n        led.value(0)\n    sleep(0.01)                 # check 100 times a second"
          ],
          [
            "table",
            [
              "Wiring",
              "Resistor",
              "Button connects pin to",
              "Released reads",
              "Pressed reads"
            ],
            [
              [
                "Pull-up (usual)",
                "to 3.3 V",
                "GND",
                "1",
                "0"
              ],
              [
                "Pull-down",
                "to GND",
                "3.3 V",
                "0",
                "1"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "With the pull-up wiring, what does button.value() return while the button is pressed?",
              "opts": [
                "0",
                "1",
                "True only"
              ],
              "ans": 0,
              "why": "Pressing connects the pin to ground, so it reads 0."
            }
          ],
          [
            "predict",
            {
              "q": "A student leaves an input pin unconnected and sets no pull resistor. What will the pin read?",
              "opts": [
                "Always 0",
                "Always 1",
                "Unpredictable, changing with noise"
              ],
              "ans": 2,
              "why": "A floating input has no defined voltage, so it picks up noise and reads randomly."
            }
          ]
        ]
      },
      {
        "h": "Counting presses: level versus edge",
        "b": [
          [
            "p",
            "A common first attempt at counting presses is to add one whenever the button reads 0. That is wrong. A human press lasts roughly 50 to 200 ms, and the loop runs many times in that time, so one press is counted dozens of times. The program needs to react to the <b>change</b>, called an <b>edge</b>: the moment the reading goes from 1 to 0 (a <i>falling edge</i>). To detect it, remember the previous reading and compare."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "readings = [1, 1, 0, 0, 0, 1, 0, 1]",
                "previous = 1",
                "presses = 0",
                "for now in readings:",
                "    if previous == 1 and now == 0:",
                "        presses = presses + 1",
                "    previous = now",
                "print(presses)"
              ],
              "steps": [
                [
                  0,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]"
                  },
                  "",
                  "These are the pin values read over time. 1 is released, 0 is pressed."
                ],
                [
                  1,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1"
                  },
                  "",
                  "Start with the button released."
                ],
                [
                  2,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0"
                  },
                  "",
                  "No presses counted yet."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "1"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "0"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "0",
                    "now": "0"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  5,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "That change counts as one press."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "1"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "1",
                    "now": "1"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "1",
                    "now": "1"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "1",
                    "now": "0"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  5,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "2",
                    "now": "0"
                  },
                  "",
                  "That change counts as one press."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "2",
                    "now": "0"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "2",
                    "now": "1"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  4,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "0",
                    "presses": "2",
                    "now": "1"
                  },
                  "",
                  "A press is a change from 1 to 0, not just a reading of 0."
                ],
                [
                  6,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "2",
                    "now": "1"
                  },
                  "",
                  "Remember this reading for the next time round."
                ],
                [
                  3,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "2",
                    "now": "1"
                  },
                  "",
                  "Look at each reading in turn."
                ],
                [
                  7,
                  {
                    "readings": "[1, 1, 0, 0, 0, 1, 0, 1]",
                    "previous": "1",
                    "presses": "2",
                    "now": "1"
                  },
                  "2",
                  "Both 1-to-0 changes were counted. The three 0 readings in a row were one press."
                ]
              ]
            }
          ],
          [
            "p",
            "Notice what the trace shows: the readings contain four zeros but only two presses. Counting levels gives 4, which is wrong, and counting falling edges gives 2, which is right. The same pattern works for any pulse count in this course."
          ],
          [
            "predict",
            {
              "q": "A button reads 1, 1, 0, 0, 0, 1, 1, 0, 1, 1. How many presses does an edge-detecting program count?",
              "opts": [
                "2",
                "4",
                "5"
              ],
              "ans": 0,
              "why": "There are two changes from 1 to 0 (before the first run of zeros and before the second), so two presses. There are four 0 readings in total, which is the wrong way to count."
            }
          ]
        ]
      },
      {
        "h": "Bounce, polling and interrupts",
        "b": [
          [
            "p",
            "In lesson 3.5 you met <b>switch bounce</b>: for a few milliseconds the contacts chatter, so one press can produce several edges. The edge counter above would count them all. The fix is the debounce from lesson 3.5, which accepts a change only after it has held steady for about 30 ms. In a simulator, the buttons usually do not bounce, which makes it tempting to skip debouncing. Write it anyway, because the same code has to work on a real board."
          ],
          [
            "p",
            "The loop above <b>polls</b> the button: it asks again and again. Polling is simple, but it has a weakness: if the loop is busy or sleeping, a short press can be missed entirely. A loop that checks 100 times a second (<code>sleep(0.01)</code>) will never miss a 50 ms press, but a loop that sleeps for two seconds will miss almost every one. The alternative is an <b>interrupt</b>: the hardware watches the pin and runs a short function the instant it changes."
          ],
          [
            "code",
            "py",
            "from machine import Pin\n\npresses = 0\n\ndef on_press(pin):          # runs the instant the pin falls\n    global presses\n    presses += 1\n\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nbutton.irq(trigger=Pin.IRQ_FALLING, handler=on_press)\n\n# the main loop can now do other work, and no press is missed"
          ],
          [
            "p",
            "An interrupt handler must be <b>short</b>: set a flag or add to a counter, and let the main loop do the real work, because while a handler runs, nothing else can. You will use interrupts properly later in the course. For now, notice that they trade the simplicity of polling for never missing an event."
          ],
          [
            "warn",
            "Common mistake: writing <code>if button.value() == 1</code> for 'pressed'. With a pull-up the pin reads 1 when the button is <i>released</i>, so the program does the opposite of what you meant."
          ],
          [
            "predict",
            {
              "q": "A program sleeps for 2 seconds each loop and then checks the button. A 150 ms press happens at a random time. About how likely is it to be seen?",
              "opts": [
                "Almost certain",
                "About 7% (0.15 s out of every 2 s)",
                "Exactly 50%"
              ],
              "ans": 1,
              "why": "The pin is only looked at once every 2 s, so a 0.15 s press is seen only if the check lands inside it: 0.15 / 2 = 7.5%."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Explain in your own words what a floating pin is and why a pull-up fixes it. Calculate the current through a 47 k&Omega; pull-up when the button is pressed on 3.3 V."
          ],
          [
            "hint",
            "2. Write the program for a light that is on only while a button is held, then change it so the light toggles on each press. What new variable do you need?"
          ],
          [
            "hint",
            "3. A button reads 1, 0, 0, 1, 0, 0, 0, 1, 1, 0. Count the presses by levels and by falling edges, and show your reasoning."
          ],
          [
            "hint",
            "4. A button bounces for 5 ms, and your loop runs every 1 ms. How many false edges might the program see, and how would you choose a debounce time?"
          ]
        ]
      }
    ],
    "id": "4.2",
    "lessonFile": "4-2.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.2"
    ]
  };

  D["4.3"] = {
    "title": "Loops and Counters",
    "deck": "A counter keeps track of how many times something happened. Embedded systems use counters and loops for pulses, steps, presses and patterns, and the way a loop spends its time decides what else the program can do.",
    "sections": [
      {
        "h": "Variables that change: counters and accumulators",
        "b": [
          [
            "p",
            "A <b>variable</b> is a name for a value stored in memory, and in an embedded program most variables exist to remember something between loop passes. Two patterns cover most uses. A <b>counter</b> goes up by one each time an event happens (<code>presses = presses + 1</code>, also written <code>presses += 1</code>). An <b>accumulator</b> adds up values, such as a running total of sensor readings. Trace an accumulator:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "total = 0",
                "for reading in [3, 5, 4]:",
                "    total = total + reading",
                "average = total / 3",
                "print(total, average)"
              ],
              "steps": [
                [
                  0,
                  {
                    "total": "0"
                  },
                  "",
                  "total will collect a running sum."
                ],
                [
                  1,
                  {
                    "total": "0",
                    "reading": "3"
                  },
                  "",
                  "Take the next reading from the list."
                ],
                [
                  2,
                  {
                    "total": "3",
                    "reading": "3"
                  },
                  "",
                  "Add it to the running total."
                ],
                [
                  1,
                  {
                    "total": "3",
                    "reading": "5"
                  },
                  "",
                  "Take the next reading from the list."
                ],
                [
                  2,
                  {
                    "total": "8",
                    "reading": "5"
                  },
                  "",
                  "Add it to the running total."
                ],
                [
                  1,
                  {
                    "total": "8",
                    "reading": "4"
                  },
                  "",
                  "Take the next reading from the list."
                ],
                [
                  2,
                  {
                    "total": "12",
                    "reading": "4"
                  },
                  "",
                  "Add it to the running total."
                ],
                [
                  1,
                  {
                    "total": "12",
                    "reading": "4"
                  },
                  "",
                  "Take the next reading from the list."
                ],
                [
                  3,
                  {
                    "total": "12",
                    "reading": "4",
                    "average": "4.0"
                  },
                  "",
                  "After the loop, divide by the number of readings."
                ],
                [
                  4,
                  {
                    "total": "12",
                    "reading": "4",
                    "average": "4.0"
                  },
                  "12 4.0",
                  "The total is 12 and the average is 4.0."
                ]
              ]
            }
          ],
          [
            "predict",
            {
              "q": "What does this print? <code>total = 0</code>, then <code>for n in [2, 4, 6]: total = total + n</code>, then <code>print(total)</code>.",
              "opts": [
                "6",
                "12",
                "[2, 4, 6]"
              ],
              "ans": 1,
              "why": "The loop adds 2, then 4, then 6 to the running total: 2 + 4 + 6 = 12."
            }
          ]
        ]
      },
      {
        "h": "for and while",
        "b": [
          [
            "p",
            "Use <code>for</code> when you know how many times to repeat, and <code>while</code> when you repeat until something happens. <code>range</code> makes the list of numbers a <code>for</code> loop counts through, and it stops <i>before</i> its end value, which is the most common source of off-by-one mistakes."
          ],
          [
            "table",
            [
              "Code",
              "Numbers produced",
              "How many"
            ],
            [
              [
                "<code>range(5)</code>",
                "0, 1, 2, 3, 4",
                "5"
              ],
              [
                "<code>range(1, 6)</code>",
                "1, 2, 3, 4, 5",
                "5"
              ],
              [
                "<code>range(0, 10, 2)</code>",
                "0, 2, 4, 6, 8",
                "5"
              ],
              [
                "<code>range(3, 0, -1)</code>",
                "3, 2, 1",
                "3"
              ]
            ]
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "count = 3",
                "while count > 0:",
                "    print(count)",
                "    count = count - 1",
                "print('go')"
              ],
              "steps": [
                [
                  0,
                  {
                    "count": "3"
                  },
                  "",
                  "Start the counter at 3."
                ],
                [
                  1,
                  {
                    "count": "3"
                  },
                  "",
                  "The loop continues while the test is true."
                ],
                [
                  2,
                  {
                    "count": "3"
                  },
                  "3",
                  "Print the current value."
                ],
                [
                  3,
                  {
                    "count": "2"
                  },
                  "",
                  "Count down by one. If this line were missing, the loop would never end."
                ],
                [
                  1,
                  {
                    "count": "2"
                  },
                  "",
                  "The loop continues while the test is true."
                ],
                [
                  2,
                  {
                    "count": "2"
                  },
                  "2",
                  "Print the current value."
                ],
                [
                  3,
                  {
                    "count": "1"
                  },
                  "",
                  "Count down by one. If this line were missing, the loop would never end."
                ],
                [
                  1,
                  {
                    "count": "1"
                  },
                  "",
                  "The loop continues while the test is true."
                ],
                [
                  2,
                  {
                    "count": "1"
                  },
                  "1",
                  "Print the current value."
                ],
                [
                  3,
                  {
                    "count": "0"
                  },
                  "",
                  "Count down by one. If this line were missing, the loop would never end."
                ],
                [
                  1,
                  {
                    "count": "0"
                  },
                  "",
                  "The loop continues while the test is true."
                ],
                [
                  4,
                  {
                    "count": "0"
                  },
                  "go",
                  "The loop has ended because count is no longer above 0."
                ]
              ]
            }
          ],
          [
            "p",
            "A <code>while</code> loop <b>must change something</b> that its condition tests, or it never ends. A <code>while True:</code> loop is meant to run forever, and a <code>break</code> statement leaves it early. <b>Worked example: duration.</b> Blinking 10 times with 0.2 s on and 0.2 s off takes 10 &times; (0.2 + 0.2) = <b>4.0 s</b>. Loop count times the time per pass is how you plan how long a program takes."
          ],
          [
            "predict",
            {
              "q": "How many times does <code>for i in range(5):</code> run its body?",
              "opts": [
                "4 times",
                "5 times",
                "6 times"
              ],
              "ans": 1,
              "why": "range(5) produces 0, 1, 2, 3, 4, which is five values."
            }
          ],
          [
            "predict",
            {
              "q": "What are the values of i in <code>for i in range(2, 8, 2):</code>?",
              "opts": [
                "2, 4, 6",
                "2, 4, 6, 8",
                "2, 3, 4, 5, 6, 7"
              ],
              "ans": 0,
              "why": "The loop starts at 2, steps by 2, and stops before 8, giving 2, 4, 6."
            }
          ]
        ]
      },
      {
        "h": "Lists drive patterns",
        "b": [
          [
            "p",
            "A <b>list</b> stores a sequence, written in square brackets, and a <code>for</code> loop can walk through it. Putting a pattern in data, instead of in a row of repeated lines, makes it easy to change and to check. Morse code is the classic example: a dot is 1 time unit, a dash is 3, the gap between symbols is 1, and the gap between letters is 3."
          ],
          [
            "code",
            "py",
            "from machine import Pin\nfrom time import sleep\n\nled = Pin(15, Pin.OUT)\nunit = 0.2                                   # seconds per Morse time unit\nsos = [1, 1, 1, 3, 3, 3, 1, 1, 1]            # lengths of each flash, in units\n\nfor length in sos:\n    led.value(1)\n    sleep(length * unit)                     # the flash\n    led.value(0)\n    sleep(unit)                              # gap between symbols"
          ],
          [
            "p",
            "<b>Worked example: how long is a proper SOS?</b> Each S is three dots with a gap between: 1+1+1+1+1 = 5 units. The O is three dashes: 3+1+3+1+3 = 11 units. Add the 3-unit gaps between the three letters: 5 + 3 + 11 + 3 + 5 = <b>27 units</b>, or 27 &times; 0.2 = <b>5.4 s</b>. Changing one number, <code>unit</code>, speeds the whole message up. That is the benefit of putting the pattern in a list."
          ],
          [
            "predict",
            {
              "q": "In Morse timing, how many units does the letter O (three dashes with 1-unit gaps between them) take?",
              "opts": [
                "9",
                "11",
                "13"
              ],
              "ans": 1,
              "why": "Three dashes of 3 units plus two 1-unit gaps between them: 3 + 1 + 3 + 1 + 3 = 11."
            }
          ]
        ]
      },
      {
        "h": "Counting and the modulo operator",
        "b": [
          [
            "p",
            "The <b>modulo</b> operator <code>%</code> gives the remainder after division, and it is the tool for 'every nth time'. <code>presses % 3 == 0</code> is true on the 3rd, 6th, 9th press and so on. <code>17 % 3</code> is 2, because 17 = 5 &times; 3 + 2. It also makes numbers wrap around: <code>brightness = (brightness + 1) % 4</code> cycles 0, 1, 2, 3, 0, 1, &hellip;, which is how a one-button lamp can step through four brightness levels."
          ],
          [
            "predict",
            {
              "q": "What is 17 % 5?",
              "opts": [
                "2",
                "3",
                "3.4"
              ],
              "ans": 0,
              "why": "17 = 3 x 5 + 2, so the remainder is 2."
            }
          ],
          [
            "predict",
            {
              "q": "A counter is updated with n = (n + 1) % 4 each time through, starting at 0. What is the sequence of values?",
              "opts": [
                "0, 1, 2, 3, 4, 5, ...",
                "1, 2, 3, 0, 1, 2, ...",
                "0, 1, 2, 3, 3, 3, ..."
              ],
              "ans": 1,
              "why": "After 0 comes (0+1) % 4 = 1, then 2, then 3, and then (3+1) % 4 = 0 again, so the values cycle."
            }
          ]
        ]
      },
      {
        "h": "Doing two things at once: blocking and non-blocking timing",
        "b": [
          [
            "p",
            "<code>sleep()</code> <b>blocks</b>: the whole program stops, so it cannot read a button or a sensor while it waits. A loop with <code>sleep(2)</code> checks its button once every two seconds and misses nearly every press, as lesson 4.2 showed. For a program that must blink <i>and</i> watch a button, use the clock instead: note the time, and on each pass check whether enough time has gone by."
          ],
          [
            "code",
            "py",
            "from machine import Pin\nfrom time import ticks_ms, ticks_diff\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlast_toggle = ticks_ms()\npresses = 0\nprevious = 1\n\nwhile True:\n    if ticks_diff(ticks_ms(), last_toggle) >= 500:    # 500 ms have passed\n        led.toggle()\n        last_toggle = ticks_ms()\n    now = button.value()\n    if previous == 1 and now == 0:                    # a press\n        presses += 1\n        print('presses:', presses)\n    previous = now"
          ],
          [
            "p",
            "This loop runs thousands of times a second and does a little work each pass, so both jobs get done on time. <code>ticks_diff(new, old)</code> is the right way to subtract two times: the millisecond counter eventually wraps back to zero (after about 12 days on many boards), and <code>ticks_diff</code> handles that, while a plain subtraction would give a huge wrong answer at the moment of the wrap."
          ],
          [
            "predict",
            {
              "q": "Why is time.sleep(1) a poor choice in a program that must also respond to a button within 50 ms?",
              "opts": [
                "The program cannot read the button while it sleeps, so presses can be missed",
                "sleep uses too much power",
                "sleep only works with LEDs"
              ],
              "ans": 0,
              "why": "sleep blocks everything. During the sleep the program is not reading the button."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write a loop that blinks the LED exactly 7 times and then stops. How long does it run with 0.3 s on and 0.2 s off?"
          ],
          [
            "hint",
            "2. Write code that turns the LED on every fourth press. Which operator do you use, and what does the program do on press 12?"
          ],
          [
            "hint",
            "3. A pattern list is [1, 3, 1] with unit = 0.25 s and a 1-unit gap after each flash. Calculate the total time of the pattern."
          ],
          [
            "hint",
            "4. Explain why <code>ticks_diff</code> is better than subtracting two <code>ticks_ms()</code> values, and describe a bug that appears after about 12 days if you use plain subtraction."
          ]
        ]
      }
    ],
    "id": "4.3",
    "lessonFile": "4-3.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.3"
    ]
  };

  D["4.4"] = {
    "title": "Read a Sensor",
    "deck": "A potentiometer is a dial that changes resistance. The Pico's analog pin reads that change as a number, and every sensor in Unit 3 works the same way. This lesson turns that number into units your program can use.",
    "sections": [
      {
        "h": "The ADC in MicroPython",
        "b": [
          [
            "p",
            "The Pico has three analog input pins, <b>GP26, GP27 and GP28</b> (ADC0, ADC1 and ADC2), connected to its 12-bit ADC from lesson 3.2. In MicroPython you create an <code>ADC</code> object on the pin and call <code>read_u16()</code>."
          ],
          [
            "code",
            "py",
            "from machine import ADC, Pin\nfrom time import sleep\n\npot = ADC(Pin(26))\n\nwhile True:\n    raw = pot.read_u16()          # 0 to 65535\n    volts = raw * 3.3 / 65535\n    print(raw, volts)\n    sleep(0.2)"
          ],
          [
            "p",
            "The hardware gives a 12-bit result (0 to 4,095), but MicroPython <b>scales it to 16 bits</b>, 0 to 65,535, so the same program works on boards with different converters. The consequence is that the readings move in steps of 65,536 &divide; 4,096 = <b>16</b>: you will see 31,248, 31,264, 31,280, and never 31,250. Each step is 3.3 &divide; 4,096 = <b>0.81 mV</b>. The conversion to volts is <b>V = raw &times; 3.3 &divide; 65,535</b>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 560 215\" role=\"img\" aria-label=\"a potentiometer is a voltage divider whose wiper feeds the Pico's ADC pin\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"556\" height=\"211\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"110\" y=\"20\" font-size=\"13\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">3.3 V</text><polyline points=\"110,26 110,44\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,44 110,59.0 101,66.5 119,81.5 101,96.5 119,111.5 101,126.5 119,141.5 110,149.0 110,164\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"150\" y=\"62\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"start\">potentiometer</text><text x=\"150\" y=\"78\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">(a divider you can turn)</text><polyline points=\"110,164 110,180\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"110,180 110,188\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"98,188 122,188\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"102,194 118,194\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"106,200 114,200\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"104\" x2=\"122\" y2=\"104\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><polyline points=\"190,104 290,104\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"296\" y=\"108\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"start\">wiper to GP26 (ADC0)</text><text x=\"200\" y=\"140\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">V(wiper) = 3.3 V &times; (fraction of the way up)</text><text x=\"200\" y=\"160\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">read_u16() &rarr; 0 at the bottom, 65,535 at the top</text></svg>"
          ],
          [
            "p",
            "A <b>potentiometer</b> is a resistor with a sliding contact. Its two ends go to 3.3 V and ground, and the sliding contact (the <i>wiper</i>) gives the voltage at that point: a divider you can turn. Halfway gives 1.65 V, a quarter of the way gives 0.83 V. <b>Worked example.</b> A reading of 25,000 is 25,000 &times; 3.3 &divide; 65,535 = <b>1.26 V</b>, and 25,000 &divide; 65,535 = <b>38.1%</b> of the way around the dial."
          ],
          [
            "slider",
            {
              "label": "Raw reading from read_u16()",
              "min": 0,
              "max": 65535,
              "step": 16,
              "val": 24992,
              "unit": "",
              "f": "function(x){return 'Voltage = ' + (x * 3.3 / 65535).toFixed(3) + ' V,  dial position = ' + (x / 65535 * 100).toFixed(1) + '%,  a servo angle of ' + (x / 65535 * 180).toFixed(0) + ' degrees';}"
            }
          ],
          [
            "predict",
            {
              "q": "A reading of 32,768 is taken on the Pico ADC. What voltage is that, about?",
              "opts": [
                "0.8 V",
                "1.65 V",
                "3.3 V"
              ],
              "ans": 1,
              "why": "32,768 is half of 65,536, so the voltage is about half of 3.3 V = 1.65 V."
            }
          ],
          [
            "predict",
            {
              "q": "Why do read_u16() values on the Pico move in steps of 16?",
              "opts": [
                "The hardware ADC has 12 bits, which MicroPython scales up to 16 bits",
                "The potentiometer is noisy",
                "sleep() rounds the values"
              ],
              "ans": 0,
              "why": "A 12-bit result has 4,096 levels. Spread over 65,536 values, that is one step per 16."
            }
          ]
        ]
      },
      {
        "h": "Mapping one range onto another",
        "b": [
          [
            "p",
            "Raw readings are rarely what the program needs. A dimmer needs 0 to 100%, a servo needs 0 to 180 degrees, and a thermostat needs degrees Celsius. The tool is a <b>linear map</b>: rescale a value from one range to another."
          ],
          [
            "code",
            "py",
            "def remap(x, in_min, in_max, out_min, out_max):\n    return (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min\n\nangle = remap(40000, 0, 65535, 0, 180)     # 109.86 degrees\npercent = raw * 100 // 65535               # whole-number percent, integer math"
          ],
          [
            "p",
            "<b>Worked example.</b> A reading of 40,000 mapped onto 0 to 180 degrees is 40,000 &divide; 65,535 &times; 180 = <b>109.9 degrees</b>. Two details matter in code. A plain <code>/</code> always gives a float, and <code>//</code> divides and drops the fraction, which is faster and gives whole numbers. And values can fall outside the range (a noisy reading of 65,540 or a sensor that clips), so clamp them: <code>x = max(0, min(100, x))</code>."
          ],
          [
            "predict",
            {
              "q": "Map a reading of 16,384 from the range 0 to 65,535 onto 0 to 100. About what do you get?",
              "opts": [
                "16",
                "25",
                "50"
              ],
              "ans": 1,
              "why": "16,384 / 65,535 is about 0.25, so 25 percent."
            }
          ]
        ]
      },
      {
        "h": "Noise, averaging and a steady display",
        "b": [
          [
            "p",
            "From lesson 3.5, a real reading jitters. Print a pot's reading with the dial untouched on real hardware and the last digit moves. Averaging cuts that noise by the square root of the number of readings:"
          ],
          [
            "code",
            "py",
            "def read_avg(adc, n=16):\n    total = 0\n    for _ in range(n):\n        total += adc.read_u16()\n    return total // n\n\nprint(read_avg(pot))         # 16 readings: noise is 4 times smaller"
          ],
          [
            "p",
            "A related problem: a value that sits near a threshold flickers between two states. If a program lights a warning when the pot reads over 50%, a reading that wobbles between 49.9 and 50.1 makes the light chatter. The cure is the same two-threshold hysteresis from lesson 1.2: on above 52%, off below 48%."
          ]
        ]
      },
      {
        "h": "The temperature sensor inside the chip",
        "b": [
          [
            "p",
            "The RP2040 has a fifth ADC input, channel 4, connected to a <b>temperature sensor built into the chip</b>. Its voltage falls as the chip warms, and the datasheet gives the relation <b>T = 27 &minus; (V &minus; 0.706) &divide; 0.001721</b>. That is 27 &deg;C at 0.706 V, and each degree lowers the voltage by 1.721 mV."
          ],
          [
            "code",
            "py",
            "from machine import ADC\nfrom time import sleep\n\nsensor = ADC(4)\nwhile True:\n    volts = sensor.read_u16() * 3.3 / 65535\n    temp_c = 27 - (volts - 0.706) / 0.001721\n    print(round(temp_c, 1), 'C')\n    sleep(1)"
          ],
          [
            "p",
            "<b>Worked example.</b> A reading of 0.720 V gives T = 27 &minus; (0.720 &minus; 0.706) &divide; 0.001721 = 27 &minus; 8.1 = <b>18.9 &deg;C</b>. Treat the result with care: this sensor measures the <i>silicon die</i>, not the room, and the die is warmed by the chip's own work, and its uncalibrated accuracy is only a few degrees. It is good for noticing a change and poor for an absolute temperature. Lesson 3.4's calibration is what would make it trustworthy."
          ],
          [
            "predict",
            {
              "q": "The on-chip sensor reads 0.706 V. What temperature does the formula give?",
              "opts": [
                "0 degrees C",
                "27 degrees C",
                "70.6 degrees C"
              ],
              "ans": 1,
              "why": "At 0.706 V the formula gives T = 27 - 0 = 27 degrees C."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A reading of 52,000 is taken. Calculate the voltage, the percent and the servo angle (0 to 180 degrees). Show each step."
          ],
          [
            "hint",
            "2. Write a program that lights an LED when the pot is above 60% and turns it off below 40%. Explain what the gap prevents."
          ],
          [
            "hint",
            "3. Explain why raw values from the Pico's ADC are multiples of 16, and what that means for the smallest voltage change it can detect."
          ],
          [
            "hint",
            "4. Use the on-chip temperature formula to find the temperature for 0.700 V and for 0.710 V, and say which way the voltage moves as the chip warms."
          ]
        ]
      }
    ],
    "id": "4.4",
    "lessonFile": "4-4.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.4"
    ]
  };

  D["4.5"] = {
    "title": "Dim an LED with PWM",
    "deck": "A digital pin is only fully on or fully off. PWM switches it on and off so fast that an LED looks dimmer or brighter. This lesson covers the code, and then the two details that decide whether it works well: how the eye responds, and how the chip counts time.",
    "sections": [
      {
        "h": "How PWM fakes an analog level",
        "b": [
          [
            "p",
            "<b>Pulse-width modulation</b> keeps the voltage fully on or fully off, but changes how long it spends on in each cycle, the <b>duty cycle</b>. An LED, a motor or your eye responds slowly compared with 1,000 switches a second, so it reacts to the <i>average</i>: <b>average voltage = duty &times; 3.3 V</b>. Lesson 3.1 introduced this with numbers. The waveforms show the idea."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 212\" role=\"img\" aria-label=\"three PWM waveforms with 25, 50 and 75 percent duty cycle\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"208\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"150,64 150,34 165.0,34 165.0,64 210,64 210,64 210,34 225.0,34 225.0,64 270,64 270,64 270,34 285.0,34 285.0,64 330,64 330,64 330,34 345.0,34 345.0,64 390,64\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"140\" y=\"54\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3.3 V</text><text x=\"140\" y=\"70\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">0 V</text><text x=\"400\" y=\"58\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">25% duty: average 0.83 V</text><polyline points=\"150,122 150,92 180.0,92 180.0,122 210,122 210,122 210,92 240.0,92 240.0,122 270,122 270,122 270,92 300.0,92 300.0,122 330,122 330,122 330,92 360.0,92 360.0,122 390,122\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"140\" y=\"112\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3.3 V</text><text x=\"140\" y=\"128\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">0 V</text><text x=\"400\" y=\"116\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">50% duty: average 1.65 V</text><polyline points=\"150,180 150,150 195.0,150 195.0,180 210,180 210,180 210,150 255.0,150 255.0,180 270,180 270,180 270,150 315.0,150 315.0,180 330,180 330,180 330,150 375.0,150 375.0,180 390,180\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"140\" y=\"170\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3.3 V</text><text x=\"140\" y=\"186\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">0 V</text><text x=\"400\" y=\"174\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">75% duty: average 2.48 V</text><text x=\"150\" y=\"18\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">one period = 1 ms at 1 kHz</text></svg>"
          ],
          [
            "p",
            "The frequency has to be fast enough that nothing visible follows individual pulses. A flicker below roughly 100 Hz can be seen, and a camera pointed at a lower-frequency LED shows dark bands. At 1,000 Hz (1 kHz) an LED looks steady to the eye and to most cameras."
          ]
        ]
      },
      {
        "h": "PWM in MicroPython",
        "b": [
          [
            "code",
            "py",
            "from machine import PWM, Pin\n\npwm = PWM(Pin(15))       # use GP15 as a PWM output\npwm.freq(1000)           # 1,000 cycles per second\npwm.duty_u16(32768)      # on for half of each cycle: 50% duty"
          ],
          [
            "p",
            "<code>duty_u16</code> takes a number from <b>0 (always off) to 65,535 (always on)</b>, so duty value = percent &divide; 100 &times; 65,535."
          ],
          [
            "table",
            [
              "Duty",
              "duty_u16 value",
              "Average voltage (3.3 V pin)"
            ],
            [
              [
                "0%",
                "0",
                "0 V"
              ],
              [
                "25%",
                "16,384",
                "0.83 V"
              ],
              [
                "50%",
                "32,768",
                "1.65 V"
              ],
              [
                "75%",
                "49,151",
                "2.48 V"
              ],
              [
                "100%",
                "65,535",
                "3.3 V"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "Which duty_u16 value gives about 25% duty?",
              "opts": [
                "16384",
                "25000",
                "25"
              ],
              "ans": 0,
              "why": "25% of 65,535 is about 16,384."
            }
          ],
          [
            "predict",
            {
              "q": "A PWM pin runs at 3.3 V with a duty value of 49,151. What average voltage does a slow load see?",
              "opts": [
                "1.65 V",
                "2.48 V",
                "3.3 V"
              ],
              "ans": 1,
              "why": "49,151 / 65,535 = 0.75, and 0.75 x 3.3 V = 2.48 V."
            }
          ]
        ]
      },
      {
        "h": "Why 50% duty does not look half as bright",
        "b": [
          [
            "p",
            "Brightness as the eye perceives it grows more slowly than the light emitted. A common model is that perceived brightness is proportional to the light power raised to about 1 &divide; 2.2 (0.45). The result: an LED at 10% duty looks about <b>35%</b> as bright, at 25% about <b>53%</b>, at 50% about <b>73%</b>, and at 75% about <b>88%</b>. If you fade the duty in equal steps, the first part of the fade looks fast and the end looks slow. To make a fade that <i>looks</i> even, you apply the correction in the other direction: <b>duty = (wanted brightness)<sup>2.2</sup></b>. This is called <b>gamma correction</b>."
          ],
          [
            "slider",
            {
              "label": "Brightness you want it to LOOK",
              "min": 0,
              "max": 100,
              "step": 1,
              "val": 50,
              "unit": " %",
              "f": "function(x){var d = Math.pow(x / 100, 2.2); return 'Duty needed = (' + x + '/100)^2.2 = ' + (d * 100).toFixed(1) + '%, so duty_u16 = ' + Math.round(d * 65535).toLocaleString();}"
            }
          ],
          [
            "p",
            "<b>Worked example.</b> For an LED that looks half bright, duty = 0.5<sup>2.2</sup> = 0.218, so <b>21.8%</b> duty (<code>duty_u16</code> of about 14,300), not 50%. A fade from dark to full that looks smooth is therefore:"
          ],
          [
            "code",
            "py",
            "from machine import PWM, Pin\nfrom time import sleep\n\npwm = PWM(Pin(15))\npwm.freq(1000)\n\nwhile True:\n    for level in range(0, 101):                      # fade up\n        pwm.duty_u16(int((level / 100) ** 2.2 * 65535))\n        sleep(0.02)                                   # 101 steps x 0.02 s = 2.02 s\n    for level in range(100, -1, -1):                 # fade down\n        pwm.duty_u16(int((level / 100) ** 2.2 * 65535))\n        sleep(0.02)"
          ],
          [
            "predict",
            {
              "q": "An LED at 50% duty looks about how bright to a person?",
              "opts": [
                "About 25%",
                "About 50%",
                "About 73%"
              ],
              "ans": 2,
              "why": "Perception is not linear: 50% duty looks about 0.5^0.45 = 73% as bright."
            }
          ]
        ]
      },
      {
        "h": "Frequency, resolution and the chip's counters",
        "b": [
          [
            "p",
            "Inside the RP2040, PWM works by counting. A counter runs from the 125 MHz system clock and the pin goes low when the count passes the duty value. The number of distinct duty steps is therefore <b>steps = 125,000,000 &divide; frequency</b>, and the counter has at most 16 bits (65,536 steps). That means a trade-off between frequency and resolution:"
          ],
          [
            "table",
            [
              "PWM frequency",
              "Steps available",
              "About how many bits",
              "Good for"
            ],
            [
              [
                "50 Hz",
                "limited to 65,536",
                "16",
                "Hobby servos (a 50 Hz pulse train)"
              ],
              [
                "1,000 Hz",
                "limited to 65,536 (125,000 available)",
                "16",
                "LEDs"
              ],
              [
                "1,907 Hz",
                "65,536",
                "16",
                "The highest frequency with the full 16 bits"
              ],
              [
                "20,000 Hz",
                "6,250",
                "12.6",
                "Motors: above hearing, so no whine"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example.</b> At 20 kHz the period is 125,000,000 &divide; 20,000 = <b>6,250</b> clock ticks, so the duty can take only 6,250 different values, about 12.6 bits. That is still much finer than the eye needs, but it is why a 16-bit <code>duty_u16</code> value does not give 16 bits of real resolution at high frequency."
          ],
          [
            "p",
            "The RP2040 has <b>eight PWM slices</b>, each driving two pins (channels A and B). Pin GP<i>n</i> belongs to slice <code>(n // 2) % 8</code>, channel A for even <i>n</i> and B for odd. So <b>GP14 and GP15 share slice 7</b>: they can have different duties, but they must have the <b>same frequency</b>, and setting the frequency of one changes the other."
          ],
          [
            "p",
            "Not every PWM signal is a brightness. A hobby servo reads the <b>width of a pulse</b> sent every 20 ms (50 Hz): 1 ms means one end of travel, 1.5 ms the center and 2 ms the other end. The center pulse is a duty of 1.5 &divide; 20 = <b>7.5%</b>, a <code>duty_u16</code> of 4,915. A buzzer needs the frequency itself to be the note: 440 Hz at 50% duty is the musical note A."
          ],
          [
            "code",
            "py",
            "from machine import PWM, Pin\nfrom time import sleep\n\nbuzzer = PWM(Pin(13))\nbuzzer.freq(440)            # the note A4\nbuzzer.duty_u16(32768)      # 50%: a clear tone\nsleep(1)\nbuzzer.duty_u16(0)          # silence"
          ],
          [
            "predict",
            {
              "q": "GP14 and GP15 are both PWM pins. What is true about them?",
              "opts": [
                "They share a PWM slice, so they must use the same frequency",
                "They can each have any frequency",
                "Only one of them can be used"
              ],
              "ans": 0,
              "why": "GP14 is channel A and GP15 is channel B of slice 7. A slice has one frequency for both channels."
            }
          ],
          [
            "predict",
            {
              "q": "What duty cycle is a 1.0 ms servo pulse in a 20 ms period?",
              "opts": [
                "1%",
                "5%",
                "20%"
              ],
              "ans": 1,
              "why": "1.0 / 20 = 0.05, or 5%."
            }
          ]
        ]
      },
      {
        "h": "PWM and power",
        "b": [
          [
            "p",
            "PWM is efficient. The pin, or the transistor it drives, is either fully on (almost no voltage across it) or fully off (no current), so very little power is wasted as heat, unlike the linear regulator in lesson 2.4. The <b>average current</b> is the duty cycle times the peak current: an LED drawing 4 mA when on, at 40% duty, averages 0.4 &times; 4 = <b>1.6 mA</b>. That is why PWM is how motors, heaters and LED lights are dimmed or sped up with little waste."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the <code>duty_u16</code> for 10% duty and the average voltage on a 3.3 V pin."
          ],
          [
            "hint",
            "2. Write a program that makes the LED look half-bright using gamma correction, and say what duty cycle it uses."
          ],
          [
            "hint",
            "3. At what PWM frequency would you get exactly 10,000 steps? What are two reasons you might choose a higher frequency for a motor?"
          ],
          [
            "hint",
            "4. A servo needs 1.0, 1.5 and 2.0 ms pulses at 50 Hz. Calculate the three <code>duty_u16</code> values."
          ]
        ]
      }
    ],
    "id": "4.5",
    "lessonFile": "4-5.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.5"
    ]
  };

  D["4.6"] = {
    "title": "Print to the Serial Monitor",
    "deck": "print sends text to the serial monitor. Your program talks to you through it, and debugging an embedded system often means reading what it prints. This lesson covers how to format output, how to read an error, and how to hunt a bug.",
    "sections": [
      {
        "h": "print, and formatting what it prints",
        "b": [
          [
            "code",
            "py",
            "print('Hello from the Pico')\nprint('Temperature:', 21.5, 'C')           # items are separated by a space\nprint('a', 'b', 'c', sep='-')                # a-b-c\nprint('loading', end='')                     # no new line afterward\nprint('...')                                 # the same line continues"
          ],
          [
            "p",
            "Numbers often print with too many digits. Three ways to format, all available in MicroPython, give the same result:"
          ],
          [
            "code",
            "py",
            "volts = 1.6543210\nprint(f'{volts:.2f} V')            # f-string: 1.65 V\nprint('{:.2f} V'.format(volts))     # format method: 1.65 V\nprint('%.2f V' % volts)             # older style: 1.65 V"
          ],
          [
            "p",
            "<code>:.2f</code> means 'a float with 2 digits after the decimal point'. A frequent mistake is joining text and a number with <code>+</code>: <code>'Value: ' + 5</code> raises a <code>TypeError</code>, because a string and an integer cannot be added. Use a comma or an f-string instead."
          ],
          [
            "predict",
            {
              "q": "What does <code>print('a', 3, sep='-')</code> output?",
              "opts": [
                "a 3",
                "a-3",
                "a3"
              ],
              "ans": 1,
              "why": "sep sets the separator between items, so the output is a-3."
            }
          ],
          [
            "predict",
            {
              "q": "What does <code>print(f'{2.5:.2f}')</code> output?",
              "opts": [
                "2.5",
                "2.50",
                "2.5.2f"
              ],
              "ans": 1,
              "why": "The format .2f shows two digits after the decimal point, so 2.50."
            }
          ]
        ]
      },
      {
        "h": "Printing sensor values, and what printing costs",
        "b": [
          [
            "code",
            "py",
            "from machine import ADC, Pin\nfrom time import sleep, ticks_ms\n\npot = ADC(Pin(26))\n\nwhile True:\n    raw = pot.read_u16()\n    volts = raw * 3.3 / 65535\n    print(ticks_ms(), raw, round(volts, 3), sep=',')    # a CSV line: time, raw, volts\n    sleep(0.5)"
          ],
          [
            "p",
            "Printing in <b>comma-separated</b> form, one reading per line, lets a spreadsheet or a plotting tool read your data directly. It is the output format of the logger you designed in lesson 3.6."
          ],
          [
            "p",
            "Printing is <b>not free</b>. Over a serial line at 115,200 baud, each character takes about 10 bit-times (a start bit, eight data bits and a stop bit), so the speed is 115,200 &divide; 10 = <b>11,520 characters a second</b>. A 20-character line takes 20 &divide; 11,520 = <b>1.7 ms</b>, which also means the program cannot print more than about 576 such lines a second. A loop that prints every pass can run far slower than one that does not, and it can bury the output you wanted under a flood of lines. Print what you need, as often as you need it, and no more."
          ],
          [
            "warn",
            "Common mistake: a <code>print</code> inside a fast loop with no <code>sleep</code>. The output scrolls too fast to read, and the print itself becomes the slowest part of the program, which can hide the very timing bug you are trying to find."
          ],
          [
            "predict",
            {
              "q": "At 115,200 baud (about 11,520 characters per second), roughly how long does a 40-character line take to send?",
              "opts": [
                "About 0.35 ms",
                "About 3.5 ms",
                "About 35 ms"
              ],
              "ans": 1,
              "why": "40 / 11,520 = 0.0035 s = 3.5 ms."
            }
          ]
        ]
      },
      {
        "h": "Reading a traceback",
        "b": [
          [
            "p",
            "When a program crashes, MicroPython prints a <b>traceback</b>. Read it from the bottom: the last line says <i>what</i> went wrong, and the lines above say <i>where</i>."
          ],
          [
            "code",
            "py",
            "Traceback (most recent call last):\n  File \"main.py\", line 9, in <module>\nNameError: name 'ledd' isn't defined"
          ],
          [
            "table",
            [
              "Error",
              "Typical cause",
              "Example"
            ],
            [
              [
                "SyntaxError",
                "Broken grammar, often a missing bracket, quote or colon",
                "<code>if x == 1</code> with no colon"
              ],
              [
                "IndentationError",
                "Inconsistent indentation",
                "A loop body with mixed 3 and 4 spaces"
              ],
              [
                "NameError",
                "A mistyped or undefined name",
                "<code>ledd.value(1)</code>"
              ],
              [
                "AttributeError",
                "A method name that does not exist",
                "<code>led.valu(1)</code>: 'Pin' object has no attribute 'valu'"
              ],
              [
                "TypeError",
                "The wrong kind of value",
                "<code>'Value: ' + 5</code>, or <code>sleep('1')</code>"
              ],
              [
                "ValueError",
                "The right kind of value, but unusable",
                "<code>int('abc')</code>"
              ],
              [
                "ZeroDivisionError",
                "Dividing by zero",
                "<code>total / count</code> when count is 0"
              ],
              [
                "IndexError",
                "A list position that does not exist",
                "<code>pattern[9]</code> in a list of 5"
              ],
              [
                "OSError",
                "A hardware or bus problem",
                "A device that is not connected"
              ]
            ]
          ],
          [
            "p",
            "A program that must keep running cannot just crash because of one bad input. Wrap the risky step in <code>try</code> and <code>except</code> and decide what to do:"
          ],
          [
            "code",
            "py",
            "try:\n    level = int(input('Brightness 0-100: '))     # type a number in the serial monitor\nexcept ValueError:\n    print('please type a whole number')\n    level = 0"
          ],
          [
            "predict",
            {
              "q": "The code <code>raw = pot.read_u16</code> (no brackets) is followed by <code>print(raw)</code>. What happens?",
              "opts": [
                "It prints the ADC reading",
                "It prints a description of the method, not a reading, because read_u16 was never called",
                "It raises a ZeroDivisionError"
              ],
              "ans": 1,
              "why": "Without the brackets the method is not called, so raw holds the method object itself and print shows that, not a number."
            }
          ]
        ]
      },
      {
        "h": "How to hunt a bug",
        "b": [
          [
            "p",
            "Debugging is a method, not luck. The loop that works every time is: (1) <b>reproduce</b> the problem, (2) <b>guess</b> the cause, (3) <b>test the guess</b> with one change or one print, (4) repeat. The most useful tests are cheap ones:"
          ],
          [
            "table",
            [
              "Technique",
              "How",
              "Best for"
            ],
            [
              [
                "Print the variable",
                "<code>print('level =', level)</code> just before the line that misbehaves",
                "A value that is not what you expected"
              ],
              [
                "Print a checkpoint",
                "<code>print('got here')</code> inside an <code>if</code> or a loop",
                "Whether a branch runs at all"
              ],
              [
                "Print the time",
                "<code>print(ticks_ms())</code> at two points",
                "Where the program is slow"
              ],
              [
                "Shrink the program",
                "Comment out half the code and see whether the fault remains",
                "A bug in a long program"
              ],
              [
                "Check the wiring",
                "Test the circuit with a separate short program",
                "Telling a hardware fault from a software one"
              ]
            ]
          ],
          [
            "p",
            "Change <b>one thing at a time</b>. If you change three things and the bug goes away, you do not know which change fixed it, and you do not know whether it will return."
          ],
          [
            "hint",
            "Find the bug: <code>for i in range(6): print(pattern[i])</code> where <code>pattern = [1, 3, 1, 3, 1]</code>. What error does it raise, and what is the one-character fix?"
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write the line that prints <code>Level: 42%</code> from a variable <code>level = 42</code> using an f-string, and again using <code>.format</code>."
          ],
          [
            "hint",
            "2. Write a loop that prints one CSV line each second with the time and the pot voltage to 3 decimal places."
          ],
          [
            "hint",
            "3. A program that prints every pass of a loop runs much slower than one that does not. Explain why, with a number."
          ],
          [
            "hint",
            "4. A traceback ends with <code>ZeroDivisionError</code> on a line that computes an average. Explain the cause and write the fix."
          ]
        ]
      }
    ],
    "id": "4.6",
    "lessonFile": "4-6.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing",
    "tags": [
      "Lesson 4.6"
    ]
  };

  D["4.7"] = {
    "title": "Unit Check: Dimmer Switch",
    "deck": "This unit ends with one circuit that uses every idea: a button, a counter, a sensor, PWM and print. This lesson shows how a professional designs such a program, using a worked example you can read, test and learn from.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "Design before you code",
        "b": [
          [
            "p",
            "Experienced programmers do not start by typing. They write down what the device must do, draw its modes, list its pins, and decide how they will test it. The example in this lesson is an <b>automatic night light</b>, a lamp that brightens as the room gets darker, with one button to override it. Your assignment builds a different device (a dimmer switch), so study the method here and apply it, instead of copying the answer."
          ],
          [
            "table",
            [
              "Design item",
              "Night light"
            ],
            [
              [
                "Job (one sentence)",
                "Keep the lamp bright when the room is dark and off when it is light, unless the user forces it on or off."
              ],
              [
                "Inputs",
                "A photoresistor divider on GP26 (ADC), a button on GP14 with a pull-up"
              ],
              [
                "Outputs",
                "A lamp (LED) on GP15 driven by PWM, text status on the serial monitor"
              ],
              [
                "Modes",
                "AUTO (follows the light), ON (100%), OFF (0%); each press steps AUTO &rarr; ON &rarr; OFF &rarr; AUTO"
              ],
              [
                "Timing",
                "Loop every 5 ms; debounce 30 ms (6 passes); print twice a second; never use a long <code>sleep</code>"
              ],
              [
                "Rule for AUTO",
                "target = 60 &minus; light, never below 0, where light is 0 (dark) to 100 (bright)"
              ]
            ]
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 185\" role=\"img\" aria-label=\"a state diagram: AUTO goes to ON, ON goes to OFF, OFF returns to AUTO, each on a button press\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"181\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"55\" width=\"130\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"95\" y=\"83\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">AUTO</text><text x=\"95\" y=\"101\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">follows the light</text><rect x=\"255\" y=\"55\" width=\"130\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320\" y=\"83\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">ON</text><text x=\"320\" y=\"101\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">lamp at 100%</text><rect x=\"480\" y=\"55\" width=\"130\" height=\"60\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"545\" y=\"83\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">OFF</text><text x=\"545\" y=\"101\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">lamp at 0%</text><line x1=\"160\" y1=\"78\" x2=\"253\" y2=\"78\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"385\" y1=\"78\" x2=\"478\" y2=\"78\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"206\" y=\"70\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">press</text><text x=\"431\" y=\"70\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">press</text><polyline points=\"545,115 545,150 95,150\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"150\" x2=\"95\" y2=\"117\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"168\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">press</text><text x=\"320\" y=\"24\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">three modes, one button: each debounced press moves to the next mode</text></svg>"
          ]
        ]
      },
      {
        "h": "The program",
        "b": [
          [
            "p",
            "Read it in three blocks, each of which you built in this unit: the debounced edge-detected button (lessons 4.2 and 4.3), the decision using a mapped sensor reading and a gamma-corrected PWM output (4.4 and 4.5), and the periodic status line using the clock instead of <code>sleep</code> (4.3 and 4.6)."
          ],
          [
            "code",
            "py",
            "from machine import Pin, ADC, PWM\nfrom time import ticks_ms, ticks_diff, sleep_ms\n\nldr = ADC(Pin(26))\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\nlamp = PWM(Pin(15))\nlamp.freq(1000)\n\nmode = 'AUTO'              # AUTO, ON or OFF\nlast_raw = 1\nlast_change = ticks_ms()\nstable = 1\nlast_print = ticks_ms()\n\ndef set_brightness(percent):\n    lamp.duty_u16(int((percent / 100) ** 2.2 * 65535))\n\nwhile True:\n    # 1. read the button, debounced; each press steps the mode\n    raw = button.value()\n    if raw != last_raw:\n        last_raw = raw\n        last_change = ticks_ms()\n    elif ticks_diff(ticks_ms(), last_change) > 30 and raw != stable:\n        stable = raw\n        if stable == 0:\n            mode = {'AUTO': 'ON', 'ON': 'OFF', 'OFF': 'AUTO'}[mode]\n\n    # 2. decide the brightness\n    light = 100 - ldr.read_u16() * 100 // 65535\n    if mode == 'ON':\n        target = 100\n    elif mode == 'OFF':\n        target = 0\n    else:\n        target = max(0, 60 - light)\n    set_brightness(target)\n\n    # 3. report twice a second\n    if ticks_diff(ticks_ms(), last_print) >= 500:\n        last_print = ticks_ms()\n        print(mode, light, target)\n    sleep_ms(5)"
          ],
          [
            "p",
            "<b>Why it is written this way.</b> The loop never waits for more than 5 ms, so the button is polled 200 times a second and no press is missed. The debounce uses the clock, so it does not block the lamp. The dictionary <code>{'AUTO': 'ON', ...}[mode]</code> is a compact table of what each press does, and it is easy to extend with a fourth mode. The gamma correction is in one function, so every brightness anywhere in the program is corrected the same way. The status is printed twice a second because a faster print would flood the monitor and slow the loop."
          ]
        ]
      },
      {
        "h": "Test it like an engineer",
        "b": [
          [
            "p",
            "A test plan lists an action and the result you expect <i>before</i> you run it. Here are the checks for the night light, and the kind of table your assignment asks for."
          ],
          [
            "table",
            [
              "#",
              "Action",
              "Expected result",
              "Why it matters"
            ],
            [
              [
                "1",
                "Start with a bright room",
                "Mode AUTO, lamp at 0%",
                "AUTO turns the lamp off when it is light"
              ],
              [
                "2",
                "Cover the sensor",
                "Lamp rises toward 60%",
                "The sensor-to-brightness rule works"
              ],
              [
                "3",
                "Press the button once",
                "Mode ON, lamp at 100%",
                "A single press makes exactly one change"
              ],
              [
                "4",
                "Press it again",
                "Mode OFF, lamp at 0%",
                "The state machine steps in order"
              ],
              [
                "5",
                "Hold the button for 3 seconds",
                "Only one mode change",
                "Edge detection, not level detection"
              ],
              [
                "6",
                "Press quickly 10 times",
                "Mode is one step ahead of where it began",
                "10 presses around a cycle of 3 modes: 10 % 3 = 1"
              ],
              [
                "7",
                "Watch the serial monitor for 10 seconds",
                "About 20 lines, none missing",
                "The print timing is correct"
              ]
            ]
          ],
          [
            "p",
            "Test 6 shows why the modulo operator matters: after ten presses the mode has advanced 10 steps around a cycle of 3, and 10 % 3 = 1, so the mode is one step ahead of where it began. A tester who has not worked that out in advance cannot tell whether the program is right."
          ],
          [
            "predict",
            {
              "q": "The night-light is in AUTO with light = 40. What is the target brightness?",
              "opts": [
                "20",
                "40",
                "60"
              ],
              "ans": 0,
              "why": "target = max(0, 60 - 40) = 20."
            }
          ],
          [
            "predict",
            {
              "q": "The mode is ON, and the button is pressed twice. What mode is it in?",
              "opts": [
                "AUTO",
                "ON",
                "OFF"
              ],
              "ans": 0,
              "why": "ON goes to OFF on the first press and OFF goes to AUTO on the second."
            }
          ],
          [
            "predict",
            {
              "q": "Why does the loop end with sleep_ms(5) and not sleep(1)?",
              "opts": [
                "A 1 s sleep would make the button miss most presses and the lamp respond slowly",
                "sleep(1) is not allowed in loops",
                "5 ms uses less power"
              ],
              "ans": 0,
              "why": "The loop has to keep checking the button many times a second to catch short presses and stay responsive."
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
                "GPIO",
                "General-purpose input/output pin; set as an input or an output in code."
              ],
              [
                "Firmware / main.py",
                "The program the Pico runs when power arrives."
              ],
              [
                "Setup and loop",
                "Code that runs once to configure the pins, then code that repeats forever."
              ],
              [
                "Period, frequency, duty",
                "Time of one cycle; its reciprocal; and the fraction of the cycle spent on."
              ],
              [
                "Pull-up resistor",
                "A resistor from a pin to the supply that holds an input HIGH until something pulls it LOW."
              ],
              [
                "Floating input",
                "An input connected to nothing, which reads random values."
              ],
              [
                "Active-low",
                "A signal whose active state is LOW, like a button pressed to ground."
              ],
              [
                "Polling / interrupt",
                "Repeatedly asking for a state, versus hardware running a handler when it changes."
              ],
              [
                "Edge",
                "The moment a signal changes; a falling edge goes from 1 to 0."
              ],
              [
                "Debounce",
                "Accepting a switch change only after it has held steady for a short time."
              ],
              [
                "Counter / accumulator",
                "A variable that counts events, versus one that adds up values."
              ],
              [
                "Modulo (%)",
                "The remainder after division; used for every-nth and wrap-around counting."
              ],
              [
                "Blocking / non-blocking",
                "Code that waits and does nothing else, versus code that checks the clock and carries on."
              ],
              [
                "ticks_ms / ticks_diff",
                "A millisecond counter and the safe way to subtract two readings from it."
              ],
              [
                "ADC / read_u16",
                "Analog-to-digital converter; the MicroPython call that returns 0 to 65,535."
              ],
              [
                "Linear map",
                "Rescaling a value from one range to another."
              ],
              [
                "Clamp",
                "Limiting a value to a range with max and min."
              ],
              [
                "PWM",
                "Pulse-width modulation: switching a pin on and off fast so a slow load sees the average."
              ],
              [
                "Gamma correction",
                "Raising brightness to the power 2.2 so a fade looks even to the eye."
              ],
              [
                "PWM slice",
                "A pair of PWM channels that share one frequency."
              ],
              [
                "Serial monitor",
                "The window where print output appears."
              ],
              [
                "f-string",
                "A string like f'{x:.2f}' that inserts formatted values."
              ],
              [
                "Traceback",
                "The error report: the last line says what, the lines above say where."
              ],
              [
                "State machine",
                "A program organized as a set of modes, with rules for moving between them."
              ]
            ]
          ]
        ]
      },
      {
        "h": "MicroPython quick reference",
        "b": [
          [
            "table",
            [
              "Task",
              "Setup",
              "Use"
            ],
            [
              [
                "Output pin",
                "<code>led = Pin(15, Pin.OUT)</code>",
                "<code>led.value(1)</code>, <code>led.value(0)</code>, <code>led.toggle()</code>"
              ],
              [
                "Input pin",
                "<code>button = Pin(14, Pin.IN, Pin.PULL_UP)</code>",
                "<code>button.value()</code> is 0 when pressed"
              ],
              [
                "Interrupt",
                "<code>button.irq(trigger=Pin.IRQ_FALLING, handler=f)</code>",
                "keep the handler short"
              ],
              [
                "Analog input",
                "<code>pot = ADC(Pin(26))</code>; <code>ADC(4)</code> is the on-chip temperature",
                "<code>pot.read_u16()</code> gives 0 to 65,535"
              ],
              [
                "PWM output",
                "<code>pwm = PWM(Pin(15))</code>, <code>pwm.freq(1000)</code>",
                "<code>pwm.duty_u16(0..65535)</code>"
              ],
              [
                "Delays",
                "<code>from time import sleep, sleep_ms</code>",
                "<code>sleep(0.5)</code> blocks"
              ],
              [
                "Clock",
                "<code>from time import ticks_ms, ticks_diff</code>",
                "<code>ticks_diff(ticks_ms(), start) &gt;= 500</code>"
              ],
              [
                "Output text",
                "<code>print(a, b, sep=',')</code>",
                "<code>print(f'{x:.2f}')</code>"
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
                "Problem 1. An LED is on 0.15 s and off 0.35 s. State the period, frequency and duty cycle.",
                "Period = 0.15 + 0.35 = <b>0.5 s</b>. Frequency = 1 &divide; 0.5 = <b>2 Hz</b>. Duty = 0.15 &divide; 0.5 = <b>30%</b>."
              ],
              [
                "Problem 2. A read_u16() value is 49,152. What are the voltage and the percent of the dial?",
                "49,152 &times; 3.3 &divide; 65,535 = <b>2.475 V</b>. 49,152 &divide; 65,535 = 0.75, so <b>75%</b> of the way around."
              ],
              [
                "Problem 3. A button reads 1, 0, 0, 1, 1, 0, 1, 0, 0, 0. How many presses by levels and by falling edges?",
                "Zero readings: 6, which is the wrong count. Falling edges (a 1 followed by a 0) happen at the 2nd, 6th and 8th readings, so <b>3 presses</b>."
              ],
              [
                "Problem 4. An LED should look 25% bright. What duty and duty_u16 does gamma correction give?",
                "duty = 0.25<sup>2.2</sup> = 0.0474, so <b>4.7%</b> duty, and duty_u16 = 0.0474 &times; 65,535 = <b>3,104</b>."
              ],
              [
                "Problem 5. A 30-character line is printed at 115,200 baud. How long does it take?",
                "115,200 &divide; 10 = 11,520 characters a second, so 30 &divide; 11,520 = <b>2.6 ms</b>."
              ],
              [
                "Problem 6. A servo needs a 2.0 ms pulse in a 20 ms period. What are the duty and duty_u16?",
                "2.0 &divide; 20 = <b>10%</b>, and 0.10 &times; 65,535 = <b>6,554</b>."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 4 quiz",
        "b": [
          [
            "predict",
            {
              "q": "In the Pico program, which line makes pin 15 an output?",
              "opts": [
                "from machine import Pin",
                "led = Pin(15, Pin.OUT)",
                "led.value(1)"
              ],
              "ans": 1,
              "why": "Pin(15, Pin.OUT) creates the object with the pin set as an output."
            }
          ],
          [
            "predict",
            {
              "q": "With a pull-up, which value does an unpressed button read?",
              "opts": [
                "0",
                "1",
                "It is unpredictable"
              ],
              "ans": 1,
              "why": "The pull-up holds the pin HIGH until the button grounds it."
            }
          ],
          [
            "predict",
            {
              "q": "What does <code>for i in range(3, 0, -1):</code> produce?",
              "opts": [
                "3, 2, 1",
                "3, 2, 1, 0",
                "0, 1, 2"
              ],
              "ans": 0,
              "why": "It counts down from 3 and stops before 0."
            }
          ],
          [
            "predict",
            {
              "q": "What is 23 % 5?",
              "opts": [
                "3",
                "4",
                "4.6"
              ],
              "ans": 0,
              "why": "23 = 4 x 5 + 3, so the remainder is 3."
            }
          ],
          [
            "predict",
            {
              "q": "The Pico ADC returns 16,384. About what percent of the full scale is that?",
              "opts": [
                "16%",
                "25%",
                "50%"
              ],
              "ans": 1,
              "why": "16,384 / 65,535 is about 0.25."
            }
          ],
          [
            "predict",
            {
              "q": "A PWM signal runs at 3.3 V with a duty of 50%. What average voltage does a slow load see?",
              "opts": [
                "0.83 V",
                "1.65 V",
                "3.3 V"
              ],
              "ans": 1,
              "why": "0.5 x 3.3 V = 1.65 V."
            }
          ],
          [
            "predict",
            {
              "q": "Which statement about print in a very fast loop is true?",
              "opts": [
                "It slows the loop and floods the output",
                "It is free",
                "It speeds up the loop"
              ],
              "ans": 0,
              "why": "Sending text takes time, so a loop that prints every pass becomes slow and the output scrolls too fast to read."
            }
          ],
          [
            "predict",
            {
              "q": "Which is the correct way to test that 500 ms have passed?",
              "opts": [
                "ticks_diff(ticks_ms(), start) >= 500",
                "ticks_ms() - start == 500",
                "sleep(500)"
              ],
              "ans": 0,
              "why": "ticks_diff handles the counter wrapping, and >= is safer than == because the loop may not look at exactly 500 ms."
            }
          ]
        ]
      }
    ],
    "id": "4.7",
    "lessonFile": "4-7.html",
    "codehs": "Unit 4: Python I: Inputs, Outputs and Timing"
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
