/* Notes for the v6 course, Unit 5: Python II: Decisions, Sensors and State. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u5.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["5.1"] = {
    "title": "Making Decisions",
    "deck": "An embedded system acts differently depending on what it senses. if, elif and else are how a program chooses, and testing at the boundaries is how an engineer proves it chooses correctly.",
    "sections": [
      {
        "h": "if, elif and else",
        "b": [
          [
            "p",
            "An <code>if</code> statement runs its indented block only when its condition is <b>True</b>. <code>else</code> runs when it is False. <code>elif</code> (else if) adds more conditions in between. Python tests them <b>from the top, runs the first one that is True, and skips the rest</b>."
          ],
          [
            "code",
            "py",
            "from machine import ADC, Pin\n\npot = ADC(Pin(26))\npercent = pot.read_u16() * 100 // 65535\n\nif percent < 30:\n    zone = 'COLD'\nelif percent < 70:\n    zone = 'OK'\nelse:\n    zone = 'HOT'"
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 222\" role=\"img\" aria-label=\"a number line from 0 to 100 percent divided into cold, ok and hot zones with test points around each boundary\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"218\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"40.0\" y=\"50\" width=\"168.0\" height=\"46\" fill=\"#1B3340\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"124.0\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">COLD</text><rect x=\"208.0\" y=\"50\" width=\"224.0\" height=\"46\" fill=\"#1F3A2C\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"320.0\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">OK</text><rect x=\"432.0\" y=\"50\" width=\"168.0\" height=\"46\" fill=\"#4A2A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"516.0\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">HOT</text><line x1=\"40.0\" y1=\"96\" x2=\"40.0\" y2=\"106\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"40.0\" y=\"122\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">0</text><line x1=\"208.0\" y1=\"96\" x2=\"208.0\" y2=\"106\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"122\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">30</text><line x1=\"432.0\" y1=\"96\" x2=\"432.0\" y2=\"106\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"432.0\" y=\"122\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">70</text><line x1=\"600.0\" y1=\"96\" x2=\"600.0\" y2=\"106\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"600.0\" y=\"122\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">100%</text><text x=\"320\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">rules: x < 30 is COLD, x < 70 is OK, otherwise HOT</text><circle cx=\"40.0\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"40.0\" y=\"172\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">0</text><circle cx=\"202.4\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"202.4\" y=\"186\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">29</text><circle cx=\"208.0\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"208.0\" y=\"172\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">30</text><circle cx=\"320.0\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"320.0\" y=\"186\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">50</text><circle cx=\"426.4\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"426.4\" y=\"172\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">69</text><circle cx=\"432.0\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"432.0\" y=\"186\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">70</text><circle cx=\"600.0\" cy=\"150\" r=\"5\" fill=\"#FDD877\"/><text x=\"600.0\" y=\"172\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">100</text><text x=\"320\" y=\"206\" font-size=\"11.5\" font-weight=\"400\" fill=\"#FDD877\" text-anchor=\"middle\">test values: both sides of every boundary, and the boundaries themselves</text></svg>"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "levels = [20, 50, 85]",
                "for level in levels:",
                "    if level < 30:",
                "        zone = 'COLD'",
                "    elif level < 70:",
                "        zone = 'OK'",
                "    else:",
                "        zone = 'HOT'",
                "    print(level, zone)"
              ],
              "steps": [
                [
                  0,
                  {
                    "levels": "[20, 50, 85]"
                  },
                  "",
                  "Three dial positions to classify."
                ],
                [
                  1,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "20"
                  },
                  "",
                  "Take the next position."
                ],
                [
                  2,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "20"
                  },
                  "",
                  "Test the first rule."
                ],
                [
                  3,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "20",
                    "zone": "COLD"
                  },
                  "",
                  "That rule was true: this branch runs, and the others are skipped."
                ],
                [
                  8,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "20",
                    "zone": "COLD"
                  },
                  "20 COLD",
                  "Print the position and its zone."
                ],
                [
                  1,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "50",
                    "zone": "COLD"
                  },
                  "",
                  "Take the next position."
                ],
                [
                  2,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "50",
                    "zone": "COLD"
                  },
                  "",
                  "Test the first rule."
                ],
                [
                  4,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "50",
                    "zone": "COLD"
                  },
                  "",
                  "The first rule failed, so Python tests the next one."
                ],
                [
                  5,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "50",
                    "zone": "OK"
                  },
                  "",
                  "True: the middle zone."
                ],
                [
                  8,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "50",
                    "zone": "OK"
                  },
                  "50 OK",
                  "Print the position and its zone."
                ],
                [
                  1,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "OK"
                  },
                  "",
                  "Take the next position."
                ],
                [
                  2,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "OK"
                  },
                  "",
                  "Test the first rule."
                ],
                [
                  4,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "OK"
                  },
                  "",
                  "The first rule failed, so Python tests the next one."
                ],
                [
                  7,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "HOT"
                  },
                  "",
                  "The last case is the catch-all."
                ],
                [
                  8,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "HOT"
                  },
                  "85 HOT",
                  "Print the position and its zone."
                ],
                [
                  1,
                  {
                    "levels": "[20, 50, 85]",
                    "level": "85",
                    "zone": "HOT"
                  },
                  "",
                  "Take the next position."
                ]
              ]
            }
          ],
          [
            "p",
            "Notice that the second condition does not need to say <code>percent &gt;= 30 and percent &lt; 70</code>. It is only reached when the first test already failed, so <code>percent &lt; 70</code> is enough. That is why <b>the order of an elif chain is part of the logic</b>."
          ]
        ]
      },
      {
        "h": "Comparison operators, and three classic mistakes",
        "b": [
          [
            "table",
            [
              "Operator",
              "Means",
              "Example",
              "Result when x = 30"
            ],
            [
              [
                "<code>==</code>",
                "equal to",
                "<code>x == 30</code>",
                "True"
              ],
              [
                "<code>!=</code>",
                "not equal to",
                "<code>x != 30</code>",
                "False"
              ],
              [
                "<code>&lt;</code> <code>&gt;</code>",
                "less than, greater than",
                "<code>x &lt; 30</code>",
                "False"
              ],
              [
                "<code>&lt;=</code> <code>&gt;=</code>",
                "or equal to",
                "<code>x &lt;= 30</code>",
                "True"
              ]
            ]
          ],
          [
            "p",
            "<b>Mistake 1: = versus ==.</b> A single <code>=</code> assigns a value (<code>x = 30</code>); a double <code>==</code> compares (<code>x == 30</code>). Writing <code>if x = 30:</code> is a <code>SyntaxError</code>, which is the friendly outcome because it stops you. <b>Mistake 2: testing a float for equality.</b> Floating-point numbers are approximations, so <code>0.1 + 0.2 == 0.3</code> is False in standard Python, and may be True or False on a board with 32-bit floats. For measured values, never use <code>==</code>. Use a tolerance, <code>abs(a - b) &lt; 0.01</code>, or a range. <b>Mistake 3: the boundary.</b> Is exactly 30 COLD or OK? <code>&lt;</code> and <code>&lt;=</code> give different answers, and the specification must say which. In the chain above, 29 is COLD and 30 is OK."
          ],
          [
            "predict",
            {
              "q": "With <code>if x &lt; 30: ... elif x &lt; 70: ... else: ...</code>, which branch runs when x is exactly 70?",
              "opts": [
                "The if branch",
                "The elif branch",
                "The else branch"
              ],
              "ans": 2,
              "why": "70 is not less than 30 and not less than 70, so only the else branch applies."
            }
          ],
          [
            "predict",
            {
              "q": "Which line is a comparison, not an assignment?",
              "opts": [
                "limit = 30",
                "limit == 30",
                "limit += 30"
              ],
              "ans": 1,
              "why": "A double equals sign compares two values and gives True or False."
            }
          ]
        ]
      },
      {
        "h": "Test at the boundaries",
        "b": [
          [
            "p",
            "Bugs in decisions almost always hide at the edges. A reliable method is <b>boundary testing</b>: for every threshold, test the value just below it, the value exactly on it, and the value just above it, then add one comfortable value inside each zone. For thresholds at 30 and 70 the tests are 0, 29, 30, 50, 69, 70 and 100, the amber dots in the figure."
          ],
          [
            "table",
            [
              "Test value",
              "Expected",
              "What it checks"
            ],
            [
              [
                "0",
                "COLD",
                "The bottom of the range"
              ],
              [
                "29",
                "COLD",
                "Just below the first threshold"
              ],
              [
                "30",
                "OK",
                "Exactly on the first threshold"
              ],
              [
                "50",
                "OK",
                "A value inside the zone"
              ],
              [
                "69",
                "OK",
                "Just below the second threshold"
              ],
              [
                "70",
                "HOT",
                "Exactly on the second threshold"
              ],
              [
                "100",
                "HOT",
                "The top of the range"
              ]
            ]
          ],
          [
            "p",
            "<b>Overlapping rules.</b> The order of tests matters when ranges overlap. If a programmer writes <code>if x &gt; 30: 'OK'</code> first and <code>elif x &gt; 70: 'HOT'</code> second, the HOT branch can never run, because every value above 70 was already caught by the first test. Reading the chain and asking <i>can every branch actually be reached?</i> finds this bug without running anything."
          ],
          [
            "predict",
            {
              "q": "A program checks <code>if x &gt; 30: zone = 'OK'</code> and then <code>elif x &gt; 70: zone = 'HOT'</code>. What zone does x = 90 get?",
              "opts": [
                "HOT",
                "OK",
                "It raises an error"
              ],
              "ans": 1,
              "why": "90 is greater than 30, so the first branch runs and the HOT test is never reached. The chain's order is wrong."
            }
          ]
        ]
      },
      {
        "h": "Decisions with memory: hysteresis in code",
        "b": [
          [
            "p",
            "A single threshold on a noisy signal flickers, as you saw in lessons 1.2 and 4.4. The fix is two thresholds, with the output keeping its previous value in between. That needs a variable that remembers, which is why this lesson leads to state in 5.5."
          ],
          [
            "code",
            "py",
            "heater_on = False\nwhile True:\n    temp = read_temp()\n    if temp < 20.5:\n        heater_on = True\n    elif temp > 21.5:\n        heater_on = False\n    # between 20.5 and 21.5: no branch runs, so heater_on keeps its old value\n    heater.value(1 if heater_on else 0)\n    sleep(0.5)"
          ],
          [
            "p",
            "The last line uses a <b>conditional expression</b>, <code>a if condition else b</code>, which picks one of two values in a single line. The branches of the chain intentionally cover only two of the three cases: the 'do nothing' case between the thresholds <i>is</i> the memory."
          ],
          [
            "predict",
            {
              "q": "In the thermostat code, the heater is on and the temperature reads 21.0. What does the heater do?",
              "opts": [
                "It stays on, because 21.0 is inside the band and no branch changes it",
                "It turns off",
                "It turns off and on rapidly"
              ],
              "ans": 0,
              "why": "21.0 is neither below 20.5 nor above 21.5, so neither branch runs and heater_on keeps its previous value."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write an if/elif/else chain for four zones (under 25, 25 to 49, 50 to 74, 75 and over), and list the boundary tests you would run."
          ],
          [
            "hint",
            "2. Explain why <code>if temp == 21.5:</code> is a poor test on a measured value and give a better one."
          ],
          [
            "hint",
            "3. Explain why the chain <code>if percent &gt; 30: zone = 'OK'</code> followed by <code>elif percent &gt; 70: zone = 'HOT'</code> never reports HOT, and write the corrected chain."
          ],
          [
            "hint",
            "4. Write the three-zone classifier so that each zone lights a different LED, and say what happens at exactly 30%."
          ]
        ]
      }
    ],
    "id": "5.1",
    "lessonFile": "5-1.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State",
    "tags": [
      "Lesson 5.1"
    ]
  };

  D["5.2"] = {
    "title": "Comparisons and Logic",
    "deck": "Real devices check more than one thing at once. A machine will not start unless the start button is pressed and the guard is closed. and, or and not combine tests, and truth tables prove the combination does what you intended.",
    "sections": [
      {
        "h": "and, or, not",
        "b": [
          [
            "p",
            "<code>and</code> is True only when <b>both</b> sides are True. <code>or</code> is True when <b>at least one</b> side is True. <code>not</code> flips True and False. Combined with the comparisons from 5.1 they let one <code>if</code> make a decision from several inputs."
          ],
          [
            "code",
            "py",
            "if button.value() == 0 and percent > 50:       # both must hold\n    led.value(1)\n\nif temp > 28 or humidity > 70:                # either is enough\n    fan.value(1)\n\nif not window_open:                           # the opposite\n    fan.value(1)"
          ],
          [
            "table",
            [
              "A",
              "B",
              "A and B",
              "A or B",
              "not A"
            ],
            [
              [
                "False",
                "False",
                "False",
                "False",
                "True"
              ],
              [
                "False",
                "True",
                "False",
                "True",
                "True"
              ],
              [
                "True",
                "False",
                "False",
                "True",
                "False"
              ],
              [
                "True",
                "True",
                "True",
                "True",
                "False"
              ]
            ]
          ],
          [
            "p",
            "<b>Precedence.</b> Python applies <code>not</code> first, then <code>and</code>, then <code>or</code>, so <code>a or b and c</code> means <code>a or (b and c)</code>. This is a common source of bugs. <b>Always add brackets</b> to show your intention, even where they are not strictly required."
          ],
          [
            "predict",
            {
              "q": "What is <code>True or False and False</code>?",
              "opts": [
                "True, because and is applied first: False and False is False, then True or False is True",
                "False",
                "It is an error"
              ],
              "ans": 0,
              "why": "and binds tighter than or, so the expression is True or (False and False) = True or False = True."
            }
          ]
        ]
      },
      {
        "h": "Truth tables: proving a rule",
        "b": [
          [
            "p",
            "For a safety rule you cannot just try a few cases and hope. A <b>truth table</b> lists <i>every</i> combination of inputs and the output you require. With <i>n</i> inputs there are 2<sup>n</sup> rows: two inputs give 4, three give 8, and ten give 1,024, which is why complicated logic cannot be tested by hand and has to be designed with care."
          ],
          [
            "slider",
            {
              "label": "Number of independent inputs",
              "min": 1,
              "max": 16,
              "step": 1,
              "val": 3,
              "unit": " inputs",
              "f": "function(x){var n = Math.pow(2, x); return n.toLocaleString() + ' rows in the complete truth table' + (n > 1000 ? '. Testing every one by hand is not realistic, so you break the logic into small parts.' : '.');}"
            }
          ],
          [
            "p",
            "<b>Worked example: a machine interlock.</b> A motor may run only if START is pressed, STOP is not pressed, and the guard is closed. Run = START and (not STOP) and GUARD. Write the table first, then the code, then check each row."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 195\" role=\"img\" aria-label=\"three inputs combined by AND: the motor runs only when start is pressed, stop is not pressed and the guard is closed\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"191\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"185\" y=\"40\" font-size=\"12.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"end\">START pressed</text><text x=\"185\" y=\"90\" font-size=\"12.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"end\">STOP not pressed</text><text x=\"185\" y=\"140\" font-size=\"12.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"end\">GUARD closed</text><line x1=\"196\" y1=\"36\" x2=\"296\" y2=\"86\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"196\" y1=\"86\" x2=\"296\" y2=\"86\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"196\" y1=\"136\" x2=\"296\" y2=\"86\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"298\" y=\"40\" width=\"92\" height=\"92\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"344\" y=\"92\" font-size=\"18\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">AND</text><line x1=\"392\" y1=\"86\" x2=\"490\" y2=\"86\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"560\" y=\"80\" font-size=\"14\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">MOTOR RUNS</text><text x=\"560\" y=\"100\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">needs all three</text><text x=\"320\" y=\"175\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">if any input is false, or a wire breaks so that input reads false, the motor stops</text></svg>"
          ],
          [
            "table",
            [
              "START",
              "STOP",
              "GUARD",
              "Run?",
              "Why"
            ],
            [
              [
                "0",
                "0",
                "1",
                "no",
                "Not started"
              ],
              [
                "1",
                "0",
                "1",
                "<b>yes</b>",
                "All conditions met"
              ],
              [
                "1",
                "1",
                "1",
                "no",
                "Stop pressed"
              ],
              [
                "1",
                "0",
                "0",
                "no",
                "Guard open"
              ],
              [
                "1",
                "1",
                "0",
                "no",
                "Stop and guard both wrong"
              ],
              [
                "0",
                "1",
                "0",
                "no",
                "Nothing satisfied"
              ],
              [
                "0",
                "0",
                "0",
                "no",
                "Nothing satisfied"
              ],
              [
                "0",
                "1",
                "1",
                "no",
                "Not started and stop pressed"
              ]
            ]
          ],
          [
            "code",
            "py",
            "run = start and (not stop) and guard"
          ],
          [
            "p",
            "Count the rows: only <b>1 of the 8</b> combinations runs the motor. Safety logic is designed so that the dangerous action is the rare special case."
          ]
        ]
      },
      {
        "h": "Short-circuit evaluation, De Morgan and any / all",
        "b": [
          [
            "p",
            "Python evaluates <code>and</code> and <code>or</code> <b>left to right and stops as soon as the answer is known</b>. In <code>a and b</code>, if <code>a</code> is False, <code>b</code> is never evaluated. That is useful for guarding a risky test: <code>if count != 0 and total / count &gt; 5:</code> never divides by zero, because when <code>count</code> is 0 the right side is skipped."
          ],
          [
            "p",
            "<b>De Morgan's laws</b> let you rewrite a negated condition: <code>not (a and b)</code> equals <code>(not a) or (not b)</code>, and <code>not (a or b)</code> equals <code>(not a) and (not b)</code>. <b>Worked example:</b> 'Do not run unless the guard is closed and the stop is not pressed' becomes: stop the motor if the guard is open <i>or</i> the stop is pressed. Both say the same thing, and the second is often easier to read as an alarm rule."
          ],
          [
            "p",
            "To test a group of conditions, <code>all([...])</code> is True when every item is True, and <code>any([...])</code> is True when at least one is. <code>all([door_closed, temp_ok, power_ok])</code> reads like the English requirement it came from. For a <b>range check</b>, Python allows a chained comparison, <code>20 &lt;= temp &lt;= 45</code>, which means exactly <code>20 &lt;= temp and temp &lt;= 45</code>."
          ],
          [
            "predict",
            {
              "q": "Which is equivalent to <code>not (door_closed and temp_ok)</code>?",
              "opts": [
                "(not door_closed) or (not temp_ok)",
                "(not door_closed) and (not temp_ok)",
                "door_closed or temp_ok"
              ],
              "ans": 0,
              "why": "De Morgan: the negation of an and is an or of the negations."
            }
          ],
          [
            "predict",
            {
              "q": "What does <code>if count != 0 and total / count &gt; 5:</code> do when count is 0?",
              "opts": [
                "Raises ZeroDivisionError",
                "Skips the division, because the left side is already False",
                "Evaluates total / 0 to infinity"
              ],
              "ans": 1,
              "why": "Python stops at the first False in an and, so the division is never run."
            }
          ]
        ]
      },
      {
        "h": "Fail-safe logic",
        "b": [
          [
            "p",
            "Choose the wiring and the logic so that a broken wire leads to the <i>safe</i> outcome. In the interlock, the guard switch is wired so that a closed guard reads True and a cut wire reads False, so a fault stops the motor. If it were wired the other way, a fault would let the motor run with the guard open. This is the same idea as the normally-closed emergency stop in lesson 2.7. Write the safe state down first, then choose which reading means what."
          ],
          [
            "predict",
            {
              "q": "A guard switch is wired so that a cut wire reads as 'closed'. Is this a good design for a machine interlock?",
              "opts": [
                "Yes, because the machine keeps running",
                "No, because a fault leaves the machine running with the guard possibly open",
                "It makes no difference"
              ],
              "ans": 1,
              "why": "A safe design makes the fault look like the unsafe condition, so the machine stops."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A fan runs when (temp &gt; 28 or humidity &gt; 70) and the window is not open. Write the expression and fill in the 8-row truth table for temp-high, humidity-high and window-open."
          ],
          [
            "hint",
            "2. Rewrite <code>not (a or b)</code> using only and and not. Check your answer with a four-row truth table."
          ],
          [
            "hint",
            "3. Write a single range check that is True for a temperature from 20 to 45 inclusive, and say what <code>20 &lt; temp &lt; 45</code> changes."
          ],
          [
            "hint",
            "4. A two-hand control requires both buttons pressed within 0.5 s of each other, so an operator cannot hold one down with a weight. Describe the extra variable and the logic you need."
          ]
        ]
      }
    ],
    "id": "5.2",
    "lessonFile": "5-2.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State",
    "tags": [
      "Lesson 5.2"
    ]
  };

  D["5.3"] = {
    "title": "Functions",
    "deck": "A function is a named block of code you can use again. Writing a conversion once and calling it everywhere keeps programs short and, more importantly, correct, because a mistake only has to be fixed in one place.",
    "sections": [
      {
        "h": "Defining and calling",
        "b": [
          [
            "code",
            "py",
            "def to_volts(raw):\n    return raw * 3.3 / 65535\n\nvolts = to_volts(32768)        # volts is now 1.65"
          ],
          [
            "p",
            "<code>def</code> starts the definition. <code>to_volts</code> is the function's name, <code>raw</code> is its <b>parameter</b> (a name for the value passed in), and <code>return</code> sends a value back to whoever called it. The call <code>to_volts(32768)</code> copies the <b>argument</b> 32,768 into <code>raw</code> and evaluates to the returned value. Defining a function does not run it. Nothing happens until it is called."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 190\" role=\"img\" aria-label=\"a function called clamp takes x, low and high and returns 100 for x = 120\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"186\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"60\" y=\"32\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">arguments in</text><text x=\"70\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">x = 120</text><text x=\"70\" y=\"92\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">low = 0</text><text x=\"70\" y=\"114\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">high = 100</text><line x1=\"130\" y1=\"92\" x2=\"238\" y2=\"92\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"240\" y=\"48\" width=\"160\" height=\"92\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320\" y=\"86\" font-size=\"17\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">clamp</text><text x=\"320\" y=\"108\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">limits x to a range</text><line x1=\"402\" y1=\"92\" x2=\"510\" y2=\"92\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"560\" y=\"86\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">returns</text><text x=\"560\" y=\"108\" font-size=\"20\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">100</text><text x=\"320\" y=\"170\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the function is a small machine: same inputs always give the same output</text></svg>"
          ],
          [
            "p",
            "A function <i>returns</i> a value, and <code>print</code> only <i>shows</i> one. A function that prints its answer cannot be used in a calculation: <code>x = to_volts(raw) * 2</code> fails if <code>to_volts</code> prints instead of returning, because it returns <code>None</code>. Use <code>return</code> for answers and <code>print</code> only for reports."
          ],
          [
            "predict",
            {
              "q": "A function ends with print(result) and has no return statement. What does <code>x = f(5)</code> store in x?",
              "opts": [
                "The result",
                "None",
                "An error is raised"
              ],
              "ans": 1,
              "why": "Without a return, a function returns None. The print only displayed the number."
            }
          ]
        ]
      },
      {
        "h": "Trace a function, and meet scope",
        "b": [
          [
            "p",
            "Step through the call below and watch the variables panel. While the program is <i>inside</i> <code>clamp</code> the panel shows <code>x</code>, <code>low</code> and <code>high</code>, and after the call returns they are gone. That is <b>scope</b>: names created inside a function are <b>local</b> and exist only while it runs."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "def clamp(x, low, high):",
                "    if x < low:",
                "        return low",
                "    if x > high:",
                "        return high",
                "    return x",
                "",
                "level = 120",
                "safe = clamp(level, 0, 100)",
                "print(level, safe)"
              ],
              "steps": [
                [
                  0,
                  {},
                  "",
                  "Python reads the definition and remembers the function. Nothing runs yet."
                ],
                [
                  7,
                  {
                    "level": "120"
                  },
                  "",
                  "A normal variable at the top level of the program."
                ],
                [
                  8,
                  {
                    "x": "120",
                    "low": "0",
                    "high": "100"
                  },
                  "",
                  "Call clamp with 120, 0 and 100. The arguments are copied into the parameters x, low and high, and the program jumps into the function."
                ],
                [
                  1,
                  {
                    "x": "120",
                    "low": "0",
                    "high": "100"
                  },
                  "",
                  "Inside the function only x, low and high exist: local scope. 120 is not below 0, so this test fails and the return on the next line is skipped."
                ],
                [
                  3,
                  {
                    "x": "120",
                    "low": "0",
                    "high": "100"
                  },
                  "",
                  "120 is above 100, so this test is true."
                ],
                [
                  4,
                  {
                    "level": "120",
                    "safe": "100"
                  },
                  "",
                  "Return 100. The function ends, control goes back to the main program, safe now holds 100, and x, low and high no longer exist."
                ],
                [
                  9,
                  {
                    "level": "120",
                    "safe": "100"
                  },
                  "120 100",
                  "Print the original level and the clamped result."
                ]
              ]
            }
          ],
          [
            "p",
            "A function can <i>read</i> a variable defined outside it, but to <i>change</i> one it must say <code>global</code>. Use <code>global</code> sparingly: a function whose result depends on hidden outside variables is harder to test and to trust. Prefer to <b>pass data in as parameters and send results out with return</b>. (Lessons 4.2 and 4.6 used <code>global</code> deliberately, for an interrupt handler and a debounce function. You will meet a cleaner way later.)"
          ],
          [
            "predict",
            {
              "q": "A variable named total is created inside a function. What happens if the program tries to print total after the function has finished?",
              "opts": [
                "It prints the last value",
                "NameError, because total was local to the function",
                "It prints 0"
              ],
              "ans": 1,
              "why": "Local names vanish when the function returns, so total is not defined in the main program."
            }
          ]
        ]
      },
      {
        "h": "Why use functions",
        "b": [
          [
            "table",
            [
              "Reason",
              "Example"
            ],
            [
              [
                "Write once, fix once",
                "The conversion <code>raw * 3.3 / 65535</code> appears 5 times in a program. When the board changes to 5 V, you edit one line, not five."
              ],
              [
                "Names explain intent",
                "<code>if is_overheating(temp):</code> reads like the requirement. <code>if temp &gt; 85 and fan == 0:</code> does not."
              ],
              [
                "Test in isolation",
                "A small function can be tested on its own with known inputs before it is wired into the whole device."
              ],
              [
                "Smaller thoughts",
                "A 100-line loop is hard to hold in your head. Ten functions of ten lines each are not."
              ]
            ]
          ],
          [
            "code",
            "py",
            "def clamp(x, low, high):\n    if x < low:\n        return low\n    if x > high:\n        return high\n    return x\n\ndef to_percent(raw):\n    return clamp(raw * 100 // 65535, 0, 100)\n\ndef to_volts(raw, vref=3.3):          # vref has a default, so to_volts(raw) still works\n    return raw * vref / 65535\n\ndef min_max(values):\n    return min(values), max(values)    # a function can return two values\n\nlow, high = min_max([21.5, 22.0, 23.1])   # unpack them into two names"
          ],
          [
            "p",
            "Notice the three features: a <b>default value</b> (<code>vref=3.3</code>), used if the caller leaves it out; <b>returning two values</b> as a tuple, which you unpack into two names; and one function calling another (<code>to_percent</code> calls <code>clamp</code>)."
          ]
        ]
      },
      {
        "h": "Test a function before you trust it",
        "b": [
          [
            "p",
            "An <code>assert</code> statement checks a condition and raises an <code>AssertionError</code> if it is False. A short block of asserts at the top of a program is a <b>test</b> that runs every time the program starts, and a failing one stops you early with a clear message. Choose test values the same way as in 5.1: the boundaries, the middle and the odd cases."
          ],
          [
            "code",
            "py",
            "assert clamp(120, 0, 100) == 100        # above the top\nassert clamp(-5, 0, 100) == 0          # below the bottom\nassert clamp(50, 0, 100) == 50         # inside: unchanged\nassert clamp(100, 0, 100) == 100       # exactly on the limit\nassert abs(to_volts(32768) - 1.65) < 0.001   # floats: compare with a tolerance\nassert to_percent(65535) == 100"
          ],
          [
            "table",
            [
              "Call",
              "Expected",
              "What it tests"
            ],
            [
              [
                "<code>clamp(120, 0, 100)</code>",
                "100",
                "Value above the range"
              ],
              [
                "<code>clamp(-5, 0, 100)</code>",
                "0",
                "Value below the range"
              ],
              [
                "<code>clamp(100, 0, 100)</code>",
                "100",
                "Exactly on the upper limit"
              ],
              [
                "<code>to_volts(0)</code>",
                "0.0",
                "The bottom of the ADC range"
              ],
              [
                "<code>to_volts(65535)</code>",
                "3.3",
                "The top of the ADC range"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "What does <code>clamp(-3, 0, 100)</code> return?",
              "opts": [
                "-3",
                "0",
                "100"
              ],
              "ans": 1,
              "why": "-3 is below low = 0, so the function returns low, which is 0."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write <code>to_celsius(volts)</code> for the TMP36 (T = (V - 0.5) / 0.01) and three asserts that test it, including the 0.5 V case."
          ],
          [
            "hint",
            "2. Explain the difference between a parameter and an argument, using <code>to_volts(raw)</code> and the call <code>to_volts(40000)</code>."
          ],
          [
            "hint",
            "3. A function uses a global variable <code>count</code> without declaring it global and tries <code>count = count + 1</code>. What error does it raise, and why?"
          ],
          [
            "hint",
            "4. Refactor the Unit 4 dimmer so the button reading, the brightness calculation and the PWM output are three functions. Which of them has inputs and a return value, and which has neither?"
          ]
        ]
      }
    ],
    "id": "5.3",
    "lessonFile": "5-3.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State",
    "tags": [
      "Lesson 5.3"
    ]
  };

  D["5.4"] = {
    "title": "Lists, Tuples and Dictionaries",
    "deck": "A log of readings needs a list. A set of named limits needs a dictionary. A fixed pair of pins needs a tuple. Choosing the right container makes code easier to read, harder to break, and kinder to a memory of only 264 KB.",
    "sections": [
      {
        "h": "Lists: ordered and changeable",
        "b": [
          [
            "svg",
            "<svg viewBox=\"0 0 640 176\" role=\"img\" aria-label=\"a list of five readings with positions 0 to 4 from the front and minus 5 to minus 1 from the back\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"172\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">readings = [21.5, 22.0, 21.8, 23.1, 22.4]</text><rect x=\"110\" y=\"58\" width=\"80\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"150\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">21.5</text><text x=\"150\" y=\"48\" font-size=\"13\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">0</text><text x=\"150\" y=\"124\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">-5</text><rect x=\"200\" y=\"58\" width=\"80\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"240\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">22.0</text><text x=\"240\" y=\"48\" font-size=\"13\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">1</text><text x=\"240\" y=\"124\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">-4</text><rect x=\"290\" y=\"58\" width=\"80\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"330\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">21.8</text><text x=\"330\" y=\"48\" font-size=\"13\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">2</text><text x=\"330\" y=\"124\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">-3</text><rect x=\"380\" y=\"58\" width=\"80\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"420\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">23.1</text><text x=\"420\" y=\"48\" font-size=\"13\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">3</text><text x=\"420\" y=\"124\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">-2</text><rect x=\"470\" y=\"58\" width=\"80\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"510\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">22.4</text><text x=\"510\" y=\"48\" font-size=\"13\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">4</text><text x=\"510\" y=\"124\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">-1</text><text x=\"100\" y=\"52\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"end\">index</text><text x=\"100\" y=\"128\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">from the end</text><text x=\"320\" y=\"160\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">readings[0] is 21.5, readings[-1] is 22.4, len(readings) is 5</text></svg>"
          ],
          [
            "code",
            "py",
            "readings = [21.5, 22.0, 21.8, 23.1, 22.4]\nreadings.append(22.9)           # add to the end\nlen(readings)                   # 6\nreadings[0]                     # 21.5, the first (counting starts at 0)\nreadings[-1]                    # 22.9, the last\nsum(readings) / len(readings)   # the mean\nmin(readings), max(readings)    # smallest and largest\nsorted(readings)                # a new sorted list; the original is unchanged\nif 23.1 in readings:            # membership test\n    print('found it')\nfor i, value in enumerate(readings):\n    print(i, value)"
          ],
          [
            "p",
            "<b>Worked example.</b> For the first five readings, the mean is 110.8 &divide; 5 = <b>22.16</b>. To find the <b>median</b>, sort them to 21.5, 21.8, 22.0, 22.4, 23.1 and take the middle one: <b>22.0</b>. The range is 23.1 &minus; 21.5 = <b>1.6</b>. The median is useful because, as lesson 3.5 showed, one wild reading changes the mean but hardly moves the median."
          ],
          [
            "code",
            "py",
            "def median(values):\n    s = sorted(values)\n    mid = len(s) // 2\n    if len(s) % 2 == 1:\n        return s[mid]\n    return (s[mid - 1] + s[mid]) / 2       # an even count: average the middle two"
          ],
          [
            "predict",
            {
              "q": "For <code>readings = [21.5, 22.0, 21.8, 23.1, 22.4]</code>, what is <code>readings[-2]</code>?",
              "opts": [
                "21.8",
                "23.1",
                "22.4"
              ],
              "ans": 1,
              "why": "Negative positions count from the end: -1 is 22.4 and -2 is 23.1."
            }
          ],
          [
            "predict",
            {
              "q": "A list has 5 items. What happens with <code>readings[5]</code>?",
              "opts": [
                "It returns the last item",
                "IndexError, because the valid positions are 0 to 4",
                "It returns None"
              ],
              "ans": 1,
              "why": "Positions run from 0 to len - 1, so position 5 does not exist."
            }
          ]
        ]
      },
      {
        "h": "Memory: logs that cannot grow forever",
        "b": [
          [
            "p",
            "The Pico has 264 KB of RAM, shared by the interpreter, your code and your data. A program that appends a reading every second without limit will eventually fail with a <code>MemoryError</code>. There are two defenses. First, store numbers compactly: an <code>array</code> of unsigned 16-bit values, <code>array('H')</code>, uses <b>2 bytes per reading</b>, so 1,000 raw ADC readings take 2,000 bytes, which is 0.76% of the RAM. Second, bound the log with a <b>ring buffer</b>: a fixed-size list in which the newest reading overwrites the oldest, found with the modulo operator from lesson 4.3."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "size = 3",
                "buffer = [0, 0, 0]",
                "index = 0",
                "for reading in [10, 20, 30, 40, 50]:",
                "    buffer[index] = reading",
                "    index = (index + 1) % size",
                "print(buffer)"
              ],
              "steps": [
                [
                  0,
                  {
                    "size": "3"
                  },
                  "",
                  "The log keeps only the last three readings."
                ],
                [
                  1,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]"
                  },
                  "",
                  "Three slots, all zero."
                ],
                [
                  2,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0"
                  },
                  "",
                  "index says which slot to write next."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0",
                    "reading": "10"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  4,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0",
                    "reading": "10"
                  },
                  "",
                  "Overwrite the slot at index."
                ],
                [
                  5,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "10"
                  },
                  "",
                  "Move on, and wrap to 0 after the last slot: 3 % 3 is 0."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "20"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  4,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "20"
                  },
                  "",
                  "Overwrite the slot at index."
                ],
                [
                  5,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "20"
                  },
                  "",
                  "Move on, and wrap to 0 after the last slot: 3 % 3 is 0."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "30"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  4,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "30"
                  },
                  "",
                  "Overwrite the slot at index."
                ],
                [
                  5,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0",
                    "reading": "30"
                  },
                  "",
                  "Move on, and wrap to 0 after the last slot: 3 % 3 is 0."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0",
                    "reading": "40"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  4,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "0",
                    "reading": "40"
                  },
                  "",
                  "Overwrite the slot at index."
                ],
                [
                  5,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "40"
                  },
                  "",
                  "Move on, and wrap to 0 after the last slot: 3 % 3 is 0."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "50"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  4,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "1",
                    "reading": "50"
                  },
                  "",
                  "Overwrite the slot at index."
                ],
                [
                  5,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "50"
                  },
                  "",
                  "Move on, and wrap to 0 after the last slot: 3 % 3 is 0."
                ],
                [
                  3,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "50"
                  },
                  "",
                  "Take the next reading."
                ],
                [
                  6,
                  {
                    "size": "3",
                    "buffer": "[40, 50, 30]",
                    "index": "2",
                    "reading": "50"
                  },
                  "[40, 50, 30]",
                  "After five readings only the newest three survive: 40, 50 and 30 (the oldest, 10 and 20, were overwritten)."
                ]
              ]
            }
          ],
          [
            "code",
            "py",
            "from array import array\n\nSIZE = 100\nlog = array('H', [0] * SIZE)      # 100 readings, 200 bytes, never grows\nindex = 0\n\ndef record(raw):\n    global index\n    log[index] = raw\n    index = (index + 1) % SIZE"
          ],
          [
            "predict",
            {
              "q": "An array('H') stores 5,000 readings. How many bytes does it use?",
              "opts": [
                "5,000",
                "10,000",
                "40,000"
              ],
              "ans": 1,
              "why": "Each 'H' value is 2 bytes, so 5,000 x 2 = 10,000 bytes."
            }
          ]
        ]
      },
      {
        "h": "Tuples: fixed groups",
        "b": [
          [
            "p",
            "A <b>tuple</b> is a list that cannot be changed after it is made, written with round brackets. Use one for values that should never change, such as pins, coordinates or a (low, high) pair of limits, and to return several values from a function. Trying to change one raises an error, which is the point: it protects the data."
          ],
          [
            "code",
            "py",
            "LED_PINS = (13, 14, 15)          # fixed for this circuit\nlimits = (20.0, 45.0)\nlow, high = limits               # unpack into two names\n\nlimits[0] = 18.0                 # TypeError: 'tuple' object doesn't support item assignment"
          ],
          [
            "warn",
            "Common mistake: trying to append to or change a tuple. If the data has to change, use a list. If it must not change, use a tuple and let Python enforce it."
          ]
        ]
      },
      {
        "h": "Dictionaries: values stored by name",
        "b": [
          [
            "p",
            "A <b>dictionary</b> stores values under <b>keys</b> and looks them up by key, like a table. It is the right tool for settings, lookup tables, and counting."
          ],
          [
            "code",
            "py",
            "settings = {'warn_temp': -15.0, 'alarm_temp': -10.0, 'warn_door_s': 10}\nsettings['warn_temp']                  # -15.0\nsettings['alarm_door_s'] = 30          # add or change a value\nsettings.get('missing', 0)             # 0: a safe lookup with a default\nfor name, value in settings.items():   # walk through every entry\n    print(name, value)\n\nnext_mode = {'AUTO': 'ON', 'ON': 'OFF', 'OFF': 'AUTO'}   # a transition table, as in lesson 4.7"
          ],
          [
            "p",
            "Looking up a key that is not there raises a <code>KeyError</code>, and <code>.get(key, default)</code> avoids it. One of the most useful patterns is <b>counting</b>: build a histogram by using each reading as a key."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "readings = [3, 1, 3, 2, 3]",
                "counts = {}",
                "for r in readings:",
                "    counts[r] = counts.get(r, 0) + 1",
                "print(counts[3])"
              ],
              "steps": [
                [
                  0,
                  {
                    "readings": "[3, 1, 3, 2, 3]"
                  },
                  "",
                  "Five readings, with 3 appearing three times."
                ],
                [
                  1,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}"
                  },
                  "",
                  "An empty dictionary to hold the tallies."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  3,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "1"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  3,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "1"
                  },
                  "",
                  "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  3,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "2"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  3,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "2"
                  },
                  "",
                  "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  3,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it."
                ],
                [
                  2,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "",
                  "Take each reading."
                ],
                [
                  4,
                  {
                    "readings": "[3, 1, 3, 2, 3]",
                    "counts": "{3: 3, 1: 1, 2: 1}",
                    "r": "3"
                  },
                  "3",
                  "The tally for the reading 3 is three."
                ]
              ]
            }
          ],
          [
            "table",
            [
              "Need",
              "Use",
              "Why"
            ],
            [
              [
                "A growing record of readings in order",
                "List (or array)",
                "Ordered, can add and change"
              ],
              [
                "A fixed set, such as pin numbers",
                "Tuple",
                "Cannot be changed by accident"
              ],
              [
                "Named settings or limits",
                "Dictionary",
                "Look up by meaning, not position"
              ],
              [
                "A transition table for a state machine",
                "Dictionary",
                "state to next state"
              ],
              [
                "A rolling history that must not grow",
                "List or array as a ring buffer",
                "Bounded memory"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "settings = {'a': 1}. What happens with <code>settings['b']</code>?",
              "opts": [
                "It returns None",
                "KeyError, because the key 'b' does not exist",
                "It returns 0"
              ],
              "ans": 1,
              "why": "A missing key raises KeyError. Use settings.get('b', 0) for a default."
            }
          ],
          [
            "predict",
            {
              "q": "Which container is best for the pin numbers a circuit uses, which should never change while the program runs?",
              "opts": [
                "A list",
                "A tuple",
                "A dictionary"
              ],
              "ans": 1,
              "why": "A tuple is fixed, so a bug cannot overwrite a pin number."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Write code that records 10 readings in a list and then prints the mean, the median, the minimum, the maximum and the range."
          ],
          [
            "hint",
            "2. Explain why a ring buffer of size 8 gives the last 8 readings, and write the line that advances the index."
          ],
          [
            "hint",
            "3. A dictionary maps each state to its blink period in seconds: OK none, WARN 0.5, ALARM 0.1. Write it, then write the lookup for the state 'WARN'."
          ],
          [
            "hint",
            "4. A program logs one 16-bit reading each second for 24 hours. Calculate the bytes needed as an array, and say whether it fits in 264 KB."
          ]
        ]
      }
    ],
    "id": "5.4",
    "lessonFile": "5-4.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State",
    "tags": [
      "Lesson 5.4"
    ]
  };

  D["5.5"] = {
    "title": "State: Remembering Between Loops",
    "deck": "A device has to remember what it is doing. A light that is on stays on until something changes it, an alarm stays on until someone resets it, and a traffic light knows which colour comes next. That memory is called state, and designing it well is the most important skill in embedded software.",
    "sections": [
      {
        "h": "What state is",
        "b": [
          [
            "p",
            "A program with <b>no state</b> decides from the inputs right now, and nothing else: 'the light is on if the dial is above 50'. A program with <b>state</b> also remembers something, so the same input can give different results at different times: pressing a button turns a light on <i>or</i> off, depending on what it is doing now. In code, state is one or a few variables that survive from one pass of the loop to the next. The sense-decide-act loop of lesson 1.2 becomes <b>sense, update state, act on state</b>."
          ],
          [
            "p",
            "A <b>state machine</b> is a device that is in exactly one of a fixed list of <b>states</b> at any moment, and moves between them along <b>transitions</b> when a condition or event occurs. This is how most embedded products are organized: a microwave (IDLE, COOKING, PAUSED, DONE), an elevator, a washing machine, a vending machine. Drawing the states and arrows before writing code is the best habit you can build, because the diagram shows every behavior and, just as important, every behavior that is missing."
          ]
        ]
      },
      {
        "h": "A state machine in code: the traffic light",
        "b": [
          [
            "svg",
            "<svg viewBox=\"0 0 640 200\" role=\"img\" aria-label=\"a traffic light as a state machine: green for 5 seconds, then yellow for 2, then red for 5, then green again\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"196\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"62\" width=\"130\" height=\"64\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"95\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">GREEN</text><text x=\"95\" y=\"112\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">5 seconds</text><rect x=\"255\" y=\"62\" width=\"130\" height=\"64\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">YELLOW</text><text x=\"320\" y=\"112\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">2 seconds</text><rect x=\"480\" y=\"62\" width=\"130\" height=\"64\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"545\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">RED</text><text x=\"545\" y=\"112\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">5 seconds</text><line x1=\"162\" y1=\"94\" x2=\"253\" y2=\"94\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"387\" y1=\"94\" x2=\"478\" y2=\"94\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><polyline points=\"545,128 545,162 95,162\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"162\" x2=\"95\" y2=\"128\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"207\" y=\"86\" font-size=\"11\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">time up</text><text x=\"432\" y=\"86\" font-size=\"11\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">time up</text><text x=\"320\" y=\"182\" font-size=\"11\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">time up</text><text x=\"320\" y=\"24\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">one state at a time; the only event is 'the time in this state is up'</text></svg>"
          ],
          [
            "p",
            "The simplest way to code a machine is a <b>transition table</b> in a dictionary: for each state, how long it lasts and which state comes next. The loop then needs only a few lines that never change, however many states you add. The trace simulates seven seconds with shorter times so you can follow every change."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "states = {'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                "state = 'GREEN'",
                "in_state = 0",
                "for second in range(1, 8):",
                "    in_state = in_state + 1",
                "    if in_state >= states[state][0]:",
                "        state = states[state][1]",
                "        in_state = 0",
                "    print(second, state)"
              ],
              "steps": [
                [
                  0,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}"
                  },
                  "",
                  "A transition table: for each state, how long it lasts and what comes next."
                ],
                [
                  1,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN"
                  },
                  "",
                  "Start in GREEN."
                ],
                [
                  2,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "0"
                  },
                  "",
                  "No time spent in the state yet."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "0",
                    "second": "1"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "1"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "1"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "1"
                  },
                  "1 GREEN",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "2"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "2",
                    "second": "2"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "2",
                    "second": "2"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "2",
                    "second": "2"
                  },
                  "2 GREEN",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "2",
                    "second": "3"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "3",
                    "second": "3"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "3",
                    "second": "3"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  6,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "3",
                    "second": "3"
                  },
                  "",
                  "Yes: look up the next state in the table."
                ],
                [
                  7,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "0",
                    "second": "3"
                  },
                  "",
                  "Restart the timer for the new state."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "0",
                    "second": "3"
                  },
                  "3 YELLOW",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "0",
                    "second": "4"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "1",
                    "second": "4"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "YELLOW",
                    "in_state": "1",
                    "second": "4"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  6,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "1",
                    "second": "4"
                  },
                  "",
                  "Yes: look up the next state in the table."
                ],
                [
                  7,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "0",
                    "second": "4"
                  },
                  "",
                  "Restart the timer for the new state."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "0",
                    "second": "4"
                  },
                  "4 RED",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "0",
                    "second": "5"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "1",
                    "second": "5"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "1",
                    "second": "5"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "1",
                    "second": "5"
                  },
                  "5 RED",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "1",
                    "second": "6"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "2",
                    "second": "6"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "RED",
                    "in_state": "2",
                    "second": "6"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  6,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "2",
                    "second": "6"
                  },
                  "",
                  "Yes: look up the next state in the table."
                ],
                [
                  7,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "0",
                    "second": "6"
                  },
                  "",
                  "Restart the timer for the new state."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "0",
                    "second": "6"
                  },
                  "6 GREEN",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "0",
                    "second": "7"
                  },
                  "",
                  "Simulate one second at a time."
                ],
                [
                  4,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "7"
                  },
                  "",
                  "One more second in the current state."
                ],
                [
                  5,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "7"
                  },
                  "",
                  "Has the state lasted long enough? states[state][0] is its duration."
                ],
                [
                  8,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "7"
                  },
                  "7 GREEN",
                  "Report the state at the end of this second."
                ],
                [
                  3,
                  {
                    "states": "{'GREEN': (3, 'YELLOW'), 'YELLOW': (1, 'RED'), 'RED': (2, 'GREEN')}",
                    "state": "GREEN",
                    "in_state": "1",
                    "second": "7"
                  },
                  "",
                  "Simulate one second at a time."
                ]
              ]
            }
          ],
          [
            "p",
            "<b>Worked example: timing.</b> With 5 s green, 2 s yellow and 5 s red, one full cycle is 5 + 2 + 5 = <b>12 s</b>. Green is on for 5 &divide; 12 = 41.7% of the time, yellow for 16.7% and red for 41.7%. To run it on the Pico without blocking, replace the one-second step with the clock from lesson 4.3: store <code>entered = ticks_ms()</code> when you enter a state and test <code>ticks_diff(ticks_ms(), entered) &gt;= duration * 1000</code>."
          ],
          [
            "table",
            [
              "Current state",
              "Event",
              "Next state",
              "Action on entry"
            ],
            [
              [
                "GREEN",
                "5 s elapsed",
                "YELLOW",
                "yellow lamp on"
              ],
              [
                "YELLOW",
                "2 s elapsed",
                "RED",
                "red lamp on"
              ],
              [
                "RED",
                "5 s elapsed",
                "GREEN",
                "green lamp on"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "A traffic light runs 6 s green, 2 s yellow and 6 s red. What fraction of the cycle is red?",
              "opts": [
                "36%",
                "43%",
                "50%"
              ],
              "ans": 1,
              "why": "The cycle is 6 + 2 + 6 = 14 s, and 6 / 14 = 0.429, which is 43%."
            }
          ]
        ]
      },
      {
        "h": "Toggle on press: edges and memory together",
        "b": [
          [
            "code",
            "py",
            "from machine import Pin\nfrom time import sleep_ms\n\nled = Pin(15, Pin.OUT)\nbutton = Pin(14, Pin.IN, Pin.PULL_UP)\n\nlamp_on = False        # the state\nlast = 1               # the previous button reading\n\nwhile True:\n    now = button.value()\n    if last == 1 and now == 0:      # the edge: a new press\n        lamp_on = not lamp_on       # update the state\n    last = now\n    led.value(1 if lamp_on else 0)  # the output follows the state\n    sleep_ms(10)"
          ],
          [
            "p",
            "Two variables of memory do two different jobs: <code>last</code> remembers the button so that a <i>change</i> can be seen, and <code>lamp_on</code> remembers what the lamp is doing. <b>Worked example: what goes wrong without the edge.</b> A 150 ms press with a loop that runs every 10 ms is seen on 150 &divide; 10 = <b>15</b> passes. If each pass toggled the lamp, it would flip 15 times, and an odd number lands on the opposite state, so the result would depend on how long you happened to press. With the edge test, the toggle happens exactly once per press."
          ],
          [
            "predict",
            {
              "q": "A toggle program without edge detection runs every 10 ms and a press lasts 80 ms. How many times does the lamp flip, and what is the final state compared with before the press?",
              "opts": [
                "Once, opposite",
                "8 times, the same as before",
                "80 times, the same as before"
              ],
              "ans": 1,
              "why": "80 / 10 = 8 passes, so 8 flips. An even number of flips returns the lamp to where it started, so the press seems to do nothing."
            }
          ]
        ]
      },
      {
        "h": "Latches: states that only an outside event can clear",
        "b": [
          [
            "p",
            "A <b>latch</b> is a state that, once set, stays set until a deliberate reset. Smoke alarms, fault indicators and safety trips are latches. The reason is practical: if a fault disappears a second later, a plain 'is the temperature too high?' test would switch the alarm off before anyone has noticed it. A latch makes sure the event cannot be missed:"
          ],
          [
            "code",
            "py",
            "alarm = False\nwhile True:\n    if temp > LIMIT:\n        alarm = True            # set\n    if reset_pressed and temp <= LIMIT:\n        alarm = False           # reset: only on purpose, and only when it is safe\n    siren.value(1 if alarm else 0)"
          ],
          [
            "p",
            "Notice that the reset has a <b>guard</b>: it works only when the condition is actually safe again. Otherwise a person pressing reset would silence an alarm that is still true, and a reset held down would defeat the latch."
          ],
          [
            "predict",
            {
              "q": "An alarm is latched ON. The temperature falls back to normal. What should the alarm do?",
              "opts": [
                "Turn off immediately",
                "Stay on until someone presses reset",
                "Turn off after 1 second"
              ],
              "ans": 1,
              "why": "That is what a latch means: the alarm stays set until a deliberate reset."
            }
          ]
        ]
      },
      {
        "h": "Rules for state machines you can trust",
        "b": [
          [
            "table",
            [
              "Rule",
              "Why"
            ],
            [
              [
                "Draw the diagram first, then code it",
                "The picture shows missing arrows and unreachable states before they become bugs"
              ],
              [
                "One variable holds the state",
                "Two variables that both claim to describe the state can disagree"
              ],
              [
                "Outputs are set from the state, in one place",
                "So an output can never be left on by a transition that was forgotten"
              ],
              [
                "Always end the chain with an else",
                "A corrupted or unexpected state goes to the <i>safe</i> state instead of doing nothing"
              ],
              [
                "Never block inside a state",
                "A sleep(5) inside a state means no input is read for five seconds"
              ],
              [
                "Test every transition",
                "A table of S states and E events has at most S &times; E cells; test each one, including 'nothing happens'"
              ]
            ]
          ],
          [
            "p",
            "The last rule is the discipline that separates reliable devices from fragile ones. A freezer monitor with 3 states and 4 events has at most 12 (state, event) cells to check. A table makes it easy to see which have been tested, and which were forgotten."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Draw the state diagram for a microwave with states IDLE, COOKING and PAUSED, and list every event that causes a transition."
          ],
          [
            "hint",
            "2. Write a transition table (as a dictionary) for a traffic light that also has a 'PEDESTRIAN' state, and calculate the new cycle time if the pedestrian phase is 6 s."
          ],
          [
            "hint",
            "3. Explain why an alarm latch needs a guard on its reset, with an example of what goes wrong without it."
          ],
          [
            "hint",
            "4. A program toggles a lamp on each press but sometimes does not change at all, and sometimes seems to flip twice. List two causes and the fix for each."
          ]
        ]
      }
    ],
    "id": "5.5",
    "lessonFile": "5-5.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State",
    "tags": [
      "Lesson 5.5"
    ]
  };

  D["5.6"] = {
    "title": "Unit Check: Alarm Controller",
    "deck": "This unit ends with an alarm: sensors set the conditions, a state remembers the alarm, and a reset button clears it. This lesson works through the design and tests of a freezer monitor, so you can see the method before you apply it to your own alarm.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "The design: a freezer monitor",
        "b": [
          [
            "p",
            "A freezer's temperature and door are the two things that spoil food. The monitor watches both and escalates: a short warning that clears itself if the problem goes away, and a latched alarm that needs a person to acknowledge it. Study this design for its method. Your assignment builds a different alarm."
          ],
          [
            "table",
            [
              "Design item",
              "Freezer monitor"
            ],
            [
              [
                "Job",
                "Warn if the door is left open or the freezer warms up, and latch an alarm if it gets worse, until a person resets it."
              ],
              [
                "Inputs",
                "Door switch on GP14 (1 = open); reset button on GP13 (0 = pressed); temperature on GP26, mapped to &minus;30 to +10 &deg;C"
              ],
              [
                "Output",
                "One LED on GP15: off in OK, blinking at 2 Hz in WARN, solid in ALARM"
              ],
              [
                "States",
                "OK, WARN, ALARM"
              ],
              [
                "Limits (a dictionary or constants)",
                "Warn above &minus;15 &deg;C or door open 10 s; alarm above &minus;10 &deg;C or door open 30 s"
              ],
              [
                "Memory",
                "The state, the time the door opened, whether reset was pressed last pass, and a log of the last five state changes"
              ],
              [
                "Fail-safe choices",
                "A broken door wire reads open (the pull-up makes it 1), so a fault gives a warning. An impossible state goes to ALARM."
              ]
            ]
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 195\" role=\"img\" aria-label=\"a freezer monitor with states OK, WARN and ALARM; only a reset press clears an alarm\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"191\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"60\" width=\"130\" height=\"62\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"95\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">OK</text><text x=\"95\" y=\"110\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">LED off</text><rect x=\"255\" y=\"60\" width=\"130\" height=\"62\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"320\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">WARN</text><text x=\"320\" y=\"110\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">LED blinks</text><rect x=\"480\" y=\"60\" width=\"130\" height=\"62\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"545\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">ALARM</text><text x=\"545\" y=\"110\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">LED solid, latched</text><line x1=\"162\" y1=\"82\" x2=\"253\" y2=\"82\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"207\" y=\"50\" font-size=\"10.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">open 10 s or warm</text><line x1=\"253\" y1=\"104\" x2=\"162\" y2=\"104\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"207\" y=\"118\" font-size=\"10.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">clears itself</text><line x1=\"387\" y1=\"82\" x2=\"478\" y2=\"82\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"432\" y=\"50\" font-size=\"10.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">open 30 s or hot</text><polyline points=\"545,124 545,160 95,160\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"160\" x2=\"95\" y2=\"124\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"178\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">ONLY a reset press, with the door shut and the temperature back in range</text><text x=\"320\" y=\"22\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">a latch: a warning can clear itself, but an alarm cannot</text></svg>"
          ]
        ]
      },
      {
        "h": "The program",
        "b": [
          [
            "p",
            "Read it for structure: constants at the top, small functions for the readings, one state variable, a function to change state and log it, and a loop that senses, updates state, and then drives the output from the state."
          ],
          [
            "code",
            "py",
            "from machine import Pin, ADC\nfrom time import ticks_ms, ticks_diff, sleep_ms\n\ndoor = Pin(14, Pin.IN, Pin.PULL_UP)        # 1 = open. A broken wire also reads 1, so it fails safe\nreset = Pin(13, Pin.IN, Pin.PULL_UP)       # 0 = pressed\nprobe = ADC(Pin(26))\nled = Pin(15, Pin.OUT)\n\nWARN_TEMP, ALARM_TEMP = -15.0, -10.0       # degrees C\nWARN_DOOR_S, ALARM_DOOR_S = 10, 30         # seconds the door may stay open\n\ndef read_temp():\n    return -30 + probe.read_u16() * 40 / 65535\n\ndef seconds_open(opened_at):\n    if opened_at is None:\n        return 0\n    return ticks_diff(ticks_ms(), opened_at) / 1000\n\nstate = 'OK'\nopened_at = None\nwas_pressed = False\nlog = []\n\ndef change(new_state):\n    global state\n    state = new_state\n    log.append((ticks_ms() // 1000, new_state))\n    if len(log) > 5:\n        log.pop(0)                         # keep only the last five events\n    print('state ->', new_state)\n\nwhile True:\n    temp = read_temp()\n    is_open = door.value() == 1\n    if is_open and opened_at is None:\n        opened_at = ticks_ms()\n    elif not is_open:\n        opened_at = None\n    secs = seconds_open(opened_at)\n\n    pressed = reset.value() == 0\n    reset_press = pressed and not was_pressed\n    was_pressed = pressed\n\n    if state == 'OK':\n        if secs >= WARN_DOOR_S or temp > WARN_TEMP:\n            change('WARN')\n    elif state == 'WARN':\n        if secs >= ALARM_DOOR_S or temp > ALARM_TEMP:\n            change('ALARM')\n        elif secs < WARN_DOOR_S and temp <= WARN_TEMP:\n            change('OK')\n    elif state == 'ALARM':\n        if reset_press and not is_open and temp <= WARN_TEMP:\n            change('OK')\n    else:\n        change('ALARM')                    # an impossible state fails safe\n\n    if state == 'OK':\n        led.value(0)\n    elif state == 'WARN':\n        led.value((ticks_ms() // 250) % 2)    # blink at 2 Hz\n    else:\n        led.value(1)\n    sleep_ms(10)"
          ],
          [
            "p",
            "<b>I tested this program</b> against a simulated door, temperature and clock. In the test the door opened at 2 s: the monitor went to WARN at 12 s (10 s open) and to ALARM at 32 s (30 s open). The door closed at 35 s, and the alarm <i>stayed on</i>. A reset at 40 s returned it to OK. Later the temperature rose to &minus;8 &deg;C at 50 s, which went to WARN and then at once to ALARM (above &minus;10), and the alarm stayed latched after the temperature fell at 60 s, until the reset at 70 s. Those are the transitions the diagram promises."
          ],
          [
            "p",
            "<b>Design points to notice.</b> The 'door open for how long' value comes from the clock, so nothing blocks. The reset acts on a press (an edge, using <code>was_pressed</code>), so holding the button cannot defeat the latch. The reset has a guard (door shut and temperature back in range). The <code>else</code> at the end of the chain sends any unexpected state to ALARM. The LED is driven in one place at the bottom, from the state alone. The log is a list capped at five entries so it cannot use up memory."
          ]
        ]
      },
      {
        "h": "The test plan",
        "b": [
          [
            "table",
            [
              "#",
              "Scenario",
              "Expected result"
            ],
            [
              [
                "1",
                "Door shut, &minus;20 &deg;C",
                "State OK, LED off"
              ],
              [
                "2",
                "Door open for 5 s, then shut",
                "Stays OK (under the 10 s limit)"
              ],
              [
                "3",
                "Door open for 12 s",
                "WARN, LED blinking"
              ],
              [
                "4",
                "Door open for 32 s",
                "ALARM, LED solid"
              ],
              [
                "5",
                "Shut the door while in ALARM",
                "Still ALARM (the latch holds)"
              ],
              [
                "6",
                "Press reset, door shut, temperature in range",
                "OK, LED off"
              ],
              [
                "7",
                "Press reset with the door open",
                "Still ALARM (the guard)"
              ],
              [
                "8",
                "Temperature &minus;8 &deg;C",
                "WARN, then ALARM on the next pass"
              ],
              [
                "9",
                "Hold reset down while an alarm starts",
                "No instant clear: the reset needs a fresh press"
              ],
              [
                "10",
                "Unplug the door wire",
                "Reads open: WARN after 10 s (fail-safe)"
              ]
            ]
          ],
          [
            "p",
            "Ten tests cover each state, each transition in the diagram, the guard, the latch and the fault case. Writing the expected results <i>before</i> you run them is what makes this a test and not a demonstration."
          ],
          [
            "predict",
            {
              "q": "The freezer is in ALARM with the door open. The user presses reset. What happens?",
              "opts": [
                "It returns to OK",
                "It stays in ALARM, because the reset requires the door to be shut",
                "It goes to WARN"
              ],
              "ans": 1,
              "why": "The reset is guarded: not is_open and temp <= WARN_TEMP must both hold."
            }
          ],
          [
            "predict",
            {
              "q": "The temperature rises above -15 but stays below -10, and the door is shut. The state is OK. What happens next?",
              "opts": [
                "It goes to WARN",
                "It goes straight to ALARM",
                "Nothing, until the door opens"
              ],
              "ans": 0,
              "why": "In OK the test is secs >= 10 or temp > -15, and the temperature test is true, so it changes to WARN."
            }
          ],
          [
            "predict",
            {
              "q": "Why is the LED driven from the state at the bottom of the loop and not inside each transition?",
              "opts": [
                "So an output can never be left in the wrong condition by a missed transition",
                "To save memory",
                "Because LEDs only work at the end of a loop"
              ],
              "ans": 0,
              "why": "Setting outputs from the state in one place keeps outputs and state consistent."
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
                "Condition / Boolean",
                "An expression that is True or False, used by if and while."
              ],
              [
                "Branch",
                "One of the paths an if/elif/else can take."
              ],
              [
                "Boundary test",
                "Testing just below, exactly on, and just above each threshold."
              ],
              [
                "Hysteresis",
                "Two thresholds with a dead band between them, so the output does not chatter."
              ],
              [
                "Truth table",
                "A list of every combination of inputs with the required output; 2^n rows for n inputs."
              ],
              [
                "Short-circuit",
                "Stopping the evaluation of and/or as soon as the answer is known."
              ],
              [
                "De Morgan's laws",
                "not (a and b) = (not a) or (not b); not (a or b) = (not a) and (not b)."
              ],
              [
                "Interlock",
                "A condition that must hold before a machine is allowed to run."
              ],
              [
                "Fail-safe",
                "A design in which a fault leads to the safe state."
              ],
              [
                "Function",
                "A named, reusable block of code, defined with def."
              ],
              [
                "Parameter / argument",
                "The name inside a function for a value, and the value passed in a call."
              ],
              [
                "Return value",
                "What a function hands back to its caller; None if it has no return."
              ],
              [
                "Scope",
                "The part of a program where a name exists; names made inside a function are local."
              ],
              [
                "assert",
                "A statement that raises an error if a condition is False; used for tests."
              ],
              [
                "List / tuple / dictionary",
                "An ordered changeable sequence; an ordered fixed sequence; values stored under keys."
              ],
              [
                "Ring buffer",
                "A fixed-size log in which the newest entry overwrites the oldest."
              ],
              [
                "State",
                "The remembered condition of a device, held in variables between loops."
              ],
              [
                "State machine",
                "A device in exactly one of a fixed set of states, moving by transitions."
              ],
              [
                "Transition",
                "A change from one state to another, caused by an event or condition."
              ],
              [
                "Latch",
                "A state that stays set until a deliberate reset."
              ],
              [
                "Edge",
                "The moment a signal changes, used to react once per press."
              ],
              [
                "Event log",
                "A bounded record of what happened and when, used for diagnosis."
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
                "Problem 1. A rule says x &lt; 30 is COLD, x &lt; 70 is OK, otherwise HOT. List seven boundary tests and their results.",
                "0 &rarr; COLD, 29 &rarr; COLD, 30 &rarr; OK, 50 &rarr; OK, 69 &rarr; OK, 70 &rarr; HOT, 100 &rarr; HOT."
              ],
              [
                "Problem 2. A safety rule has 4 inputs. How many rows are in its complete truth table, and why can you not test all of a 20-input rule by hand?",
                "2<sup>4</sup> = <b>16</b> rows. 2<sup>20</sup> = 1,048,576 rows, far too many to check by hand, so large logic is split into small, separately tested parts."
              ],
              [
                "Problem 3. Find the median of [4, 9, 1, 7].",
                "Sorted: 1, 4, 7, 9. An even count, so average the middle two: (4 + 7) &divide; 2 = <b>5.5</b>."
              ],
              [
                "Problem 4. A ring buffer of size 4 receives readings 1 to 9. What does it hold and where is the next write?",
                "Writes go to slots 0, 1, 2, 3, 0, 1, 2, 3, 0, so it holds <b>[9, 6, 7, 8]</b>. The next index is 9 % 4 = <b>1</b>."
              ],
              [
                "Problem 5. One 16-bit reading each second for an hour is stored in an array('H'). How many bytes?",
                "3,600 readings &times; 2 bytes = <b>7,200 bytes</b>."
              ],
              [
                "Problem 6. A traffic light is 6 s green, 2 s yellow, 6 s red. Cycle time and red fraction?",
                "Cycle = 14 s. Red = 6 &divide; 14 = <b>42.9%</b>."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 5 quiz",
        "b": [
          [
            "predict",
            {
              "q": "With <code>if x &lt; 50: A</code> and <code>elif x &lt; 20: B</code>, which branch runs for x = 10?",
              "opts": [
                "A, because the first true test wins",
                "B",
                "Both"
              ],
              "ans": 0,
              "why": "10 is less than 50, so the first branch runs and the elif is never tested."
            }
          ],
          [
            "predict",
            {
              "q": "What is <code>not (True and False)</code>?",
              "opts": [
                "True",
                "False",
                "None"
              ],
              "ans": 0,
              "why": "True and False is False, and not False is True."
            }
          ],
          [
            "predict",
            {
              "q": "A function has no return statement. What does it return?",
              "opts": [
                "0",
                "None",
                "An empty string"
              ],
              "ans": 1,
              "why": "A function without a return gives back None."
            }
          ],
          [
            "predict",
            {
              "q": "What does <code>readings[-1]</code> give for a non-empty list?",
              "opts": [
                "The first item",
                "The last item",
                "An error"
              ],
              "ans": 1,
              "why": "Negative positions count from the end, so -1 is the last item."
            }
          ],
          [
            "predict",
            {
              "q": "Which container is best for a (low, high) pair of limits that must never change?",
              "opts": [
                "A tuple",
                "A list",
                "A set of variables that are all global"
              ],
              "ans": 0,
              "why": "A tuple is fixed, so the limits cannot be changed by accident."
            }
          ],
          [
            "predict",
            {
              "q": "An alarm latch is set. The fault disappears. What does the alarm do?",
              "opts": [
                "It clears itself",
                "It stays set until a reset",
                "It blinks"
              ],
              "ans": 1,
              "why": "A latch holds its state until a deliberate reset."
            }
          ],
          [
            "predict",
            {
              "q": "A 3-input rule needs how many rows in a complete truth table?",
              "opts": [
                "3",
                "6",
                "8"
              ],
              "ans": 2,
              "why": "2^3 = 8 rows."
            }
          ],
          [
            "predict",
            {
              "q": "Why is time.sleep(5) a bad idea inside a state of a state machine?",
              "opts": [
                "No inputs are read for five seconds",
                "It uses extra memory",
                "It changes the state"
              ],
              "ans": 0,
              "why": "A blocking sleep stops the loop, so buttons and sensors are not read while it waits."
            }
          ]
        ]
      }
    ],
    "id": "5.6",
    "lessonFile": "5-6.html",
    "codehs": "Unit 5: Python II: Decisions, Sensors and State"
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
