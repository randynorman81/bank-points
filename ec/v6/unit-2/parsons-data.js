/* Unit 2 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "2",
  title: "Unit 2: Electrical Foundations",
  lessons: {
    "2.1": {
      title: "Voltage: The Push That Moves Charge",
      problems: [
        {
          title: "Battery to LED",
          story: "Put the steps of a battery lighting an LED in order, from the battery to the LED.",
          steps: [
            "The battery pushes charge out of its positive terminal",
            "The charge travels through the wire to the LED",
            "The charge passes through the LED and lights it",
            "The charge returns to the battery's negative terminal"
          ],
          decoys: ["The battery stores the charge in a plastic case"],
          why: "Voltage is the push. Charge flows around a complete loop, from the positive terminal back to the negative terminal."
        },
        {
          title: "Measuring voltage",
          story: "Put the steps of measuring the voltage across a battery with a multimeter in order.",
          steps: [
            "Set the multimeter to DC volts",
            "Plug the black probe into COM and the red probe into V",
            "Touch the probes across the battery terminals",
            "Read the voltage on the screen"
          ],
          decoys: ["Hold the probes in the air and watch the screen"],
          why: "Voltage is measured across two points. The probes must touch both terminals, not one."
        },
        {
          title: "A sensor's output voltage",
          story: "Put the steps of a sensor sending a voltage to a microcontroller in order.",
          steps: [
            "The sensor changes its output voltage as the measured thing changes",
            "The voltage reaches an input pin on the microcontroller",
            "The microcontroller converts the voltage to a number",
            "The program uses the number to decide"
          ],
          decoys: [],
          why: "Sensors turn a physical change into a voltage. The microcontroller then reads it as a number."
        },
        {
          title: "Why the board is 5 volts",
          story: "Put the reasons a 5 volt supply can power a board, from the source to the board, in order.",
          steps: [
            "A USB port provides about 5 volts",
            "The cable carries that voltage to the board",
            "The board's regulator keeps the voltage steady for its chip",
            "The chip runs at its rated voltage"
          ],
          decoys: ["The cable is colored blue for the same reason"],
          why: "A regulator keeps the voltage at the level the chip needs, even when the supply changes a little."
        }
      ]
    },
    "2.2": {
      title: "Current: The Flow",
      problems: [
        {
          title: "Measuring current",
          story: "Put the steps of measuring current through an LED in order. Current must go through the meter.",
          steps: [
            "Turn the power off",
            "Break the circuit at one point",
            "Connect the meter in series at the break",
            "Turn the power on and read the current"
          ],
          decoys: ["Connect the meter across the battery terminals"],
          why: "An ammeter measures current only when the current flows through it, so it goes in series, in the break."
        },
        {
          title: "How much current does a pin supply",
          story: "Put the steps for checking that an LED will not overload a board pin, in order.",
          steps: [
            "Find the LED's rated current",
            "Find the maximum current the board pin can supply",
            "Compare the two numbers",
            "If the LED needs more, add a resistor or use a transistor"
          ],
          decoys: ["Paint the LED a brighter color"],
          why: "Check the rated current first. A pin that supplies more than its limit can damage the board."
        },
        {
          title: "Current follows the loop",
          story: "Put the path of current in a complete circuit with one LED in order.",
          steps: [
            "Current leaves the battery's positive terminal",
            "Current flows through the switch and the resistor",
            "Current flows through the LED",
            "Current returns to the battery's negative terminal"
          ],
          decoys: [],
          why: "Current needs a complete path. If the loop is open at any point, the current stops."
        },
        {
          title: "The open switch",
          story: "Put the steps of what happens when a switch in a series circuit is opened, in order.",
          steps: [
            "The switch opens, breaking the loop",
            "Current stops flowing everywhere in the loop",
            "The LED turns off",
            "Closing the switch completes the loop again"
          ],
          decoys: [],
          why: "In a series circuit, one break stops the whole loop."
        }
      ]
    },
    "2.3": {
      title: "Resistance and Ohm's Law",
      problems: [
        {
          title: "Using Ohm's law",
          story: "Put the steps of finding the current through a resistor with Ohm's law in order.",
          steps: [
            "Write down the voltage across the resistor",
            "Write down the resistance in ohms",
            "Divide the voltage by the resistance",
            "The result is the current in amps"
          ],
          decoys: ["Multiply the resistance by the color code"],
          why: "Ohm's law says current equals voltage divided by resistance."
        },
        {
          title: "Picking an LED resistor",
          story: "Put the steps of choosing a resistor for an LED on a 5 volt supply in order.",
          steps: [
            "Subtract the LED's forward voltage from the supply voltage",
            "Choose the LED current you want, such as 10 milliamps",
            "Divide the leftover voltage by that current to get the resistance",
            "Pick the nearest standard resistor value that is at least that large"
          ],
          decoys: [],
          why: "The resistor takes the leftover voltage. Its value sets the current that the LED gets."
        },
        {
          title: "Why the LED gets dimmer",
          story: "Put the steps of what happens when a bigger resistor is used, in order.",
          steps: [
            "The resistance goes up",
            "The current through the resistor goes down",
            "The LED gets dimmer"
          ],
          decoys: ["The LED gets hotter and turns blue"],
          why: "For the same voltage, more resistance means less current."
        },
        {
          title: "Read the color bands",
          story: "Put the steps of reading a four-band resistor in order.",
          steps: [
            "Hold the resistor with the gold or silver band on the right",
            "Read the first two bands as digits",
            "Read the third band as a multiplier",
            "Read the fourth band as the tolerance"
          ],
          decoys: [],
          why: "The first two bands are digits, the third multiplies them, and the last band is how close the value is to the label."
        }
      ]
    },
    "2.4": {
      title: "Power in Watts",
      problems: [
        {
          title: "Power from voltage and current",
          story: "Put the steps of finding the power used by a device in order.",
          steps: [
            "Find the voltage across the device",
            "Find the current through the device",
            "Multiply the voltage by the current",
            "The result is the power in watts"
          ],
          decoys: ["Add the voltage and the current together"],
          why: "Power in watts equals volts times amps."
        },
        {
          title: "Energy from power and time",
          story: "Put the steps of finding the energy a device uses in an hour, in order.",
          steps: [
            "Find the power of the device in watts",
            "Convert it to kilowatts by dividing by 1000",
            "Multiply by the number of hours",
            "The result is the energy in kilowatt-hours"
          ],
          decoys: [],
          why: "Energy is power times time. Kilowatt-hours are the unit on an electric bill."
        },
        {
          title: "Why the regulator gets warm",
          story: "Put the steps of why a linear regulator warms up, in order.",
          steps: [
            "The input voltage is higher than the output voltage",
            "The extra voltage is dropped across the regulator",
            "The current flowing through it turns that voltage into heat",
            "The regulator gets warm"
          ],
          decoys: [],
          why: "Power is lost as heat wherever a voltage drops while current flows."
        },
        {
          title: "Pick the right battery",
          story: "Put the steps of choosing a power supply for a device, in order.",
          steps: [
            "Measure or look up the device's current draw",
            "Pick the voltage the device needs",
            "Check the supply can deliver that current",
            "Choose the supply with a capacity that lasts your target time"
          ],
          decoys: ["Choose the battery with the prettiest label"],
          why: "Match the voltage, make sure the supply can deliver the current, then size the capacity for how long it must last."
        }
      ]
    },
    "2.5": {
      title: "Series and Parallel Circuits",
      problems: [
        {
          title: "Two resistors in series",
          story: "Put the steps of finding the total resistance of two resistors in series, in order.",
          steps: [
            "Write down the first resistance",
            "Write down the second resistance",
            "Add the two resistances together",
            "The result is the total resistance"
          ],
          decoys: ["Divide one resistance by the other"],
          why: "Series resistances add up."
        },
        {
          title: "Two LEDs in parallel",
          story: "Put the steps of wiring two LEDs in parallel from one supply, in order.",
          steps: [
            "Connect the positive side of both LEDs to the supply through their own resistors",
            "Connect the negative side of both LEDs to the common ground",
            "Check that each LED has its own resistor",
            "Turn on the supply and check that both LEDs light"
          ],
          decoys: ["Connect both LEDs in one long loop with no resistor"],
          why: "Parallel branches each need their own current limit. Sharing one resistor can leave one LED with too much current."
        },
        {
          title: "Why the parallel light stays on",
          story: "Put the steps of what happens when one parallel LED burns out, in order.",
          steps: [
            "One LED's branch opens",
            "The other branch still has a complete path",
            "The other LED stays lit"
          ],
          decoys: ["Every LED in the circuit goes dark"],
          why: "Parallel branches are independent. Breaking one branch leaves the others working."
        },
        {
          title: "Build a voltage divider",
          story: "Put the steps of building a voltage divider with two resistors in order.",
          steps: [
            "Connect two resistors in series between the supply and ground",
            "Connect the sensor or meter to the point between the resistors",
            "Measure the voltage at that point",
            "Use the ratio of the resistors to predict the voltage"
          ],
          decoys: [],
          why: "Two series resistors split the supply voltage in proportion to their values."
        }
      ]
    },
    "2.6": {
      title: "Batteries and Runtime",
      problems: [
        {
          title: "Estimate runtime",
          story: "Put the steps of estimating how long a battery lasts, in order.",
          steps: [
            "Find the battery's capacity in milliamp-hours",
            "Find the device's average current draw in milliamps",
            "Divide the capacity by the average current",
            "The result is the runtime in hours"
          ],
          decoys: ["Multiply the capacity by the number of batteries in your drawer"],
          why: "Runtime in hours is capacity divided by average current draw."
        },
        {
          title: "Why the battery lasts less in cold",
          story: "Put the steps of why a battery loses capacity in the cold, in order.",
          steps: [
            "The temperature drops",
            "The chemical reactions inside the battery slow down",
            "The battery delivers less capacity"
          ],
          decoys: [],
          why: "Battery chemistry slows down in the cold, so less energy can be drawn out."
        },
        {
          title: "Sleep to save power",
          story: "Put the steps of a sensor node that sleeps between readings in order.",
          steps: [
            "Wake up and take one reading",
            "Send the reading",
            "Go to sleep for a set time",
            "Wake up again and repeat"
          ],
          decoys: ["Stay awake and watch the screen all night"],
          why: "Most of the time spent sleeping uses very little current. Average current is what drains the battery."
        },
        {
          title: "Charge a battery safely",
          story: "Put the steps of charging a lithium battery safely in order.",
          steps: [
            "Use the charger that matches the battery",
            "Charge the battery in a dry place away from heat",
            "Stop charging when the charger says it is full",
            "Unplug the charger and let the battery cool"
          ],
          decoys: [],
          why: "Lithium batteries need the right charger and a safe place. Overcharging and heat can damage them."
        }
      ]
    },
    "2.7": {
      title: "Electrical Safety",
      problems: [
        {
          title: "Before you touch a circuit",
          story: "Put the steps to take before you touch a circuit you are building, in order.",
          steps: [
            "Turn off the power supply",
            "Unplug the supply from the wall if it uses one",
            "Wait for any large capacitors to discharge",
            "Check with a meter that the circuit has no voltage",
            "Then touch the circuit"
          ],
          decoys: ["Lick your finger and touch the wires to test them"],
          why: "Power off, check, then touch. Never test a live circuit by touching it."
        },
        {
          title: "A fuse blows",
          story: "Put the steps of what a fuse does during an overload, in order.",
          steps: [
            "Too much current flows through the fuse",
            "The fuse wire heats up and melts",
            "The circuit opens and the current stops"
          ],
          decoys: [],
          why: "A fuse is a deliberate weak link. It breaks the circuit before the wires overheat."
        },
        {
          title: "Shock response",
          story: "Put the steps of helping someone who is in contact with a live wire, in order.",
          steps: [
            "Shout for help and call for an adult",
            "Turn off the power at the source",
            "Only then touch the person, once the power is off",
            "Get medical help"
          ],
          decoys: ["Pull the person away with your bare hands while the power is on"],
          why: "Cut the power first. Touching someone still in contact with a live wire can shock you too."
        },
        {
          title: "Check the wiring",
          story: "Put the steps of checking a homemade power supply before you plug it in, in order.",
          steps: [
            "Check the wires match the polarity on the board",
            "Check no bare wire touches another wire",
            "Check the fuse or current limit is in place",
            "Plug it in and watch for heat or smell"
          ],
          decoys: [],
          why: "Check the wiring before power, not after. Plug in only when every check passes."
        }
      ]
    }
  }
};
