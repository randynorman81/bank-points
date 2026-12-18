/* Notes for the v6 course, Unit 2: Electrical Foundations. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u2.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["2.1"] = {
    "title": "Voltage: The Push That Moves Charge",
    "deck": "Voltage is the push that makes charge move. It is the quantity you will measure, supply and misjudge more than any other in this course, so it is worth understanding exactly.",
    "sections": [
      {
        "h": "Voltage is a difference",
        "b": [
          [
            "p",
            "<b>Voltage</b> is the difference in electrical energy, per unit of charge, between two points. It is measured in <b>volts (V)</b>. One volt means that one joule of energy is given to (or taken from) each coulomb of charge that moves between the two points: <b>1 V = 1 J &divide; 1 C</b>."
          ],
          [
            "p",
            "A common picture is water in pipes. A tank on a hill pushes water down a pipe, and the higher the tank, the harder the push. Voltage is the height of the tank, and the battery is the pump that keeps lifting the water back up. The picture is useful, but remember where it stops working: water pressure can be measured at a single point, while voltage never can."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 470 165\" role=\"img\" aria-label=\"a cell lights an LED and a voltmeter is connected across the LED\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"466\" height=\"161\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><g transform=\"translate(20,16)\"><polyline points=\"70,50 70,60\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"60\" x2=\"86\" y2=\"60\" stroke=\"#34D399\" stroke-width=\"3\"/><line x1=\"61\" y1=\"70\" x2=\"79\" y2=\"70\" stroke=\"#34D399\" stroke-width=\"3\"/><polyline points=\"70,70 70,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"44\" y=\"58\" font-size=\"14\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"end\">+</text><text x=\"70\" y=\"112\" font-size=\"12\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">1.5 V cell</text><polyline points=\"70,50 70,35 150,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"150,35 164,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"164,23 164,47 188,35\" fill=\"none\" stroke=\"#FCA5A5\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><line x1=\"188\" y1=\"23\" x2=\"188\" y2=\"47\" stroke=\"#FCA5A5\" stroke-width=\"2.4\"/><polyline points=\"188,35 202,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M172 19 l8 -8 M180 21 l8 -8\" stroke=\"#FCA5A5\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><polyline points=\"202,35 330,35 330,100 70,100 70,80\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"35\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"202\" cy=\"35\" r=\"3.5\" fill=\"#7DD3DC\"/><polyline points=\"150,35 150,85 161,85\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"176\" cy=\"85\" r=\"15\" fill=\"#10141C\" stroke=\"#FDD877\" stroke-width=\"2.2\"/><text x=\"176\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">V</text><polyline points=\"191,85 202,85 202,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"300\" y=\"58\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">wire</text></g><text x=\"100\" y=\"20\" font-size=\"13\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">LED</text><text x=\"230\" y=\"152\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">the meter touches two points and reads the difference</text></svg>"
          ],
          [
            "p",
            "<b>Worked example.</b> A 1.5 V cell pushes 2 coulombs of charge around a circuit. The cell supplies energy = voltage &times; charge = 1.5 V &times; 2 C = <b>3 J</b>. If it pushes 4 coulombs, it supplies 6 J. That is why a battery with more stored charge lasts longer at the same voltage, which we use in lesson 2.6."
          ],
          [
            "slider",
            {
              "label": "Charge pushed through a 1.5 V cell",
              "min": 0,
              "max": 20,
              "step": 0.5,
              "val": 2,
              "unit": " C",
              "f": "function(x){return 'Energy supplied = 1.5 V x ' + x + ' C = ' + (1.5 * x).toFixed(1) + ' J';}"
            }
          ],
          [
            "predict",
            {
              "q": "A 3 V coin cell pushes 5 coulombs of charge through a circuit. How much energy does it supply?",
              "opts": [
                "1.7 J",
                "8 J",
                "15 J"
              ],
              "ans": 2,
              "why": "Energy = voltage x charge = 3 V x 5 C = 15 J."
            }
          ]
        ]
      },
      {
        "h": "Always between two points: reference and ground",
        "b": [
          [
            "p",
            "When someone says a wire is at 5 V, they mean 5 V <i>above some reference</i>. In nearly every circuit that reference is called <b>ground</b> (GND) and is defined as 0 V. Every voltage you read from a datasheet or a schematic, such as 3.3 V or 5 V, is a voltage <b>relative to ground</b>."
          ],
          [
            "p",
            "Because voltage is a difference, you can find the voltage between any two points by subtraction. If point A is 4.5 V above ground and point B is 1.5 V above ground, the voltage between A and B is 4.5 &minus; 1.5 = <b>3.0 V</b>. Four 1.5 V cells in a row make a node that is 1.5, 3.0, 4.5 and 6.0 V above the bottom of the stack, and every pair of nodes differs by a multiple of 1.5 V."
          ],
          [
            "predict",
            {
              "q": "Point A measures 4.5 V above ground and point B measures 1.5 V above ground. A voltmeter is connected between A and B. What does it read (ignoring the sign)?",
              "opts": [
                "1.5 V",
                "3.0 V",
                "6.0 V"
              ],
              "ans": 1,
              "why": "The meter reads the difference between the two points: 4.5 - 1.5 = 3.0 V."
            }
          ],
          [
            "warn",
            "Common mistake: joining the grounds of two separate power supplies is usually required to make them work together, but joining their positive terminals is a short circuit between two different voltages. Always decide which point is the shared reference first."
          ]
        ]
      },
      {
        "h": "Voltages you will meet",
        "b": [
          [
            "table",
            [
              "Source",
              "Voltage",
              "Notes"
            ],
            [
              [
                "Alkaline AA or AAA cell",
                "1.5 V nominal",
                "A fresh cell reads about 1.6 V; it is considered flat near 0.9 to 1.0 V"
              ],
              [
                "NiMH rechargeable AA",
                "1.2 V nominal",
                "Lower than an alkaline cell, so a device may show a lower battery level"
              ],
              [
                "Coin cell (CR2032)",
                "3 V",
                "Reads about 3.0 to 3.2 V when fresh"
              ],
              [
                "Rectangular 9 V battery",
                "9 V",
                "Six small cells in series inside one case"
              ],
              [
                "Single lithium-ion or LiPo cell",
                "3.7 V nominal",
                "4.2 V when full, about 3.0 V when empty; a protection circuit is essential"
              ],
              [
                "USB port",
                "5 V",
                "The USB 2.0 standard allows 4.75 to 5.25 V"
              ],
              [
                "Car battery",
                "12.6 V at rest",
                "About 14 V while the engine is charging it"
              ],
              [
                "US wall outlet",
                "120 V AC",
                "A different kind of voltage, explained below; Europe uses 230 V"
              ],
              [
                "A sensor output",
                "millivolts to a few volts",
                "A K-type thermocouple produces only about 41 microvolts per degree Celsius"
              ]
            ]
          ],
          [
            "p",
            "Notice the range: from microvolts at a thermocouple to hundreds of volts at a wall outlet, which is a span of more than eight orders of magnitude. Embedded designers spend their time at the bottom of it, between a few millivolts and a few volts, and the careful handling of those small signals is much of the craft."
          ]
        ]
      },
      {
        "h": "DC and AC",
        "b": [
          [
            "p",
            "<b>Direct current (DC)</b> keeps the same polarity: a battery's positive terminal stays positive. <b>Alternating current (AC)</b> swaps polarity many times a second. The US supplies AC at 60 times a second (60 Hz), and most of the world uses 50 Hz. Power companies use AC because transformers can raise and lower its voltage efficiently. Electronics need DC, so a charger contains a circuit that converts AC to a steady low-voltage DC."
          ],
          [
            "p",
            "An AC voltage changes constantly, so a single number needs a definition. The <b>RMS</b> (root mean square) value is the DC voltage that would heat a resistor the same amount. For a sine wave, peak voltage = RMS &times; &radic;2. <b>Worked example:</b> 120 V RMS has a peak of 120 &times; 1.414 = <b>170 V</b>, so the wires in a wall actually swing between about +170 V and &minus;170 V sixty times a second. A device rated for 120 V needs insulation rated for the peak, not just the RMS value."
          ],
          [
            "predict",
            {
              "q": "A US outlet supplies 120 V RMS. About what is the peak voltage?",
              "opts": [
                "85 V",
                "120 V",
                "170 V"
              ],
              "ans": 2,
              "why": "Peak = RMS x 1.414 = 120 x 1.414 = about 170 V."
            }
          ]
        ]
      },
      {
        "h": "Voltage and logic",
        "b": [
          [
            "p",
            "A digital pin does not read a voltage as a number. It sorts it into <b>LOW</b>, <b>HIGH</b> or <b>undefined</b>. For the ATmega328P on an Uno running at 5 V, the datasheet says a pin reads LOW below 0.3 &times; 5 V = <b>1.5 V</b> and HIGH above 0.6 &times; 5 V = <b>3.0 V</b>. Between them the chip's answer is not guaranteed, and may even change with temperature. Move the slider to see the three zones."
          ],
          [
            "slider",
            {
              "label": "Voltage on an Uno digital input",
              "min": 0,
              "max": 5,
              "step": 0.1,
              "val": 2.2,
              "unit": " V",
              "f": "function(x){return x <= 1.5 ? 'Reads LOW (below 1.5 V)' : (x >= 3.0 ? 'Reads HIGH (above 3.0 V)' : 'UNDEFINED: between 1.5 V and 3.0 V, the chip may read either');}"
            }
          ],
          [
            "p",
            "Boards that run at 3.3 V, such as the Raspberry Pi Pico, use lower thresholds, roughly 0.8 V for LOW and 2 V for HIGH (check the datasheet for exact figures). More important: the Pico's pins are <b>not 5 V tolerant</b>. Connecting a 5 V output straight to a Pico input can damage the chip. Mixing 5 V and 3.3 V parts needs a level shifter or a voltage divider, which you will build in lesson 2.5."
          ],
          [
            "predict",
            {
              "q": "A sensor puts 2.2 V on a digital input of a 5 V Arduino Uno. What can you say about the reading?",
              "opts": [
                "It reads HIGH, because 2.2 V is above zero",
                "It is undefined, because 2.2 V is between the LOW and HIGH thresholds",
                "It reads LOW, because 2.2 V is below 3.3 V"
              ],
              "ans": 1,
              "why": "For a 5 V Uno, LOW is below 1.5 V and HIGH is above 3.0 V. 2.2 V is in between, so the result is not guaranteed."
            }
          ],
          [
            "predict",
            {
              "q": "What is the danger of connecting a 5 V output directly to a Raspberry Pi Pico input pin?",
              "opts": [
                "Nothing, because 5 V is only a little more than 3.3 V",
                "The pin is not 5 V tolerant, so the chip can be damaged",
                "The pin will read 3.3 V instead"
              ],
              "ans": 1,
              "why": "RP2040 pins are rated for 3.3 V logic and are not 5 V tolerant."
            }
          ]
        ]
      },
      {
        "h": "Measuring voltage with a multimeter",
        "b": [
          [
            "p",
            "A voltmeter is connected <b>across</b> the part you are measuring, in parallel, because it measures a difference between two points. The procedure is the same each time: (1) set the dial to DC volts (a V with a straight line), (2) put the black probe on the reference point (usually GND) and the red probe on the point you are measuring, (3) read the display. A minus sign means the probes are reversed, which is harmless."
          ],
          [
            "p",
            "<b>Unloaded and loaded readings differ.</b> A weak 9 V battery measures 9.1 V with nothing connected. Connect a 100 &Omega; resistor and the meter now reads 8.3 V across the battery. The resistor draws 8.3 &divide; 100 = 83 mA, and the missing 9.1 &minus; 8.3 = 0.8 V was lost inside the battery itself. Dividing, the battery's <b>internal resistance</b> is 0.8 V &divide; 0.083 A = <b>9.6 &Omega;</b>. A healthy 9 V battery would show a much smaller drop. This is why a battery that 'reads fine' can still fail to power a device, and why you should test a battery under load."
          ],
          [
            "predict",
            {
              "q": "To measure the voltage across an LED, where should the voltmeter probes go?",
              "opts": [
                "In series, breaking the circuit and putting the meter in the path",
                "Across the LED's two leads, in parallel with it",
                "On the battery only"
              ],
              "ans": 1,
              "why": "A voltmeter measures the difference between two points, so it connects across (in parallel with) the part."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A 3.7 V lithium cell is connected to a Pico. Explain whether the cell's voltage is safe for the Pico's 3.3 V pins, and what value it will have when it is full."
          ],
          [
            "hint",
            "2. Explain in your own words why a voltage measurement needs two points, using the 4.5 V and 1.5 V example."
          ],
          [
            "hint",
            "3. A battery reads 1.55 V unloaded and 1.20 V when powering a 10 &Omega; resistor. Calculate the current and the battery's internal resistance."
          ],
          [
            "hint",
            "4. A thermocouple gives 41 &micro;V per &deg;C. How many microvolts does it produce at 100 &deg;C above the reference temperature, and why can't an Uno's ADC resolve this directly? (Use the step size from lesson 1.2.)"
          ]
        ]
      }
    ],
    "id": "2.1",
    "lessonFile": "2-1.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.1"
    ]
  };

  D["2.2"] = {
    "title": "Current: The Flow",
    "deck": "Current is how much charge passes a point each second. Voltage pushes, but current is what lights the LED, turns the motor, heats the wire and, in the wrong place, injures a person.",
    "sections": [
      {
        "h": "Current is flow",
        "b": [
          [
            "p",
            "<b>Current</b> is the rate at which charge flows past a point: <b>I = Q &divide; t</b>. It is measured in <b>amperes (A)</b>, usually just amps. One ampere is one coulomb of charge passing each second. Most embedded circuits work in <b>milliamps</b> (mA, one thousandth of an amp) and sometimes <b>microamps</b> (&micro;A, one millionth)."
          ],
          [
            "p",
            "<b>Worked example.</b> An LED draws 20 mA for 10 seconds. Convert 20 mA = 0.020 A. Charge Q = I &times; t = 0.020 &times; 10 = <b>0.2 C</b>. One coulomb is about 6.24 &times; 10<sup>18</sup> electrons, so 0.2 C is about <b>1.25 &times; 10<sup>18</sup> electrons</b> passing through the LED in those ten seconds."
          ],
          [
            "p",
            "A historical accident: engineers drew current arrows from the positive terminal to the negative long before electrons were discovered, and electrons actually move the other way. The convention stuck, so on every schematic <b>conventional current</b> flows from + to &minus;. Everything in this course uses that convention, and none of the maths changes."
          ],
          [
            "slider",
            {
              "label": "Current drawn for one hour",
              "min": 1,
              "max": 1000,
              "step": 1,
              "val": 20,
              "unit": " mA",
              "f": "function(x){var c = x / 1000 * 3600; return x + ' mA for one hour moves ' + c.toFixed(0) + ' coulombs, which uses ' + x + ' mAh of battery capacity.';}"
            }
          ],
          [
            "predict",
            {
              "q": "A circuit draws 250 mA. How many amps is that?",
              "opts": [
                "0.25 A",
                "2.5 A",
                "25 A"
              ],
              "ans": 0,
              "why": "Divide milliamps by 1,000: 250 / 1,000 = 0.25 A."
            }
          ],
          [
            "predict",
            {
              "q": "A sensor draws 5 mA for 60 seconds. How much charge passes through it?",
              "opts": [
                "0.3 C",
                "3 C",
                "300 C"
              ],
              "ans": 0,
              "why": "Q = I x t = 0.005 A x 60 s = 0.3 C."
            }
          ]
        ]
      },
      {
        "h": "The same current flows everywhere in a loop",
        "b": [
          [
            "p",
            "Charge cannot be created or piled up inside a wire, so in a single loop the current is the same at every point. In the loop below, the ammeter, the resistor and the LED all carry exactly the same current. The ammeter reads 9.1 mA, so the LED receives 9.1 mA too."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 560 150\" role=\"img\" aria-label=\"series loop with a resistor, an LED and an ammeter; the same current flows everywhere in the loop\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"556\" height=\"146\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"60,55 60,65\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"44\" y1=\"65\" x2=\"76\" y2=\"65\" stroke=\"#34D399\" stroke-width=\"3\"/><line x1=\"51\" y1=\"75\" x2=\"69\" y2=\"75\" stroke=\"#34D399\" stroke-width=\"3\"/><polyline points=\"60,75 60,85\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"34\" y=\"63\" font-size=\"14\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"end\">+</text><polyline points=\"60,55 60,35 120,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"120,35 128.0,35 132.0,26 140.0,44 148.0,26 156.0,44 164.0,26 172.0,44 176.0,35 184,35\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"184,35 210,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"210,35 224,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"224,23 224,47 248,35\" fill=\"none\" stroke=\"#FCA5A5\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><line x1=\"248\" y1=\"23\" x2=\"248\" y2=\"47\" stroke=\"#FCA5A5\" stroke-width=\"2.4\"/><polyline points=\"248,35 262,35\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M232 19 l8 -8 M240 21 l8 -8\" stroke=\"#FCA5A5\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><polyline points=\"262,35 330,35 330,58\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"330\" cy=\"73\" r=\"15\" fill=\"#10141C\" stroke=\"#FDD877\" stroke-width=\"2.2\"/><text x=\"330\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">A</text><polyline points=\"330,88 330,105 60,105 60,85\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"22\" x2=\"112\" y2=\"22\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"280\" y1=\"22\" x2=\"300\" y2=\"22\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"200\" y1=\"118\" x2=\"180\" y2=\"118\" stroke=\"#5FD8DF\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"152\" y=\"22\" font-size=\"12\" font-weight=\"600\" fill=\"#5FD8DF\" text-anchor=\"middle\">9.1 mA</text><text x=\"335\" y=\"22\" font-size=\"12\" font-weight=\"600\" fill=\"#5FD8DF\" text-anchor=\"start\">9.1 mA</text><text x=\"240\" y=\"135\" font-size=\"12\" font-weight=\"600\" fill=\"#5FD8DF\" text-anchor=\"middle\">9.1 mA</text><text x=\"152\" y=\"64\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">330 &Omega;</text><text x=\"236\" y=\"64\" font-size=\"12\" font-weight=\"600\" fill=\"#FCA5A5\" text-anchor=\"middle\">LED</text><text x=\"398\" y=\"77\" font-size=\"11.5\" font-weight=\"400\" fill=\"#FDD877\" text-anchor=\"start\">ammeter in the loop</text></svg>"
          ],
          [
            "p",
            "At a place where wires join, called a <b>junction</b> or node, the same idea gives <b>Kirchhoff's current law</b>: the current flowing in equals the current flowing out. <b>Worked example:</b> 50 mA arrives at a junction. One branch takes 20 mA. The other branch must carry 50 &minus; 20 = <b>30 mA</b>."
          ],
          [
            "predict",
            {
              "q": "50 mA flows into a junction. One wire carries 20 mA away. What does the other wire carry?",
              "opts": [
                "20 mA",
                "30 mA",
                "70 mA"
              ],
              "ans": 1,
              "why": "Current in equals current out: 50 = 20 + x, so x = 30 mA."
            }
          ]
        ]
      },
      {
        "h": "Complete loops, open circuits and shorts",
        "b": [
          [
            "p",
            "Current needs a <b>complete loop</b> from the source's + terminal, through the parts, and back to its &minus; terminal. Break the loop anywhere, with an open switch, a loose wire or a burned-out part, and the current stops everywhere at once. That is an <b>open circuit</b>."
          ],
          [
            "p",
            "The opposite fault is a <b>short circuit</b>: a low-resistance path connecting the two terminals that bypasses the load. With almost nothing to limit it, current is restricted only by the source's own internal resistance and the wires. <b>Worked example:</b> a fresh 9 V battery with about 2 &Omega; of internal resistance, shorted by a wire, can deliver about 9 &divide; 2 = <b>4.5 A</b>. That is hundreds of times what an LED draws, and it will heat the wire and battery quickly. Short circuits are why fuses exist, and lesson 2.7 covers them."
          ]
        ]
      },
      {
        "h": "Measuring current: break the loop",
        "b": [
          [
            "p",
            "An ammeter measures the current that passes <i>through</i> it, so it must be placed <b>in series</b>: open the circuit and let the meter close the gap. That is the opposite of a voltmeter, and confusing the two is the most common multimeter mistake. If you connect an ammeter <i>across</i> a battery, you have built a short circuit through the meter, and you will blow its internal fuse or damage it."
          ],
          [
            "p",
            "A safer technique when you cannot break the loop is to measure the <b>voltage across a known resistor</b> and calculate. <b>Worked example:</b> a 100 &Omega; resistor is in series with an LED. You measure 0.91 V across the resistor, so I = V &divide; R = 0.91 &divide; 100 = <b>9.1 mA</b>. Next lesson explains why this works."
          ],
          [
            "table",
            [
              "Task",
              "Meter setting",
              "Connection"
            ],
            [
              [
                "Measure voltage",
                "DC volts (V)",
                "Across the part, in parallel"
              ],
              [
                "Measure current",
                "DC amps or milliamps; move the red lead to the A or mA jack",
                "In the loop, in series"
              ],
              [
                "Check a wire or fuse",
                "Continuity (beep) or resistance",
                "With the power OFF"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "You want to measure the current through an LED. Where does the ammeter go?",
              "opts": [
                "In series, so the current passes through the meter",
                "In parallel, across the LED",
                "Across the battery"
              ],
              "ans": 0,
              "why": "An ammeter measures the current flowing through it, so it must be part of the loop."
            }
          ],
          [
            "warn",
            "Common mistake: leaving the red lead in the current (A or mA) jack after measuring current, then touching the probes across a source to measure voltage. The meter now acts as a short circuit. Make the first step of every measurement: check the lead position."
          ]
        ]
      },
      {
        "h": "How much current do real parts need?",
        "b": [
          [
            "table",
            [
              "Part",
              "Typical current",
              "Note"
            ],
            [
              [
                "Indicator LED",
                "5 to 20 mA",
                "Set by the resistor, not by the LED itself"
              ],
              [
                "Microcontroller board",
                "tens of mA",
                "More when the radio or many pins are active"
              ],
              [
                "Small hobby servo",
                "100 to 250 mA moving",
                "Much more if the arm is blocked and the motor stalls"
              ],
              [
                "Small DC motor",
                "100 mA to over 1 A",
                "A stall can be several times the running current"
              ],
              [
                "USB 2.0 port",
                "up to 500 mA",
                "A USB 3 port allows up to 900 mA"
              ],
              [
                "Phone charger",
                "1 to 3 A",
                "Delivered at 5 V or at a higher negotiated voltage"
              ],
              [
                "US household circuit",
                "15 or 20 A",
                "The breaker limit, not the normal load"
              ]
            ]
          ],
          [
            "p",
            "The chip itself limits what a <b>pin</b> can supply. On an Uno, a pin is rated for about 20 mA in normal use and 40 mA as an absolute maximum. The whole chip also has a total limit of 200 mA across all pins. A Pico pin supplies 4 mA by default and up to 12 mA when configured."
          ],
          [
            "p",
            "<b>Worked example: the total limit catches people out.</b> You wire 8 LEDs, each pulled at 15 mA, to eight Uno pins. Each pin is under 20 mA, and the total is 8 &times; 15 = 120 mA, which is under 200 mA, so the design is fine. Now try 12 LEDs at 20 mA each. Every pin is exactly at its rating, but the total is 12 &times; 20 = <b>240 mA</b>, which is over the 200 mA chip limit. The design fails even though no single pin is overloaded. Check both limits."
          ],
          [
            "predict",
            {
              "q": "An Uno drives 10 LEDs from 10 pins at 18 mA each. Which statement is right?",
              "opts": [
                "Fine: each pin is under 20 mA and the total of 180 mA is under 200 mA",
                "Not fine: 180 mA is far too much for any chip",
                "Not fine: the total must be under 100 mA"
              ],
              "ans": 0,
              "why": "Each pin is under its rating and the total of 10 x 18 = 180 mA is under the 200 mA chip limit, though with little margin."
            }
          ]
        ]
      },
      {
        "h": "Why current, and not voltage, is the dangerous quantity",
        "b": [
          [
            "p",
            "Voltage is the push, but current does the work, and the damage. A wire heats because of the current through it, and a person is injured by the current through their body. A 9 V battery can drive only a trivial current through dry skin, while 120 V can drive a lethal one. Lesson 2.7 quantifies this. For now, remember the order of events: voltage pushes, resistance limits, and the resulting current does whatever happens next."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A phone charger is rated 5 V and 2 A. How many coulombs does it deliver in one minute at full load?"
          ],
          [
            "hint",
            "2. A junction has 80 mA entering and two wires leaving: one carries 35 mA. What does the other carry? Which law did you use?"
          ],
          [
            "hint",
            "3. Explain why connecting an ammeter across a battery is a mistake, and describe what actually happens."
          ],
          [
            "hint",
            "4. A Pico drives 6 LEDs at 10 mA each. Is that within the pin limit? Within the total limit of 200 mA for an Uno-class chip? Does the second question apply to the Pico? Explain."
          ]
        ]
      }
    ],
    "id": "2.2",
    "lessonFile": "2-2.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.2"
    ]
  };

  D["2.3"] = {
    "title": "Resistance and Ohm's Law",
    "deck": "Resistance limits current. Ohm's law ties voltage, current and resistance together in one equation, and this single equation sizes almost every component you will ever wire.",
    "sections": [
      {
        "h": "Resistance, and Ohm's law",
        "b": [
          [
            "p",
            "<b>Resistance</b> is how strongly a part opposes the flow of current. It is measured in <b>ohms (&Omega;)</b>, and larger units are common: a kilohm (k&Omega;) is 1,000 &Omega; and a megohm (M&Omega;) is 1,000,000 &Omega;. In the water picture it is a narrow section of pipe: for the same push, less water gets through."
          ],
          [
            "p",
            "In 1827 Georg Ohm found that, for many materials, the current through a part is proportional to the voltage across it. This is <b>Ohm's law</b>:"
          ],
          [
            "table",
            [
              "Find",
              "Formula",
              "Say it as"
            ],
            [
              [
                "Voltage",
                "V = I &times; R",
                "voltage is current times resistance"
              ],
              [
                "Current",
                "I = V &divide; R",
                "current is voltage divided by resistance"
              ],
              [
                "Resistance",
                "R = V &divide; I",
                "resistance is voltage divided by current"
              ]
            ]
          ],
          [
            "p",
            "Always convert to base units first: ohms, amps and volts. Writing 4.7 k&Omega; as 4,700 and 20 mA as 0.020 before you calculate avoids the single most common error in this subject, which is an answer wrong by a factor of 1,000."
          ],
          [
            "predict",
            {
              "q": "A part has 9 V across it and carries 30 mA. What is its resistance?",
              "opts": [
                "0.3 &Omega;",
                "300 &Omega;",
                "3,000 &Omega;"
              ],
              "ans": 1,
              "why": "R = V / I = 9 / 0.030 = 300 ohms."
            }
          ],
          [
            "predict",
            {
              "q": "The resistance in a circuit with a fixed voltage is doubled. What happens to the current?",
              "opts": [
                "It doubles",
                "It halves",
                "It stays the same"
              ],
              "ans": 1,
              "why": "I = V / R, so doubling R halves I."
            }
          ]
        ]
      },
      {
        "h": "The most useful calculation: sizing an LED resistor",
        "b": [
          [
            "p",
            "An LED has almost fixed voltage across it when it is lit, called its <b>forward voltage</b> (V<sub>f</sub>), about 2.0 V for a typical red LED. The remaining supply voltage must be dropped across a series resistor, and Ohm's law sets the current. The voltage across the resistor is V<sub>R</sub> = V<sub>supply</sub> &minus; V<sub>f</sub>, so <b>R = (V<sub>supply</sub> &minus; V<sub>f</sub>) &divide; I</b>."
          ],
          [
            "p",
            "<b>Worked example.</b> A 5 V pin, a 2.0 V red LED and a target of 10 mA. R = (5 &minus; 2.0) &divide; 0.010 = <b>300 &Omega;</b>. Resistors come only in standard values (the common E12 series: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, times a power of ten). The nearest is 330 &Omega;. Check the result: I = 3.0 &divide; 330 = <b>9.1 mA</b>. Rounding up to the next standard value is the safe habit because it makes the current a little lower, never higher."
          ],
          [
            "slider",
            {
              "label": "Resistor in series with a red LED on 5 V",
              "min": 100,
              "max": 10000,
              "step": 10,
              "val": 330,
              "unit": " Ω",
              "f": "function(x){var i = (5 - 2.0) / x * 1000; return 'LED current = (5 - 2.0) / ' + x + ' = ' + i.toFixed(1) + ' mA. ' + (i > 20 ? 'TOO HIGH: this is above a typical 20 mA limit.' : (i < 1 ? 'Very dim: under 1 mA.' : 'Within the normal 1 to 20 mA range.'));}"
            }
          ],
          [
            "predict",
            {
              "q": "Which standard resistor should you pick for a 5 V supply, a 2.0 V LED and a target of about 10 mA (calculated 300 &Omega;)?",
              "opts": [
                "270 &Omega;, the nearest value below",
                "330 &Omega;, the next value above",
                "1 k&Omega;"
              ],
              "ans": 1,
              "why": "Round up to 330 ohms so the current (9.1 mA) is a bit below the target. 270 ohms gives 11.1 mA, which is above it."
            }
          ]
        ]
      },
      {
        "h": "Reading the color code",
        "b": [
          [
            "p",
            "Small resistors are marked with colored bands. On the common four-band type, the first two bands are digits, the third is the multiplier (a power of ten), and the fourth is the tolerance."
          ],
          [
            "table",
            [
              "Color",
              "Digit",
              "Multiplier",
              "Tolerance"
            ],
            [
              [
                "Black",
                "0",
                "&times; 1",
                ""
              ],
              [
                "Brown",
                "1",
                "&times; 10",
                "&plusmn;1%"
              ],
              [
                "Red",
                "2",
                "&times; 100",
                "&plusmn;2%"
              ],
              [
                "Orange",
                "3",
                "&times; 1 k",
                ""
              ],
              [
                "Yellow",
                "4",
                "&times; 10 k",
                ""
              ],
              [
                "Green",
                "5",
                "&times; 100 k",
                ""
              ],
              [
                "Blue",
                "6",
                "&times; 1 M",
                ""
              ],
              [
                "Violet",
                "7",
                "",
                ""
              ],
              [
                "Grey",
                "8",
                "",
                ""
              ],
              [
                "White",
                "9",
                "",
                ""
              ],
              [
                "Gold",
                "",
                "&times; 0.1",
                "&plusmn;5%"
              ],
              [
                "Silver",
                "",
                "&times; 0.01",
                "&plusmn;10%"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked examples.</b> Orange, orange, brown, gold: digits 3 and 3, times 10 = 330 &Omega;, &plusmn;5%. Brown, black, red, gold: 10 &times; 100 = 1,000 &Omega; = 1 k&Omega;. Yellow, violet, red: 47 &times; 100 = 4,700 &Omega; = 4.7 k&Omega;."
          ],
          [
            "p",
            "<b>Tolerance matters.</b> A 330 &Omega; resistor at &plusmn;5% can be anywhere from 330 &times; 0.95 = 313.5 &Omega; to 330 &times; 1.05 = 346.5 &Omega;. In the LED circuit that gives a current from 3.0 &divide; 346.5 = <b>8.66 mA</b> to 3.0 &divide; 313.5 = <b>9.57 mA</b>. Engineers check the <b>worst case</b>, the two ends of the range, not just the nominal value, so a design still works with any part from the reel."
          ],
          [
            "predict",
            {
              "q": "A resistor's bands are yellow, violet, red, gold. What is its value?",
              "opts": [
                "470 &Omega;",
                "4.7 k&Omega;",
                "47 k&Omega;"
              ],
              "ans": 1,
              "why": "Yellow = 4, violet = 7, red = x100: 47 x 100 = 4,700 ohms, which is 4.7 kilohms."
            }
          ],
          [
            "predict",
            {
              "q": "A resistor's bands are brown, black, orange, gold. What is its value?",
              "opts": [
                "103 &Omega;",
                "1 k&Omega;",
                "10 k&Omega;"
              ],
              "ans": 2,
              "why": "Brown = 1, black = 0, orange = x1,000: 10 x 1,000 = 10,000 ohms = 10 kilohms."
            }
          ]
        ]
      },
      {
        "h": "Not everything obeys Ohm's law",
        "b": [
          [
            "p",
            "A part that obeys Ohm's law has a constant resistance, so a graph of voltage against current is a straight line with slope R. An LED does not. Below about 1.6 V it passes almost nothing, and just above that its current increases extremely quickly for a tiny rise in voltage. That is why an LED must never be connected straight across a supply: nothing but the supply's own limits would hold the current down."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 225\" role=\"img\" aria-label=\"voltage against current: a resistor is a straight line, an LED is a sharp bend\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"221\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"70,29 70,175 520,175\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"147.0\" x2=\"70\" y2=\"147.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"151.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">1</text><line x1=\"66\" y1=\"119.0\" x2=\"70\" y2=\"119.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"123.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">2</text><line x1=\"66\" y1=\"91.0\" x2=\"70\" y2=\"91.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"95.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3</text><line x1=\"66\" y1=\"63.0\" x2=\"70\" y2=\"63.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"67.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">4</text><line x1=\"66\" y1=\"35.0\" x2=\"70\" y2=\"35.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"39.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">5</text><line x1=\"180.0\" y1=\"175\" x2=\"180.0\" y2=\"180\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"180.0\" y=\"193\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">5</text><line x1=\"290.0\" y1=\"175\" x2=\"290.0\" y2=\"180\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"290.0\" y=\"193\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">10</text><line x1=\"400.0\" y1=\"175\" x2=\"400.0\" y2=\"180\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"400.0\" y=\"193\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">15</text><line x1=\"510.0\" y1=\"175\" x2=\"510.0\" y2=\"180\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"510.0\" y=\"193\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">20</text><text x=\"290.0\" y=\"211\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">current (mA)</text><text x=\"10\" y=\"16\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">voltage (V)</text><polyline points=\"70.0,175.0 400.0,36.4\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"406.0\" y=\"40.4\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">330 &Omega; resistor</text><text x=\"406.0\" y=\"56.4\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">a straight line: V = I &times; R</text><polyline points=\"70.0,175.0 70.0,147.0 72.2,130.2 114.0,124.6 202.0,120.4 290.0,119.0 400.0,116.2 510.0,113.4\" fill=\"none\" stroke=\"#FCA5A5\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"504.0\" y=\"101.4\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"end\">red LED</text><text x=\"268.0\" y=\"151.0\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">almost no current until about 1.6 V,</text><text x=\"268.0\" y=\"166.0\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">then it rises very steeply</text></svg>"
          ],
          [
            "p",
            "Many sensors work by changing resistance, and turning that change into a voltage is a main skill of this unit and the next."
          ],
          [
            "table",
            [
              "Sensor",
              "What changes its resistance",
              "Typical behavior"
            ],
            [
              [
                "Thermistor (NTC)",
                "Temperature",
                "Resistance falls as it warms; a common type is 10 k&Omega; at 25 &deg;C"
              ],
              [
                "Photoresistor (LDR)",
                "Light",
                "Roughly from megohms in the dark to a few kilohms in bright light"
              ],
              [
                "Potentiometer",
                "Shaft position",
                "A track with a sliding contact; the dial on a volume control"
              ],
              [
                "Strain gauge",
                "Stretching or bending",
                "A tiny change, often well under 1%, so it needs careful amplification"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "Why can't you use Ohm's law with a single fixed 'LED resistance' to find an LED's current?",
              "opts": [
                "An LED's resistance changes enormously with the voltage across it",
                "Ohm's law only works on batteries",
                "LEDs have no resistance"
              ],
              "ans": 0,
              "why": "An LED is non-linear: its current rises very steeply above its forward voltage, so there is no single constant R."
            }
          ]
        ]
      },
      {
        "h": "Wires have resistance too",
        "b": [
          [
            "p",
            "A wire's resistance is R = &rho; &times; L &divide; A, where &rho; (the resistivity) depends on the metal, L is the length and A is the cross-section. Copper is about 1.7 &times; 10<sup>&minus;8</sup> &Omega;&middot;m. A thin wire of 22 AWG (American Wire Gauge) has a resistance of about 0.053 &Omega; per meter, so <b>10 m of it is about 0.5 &Omega;</b>."
          ],
          [
            "p",
            "That looks negligible, but a motor can draw amps. <b>Worked example:</b> a 2 A motor sits 2 m from its 5 V supply, connected by thin 24 AWG wire (0.084 &Omega; per meter). The current travels out and back, 4 m in total, so R = 4 &times; 0.084 = 0.34 &Omega;. The voltage lost in the wires is V = I &times; R = 2 &times; 0.34 = <b>0.67 V</b>, and the motor sees only 5 &minus; 0.67 = <b>4.33 V</b>. Thicker wire or a shorter run fixes it. This <b>voltage drop</b> is why long, thin cables make motors and LEDs weak."
          ],
          [
            "predict",
            {
              "q": "A 3 A load is connected with wire that has a total round-trip resistance of 0.2 &Omega;. What voltage is lost in the wire?",
              "opts": [
                "0.067 V",
                "0.6 V",
                "15 V"
              ],
              "ans": 1,
              "why": "V = I x R = 3 A x 0.2 ohm = 0.6 V."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Design the resistor for a green LED (V<sub>f</sub> = 2.1 V) on a 3.3 V Pico pin at about 4 mA. Show the calculation, pick a standard value and verify the current."
          ],
          [
            "hint",
            "2. A resistor is marked red, red, brown, gold. State its value, its tolerance range, and the range of currents it gives on 5 V with a 2.0 V LED."
          ],
          [
            "hint",
            "3. Sketch the voltage-current graph of a resistor and of an LED on the same axes and explain, in words, the difference in shape."
          ],
          [
            "hint",
            "4. A sensor at the end of 6 m of cable (round trip 12 m, 0.084 &Omega;/m) draws 40 mA. Calculate the voltage lost in the wire and say whether it matters on a 5 V supply."
          ]
        ]
      }
    ],
    "id": "2.3",
    "lessonFile": "2-3.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.3"
    ]
  };

  D["2.4"] = {
    "title": "Power in Watts",
    "deck": "Power is how fast energy is used. It explains the label on every charger, why a regulator gets warm, why a resistor can burn, and how long your battery will last.",
    "sections": [
      {
        "h": "Power and energy",
        "b": [
          [
            "p",
            "<b>Power</b> is the rate of using energy: <b>P = V &times; I</b>. It is measured in <b>watts (W)</b>, where one watt is one joule per second. Voltage is joules per coulomb and current is coulombs per second, so multiplying them gives joules per second, which is exactly the definition."
          ],
          [
            "p",
            "<b>Energy</b> is power over time: <b>E = P &times; t</b>. Utilities sell energy in <b>kilowatt-hours (kWh)</b>: one kilowatt used for one hour, which is 3.6 million joules. <b>Worked example.</b> A 60 W incandescent bulb runs 5 hours a day for 30 days: 60 &times; 5 &times; 30 = 9,000 Wh = <b>9 kWh</b>. At an assumed 13 cents per kWh (check your own bill) that is $1.17. A 9 W LED bulb of equal brightness uses 9 &times; 5 &times; 30 = 1.35 kWh, costing about <b>18 cents</b>. The saving is a factor of nearly seven."
          ],
          [
            "slider",
            {
              "label": "Current drawn from a 5 V supply",
              "min": 1,
              "max": 3000,
              "step": 1,
              "val": 500,
              "unit": " mA",
              "f": "function(x){var p = 5 * x / 1000; return 'P = 5 V x ' + (x / 1000).toFixed(3) + ' A = ' + p.toFixed(2) + ' W. ' + (x > 500 ? 'Above the 500 mA a USB 2.0 port can supply.' : 'Within a USB 2.0 port limit of 500 mA.');}"
            }
          ],
          [
            "predict",
            {
              "q": "A phone charger delivers 5 V at 2 A. What is its output power?",
              "opts": [
                "2.5 W",
                "7 W",
                "10 W"
              ],
              "ans": 2,
              "why": "P = V x I = 5 x 2 = 10 W."
            }
          ],
          [
            "predict",
            {
              "q": "A 100 W device runs for 10 hours. How much energy is that?",
              "opts": [
                "1 kWh",
                "10 kWh",
                "1,000 kWh"
              ],
              "ans": 0,
              "why": "100 W x 10 h = 1,000 Wh = 1 kWh."
            }
          ]
        ]
      },
      {
        "h": "Three ways to write power, and the resistor that burned",
        "b": [
          [
            "p",
            "Substitute Ohm's law into P = V &times; I and you get two more forms: <b>P = I<sup>2</sup> &times; R</b> and <b>P = V<sup>2</sup> &divide; R</b>. Use whichever form uses the numbers you know. They are the same quantity."
          ],
          [
            "p",
            "Every resistor turns its power into heat, and every resistor has a power rating. Common through-hole resistors are rated <sup>1</sup>&frasl;<sub>8</sub>, <sup>1</sup>&frasl;<sub>4</sub>, <sup>1</sup>&frasl;<sub>2</sub> or 1 W. <b>Worked example (fine):</b> the 330 &Omega; LED resistor from last lesson has 3.0 V across it, so P = 3.0<sup>2</sup> &divide; 330 = <b>27 mW</b>, only 11% of a &frac14; W part. <b>Worked example (burned):</b> a 10 &Omega; resistor placed directly across 5 V dissipates 5<sup>2</sup> &divide; 10 = <b>2.5 W</b>, ten times a &frac14; W part's rating. It would become too hot to touch and could char the board. A good rule is to keep the dissipation at half the rating or less."
          ],
          [
            "predict",
            {
              "q": "A 100 &Omega; resistor has 5 V across it. How much power does it dissipate?",
              "opts": [
                "0.05 W",
                "0.25 W",
                "500 W"
              ],
              "ans": 1,
              "why": "P = V^2 / R = 25 / 100 = 0.25 W, which is exactly the rating of a 1/4 W resistor, so you would choose a larger one."
            }
          ],
          [
            "warn",
            "Common mistake: checking only the resistance value and ignoring the power rating. A resistor that works on the bench with a 3 V battery may burn on a 12 V supply, because power rises with the square of the voltage."
          ]
        ]
      },
      {
        "h": "Heat is wasted power: the regulator",
        "b": [
          [
            "p",
            "Many boards need a lower voltage than the supply provides. The simplest part is a <b>linear regulator</b>, which behaves like a variable resistor that burns off the difference. Whatever voltage it removes, multiplied by the current, becomes heat: <b>P<sub>heat</sub> = (V<sub>in</sub> &minus; V<sub>out</sub>) &times; I</b>."
          ],
          [
            "p",
            "<b>Worked example.</b> A 9 V battery feeds a 5 V regulator that supplies 200 mA. Output power = 5 &times; 0.2 = 1.0 W. Input power = 9 &times; 0.2 = 1.8 W. Heat = (9 &minus; 5) &times; 0.2 = <b>0.8 W</b>. Efficiency = 5 &divide; 9 = <b>56%</b>. A common regulator in a TO-220 package, with no heat sink, warms by roughly 50 to 65 &deg;C for each watt, so 0.8 W can raise it about 50 &deg;C above the room."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 150\" role=\"img\" aria-label=\"a linear regulator turns 44 percent of its input power into heat\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"146\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"24\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">A 9 V to 5 V linear regulator supplying 200 mA</text><rect x=\"60\" y=\"40\" width=\"520\" height=\"44\" rx=\"6\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"61\" y=\"41\" width=\"287.8\" height=\"42\" rx=\"5\" fill=\"#1F3A44\"/><rect x=\"348.8\" y=\"41\" width=\"230.2\" height=\"42\" rx=\"5\" fill=\"#4A2A24\"/><text x=\"204.88888888888889\" y=\"68\" font-size=\"12.5\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"middle\">1.0 W to the load (5 V x 0.2 A)</text><text x=\"463.8888888888889\" y=\"68\" font-size=\"12.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">0.8 W as heat</text><text x=\"320\" y=\"112\" font-size=\"12.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">Input power: 9 V &times; 0.2 A = 1.8 W.  Efficiency = 5 &divide; 9 = 56%.</text><text x=\"320\" y=\"134\" font-size=\"12.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">The 4 V the regulator removes, times the same 0.2 A, becomes heat.</text></svg>"
          ],
          [
            "p",
            "A <b>switching (buck) regulator</b> is far better: it chops the input rapidly and stores energy in an inductor, with typical efficiencies of 85 to 95%. At 90% efficiency the same job needs 1.0 &divide; 0.9 = 1.11 W in, so only 0.11 W is heat, and the 9 V battery supplies 123 mA instead of 200 mA. Battery life improves by more than half. The price is more parts, more cost and some electrical noise."
          ],
          [
            "predict",
            {
              "q": "A linear regulator drops 12 V to 5 V and supplies 300 mA. How much power becomes heat?",
              "opts": [
                "1.5 W",
                "2.1 W",
                "3.6 W"
              ],
              "ans": 1,
              "why": "Heat = (12 - 5) x 0.3 = 2.1 W. That is a lot for a small part and needs a heat sink."
            }
          ]
        ]
      },
      {
        "h": "Reading labels and sizing a supply",
        "b": [
          [
            "p",
            "A charger or adapter label lists an input and an output. A typical one reads: <b>Input 100&ndash;240 V~ 50/60 Hz 0.5 A, Output 5 V &#8941; 2 A</b>. The output is a DC (&#8941; marks DC) supply of 5 V that can deliver up to 2 A, so up to 10 W. The input accepts any mains voltage worldwide."
          ],
          [
            "p",
            "The two output numbers play different roles, and mixing them up causes real damage. <b>Voltage must match</b> what the device needs. <b>Current is only a limit</b>: a 2 A supply can run a device that needs 0.5 A, because the device takes only what it draws. A 5 V supply with a higher current rating is perfectly safe, while a 12 V supply on a 5 V device is not."
          ],
          [
            "table",
            [
              "USB source",
              "Voltage",
              "Current",
              "Power"
            ],
            [
              [
                "USB 2.0 port",
                "5 V",
                "up to 0.5 A",
                "2.5 W"
              ],
              [
                "USB 3.x port",
                "5 V",
                "up to 0.9 A",
                "4.5 W"
              ],
              [
                "Basic wall charger (BC 1.2)",
                "5 V",
                "up to 1.5 A",
                "7.5 W"
              ],
              [
                "USB Power Delivery",
                "up to 20 V",
                "up to 5 A",
                "up to 100 W"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: a power budget.</b> A sensor node at 5 V draws: microcontroller 30 mA, sensor 5 mA, status LED 10 mA, display 20 mA, and a small motor 300 mA when running. Total = 30 + 5 + 10 + 20 + 300 = <b>365 mA</b>, which is 1.83 W. Engineers add a 25% margin so the supply is never at its limit: 365 &times; 1.25 = 456 mA. A 500 mA supply would be at the edge of a USB 2.0 port, so a wall adapter rated 1 A is the better choice."
          ],
          [
            "predict",
            {
              "q": "A device needs 5 V and draws 0.4 A. Which supply is safe and sensible?",
              "opts": [
                "A 5 V, 2 A adapter",
                "A 9 V, 1 A adapter",
                "A 5 V, 0.2 A adapter"
              ],
              "ans": 0,
              "why": "The voltage must match (5 V), and the current rating must be at least what the device draws. 2 A is more than enough, and the device only takes the 0.4 A it needs."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A laptop adapter is labelled 19 V and 3.42 A. Calculate its maximum output power."
          ],
          [
            "hint",
            "2. An LED resistor has 3.0 V across it and carries 10 mA. Calculate its power, then choose the smallest standard rating that keeps it at or below half."
          ],
          [
            "hint",
            "3. A 12 V supply feeds a 5 V linear regulator for a 150 mA load. Calculate the heat, the efficiency, and explain what a designer would do about it."
          ],
          [
            "hint",
            "4. List five loads for a battery-powered device of your choice with a current for each, add them, include a 25% margin and name a supply."
          ]
        ]
      }
    ],
    "id": "2.4",
    "lessonFile": "2-4.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.4"
    ]
  };

  D["2.5"] = {
    "title": "Series and Parallel Circuits",
    "deck": "Parts can be wired in one path or in branches. The choice decides how voltage, current and resistance combine, and what happens when one part fails.",
    "sections": [
      {
        "h": "Series: one path",
        "b": [
          [
            "p",
            "Parts are in <b>series</b> when they are chained so the same current must pass through each, one after another. Three rules follow. The current is the same everywhere. The voltages across the parts add up to the supply voltage (<b>Kirchhoff's voltage law</b>: the drops around a loop sum to the source). And the resistances add: <b>R<sub>total</sub> = R<sub>1</sub> + R<sub>2</sub> + &hellip;</b>"
          ],
          [
            "p",
            "<b>Worked example.</b> A 100 &Omega; and a 220 &Omega; resistor in series across 5 V. R<sub>total</sub> = 320 &Omega;. The current is I = 5 &divide; 320 = <b>15.6 mA</b>, the same through both. The voltage across the 100 &Omega; is 15.6 mA &times; 100 &Omega; = <b>1.56 V</b>, and across the 220 &Omega; it is 15.6 mA &times; 220 &Omega; = <b>3.44 V</b>. Check: 1.56 + 3.44 = 5.00 V. The larger resistor takes the larger share of the voltage."
          ],
          [
            "predict",
            {
              "q": "Three 1 k&Omega; resistors are in series. What is the total resistance?",
              "opts": [
                "333 &Omega;",
                "1 k&Omega;",
                "3 k&Omega;"
              ],
              "ans": 2,
              "why": "Series resistances add: 1 + 1 + 1 = 3 kilohms."
            }
          ]
        ]
      },
      {
        "h": "Parallel: branches",
        "b": [
          [
            "p",
            "Parts are in <b>parallel</b> when each is connected across the same two points. Now the <b>voltage is the same</b> across every branch, and the <b>currents add</b> at the junction (Kirchhoff's current law again). The resistances combine as reciprocals: <b>1 &divide; R<sub>total</sub> = 1 &divide; R<sub>1</sub> + 1 &divide; R<sub>2</sub> + &hellip;</b>. For exactly two resistors this is easier as <b>R<sub>total</sub> = (R<sub>1</sub> &times; R<sub>2</sub>) &divide; (R<sub>1</sub> + R<sub>2</sub>)</b>."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 205\" role=\"img\" aria-label=\"two resistors in series and in parallel, with the total resistance of each\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"201\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"110\" y=\"20\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">SERIES</text><text x=\"410\" y=\"20\" font-size=\"14\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">PARALLEL</text><polyline points=\"20,70 40,70\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"40,70 48.0,70 52.0,61 60.0,79 68.0,61 76.0,79 84.0,61 92.0,79 96.0,70 104,70\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"104,70 126,70\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"126,70 134.0,70 138.0,61 146.0,79 154.0,61 162.0,79 170.0,61 178.0,79 182.0,70 190,70\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"190,70 210,70\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"72\" y=\"100\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">100 &Omega;</text><text x=\"158\" y=\"100\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">220 &Omega;</text><circle cx=\"20\" cy=\"70\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"210\" cy=\"70\" r=\"3.5\" fill=\"#7DD3DC\"/><text x=\"115\" y=\"130\" font-size=\"12.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">R = 100 + 220 = 320 &Omega;</text><text x=\"115\" y=\"150\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">same current through both</text><text x=\"115\" y=\"168\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">voltages add up to the supply</text><polyline points=\"320,82 350,82\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"350,57 350,107\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"350,57 362,57\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"362,57 370.0,57 374.0,48 382.0,66 390.0,48 398.0,66 406.0,48 414.0,66 418.0,57 426,57\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"426,57 470,57\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"350,107 362,107\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"362,107 370.0,107 374.0,98 382.0,116 390.0,98 398.0,116 406.0,98 414.0,116 418.0,107 426,107\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"426,107 470,107\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"470,57 470,107\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"470,82 500,82\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"350\" cy=\"82\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"470\" cy=\"82\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"320\" cy=\"82\" r=\"3.5\" fill=\"#7DD3DC\"/><circle cx=\"500\" cy=\"82\" r=\"3.5\" fill=\"#7DD3DC\"/><text x=\"394\" y=\"44\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">100 &Omega;</text><text x=\"394\" y=\"132\" font-size=\"12\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"middle\">220 &Omega;</text><text x=\"410\" y=\"156\" font-size=\"12.5\" font-weight=\"600\" fill=\"#EAEFF6\" text-anchor=\"middle\">R = 100 &times; 220 &divide; 320 = 68.75 &Omega;</text><text x=\"410\" y=\"174\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">same voltage across both</text><text x=\"410\" y=\"192\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">currents add; total R is smaller than either</text></svg>"
          ],
          [
            "p",
            "<b>Worked example.</b> The same 100 &Omega; and 220 &Omega; in parallel across 5 V. R<sub>total</sub> = (100 &times; 220) &divide; 320 = <b>68.75 &Omega;</b>. Each branch gets the full 5 V: the 100 &Omega; carries 50 mA and the 220 &Omega; carries 22.7 mA. Total = 72.7 mA, which equals 5 &divide; 68.75. Notice that the parallel total (68.75 &Omega;) is <b>smaller than the smallest branch</b>. Adding a path can only make it easier for current to flow."
          ],
          [
            "predict",
            {
              "q": "Two 1 k&Omega; resistors are connected in parallel. What is the total resistance?",
              "opts": [
                "500 &Omega;",
                "1 k&Omega;",
                "2 k&Omega;"
              ],
              "ans": 0,
              "why": "(1000 x 1000) / (1000 + 1000) = 500 ohms. Equal resistors in parallel divide the value by the number of them."
            }
          ],
          [
            "predict",
            {
              "q": "Which statement is always true of resistors in parallel?",
              "opts": [
                "The total is larger than the largest one",
                "The total is smaller than the smallest one",
                "The total equals the average"
              ],
              "ans": 1,
              "why": "Every new branch adds another path for current, so the total resistance falls below even the smallest branch."
            }
          ]
        ]
      },
      {
        "h": "Where you meet each one",
        "b": [
          [
            "table",
            [
              "",
              "Series",
              "Parallel"
            ],
            [
              [
                "Current",
                "Same through every part",
                "Splits between branches and adds up"
              ],
              [
                "Voltage",
                "Splits between parts and adds up",
                "Same across every branch"
              ],
              [
                "Resistance",
                "Adds up",
                "Total is smaller than any branch"
              ],
              [
                "If one part opens (fails)",
                "The whole path stops",
                "The other branches keep working"
              ],
              [
                "Batteries",
                "Voltages add (4 &times; 1.5 V = 6 V)",
                "Voltage stays; capacity adds"
              ],
              [
                "Everyday example",
                "A switch in series with a lamp; old holiday lights",
                "Household outlets, each at 120 V"
              ]
            ]
          ],
          [
            "p",
            "<b>LEDs show both clearly.</b> In series the forward voltages add: three red LEDs at 2.0 V each need 6.0 V, so on 5 V they will not light at all. On a 9 V supply at 15 mA, one resistor does the job: R = (9 &minus; 6.0) &divide; 0.015 = <b>200 &Omega;</b>. But if one LED burns out open, all three go dark. In parallel each LED needs its <b>own</b> resistor. If two LEDs share one resistor, a small difference in their forward voltages makes one take most of the current (<b>current hogging</b>), and it can fail first, so every branch gets its own resistor."
          ],
          [
            "predict",
            {
              "q": "Four LEDs with a 2.0 V forward voltage are wired in series. What is the least supply voltage that can light them?",
              "opts": [
                "2 V",
                "5 V",
                "More than 8 V"
              ],
              "ans": 2,
              "why": "Forward voltages add in series: 4 x 2.0 = 8 V, so the supply must exceed 8 V."
            }
          ]
        ]
      },
      {
        "h": "The voltage divider",
        "b": [
          [
            "p",
            "Two resistors in series across a supply split the voltage, and the point between them gives a lower voltage. This <b>voltage divider</b> is one of the most useful circuits in electronics. The current is I = V<sub>in</sub> &divide; (R<sub>1</sub> + R<sub>2</sub>), and the voltage across R<sub>2</sub> is I &times; R<sub>2</sub>, so:"
          ],
          [
            "p",
            "<b>V<sub>out</sub> = V<sub>in</sub> &times; R<sub>2</sub> &divide; (R<sub>1</sub> + R<sub>2</sub>)</b>"
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 245\" role=\"img\" aria-label=\"a voltage divider of 10 kilohms and 4.7 kilohms on 5 volts gives 1.6 volts\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"241\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"120\" y=\"20\" font-size=\"14\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">5 V</text><polyline points=\"120,26 120,40\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"120,40 120,48.0 111,52.0 129,60.0 111,68.0 129,76.0 111,84.0 129,92.0 120,96.0 120,104\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"160\" y=\"78\" font-size=\"12.5\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"start\">R1 = 10 k&Omega;</text><polyline points=\"120,104 120,122\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"113\" r=\"3.5\" fill=\"#7DD3DC\"/><polyline points=\"120,113 230,113\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"238\" y=\"117\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"start\">Vout</text><polyline points=\"120,122 120,130.0 111,134.0 129,142.0 111,150.0 129,158.0 111,166.0 129,174.0 120,178.0 120,186\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"160\" y=\"160\" font-size=\"12.5\" font-weight=\"600\" fill=\"#FDD877\" text-anchor=\"start\">R2 = 4.7 k&Omega;</text><polyline points=\"120,186 120,200\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"100,200 140,200\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"108,207 132,207\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polyline points=\"115,214 125,214\" fill=\"none\" stroke=\"#7DD3DC\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"120\" y=\"232\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">ground (0 V)</text><text x=\"330\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"start\">Vout = Vin &times; R2 &divide; (R1 + R2)</text><text x=\"330\" y=\"96\" font-size=\"12.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">= 5 &times; 4.7 &divide; (10 + 4.7)</text><text x=\"330\" y=\"118\" font-size=\"15\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"start\">= 1.60 V</text><text x=\"330\" y=\"150\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">The current is 5 &divide; 14.7 k = 0.34 mA,</text><text x=\"330\" y=\"168\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">and R2 turns it into 1.6 V.</text></svg>"
          ],
          [
            "slider",
            {
              "label": "R1 above a fixed 10 k&Omega; R2, on 5 V",
              "min": 100,
              "max": 100000,
              "step": 100,
              "val": 10000,
              "unit": " Ω",
              "f": "function(x){var v = 5 * 10000 / (x + 10000); return 'Vout = 5 x 10,000 / (' + x.toLocaleString() + ' + 10,000) = ' + v.toFixed(2) + ' V';}"
            }
          ],
          [
            "p",
            "<b>Level shifting.</b> A 5 V signal must be reduced to 3.3 V before it goes into a Pico pin. Choose R1 = 1 k&Omega; and R2 = 2 k&Omega;: V<sub>out</sub> = 5 &times; 2 &divide; 3 = <b>3.33 V</b>. That divider is the simple fix mentioned in lesson 2.1."
          ],
          [
            "p",
            "<b>The loading catch.</b> A divider's output only holds if what it feeds draws very little current. Suppose a 10 k&Omega; / 10 k&Omega; divider (2.5 V unloaded) feeds a 10 k&Omega; load. The load is in parallel with R2, so the lower half becomes 10k &parallel; 10k = 5 k&Omega;, and V<sub>out</sub> = 5 &times; 5 &divide; (10 + 5) = <b>1.67 V</b>, not 2.5 V. As a rule, the load should be at least ten times larger than R2."
          ],
          [
            "predict",
            {
              "q": "A divider uses R1 = 10 k&Omega; and R2 = 10 k&Omega; on 5 V. What is V<sub>out</sub> with nothing connected?",
              "opts": [
                "1.25 V",
                "2.5 V",
                "5 V"
              ],
              "ans": 1,
              "why": "Equal resistors split the voltage in half: 5 x 10 / 20 = 2.5 V."
            }
          ],
          [
            "predict",
            {
              "q": "Why does connecting a low-resistance load to a divider lower its output?",
              "opts": [
                "The load is in parallel with R2, reducing the lower half's resistance",
                "The battery runs out faster",
                "The load adds voltage"
              ],
              "ans": 0,
              "why": "The load in parallel with R2 gives a smaller combined resistance, so R2's share of the voltage falls."
            }
          ]
        ]
      },
      {
        "h": "Sensors read through a divider",
        "b": [
          [
            "p",
            "A microcontroller reads voltages, not resistances, so a resistive sensor is placed in a divider. <b>Worked example:</b> a 10 k&Omega; thermistor (as R2, to ground) in series with a fixed 10 k&Omega; resistor (R1) on 5 V. At 25 &deg;C the thermistor is 10 k&Omega; and V<sub>out</sub> = 2.5 V. When it warms and falls to 5 k&Omega;, V<sub>out</sub> = 5 &times; 5 &divide; 15 = <b>1.67 V</b>. When it cools to 20 k&Omega;, V<sub>out</sub> = 5 &times; 20 &divide; 30 = <b>3.33 V</b>. A 10-bit Uno ADC would read 1.67 &divide; 5 &times; 1,024 = 341 in the first case."
          ],
          [
            "p",
            "The calculation runs backwards too. The program has the reading, and wants the resistance: <b>R<sub>sensor</sub> = R<sub>fixed</sub> &times; V &divide; (V<sub>in</sub> &minus; V)</b>. With V = 1.67 V: 10,000 &times; 1.67 &divide; 3.33 = <b>5 k&Omega;</b>. The final step, from resistance to temperature, uses the sensor's datasheet curve, which you will use in Unit 3."
          ],
          [
            "predict",
            {
              "q": "A thermistor (R2) and a fixed 10 k&Omega; resistor (R1) form a divider on 5 V. An Uno reads 512. What is the thermistor's resistance?",
              "opts": [
                "5 k&Omega;",
                "10 k&Omega;",
                "20 k&Omega;"
              ],
              "ans": 1,
              "why": "512 of 1,024 is half the supply, 2.5 V. A divider gives half only when the two resistors are equal, so the thermistor is 10 k&Omega;."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the series and parallel resistance of 330 &Omega; and 470 &Omega;, and the current from 5 V in each case."
          ],
          [
            "hint",
            "2. Design a divider that turns a 9 V supply into about 3 V using resistors from the E12 list. Show the calculation and the actual output."
          ],
          [
            "hint",
            "3. A string of 10 identical bulbs is wired in series and one burns out. Explain what you see, then explain why a house is wired in parallel instead."
          ],
          [
            "hint",
            "4. The divider in your design from question 2 feeds a load of 3 k&Omega;. What does the output become? Is the design still good?"
          ]
        ]
      }
    ],
    "id": "2.5",
    "lessonFile": "2-5.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.5"
    ]
  };

  D["2.6"] = {
    "title": "Batteries and Runtime",
    "deck": "Capacity is how much charge a battery holds, and runtime is how long it lasts under your load. Real batteries lose voltage, capacity and sometimes safety, so a good estimate allows for all three.",
    "sections": [
      {
        "h": "Capacity: charge and energy",
        "b": [
          [
            "p",
            "A battery's <b>capacity</b> is the charge it can deliver, usually in <b>milliamp-hours (mAh)</b> or amp-hours (Ah). A 2,500 mAh cell can supply 2,500 mA for one hour, or 250 mA for ten hours, or 25 mA for a hundred hours, in the ideal case. Capacity in mAh is <i>charge</i> (current &times; time), so it is not energy: a 3.7 V cell and a 1.5 V cell with the same mAh do not store the same energy."
          ],
          [
            "p",
            "<b>Energy = voltage &times; capacity</b>, in <b>watt-hours (Wh)</b>. <b>Worked example.</b> A 3.7 V, 2,500 mAh lithium-ion cell stores 3.7 &times; 2.5 = <b>9.25 Wh</b>. An alkaline AA stores about 1.5 &times; 2.5 = 3.75 Wh. Wh is the fair way to compare batteries with different voltages."
          ],
          [
            "table",
            [
              "Battery",
              "Nominal voltage",
              "Typical capacity",
              "Rechargeable?",
              "Notes"
            ],
            [
              [
                "Alkaline AA",
                "1.5 V",
                "about 2,500 mAh at low drain",
                "No",
                "Delivers much less under heavy loads"
              ],
              [
                "NiMH AA",
                "1.2 V",
                "about 2,000 mAh",
                "Yes",
                "Loses a quarter or more of its charge in a month if left standing (standard types)"
              ],
              [
                "Lithium-ion 18650",
                "3.6 to 3.7 V",
                "2,000 to 3,500 mAh",
                "Yes",
                "High energy; needs a protection circuit and a proper charger"
              ],
              [
                "LiPo pouch cell",
                "3.7 V",
                "from 100 mAh to many Ah",
                "Yes",
                "Light and thin; can swell if damaged or abused"
              ],
              [
                "Coin cell CR2032",
                "3 V",
                "about 225 mAh",
                "No",
                "Very low current only; good for years at microamps"
              ],
              [
                "9 V alkaline",
                "9 V",
                "about 500 mAh",
                "No",
                "Six small cells in series; poor for heavy loads"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "A 3.7 V, 2,000 mAh cell stores how much energy?",
              "opts": [
                "2.0 Wh",
                "7.4 Wh",
                "74 Wh"
              ],
              "ans": 1,
              "why": "Energy = 3.7 V x 2.0 Ah = 7.4 Wh."
            }
          ]
        ]
      },
      {
        "h": "The voltage sags: internal resistance",
        "b": [
          [
            "p",
            "A real battery behaves like a perfect source in series with a small <b>internal resistance</b> r. The voltage at the terminals is V<sub>terminal</sub> = V<sub>open</sub> &minus; I &times; r. <b>Worked example.</b> A fresh alkaline AA is 1.5 V with about 0.3 &Omega; of internal resistance. Supplying 1 A, its terminals show 1.5 &minus; (1 &times; 0.3) = <b>1.2 V</b>, and 1 &times; 1 &times; 0.3 = 0.3 W is lost as heat inside the cell. As the cell empties, r rises, so a weak battery sags more under the same load, which is why a battery can read fine with nothing attached and still fail to run a device."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 235\" role=\"img\" aria-label=\"alkaline voltage falls gradually while lithium-ion stays flat then drops quickly\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"231\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"70,27 70,185 560,185\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"151.7\" x2=\"70\" y2=\"151.7\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"155.7\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">1</text><line x1=\"70\" y1=\"151.7\" x2=\"550\" y2=\"151.7\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><line x1=\"66\" y1=\"118.3\" x2=\"70\" y2=\"118.3\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"122.3\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">2</text><line x1=\"70\" y1=\"118.3\" x2=\"550\" y2=\"118.3\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><line x1=\"66\" y1=\"85.0\" x2=\"70\" y2=\"85.0\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"89.0\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">3</text><line x1=\"70\" y1=\"85.0\" x2=\"550\" y2=\"85.0\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><line x1=\"66\" y1=\"51.7\" x2=\"70\" y2=\"51.7\" stroke=\"#8B9AAE\" stroke-width=\"1.5\"/><text x=\"62\" y=\"55.7\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">4</text><line x1=\"70\" y1=\"51.7\" x2=\"550\" y2=\"51.7\" stroke=\"#3A4658\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"70.0\" y=\"203\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">0%</text><text x=\"190.0\" y=\"203\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">25%</text><text x=\"310.0\" y=\"203\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">50%</text><text x=\"430.0\" y=\"203\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">75%</text><text x=\"550.0\" y=\"203\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">100%</text><text x=\"310.0\" y=\"223\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">how much of the capacity has been used</text><text x=\"14\" y=\"40\" font-size=\"12\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"start\">volts</text><polyline points=\"70.0,133.3 118.0,137.7 214.0,141.0 358.0,145.0 478.0,150.0 550.0,158.3\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"367.6\" y=\"175.0\" font-size=\"12\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"start\">alkaline AA: sags steadily</text><polyline points=\"70.0,46.7 94.0,51.7 142.0,55.7 310.0,61.7 454.0,66.7 511.6,71.7 550.0,85.0\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"214.0\" y=\"49.7\" font-size=\"12\" font-weight=\"700\" fill=\"#5FD8DF\" text-anchor=\"start\">lithium-ion: flat, then a sharp drop</text><text x=\"550\" y=\"22\" font-size=\"11\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">shapes are typical, not exact</text></svg>"
          ],
          [
            "p",
            "The two shapes explain real behavior. An alkaline cell's voltage falls steadily, so a device can display a decreasing battery level easily. A lithium-ion cell stays almost level near 3.7 V and then falls off a cliff, so a battery gauge must estimate remaining charge from current counting and not just from the voltage. Lithium-ion cells have hard limits: charge no higher than 4.2 V per cell, and do not discharge below about 3.0 V (protection circuits cut off at roughly 2.5 to 3.0 V), because going outside those limits damages the cell."
          ],
          [
            "predict",
            {
              "q": "A cell with 0.5 &Omega; internal resistance and 3.7 V open voltage supplies 400 mA. What is the terminal voltage?",
              "opts": [
                "3.5 V",
                "3.7 V",
                "3.9 V"
              ],
              "ans": 0,
              "why": "Drop = 0.4 A x 0.5 ohm = 0.2 V, so the terminal voltage is 3.7 - 0.2 = 3.5 V."
            }
          ]
        ]
      },
      {
        "h": "Estimating runtime",
        "b": [
          [
            "p",
            "The ideal formula is <b>runtime (hours) = capacity (mAh) &divide; average current (mA)</b>. Real life subtracts from it, so a careful estimate multiplies the capacity by a <b>usable fraction</b>, about 0.7 to 0.8, to allow for the voltage sag, the cutoff voltage and ageing."
          ],
          [
            "p",
            "<b>Worked example.</b> A 2,500 mAh lithium-ion cell powers a device that draws 120 mA. The ideal runtime is 2,500 &divide; 120 = 20.8 hours. With 80% usable, the estimate is 2,000 &divide; 120 = <b>16.7 hours</b>."
          ],
          [
            "p",
            "Temperature matters. A cold battery has higher internal resistance and delivers less: a lithium-ion cell near freezing can lose a quarter or more of its capacity, and much more far below freezing, which is why phones shut down in a winter cold snap. Stored batteries also discharge themselves slowly: lithium-ion loses a few percent a month, standard NiMH much more."
          ],
          [
            "p",
            "Most embedded devices are not on all the time. As in lesson 1.3, the <b>average current</b> depends on the duty cycle. Take a 2,000 mAh battery (80% usable) and a device that draws 100 mA when awake and 0.1 mA asleep. Move the slider and watch what sleeping does."
          ],
          [
            "slider",
            {
              "label": "Percent of the time the device is awake",
              "min": 0.1,
              "max": 100,
              "step": 0.1,
              "val": 1,
              "unit": " %",
              "f": "function(x){var f = x / 100, avg = f * 100 + (1 - f) * 0.1, h = 2000 * 0.8 / avg; return 'Average current ' + avg.toFixed(2) + ' mA, so about ' + h.toFixed(0) + ' hours, which is ' + (h / 24).toFixed(1) + ' days.';}"
            }
          ],
          [
            "p",
            "At 1% awake the battery lasts about 1,456 hours, or <b>61 days</b>. At 100% awake it lasts 16 hours. Sleeping 99% of the time extends the life by a factor of 90."
          ],
          [
            "predict",
            {
              "q": "A 1,000 mAh battery (80% usable) powers a device that averages 50 mA. How long does it last?",
              "opts": [
                "8 hours",
                "16 hours",
                "20 hours"
              ],
              "ans": 1,
              "why": "Usable capacity = 800 mAh. 800 / 50 = 16 hours."
            }
          ],
          [
            "predict",
            {
              "q": "Why does a phone sometimes shut off in very cold weather even though the battery meter shows charge?",
              "opts": [
                "Cold raises internal resistance and lowers available capacity, so the voltage sags below the cutoff",
                "The phone forgets how much charge it has",
                "Batteries cannot work below 20 degrees C"
              ],
              "ans": 0,
              "why": "In the cold the cell's internal resistance rises and its capacity falls, so under load the terminal voltage can drop below the shutdown threshold."
            }
          ]
        ]
      },
      {
        "h": "Packs: series and parallel",
        "b": [
          [
            "p",
            "Cells are combined in the same two ways as resistors. <b>In series</b> the voltages add and the capacity stays the same. <b>In parallel</b> the voltage stays the same and the capacities add. A pack described as <b>2S2P</b> has two cells in series in each of two parallel strings."
          ],
          [
            "p",
            "<b>Worked example.</b> Four 3.7 V, 2,500 mAh cells in 2S2P give 2 &times; 3.7 = <b>7.4 V</b> and 2 &times; 2,500 = <b>5,000 mAh</b>, so the energy is 7.4 &times; 5.0 = <b>37 Wh</b>. Airlines limit the lithium batteries you can carry in a cabin to 100 Wh each without special approval, so this pack is allowed, and a 20 Wh phone battery is far below the limit."
          ],
          [
            "predict",
            {
              "q": "Two 3.7 V, 3,000 mAh cells are wired in parallel. What is the pack?",
              "opts": [
                "7.4 V, 3,000 mAh",
                "3.7 V, 6,000 mAh",
                "7.4 V, 6,000 mAh"
              ],
              "ans": 1,
              "why": "In parallel the voltage stays the same (3.7 V) and the capacities add (6,000 mAh)."
            }
          ]
        ]
      },
      {
        "h": "Charging, and why battery safety matters",
        "b": [
          [
            "p",
            "A lithium-ion cell is charged in two stages, called <b>constant current, constant voltage (CC-CV)</b>. The charger first pushes a fixed current until the cell reaches 4.2 V, then holds 4.2 V while the current tapers off, and stops when the current is small. A charger designed for another chemistry, or no charger at all, can overheat the cell. A good battery pack also has a protection circuit that cuts the cell off from overcharge, deep discharge, excess current, short circuits and high temperature."
          ],
          [
            "p",
            "Never charge a non-rechargeable cell such as an alkaline. Stop using any cell that swells, gets hot, or smells of chemicals, because a damaged lithium-ion cell can ignite and burn very hot. Store lithium cells partly charged and away from heat. Lesson 2.7 examines what happens when this goes wrong in real products."
          ],
          [
            "predict",
            {
              "q": "What is the highest voltage a standard lithium-ion cell should be charged to?",
              "opts": [
                "3.7 V",
                "4.2 V",
                "5.0 V"
              ],
              "ans": 1,
              "why": "Charging beyond about 4.2 V per cell damages it and creates a fire risk."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate the energy in Wh of a 9 V battery with a 500 mAh capacity and compare it with a 3.7 V, 2,000 mAh cell."
          ],
          [
            "hint",
            "2. A sensor node averages 2 mA. How long does a 2,000 mAh pack last at 75% usable capacity? Convert your answer to days."
          ],
          [
            "hint",
            "3. Design a pack from 3.7 V, 2,500 mAh cells that supplies about 11 V and at least 5,000 mAh. State the configuration, the energy in Wh, and whether it is allowed in an airline cabin."
          ],
          [
            "hint",
            "4. Explain why a device that checks a lithium-ion battery's voltage alone will give a poor battery percentage."
          ]
        ]
      }
    ],
    "id": "2.6",
    "lessonFile": "2-6.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.6"
    ]
  };

  D["2.7"] = {
    "title": "Electrical Safety",
    "deck": "Electricity injures people and starts fires. Fuses, grounding and interlocks exist because someone was hurt first. This lesson teaches the numbers behind them and the routine that keeps your own bench safe.",
    "sections": [
      {
        "h": "What current does to a body",
        "b": [
          [
            "p",
            "Lesson 2.2 said that current, not voltage, is what injures. The figures below are approximate values for alternating current at power-line frequency passing through an adult's body, taken from the kind of data used in international safety standards (IEC 60479). The real effect depends on the path through the body, how long it lasts, the frequency and the person, so treat the thresholds as guidance and not as a promise of safety."
          ],
          [
            "table",
            [
              "Current through the body",
              "Typical effect"
            ],
            [
              [
                "Under 1 mA",
                "Barely felt; about the threshold of perception"
              ],
              [
                "1 to 10 mA",
                "A tingle, then pain; muscles still obey you"
              ],
              [
                "About 10 to 20 mA",
                "The <b>let-go threshold</b>: muscles can clamp onto the conductor so you cannot release it"
              ],
              [
                "30 to 100 mA through the chest",
                "Can cause ventricular fibrillation, a chaotic heartbeat that can be fatal"
              ],
              [
                "Above 100 mA",
                "Severe burns and cardiac arrest are likely"
              ]
            ]
          ],
          [
            "p",
            "How much current flows depends on the voltage and on the body's resistance, through Ohm's law. Dry skin has a resistance of 100 k&Omega; or more. Wet skin or a cut can fall to about 1 k&Omega;. <b>Worked examples.</b> 9 V across dry skin: 9 &divide; 100,000 = <b>0.09 mA</b>, which cannot be felt. 9 V across wet skin: 9 &divide; 1,000 = <b>9 mA</b>, which is noticeable. 120 V across dry skin: 120 &divide; 100,000 = <b>1.2 mA</b>, a hard shock. 120 V across wet skin: 120 &divide; 1,000 = <b>120 mA</b>, which is in the dangerous range."
          ],
          [
            "p",
            "This is why standards treat voltages below about 50 V AC or 120 V DC as <b>extra-low voltage</b>: even a worst-case wet contact keeps the current small. It is not that low voltage is magically safe, it is that Ohm's law leaves too little current. The embedded lab is safe for that reason, and it is also why you never open a mains-powered device or a charger case, and why the same circuit can be unsafe when you are wet or the supply is higher."
          ],
          [
            "predict",
            {
              "q": "A person touches a 120 V source with wet hands (about 1 k&Omega;). About what current flows through them?",
              "opts": [
                "1.2 mA",
                "12 mA",
                "120 mA"
              ],
              "ans": 2,
              "why": "I = V / R = 120 / 1,000 = 0.12 A = 120 mA, well into the dangerous range."
            }
          ],
          [
            "predict",
            {
              "q": "Why is touching both terminals of a 9 V battery with dry fingers harmless?",
              "opts": [
                "9 V is below the voltage the body can feel",
                "The skin's resistance is so high that only about 0.09 mA flows",
                "Batteries cannot produce current"
              ],
              "ans": 1,
              "why": "With 100 kilohms of dry skin resistance, I = 9 / 100,000 = 0.09 mA, far below the threshold of perception."
            }
          ]
        ]
      },
      {
        "h": "Heat, fire and stored energy",
        "b": [
          [
            "p",
            "A wire carrying current becomes warm, because P = I<sup>2</sup>R is dissipated in its resistance. Double the current and the heat is four times larger. Wires, connectors and traces are rated for a maximum current, and exceeding it overheats the insulation and can start a fire. This is the main hazard in a low-voltage device: a short circuit or an overloaded wire, not a shock."
          ],
          [
            "p",
            "Parts can also store energy after the power is removed. A capacitor holds energy E = &frac12; &times; C &times; V<sup>2</sup>. <b>Worked examples.</b> A 1,000 &micro;F capacitor at 12 V holds 0.5 &times; 0.001 &times; 144 = <b>0.07 J</b>, which is harmless. A 100 &micro;F capacitor charged to 300 V, like the flash circuit in a camera, holds 0.5 &times; 0.0001 &times; 90,000 = <b>4.5 J</b>, which can hurt even after the camera is unplugged. Because the energy grows with the square of the voltage, high-voltage capacitors are dangerous in a way that small ones are not."
          ],
          [
            "predict",
            {
              "q": "If the current through a wire doubles, what happens to the heat produced in it?",
              "opts": [
                "It doubles",
                "It quadruples",
                "It stays the same"
              ],
              "ans": 1,
              "why": "Heat power = I^2 x R. Doubling I multiplies the power by 2^2 = 4."
            }
          ]
        ]
      },
      {
        "h": "Protection devices",
        "b": [
          [
            "table",
            [
              "Device",
              "What it does",
              "Key facts"
            ],
            [
              [
                "Fuse",
                "A thin conductor that melts when the current is too high, opening the circuit",
                "Rated in amps and volts. Never replace it with a larger value, or with foil or wire. A <b>slow-blow</b> type tolerates a short surge, such as a motor starting"
              ],
              [
                "Circuit breaker",
                "A resettable switch that trips on too much current",
                "Protects the <b>wiring</b>: 14 AWG wire goes on a 15 A breaker and 12 AWG on a 20 A breaker in US homes"
              ],
              [
                "GFCI (ground-fault circuit interrupter)",
                "Compares the current out with the current back and trips if some is leaking, possibly through a person",
                "Trips at a leakage of about 5 mA, far below the level that causes fibrillation; used near water"
              ],
              [
                "Resettable fuse (PTC)",
                "Its resistance rises sharply when it overheats, limiting current, and recovers when cool",
                "Common on USB ports and battery packs"
              ],
              [
                "Reverse-polarity diode",
                "Blocks current if a supply is connected backwards",
                "Costs about 0.7 V of drop, so some designs use a transistor instead"
              ],
              [
                "Grounding",
                "The third prong joins a metal case to earth, so a fault current flows through the ground wire and trips the breaker instead of passing through you",
                "Double-insulated tools skip it by design, marked with a square inside a square"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: choosing a fuse.</b> A device draws 1.2 A in normal use. Choose a fuse with margin, so that normal current never heats it, but not so large that a fault is tolerated. A typical guide is about 1.25 times the normal current: 1.2 &times; 1.25 = 1.5 A, so a <b>1.5 A fuse</b>. A 10 A fuse would let a dangerous overload pass; a 1 A fuse would blow in normal use."
          ],
          [
            "p",
            "<b>A breaker protects the wire, not the appliance.</b> If a lamp cord is damaged, a 15 A household breaker will not trip until the current reaches 15 A, which is far more than the cord can carry safely. That is why many appliances and power strips contain their own fuses, sized for the device."
          ],
          [
            "predict",
            {
              "q": "A circuit draws 0.8 A normally. Which fuse is the sensible choice?",
              "opts": [
                "0.5 A",
                "1 A",
                "10 A"
              ],
              "ans": 1,
              "why": "0.8 x 1.25 = 1.0 A. A 0.5 A fuse would blow in normal use and a 10 A fuse would not protect the circuit."
            }
          ],
          [
            "predict",
            {
              "q": "What does the third prong (ground) on a plug do when an internal fault touches the metal case?",
              "opts": [
                "Nothing; it is only decoration",
                "Carries the fault current to earth so the breaker trips and the case does not stay live",
                "Reduces the voltage to 5 V"
              ],
              "ans": 1,
              "why": "The ground path has very low resistance, so a large fault current flows and trips the breaker, keeping the case from staying at a dangerous voltage."
            }
          ]
        ]
      },
      {
        "h": "Interlocks and fail-safe wiring",
        "b": [
          [
            "p",
            "An <b>interlock</b> is a switch that prevents a hazard unless a guard is in place. A microwave oven has two switches in series with the supply, plus a third, a <i>monitor switch</i>, that deliberately short-circuits the supply and blows the fuse if the first two ever fail. The design assumes a switch can fail and adds a backup."
          ],
          [
            "p",
            "The same idea applies to <b>emergency stop</b> buttons, which use <b>normally closed</b> contacts: current flows through the button until it is pressed. Pressing it opens the loop and stops the machine. If the cable is cut or the wire falls out, the loop is open too, and the machine stops. A button wired the other way would fail unnoticed when it was needed most. This is the fail-safe idea from lesson 1.4 in a single wire. Workers servicing machinery also use <b>lockout/tagout</b>: they padlock the power source off so nobody can turn it on while they work."
          ],
          [
            "predict",
            {
              "q": "Why does an emergency-stop button use normally closed contacts?",
              "opts": [
                "So a broken wire stops the machine instead of leaving it running",
                "Because normally open contacts are more expensive",
                "So the button lights up when pressed"
              ],
              "ans": 0,
              "why": "With normally closed contacts, any break in the loop, including a cut or loose wire, looks like a stop request."
            }
          ]
        ]
      },
      {
        "h": "The bench routine before you apply power",
        "b": [
          [
            "p",
            "Professionals follow a short routine every time, because the habit matters more than any single rule."
          ],
          [
            "table",
            [
              "Step",
              "What to do",
              "Why"
            ],
            [
              [
                "1. Prepare",
                "Clear the bench, dry hands, remove metal jewelry and tie back long hair",
                "Wet skin lowers body resistance; metal can bridge a supply"
              ],
              [
                "2. Check the parts",
                "Confirm every part's voltage and power rating against your calculations, and note polarity on LEDs, capacitors and batteries",
                "A resistor or capacitor used outside its rating fails, sometimes violently"
              ],
              [
                "3. Inspect the wiring",
                "Compare the circuit to the schematic one wire at a time",
                "Most faults are wiring mistakes"
              ],
              [
                "4. Continuity test",
                "With power OFF, measure between + and &minus; in continuity mode. It must NOT beep",
                "A beep means a short circuit"
              ],
              [
                "5. Limit the current",
                "Use a bench supply with the current limit set low, or a series fuse",
                "A fault then cannot draw an unlimited current"
              ],
              [
                "6. Power on, and watch",
                "Switch on and watch, listen and smell for five seconds without touching parts",
                "Warning signs appear quickly: smoke, a smell, a part warming"
              ],
              [
                "7. Measure",
                "Take your readings with one hand, keeping the other away from the circuit",
                "Keeps current from crossing the chest"
              ],
              [
                "8. Power off first",
                "Switch off before changing anything, and discharge large capacitors",
                "Most shocks happen while rewiring a live circuit"
              ]
            ]
          ],
          [
            "p",
            "Step 4 deserves attention. A continuity test takes five seconds and would have prevented a large share of burned wires, blown fuses and ruined boards. Notice also that nothing in the routine depends on being clever: it works because it forces you to look before it can go wrong."
          ],
          [
            "predict",
            {
              "q": "You finish wiring a circuit and switch your meter to continuity to test between the + and &minus; supply points. It beeps. What does that mean?",
              "opts": [
                "The circuit is correct and ready",
                "There is a short circuit between + and -, so do not apply power",
                "The battery is charged"
              ],
              "ans": 1,
              "why": "Continuity between the supply rails means a direct path. Powering it would be a short circuit."
            }
          ]
        ]
      },
      {
        "h": "When protection fails: two real cases",
        "b": [
          [
            "p",
            "<b>A phone recall (2016).</b> A flagship phone was recalled worldwide after reports of batteries overheating and catching fire. The manufacturer's investigation found that one supplier's cell design left too little room, pressing the electrodes together and causing short circuits, and that the replacement batteries from a second supplier had a manufacturing defect. Small internal shorts heat a lithium cell, which can run away to a fire. The case shows that a product can fail from the cell itself even when the rest of the electronics is correct."
          ],
          [
            "p",
            "<b>An airliner fleet grounded (2013).</b> After battery fires and smoke incidents on two aircraft in January 2013, regulators grounded the entire fleet of a new airliner type for several months. The fix did not remove the battery. It added layers: changes to the cell and charging system, a sealed steel enclosure around the battery and a vent to carry any smoke outside. Engineers call this <b>defense in depth</b>: assume one protection will fail and put another behind it."
          ],
          [
            "p",
            "Both cases connect directly to Units 1 and 2: a safety-critical function, a battery storing energy, a short circuit as the trigger, and protection devices that must be right. They are also why the battery section of lesson 2.6 insisted on proper chargers, limits and protection circuits."
          ],
          [
            "hint",
            "Pick one protection device from this lesson and imagine it fails. What second protection should sit behind it? Describe the layers for a hand-held device with a lithium cell."
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. A technician with wet hands (1 k&Omega;) touches a 24 V supply. Calculate the current, and say whether it is in a dangerous range. Then repeat with 120 V."
          ],
          [
            "hint",
            "2. A heater draws 8 A. Choose a sensible fuse and explain your reasoning, including why 20 A would be a poor choice."
          ],
          [
            "hint",
            "3. A power strip has a 15 A breaker feeding a lamp cord that can safely carry only 7 A. Explain why the breaker does not protect the cord and what protects it in a well-designed strip."
          ],
          [
            "hint",
            "4. Write the bench routine in your own words for a circuit you will build in this course, listing the exact checks for it."
          ]
        ]
      }
    ],
    "id": "2.7",
    "lessonFile": "2-7.html",
    "codehs": "Unit 2: Electrical Foundations",
    "tags": [
      "Lesson 2.7"
    ]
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
