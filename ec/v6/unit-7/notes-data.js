/* Notes for the v6 course, Unit 7: Home and Consumer Electronics. Rendered by ../../notes-engine.js.
   Generated from tools/ec/u7.py by tools/site/mk_ec_content.py: edit that file, not this one. */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  D["7.1"] = {
    "title": "The Smart Home",
    "deck": "A smart home is a set of embedded systems that sense, decide and act together through a network. Each device is simple. The engineering questions are where the decisions are made, what still works when the network fails, and how many doors the system opens to the outside.",
    "sections": [
      {
        "h": "A system of systems",
        "b": [
          [
            "p",
            "A smart home connects <b>sensors</b> (doors, motion, temperature, microphones) and <b>actuators</b> (locks, lights, thermostats, speakers) through a network. Smart devices use the links from Unit 6: Wi-Fi for cameras and speakers that need bandwidth, Bluetooth Low Energy for devices near a phone, and Zigbee, Z-Wave or Thread for low-power sensors and switches that form a mesh. A <b>hub</b> or the router joins them, and most products also connect to the maker's <b>cloud</b> so that a phone app works from anywhere."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 212\" role=\"img\" aria-label=\"smart home devices connect through a hub or router to the maker's cloud service and to a phone app\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"208\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"20\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"65.0\" y=\"40\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Sensors</text><text x=\"65.0\" y=\"56\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">motion, door, heat</text><rect x=\"10\" y=\"78\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"65.0\" y=\"98\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Lights, locks</text><text x=\"65.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">actuators</text><rect x=\"10\" y=\"136\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"65.0\" y=\"156\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Camera, speaker</text><text x=\"65.0\" y=\"172\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">Wi-Fi devices</text><rect x=\"190\" y=\"78\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"245.0\" y=\"98\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Hub or router</text><text x=\"245.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">local control</text><rect x=\"372\" y=\"78\" width=\"110\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"427.0\" y=\"98\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Cloud service</text><text x=\"427.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">the maker's servers</text><rect x=\"530\" y=\"78\" width=\"100\" height=\"46\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"580.0\" y=\"98\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Phone app</text><text x=\"580.0\" y=\"114\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">you</text><line x1=\"122\" y1=\"43\" x2=\"188\" y2=\"95\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"122\" y1=\"101\" x2=\"188\" y2=\"101\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"122\" y1=\"159\" x2=\"188\" y2=\"108\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"302\" y1=\"101\" x2=\"370\" y2=\"101\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"484\" y1=\"101\" x2=\"528\" y2=\"101\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"130\" y=\"12\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">stays inside the house</text><text x=\"480\" y=\"12\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">leaves the house</text><text x=\"320\" y=\"196\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">every arrow can fail, and every arrow can carry data out of the house</text></svg>"
          ],
          [
            "p",
            "A newer standard, <b>Matter</b> (launched in 2022 by the Connectivity Standards Alliance), aims to let devices from different makers work together and to control them locally over Wi-Fi, Thread or Ethernet. Standards matter here because before them each maker's cloud was a separate silo."
          ]
        ]
      },
      {
        "h": "Where is the decision made?",
        "b": [
          [
            "p",
            "The same rule can run in three places, and the choice has consequences."
          ],
          [
            "table",
            [
              "Where",
              "Speed",
              "Works if the internet is down?",
              "Privacy",
              "Example"
            ],
            [
              [
                "On the device",
                "Milliseconds",
                "Yes",
                "Best: data stays in the room",
                "A motion sensor that switches its own light"
              ],
              [
                "On a local hub",
                "Tens of milliseconds",
                "Yes",
                "Good: data stays in the house",
                "A hub that runs the hallway rule"
              ],
              [
                "In the cloud",
                "Hundreds of milliseconds or more, depending on the path",
                "No",
                "Weakest: data leaves the house",
                "An app rule 'when I leave, lock the door'"
              ]
            ]
          ],
          [
            "p",
            "A reasonable test of a design: <b>pull the internet cable and see what still works</b>. A light switch that stops working when a company's server is down, or that is permanently disabled when the company stops supporting the product, is a design failure that a purely local system would not have. For safety functions (a smoke alarm, a lock's physical key, a garage door's reversing sensor) the decision must be local and must never depend on the network."
          ]
        ]
      },
      {
        "h": "Automation as rules",
        "b": [
          [
            "p",
            "Most smart-home logic is <b>trigger, condition, action</b>: when the front door opens (trigger) and it is after sunset (condition), turn on the hall light (action). Rules like these are the if-statements of Unit 5, running as a loop over events:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "rules = [('motion', 'hall light on'), ('door open', 'chime')]",
                "events = ['motion', 'door open', 'rain']",
                "for event in events:",
                "    action = 'nothing'",
                "    for trigger, act in rules:",
                "        if event == trigger:",
                "            action = act",
                "    print(event, '->', action)"
              ],
              "steps": [
                [
                  0,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]"
                  },
                  "",
                  "Each rule pairs a trigger with an action. This is the whole 'brain' of a simple automation."
                ],
                [
                  1,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']"
                  },
                  "",
                  "Three events arrive from sensors. Nobody wrote a rule for 'rain'."
                ],
                [
                  2,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion"
                  },
                  "",
                  "Handle each event in turn."
                ],
                [
                  3,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "nothing"
                  },
                  "",
                  "Assume nothing happens unless a rule matches."
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  6,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "hall light on",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Yes: remember its action."
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "hall light on",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "hall light on",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "hall light on",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  7,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "motion",
                    "action": "hall light on",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "motion -> hall light on",
                  "Report what the home does."
                ],
                [
                  2,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "hall light on",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Handle each event in turn."
                ],
                [
                  3,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Assume nothing happens unless a rule matches."
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  6,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "chime",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Yes: remember its action."
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "chime",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  7,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "door open",
                    "action": "chime",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "door open -> chime",
                  "Report what the home does."
                ],
                [
                  2,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "chime",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Handle each event in turn."
                ],
                [
                  3,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Assume nothing happens unless a rule matches."
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "motion",
                    "act": "hall light on"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  5,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Does this rule's trigger match the event?"
                ],
                [
                  4,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Check every rule."
                ],
                [
                  7,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "rain -> nothing",
                  "Report what the home does."
                ],
                [
                  2,
                  {
                    "rules": "[('motion', 'hall light on'), ('door open', 'chime')]",
                    "events": "['motion', 'door open', 'rain']",
                    "event": "rain",
                    "action": "nothing",
                    "trigger": "door open",
                    "act": "chime"
                  },
                  "",
                  "Handle each event in turn."
                ]
              ]
            }
          ],
          [
            "p",
            "Rules interact, and that is where bugs live. If one rule turns the porch light on at motion and another turns it off at 11 p.m., what happens at 11:05 when something moves? The designer needs a <b>priority</b> or a defined last-writer-wins order, and a way to test the combination, just as the truth tables in 5.2 did. A <b>scene</b> is a named bundle of actions ('movie night': dim the lights, close the blinds, mute the speaker) that runs as one."
          ],
          [
            "predict",
            {
              "q": "A rule turns a light on when motion is detected. Another turns it off at 11 p.m. A third turns it on at sunset. What is the main design problem?",
              "opts": [
                "The rules can conflict, so there must be a defined priority",
                "Lights cannot be controlled by rules",
                "Motion sensors are too slow"
              ],
              "ans": 0,
              "why": "When more than one rule controls the same output, the outcome depends on rule order and priority, and has to be designed and tested."
            }
          ]
        ]
      },
      {
        "h": "Battery life of a sensor",
        "b": [
          [
            "p",
            "A wireless door or temperature sensor runs for years on a coin cell only because it sleeps. <b>Worked example</b> (using the method of lesson 1.3). A Zigbee sensor draws 30 mA for 20 ms to send each report once every 5 minutes (300 s) and 5 &micro;A asleep. The fraction awake is 0.02 &divide; 300 = 0.0000667, and the average current is 0.0000667 &times; 30 + (1 &minus; 0.0000667) &times; 0.005 = 0.0020 + 0.0050 = <b>0.0070 mA</b>. A 225 mAh coin cell lasts 225 &divide; 0.0070 = 32,100 hours, about <b>3.7 years</b>. Notice that sleep current is now bigger than the radio's contribution, so a better sleep mode would help more than a faster radio."
          ],
          [
            "predict",
            {
              "q": "A sensor's average current is 0.007 mA. Its battery is 225 mAh. About how long does the battery last?",
              "opts": [
                "About 3.7 years",
                "About 37 days",
                "About 37 years"
              ],
              "ans": 0,
              "why": "225 / 0.007 = 32,143 hours, which is about 3.7 years."
            }
          ]
        ]
      },
      {
        "h": "More devices, more doors",
        "b": [
          [
            "p",
            "Every connected device is a computer on your network that someone can try to attack, and cheap devices are often shipped with weak protection: a default password that is never changed, no way to update the software, or an open service. In October 2016 the <b>Mirai</b> botnet showed the scale of this: it scanned the internet for cameras and routers that still used their factory passwords, took over hundreds of thousands of them, and used them to flood a DNS provider with traffic, as mentioned in lesson 6.3. The owners usually never noticed."
          ],
          [
            "table",
            [
              "Practice",
              "Why it helps"
            ],
            [
              [
                "Change default passwords at setup, and prefer devices that force it",
                "Stops the attack Mirai used"
              ],
              [
                "Keep software updated, and choose makers that publish update policies",
                "Fixes known flaws; an unsupported device is a permanent risk"
              ],
              [
                "Put smart devices on a separate (guest or IoT) network",
                "A compromised bulb then cannot see your laptop"
              ],
              [
                "Prefer local control; disable features you do not use",
                "Shrinks what an attacker or a vendor outage can reach"
              ],
              [
                "Know what each device sends and where",
                "You cannot protect what you have not mapped; lesson 7.5 builds the map"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "Why does putting smart bulbs on a separate network help?",
              "opts": [
                "A compromised bulb cannot reach your computers on the other network",
                "It makes the bulbs brighter",
                "It removes the need for passwords"
              ],
              "ans": 0,
              "why": "Network separation limits what an attacker can see and reach from a weak device."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Draw the smart home for your own house or an imagined one, mark each connection technology, and mark which decisions are local and which depend on the cloud."
          ],
          [
            "hint",
            "2. Write three trigger-condition-action rules for a front hall, and describe one conflict between them and how you would resolve it."
          ],
          [
            "hint",
            "3. A sensor sends a 20 ms, 25 mA report every 10 minutes and sleeps at 4 &micro;A. Calculate the average current and the life on a 225 mAh battery."
          ],
          [
            "hint",
            "4. List four things you would check about a new smart camera before buying it, and say which of the practices in the table each one protects."
          ]
        ]
      }
    ],
    "id": "7.1",
    "lessonFile": "7-1.html",
    "codehs": "Unit 7: Home and Consumer Electronics",
    "tags": [
      "Lesson 7.1"
    ]
  };

  D["7.2"] = {
    "title": "Appliances as State Machines",
    "deck": "A washing machine moves through a fixed set of stages. Each stage is a state, and a sensor decides when to move on. Interlocks and timeouts, which are state-machine rules and not extra features, keep the machine safe.",
    "sections": [
      {
        "h": "The washer as a state machine",
        "b": [
          [
            "p",
            "A washer's controller is the state machine of Unit 5: in exactly one state at a time, moving on when a condition is true. Each state drives actuators and each exit condition comes from a sensor or a timer."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 200\" role=\"img\" aria-label=\"a washing machine as a state machine with fill, heat, wash, drain, spin and done, and a paused state when the door opens\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"196\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><text x=\"320\" y=\"18\" font-size=\"11.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">each state ends when its sensor condition is met; the door interlock overrides all</text><rect x=\"14\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"54.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">FILL</text><rect x=\"118\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"158.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">HEAT</text><rect x=\"222\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"262.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">WASH</text><rect x=\"326\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"366.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">DRAIN</text><rect x=\"430\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"470.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">SPIN</text><rect x=\"534\" y=\"44\" width=\"80\" height=\"38\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"574.0\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">DONE</text><line x1=\"94\" y1=\"63\" x2=\"118\" y2=\"63\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"198\" y1=\"63\" x2=\"222\" y2=\"63\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"302\" y1=\"63\" x2=\"326\" y2=\"63\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"406\" y1=\"63\" x2=\"430\" y2=\"63\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"510\" y1=\"63\" x2=\"534\" y2=\"63\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"106\" y=\"108\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">level OK</text><text x=\"210\" y=\"108\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">temp OK</text><text x=\"314\" y=\"108\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">timer</text><text x=\"418\" y=\"108\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">empty</text><text x=\"522\" y=\"108\" font-size=\"9.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">timer</text><rect x=\"222\" y=\"140\" width=\"200\" height=\"44\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"322\" y=\"160\" font-size=\"12.5\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">PAUSED</text><text x=\"322\" y=\"176\" font-size=\"10\" font-weight=\"400\" fill=\"#FCA5A5\" text-anchor=\"middle\">door open: motor off</text><line x1=\"470\" y1=\"84\" x2=\"424\" y2=\"150\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"380\" y1=\"142\" x2=\"440\" y2=\"84\" stroke=\"#34D399\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"500\" y=\"132\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">open</text><text x=\"385\" y=\"128\" font-size=\"10.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"end\">closed: resume</text></svg>"
          ],
          [
            "table",
            [
              "State",
              "Actuators on",
              "Leaves when (sensor or timer)"
            ],
            [
              [
                "FILL",
                "Inlet valve",
                "A pressure switch says the water level is reached"
              ],
              [
                "HEAT",
                "Heating element",
                "A thermistor reads the set temperature (skipped for a cold wash)"
              ],
              [
                "WASH",
                "Motor, alternating direction",
                "A timer expires"
              ],
              [
                "DRAIN",
                "Pump",
                "The level sensor reports empty"
              ],
              [
                "SPIN",
                "Motor at high speed",
                "A timer expires (and the drum speed is confirmed by a tachometer)"
              ],
              [
                "DONE",
                "Beeper",
                "The door is opened"
              ]
            ]
          ],
          [
            "p",
            "Notice that <b>timeouts</b> are part of the design, not just the happy path. If FILL has not ended after, say, ten minutes, the valve or the level sensor has failed and the machine should stop, close the valve and show an error, because an overflowing machine is a flood. Every state that waits for a sensor needs an exit for 'the sensor never answers'."
          ]
        ]
      },
      {
        "h": "Interlocks are transitions",
        "b": [
          [
            "p",
            "A washer will not spin unless the door is locked, and it stops if the door is forced open. In the machine this is not an extra feature. It is a <b>transition that exists from every dangerous state</b>: whenever the door opens, go to PAUSED with the motor off, and only resume when the door is closed again. Run it:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "state = 'SPIN'",
                "for door_open in [False, True, False]:",
                "    if state == 'SPIN' and door_open:",
                "        state = 'PAUSED'",
                "    elif state == 'PAUSED' and not door_open:",
                "        state = 'SPIN'",
                "    print(door_open, state)"
              ],
              "steps": [
                [
                  0,
                  {
                    "state": "SPIN"
                  },
                  "",
                  "The washer is spinning."
                ],
                [
                  1,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "",
                  "Read the door switch three times: closed, then open, then closed again."
                ],
                [
                  2,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "",
                  "Door open while spinning?"
                ],
                [
                  4,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "",
                  "Is it paused and the door is shut again?"
                ],
                [
                  6,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "False SPIN",
                  "Report the door and the state."
                ],
                [
                  1,
                  {
                    "state": "SPIN",
                    "door_open": "True"
                  },
                  "",
                  "Read the door switch three times: closed, then open, then closed again."
                ],
                [
                  2,
                  {
                    "state": "SPIN",
                    "door_open": "True"
                  },
                  "",
                  "Door open while spinning?"
                ],
                [
                  3,
                  {
                    "state": "PAUSED",
                    "door_open": "True"
                  },
                  "",
                  "Yes: stop the motor by moving to PAUSED. This is the interlock, written as a state transition."
                ],
                [
                  6,
                  {
                    "state": "PAUSED",
                    "door_open": "True"
                  },
                  "True PAUSED",
                  "Report the door and the state."
                ],
                [
                  1,
                  {
                    "state": "PAUSED",
                    "door_open": "False"
                  },
                  "",
                  "Read the door switch three times: closed, then open, then closed again."
                ],
                [
                  2,
                  {
                    "state": "PAUSED",
                    "door_open": "False"
                  },
                  "",
                  "Door open while spinning?"
                ],
                [
                  4,
                  {
                    "state": "PAUSED",
                    "door_open": "False"
                  },
                  "",
                  "Is it paused and the door is shut again?"
                ],
                [
                  5,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "",
                  "Yes: resume spinning."
                ],
                [
                  6,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "False SPIN",
                  "Report the door and the state."
                ],
                [
                  1,
                  {
                    "state": "SPIN",
                    "door_open": "False"
                  },
                  "",
                  "Read the door switch three times: closed, then open, then closed again."
                ]
              ]
            }
          ],
          [
            "p",
            "Real machines also have <b>hardware</b> protection that does not depend on the software being correct: a door lock the controller cannot release while the drum is spinning, and a thermal fuse or cutoff that opens if the heater overheats. As in lesson 2.7, the aim is two independent protections, so one failure does not hurt anyone."
          ],
          [
            "predict",
            {
              "q": "Why is 'door open: stop the motor' described as a state-machine rule?",
              "opts": [
                "It is a transition from the dangerous state to a safe one, triggered by a sensor",
                "Because the door has a battery",
                "It is a hardware feature only"
              ],
              "ans": 0,
              "why": "An interlock is exactly a rule that moves the machine to a safe state when a sensor reading becomes unsafe."
            }
          ]
        ]
      },
      {
        "h": "Energy: where the power goes",
        "b": [
          [
            "p",
            "<b>Worked example: heating water.</b> A front-loading washer fills with about 40 kg of water at 15 &deg;C and heats it to 40 &deg;C. The energy is Q = m &times; c &times; &Delta;T = 40 &times; 4,186 &times; 25 = 4.19 million joules, which is 4.19 &divide; 3.6 = <b>1.16 kWh</b>. A 2 kW element needs 4,186,000 &divide; 2,000 = <b>2,093 s, about 35 minutes</b>, and at 13 cents a kWh costs about 15 cents. By comparison the motor at 500 W for 20 minutes uses 0.5 &times; 20 &divide; 60 = <b>0.17 kWh</b>. Heating dominates, which is why 'cold wash' is the biggest energy saver the controller offers."
          ],
          [
            "p",
            "<b>Worked example: microwave power control.</b> A microwave oven's magnetron runs at full power or not at all, so '50% power' means switching it on and off. On a 30 s cycle at 50%, the magnetron runs 15 s and rests 15 s, an average of half its power, which is PWM from lesson 4.5 on a slow timescale. To heat 250 g of water by 60 &deg;C takes 0.25 &times; 4,186 &times; 60 = 62,800 J, and if 700 W reaches the water, that is 62,800 &divide; 700 = <b>90 s</b>."
          ],
          [
            "predict",
            {
              "q": "A microwave at 30% power uses a 20 s cycle. How long is the magnetron on in each cycle?",
              "opts": [
                "6 s",
                "14 s",
                "30 s"
              ],
              "ans": 0,
              "why": "30% of 20 s is 6 s on and 14 s off."
            }
          ],
          [
            "predict",
            {
              "q": "How much energy does a 2 kW element use in 30 minutes?",
              "opts": [
                "1 kWh",
                "2 kWh",
                "60 kWh"
              ],
              "ans": 0,
              "why": "2 kW x 0.5 h = 1 kWh."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Draw the state diagram for a dishwasher with states FILL, WASH, DRAIN, DRY and DONE, plus a door interlock, and label the exit condition for each."
          ],
          [
            "hint",
            "2. For the washer's FILL state, describe a timeout and the safe state it goes to. Why is it needed even though a level sensor exists?"
          ],
          [
            "hint",
            "3. Calculate the energy to heat 30 kg of water from 20 to 50 &deg;C in kWh, and the time with a 1.8 kW element."
          ],
          [
            "hint",
            "4. A toaster has states IDLE, TOASTING and DONE. List its sensors and inputs, and the safe state if the timer fails."
          ]
        ]
      }
    ],
    "id": "7.2",
    "lessonFile": "7-2.html",
    "codehs": "Unit 7: Home and Consumer Electronics",
    "tags": [
      "Lesson 7.2"
    ]
  };

  D["7.3"] = {
    "title": "Voice Assistants and the Microphone",
    "deck": "A smart speaker listens for its wake word. What it does after that depends on where the processing happens, and on what the company keeps. A device with a microphone in the home has to answer three questions: what does it hear, what does it keep, and who can ask for it?",
    "sections": [
      {
        "h": "The case",
        "b": [
          [
            "p",
            "In a 2015 murder case in Arkansas, prosecutors asked Amazon for recordings from an Echo smart speaker in the home. Amazon first refused, citing free-speech concerns. Later it handed over data after the defendant agreed to release it."
          ],
          [
            "p",
            "The case shows the question every smart speaker raises: what does it hear, what does it keep, and who can ask for it? The rest of this lesson gives you the engineering needed to answer each part."
          ]
        ]
      },
      {
        "h": "How a wake word works",
        "b": [
          [
            "p",
            "A speaker runs a small program that listens for the wake word, such as an assistant's name. It processes the sound on the device and does not send it out until the wake word is heard. Once it hears the word, it records the request and sends it to a cloud server for the answer."
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 188\" role=\"img\" aria-label=\"a smart speaker's audio pipeline: the wake-word model runs on the device, and the request is sent to the cloud only after the wake word is heard\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"184\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"8\" y=\"40\" width=\"400\" height=\"100\" rx=\"10\" fill=\"#14110A\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"208\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">ON THE DEVICE</text><rect x=\"18\" y=\"64\" width=\"96\" height=\"52\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"66.0\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Microphone</text><text x=\"66.0\" y=\"104\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">sound waves</text><rect x=\"138\" y=\"64\" width=\"110\" height=\"52\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"193.0\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">ADC</text><text x=\"193.0\" y=\"104\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">16,000 samples/s</text><rect x=\"274\" y=\"64\" width=\"124\" height=\"52\" rx=\"8\" fill=\"#151A24\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"336.0\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Wake-word model</text><text x=\"336.0\" y=\"104\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">listens, keeps ~1 s</text><line x1=\"116\" y1=\"90\" x2=\"136\" y2=\"90\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"250\" y1=\"90\" x2=\"272\" y2=\"90\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><rect x=\"432\" y=\"40\" width=\"200\" height=\"100\" rx=\"10\" fill=\"#1A0F10\" stroke=\"#FCA5A5\" stroke-width=\"1.5\"/><text x=\"532\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">LEAVES THE HOUSE</text><rect x=\"448\" y=\"64\" width=\"168\" height=\"52\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"532.0\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Cloud speech service</text><text x=\"532.0\" y=\"104\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">recognizes, answers, may store</text><line x1=\"400\" y1=\"90\" x2=\"446\" y2=\"90\" stroke=\"#FCA5A5\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"208\" y=\"170\" font-size=\"11\" font-weight=\"400\" fill=\"#FDD877\" text-anchor=\"middle\">before: audio analyzed, then discarded</text><text x=\"532\" y=\"170\" font-size=\"11\" font-weight=\"400\" fill=\"#FCA5A5\" text-anchor=\"middle\">after the wake word: sent</text></svg>"
          ],
          [
            "p",
            "Under the hood this takes four steps. A microphone and an <b>ADC</b> (lesson 3.2) turn sound into numbers, typically 16,000 samples a second at 16 bits, which is <b>32,000 bytes a second</b> (1.92 MB a minute). A small <b>wake-word model</b>, often a compact neural network on a low-power chip, examines short frames of that audio, about every 20 ms, and scores how much each sounds like the wake word. The audio is held only in a short <b>ring buffer</b>, the structure from lesson 5.4, so that the first syllable is not lost: a one-second buffer is 32,000 bytes. When the score passes a threshold, the device starts streaming the request to the cloud, where a much larger model does the speech recognition. Many designs add a second, stronger check of the wake word before anything is stored."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "pre_roll = [0, 0, 0, 0]",
                "index = 0",
                "for sample in [11, 12, 13, 14, 15, 16]:",
                "    pre_roll[index] = sample",
                "    index = (index + 1) % 4",
                "print(pre_roll)"
              ],
              "steps": [
                [
                  0,
                  {
                    "pre_roll": "[15, 16, 13, 14]"
                  },
                  "",
                  "A tiny stand-in for the speaker's one-second buffer: it holds only the last four samples."
                ],
                [
                  1,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0"
                  },
                  "",
                  "Where the next sample goes."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0",
                    "sample": "11"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0",
                    "sample": "11"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "11"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "12"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "12"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "12"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "13"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "13"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "3",
                    "sample": "13"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "3",
                    "sample": "14"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "3",
                    "sample": "14"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0",
                    "sample": "14"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0",
                    "sample": "15"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "0",
                    "sample": "15"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "15"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "16"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  3,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "1",
                    "sample": "16"
                  },
                  "",
                  "Each new sample overwrites the oldest one."
                ],
                [
                  4,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "16"
                  },
                  "",
                  "Wrap around: the buffer never grows."
                ],
                [
                  2,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "16"
                  },
                  "",
                  "Audio arrives continuously."
                ],
                [
                  5,
                  {
                    "pre_roll": "[15, 16, 13, 14]",
                    "index": "2",
                    "sample": "16"
                  },
                  "[15, 16, 13, 14]",
                  "Only the newest four samples (13 to 16) survive. Anything older is gone, which is the point."
                ]
              ]
            }
          ]
        ]
      },
      {
        "h": "False accepts and false rejects",
        "b": [
          [
            "p",
            "A threshold trades two kinds of error. A <b>false accept</b> is waking when nobody said the word (the speaker hears a television advertisement, and records). A <b>false reject</b> is ignoring a real command, and frustrates the owner. Lowering the threshold reduces rejects and increases accepts. For a microphone in a bedroom, false accepts matter most, because each one is a recording nobody intended."
          ],
          [
            "p",
            "<b>Worked example.</b> The model scores 50 frames a second. If the chance of a false accept on any one frame is 1 in 10 million (10<sup>&minus;7</sup>), then there are 50 &times; 86,400 = 4.32 million frames a day, and the expected number of false wake-ups is 4.32 million &times; 10<sup>&minus;7</sup> = <b>0.43 a day</b>, roughly one every two days. Improve the model tenfold and it drops to once in three weeks. That tiny per-frame probability is why such systems need extremely accurate models, and why a household still sees occasional false activations."
          ],
          [
            "slider",
            {
              "label": "False-accept probability per frame (as a power of ten)",
              "min": 4,
              "max": 10,
              "step": 1,
              "val": 7,
              "unit": "",
              "f": "function(x){var d = 50 * 86400 * Math.pow(10, -x); return 'p = 1 in 10^' + x + ' per frame: about ' + (d >= 1 ? d.toFixed(1) + ' false wake-ups a day' : '1 false wake-up every ' + (1 / d).toFixed(1) + ' days') + '.';}"
            }
          ],
          [
            "predict",
            {
              "q": "A wake-word model checks 50 frames per second and has a false-accept chance of 1 in 10 million per frame. About how many false activations a day?",
              "opts": [
                "About 0.4",
                "About 43",
                "About 4,300"
              ],
              "ans": 0,
              "why": "50 x 86,400 = 4.32 million frames, times 10^-7, is about 0.43 per day."
            }
          ],
          [
            "predict",
            {
              "q": "Lowering a wake-word threshold makes which error more common?",
              "opts": [
                "False accepts",
                "False rejects",
                "Neither"
              ],
              "ans": 0,
              "why": "A lower threshold accepts weaker matches, so more sounds that are not the wake word wake the device."
            }
          ]
        ]
      },
      {
        "h": "What is kept, and who can ask",
        "b": [
          [
            "p",
            "After the wake word, the request goes to the company's servers, where the audio (and the text it was turned into) may be stored in your account. Questions an engineer, and a user, should be able to answer: How long is it kept, and can you delete it? Is a human ever allowed to listen to samples (several companies disclosed in 2019 that contractors did)? Is there a <b>hardware mute switch</b> that disconnects the microphone electrically, so that no software fault can override it? What does it do when the network is down?"
          ],
          [
            "p",
            "The Arkansas case shows the last question. Data that a company holds can be requested by legal process, such as a warrant or a subpoena, and companies decide whether to comply. Data that was never stored cannot be handed over. This is the argument for <b>data minimization</b>: collect only what the feature needs, keep it for as long as the feature needs it, and make deletion real. Security researchers have also shown that speakers can be triggered by sounds people cannot hear, which is one more reason the wake word is not authentication."
          ],
          [
            "table",
            [
              "Question",
              "Where to find the answer"
            ],
            [
              [
                "What does the device hear?",
                "The product's privacy page and its settings: wake word on device, or always streaming?"
              ],
              [
                "What does it keep?",
                "The account's voice history page, and the retention settings"
              ],
              [
                "Who can ask for it?",
                "The company's published law-enforcement request policy and transparency report"
              ]
            ]
          ],
          [
            "predict",
            {
              "q": "What does a hardware mute switch provide that a software mute does not?",
              "opts": [
                "The microphone is physically disconnected, so no software fault can turn it on",
                "A louder speaker",
                "Faster responses"
              ],
              "ans": 0,
              "why": "A hardware switch removes the signal path itself, so it does not depend on the software being correct."
            }
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Calculate how many bytes of audio one 6-second spoken request takes at 16 kHz and 16 bits, before compression, and the size of a 2-second pre-roll buffer."
          ],
          [
            "hint",
            "2. A model has a false-accept chance of 1 in 100 million per frame at 50 frames a second. How many false activations a year?"
          ],
          [
            "hint",
            "3. Explain, in terms of the device pipeline, why it matters that the wake-word model runs on the device and not in the cloud."
          ],
          [
            "hint",
            "4. Write three design rules for a smart speaker that follow from the principle of data minimization."
          ]
        ]
      }
    ],
    "id": "7.3",
    "lessonFile": "7-3.html",
    "codehs": "Unit 7: Home and Consumer Electronics",
    "tags": [
      "Lesson 7.3"
    ]
  };

  D["7.4"] = {
    "title": "Wearables and the Data They Keep",
    "deck": "A fitness tracker records your heart rate, steps and sleep all day. That data can tell a story about where you were and when. To judge such a story you need to know how the sensors work, what they actually measure, and how they can be wrong.",
    "sections": [
      {
        "h": "The case",
        "b": [
          [
            "p",
            "In 2015 in Connecticut, a man said he was at home when his wife was killed. Investigators used data from her Fitbit, which had recorded her activity that morning, as part of the evidence about what happened. The data was compared with the story he had told."
          ],
          [
            "p",
            "A wearable is a sensor you wear all day. Its data is detailed, continuous, and personal. To weigh data like this, you have to understand what the device really measures."
          ]
        ]
      },
      {
        "h": "What it records",
        "b": [
          [
            "p",
            "A wearable's accelerometer counts steps, its optical sensor reads heart rate, and its clock time-stamps each sample. Together, these can show when you were moving, resting, or asleep."
          ],
          [
            "table",
            [
              "Sensor",
              "What it measures",
              "What it can reveal"
            ],
            [
              [
                "Accelerometer",
                "motion and steps",
                "when you were active"
              ],
              [
                "Optical heart sensor",
                "pulse",
                "stress, sleep, illness"
              ],
              [
                "GPS (some models)",
                "location",
                "where you went"
              ]
            ]
          ],
          [
            "p",
            "<b>Steps are inferred, not counted.</b> The accelerometer measures acceleration in three directions, 50 or more times a second, and the device's software computes the total magnitude. Walking produces a rhythmic peak at each footfall, and the algorithm counts peaks that are above a threshold and higher than their neighbors. Trace it on a short signal:"
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "magnitude = [1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                "steps = 0",
                "for i in range(1, len(magnitude) - 1):",
                "    if magnitude[i] > 1.4 and magnitude[i] > magnitude[i - 1] and magnitude[i] > magnitude[i + 1]:",
                "        steps = steps + 1",
                "print(steps)"
              ],
              "steps": [
                [
                  0,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]"
                  },
                  "",
                  "Acceleration readings in g. A resting sensor reads 1.0 (gravity); a footfall makes a spike."
                ],
                [
                  1,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "0"
                  },
                  "",
                  "No steps counted yet."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "0",
                    "i": "1"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "0",
                    "i": "1"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "0",
                    "i": "2"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "0",
                    "i": "2"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  4,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "2"
                  },
                  "",
                  "Count it."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "3"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "3"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "4"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "4"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "5"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "5"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "6"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "1",
                    "i": "6"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  4,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "2",
                    "i": "6"
                  },
                  "",
                  "Count it."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "2",
                    "i": "7"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  3,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "2",
                    "i": "7"
                  },
                  "",
                  "A step is a reading above the threshold and higher than both neighbours: a peak, not a plateau."
                ],
                [
                  2,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "2",
                    "i": "7"
                  },
                  "",
                  "Look at each reading that has a neighbour on both sides."
                ],
                [
                  5,
                  {
                    "magnitude": "[1.0, 1.1, 1.6, 1.1, 0.9, 1.0, 1.7, 1.0, 1.0]",
                    "steps": "2",
                    "i": "7"
                  },
                  "2",
                  "Two peaks (1.6 and 1.7) qualify, so two steps."
                ]
              ]
            }
          ],
          [
            "svg",
            "<svg viewBox=\"0 0 640 205\" role=\"img\" aria-label=\"a wavy acceleration signal with four peaks above a threshold counted as steps and one small bump ignored\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"201\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><polyline points=\"50,54 50,160 556,160\" fill=\"none\" stroke=\"#8B9AAE\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"102.9\" x2=\"550\" y2=\"102.9\" stroke=\"#FCA5A5\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"58\" y=\"96.9\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"start\">threshold 1.4 g</text><text x=\"44\" y=\"135.4\" font-size=\"10.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"end\">1 g</text><polyline points=\"50.0,131.4 55.0,129.3 60.0,131.9 65.0,133.1 70.0,129.5 75.0,127.4 80.0,127.7 85.0,122.3 90.0,111.2 95.0,102.1 100.0,94.5 105.0,84.8 110.0,79.3 115.0,84.7 120.0,94.6 125.0,102.2 130.0,111.2 135.0,122.2 140.0,127.7 145.0,127.4 150.0,129.4 155.0,133.1 160.0,132.0 165.0,129.3 170.0,131.3 175.0,133.6 180.0,130.9 185.0,129.3 190.0,132.1 195.0,132.4 200.0,128.0 205.0,125.5 210.0,124.2 215.0,116.6 220.0,105.0 225.0,97.6 230.0,93.3 235.0,88.4 240.0,89.1 245.0,98.7 250.0,108.9 255.0,114.5 260.0,120.8 265.0,128.5 270.0,130.6 275.0,128.4 280.0,128.9 285.0,128.7 290.0,121.0 295.0,112.2 300.0,111.8 305.0,116.4 310.0,119.9 315.0,124.5 320.0,130.2 325.0,129.8 330.0,123.6 335.0,118.4 340.0,112.4 345.0,99.4 350.0,84.8 355.0,77.8 360.0,76.4 365.0,77.1 370.0,85.0 375.0,100.0 380.0,112.1 385.0,117.9 390.0,124.1 395.0,130.6 400.0,131.2 405.0,129.0 410.0,131.1 415.0,133.5 420.0,131.1 425.0,129.4 430.0,132.2 435.0,133.2 440.0,129.9 445.0,129.3 450.0,131.5 455.0,128.7 460.0,122.0 465.0,117.7 470.0,113.2 475.0,103.6 480.0,95.7 485.0,96.2 490.0,99.9 495.0,102.6 500.0,109.4 505.0,119.8 510.0,125.3 515.0,125.8 520.0,128.9 525.0,132.8 530.0,131.5 535.0,129.2 540.0,131.6 545.0,133.5 550.0,130.7\" fill=\"none\" stroke=\"#5FD8DF\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"110.0\" cy=\"79.3\" r=\"5\" fill=\"#34D399\"/><circle cx=\"235.0\" cy=\"88.4\" r=\"5\" fill=\"#34D399\"/><circle cx=\"360.0\" cy=\"76.4\" r=\"5\" fill=\"#34D399\"/><circle cx=\"485.0\" cy=\"96.2\" r=\"5\" fill=\"#34D399\"/><circle cx=\"300.0\" cy=\"111.8\" r=\"5\" fill=\"none\" stroke=\"#FDD877\" stroke-width=\"2\"/><text x=\"300.0\" y=\"99.8\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">ignored: below the threshold</text><text x=\"320\" y=\"18\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">acceleration magnitude from a wrist sensor, 50 samples a second (2 s)</text><text x=\"320\" y=\"190\" font-size=\"11.5\" font-weight=\"700\" fill=\"#34D399\" text-anchor=\"middle\">green dots: four peaks above 1.4 g = four steps (about 2 a second)</text></svg>"
          ],
          [
            "p",
            "Because it counts <i>motion</i> that looks like walking, it can be fooled: pushing a stroller, riding on a bumpy road, or waving an arm while standing still can all add steps, and a slow shuffle that never passes the threshold can add none. Typical consumer step counts are good for trends and unreliable for exact counts. <b>Sampling:</b> walking is about 2 steps a second, so at 50 samples a second there are 25 samples per step, plenty to see each peak (the Nyquist rule of lesson 3.2 asks for far fewer)."
          ],
          [
            "predict",
            {
              "q": "In the step-counting method, a reading counts as a step when it is above the threshold and which other condition holds?",
              "opts": [
                "It is higher than both of its neighbors",
                "It is lower than its neighbors",
                "It is exactly 1.0 g"
              ],
              "ans": 0,
              "why": "The algorithm looks for peaks: values above the threshold and higher than the readings on either side."
            }
          ]
        ]
      },
      {
        "h": "Heart rate from light",
        "b": [
          [
            "p",
            "The optical heart sensor, <b>photoplethysmography (PPG)</b>, shines a green LED into the skin and measures the reflected light with a photodiode. Each heartbeat briefly changes the blood volume under the sensor, and so changes the light slightly, a small wave on top of a large steady level. The rate is found by counting the waves. A heart rate of 180 beats per minute is 3 Hz, so the sensor must sample well above 6 Hz, and wearables use about 25 to 100 Hz to resolve the shape."
          ],
          [
            "p",
            "The wave is tiny, so <b>motion</b> swamps it. Arm movement changes the light as much as a pulse does, so devices use the accelerometer to subtract motion, and heart-rate readings during vigorous exercise are the least reliable. Dark skin, tattoos, a loose strap and cold hands all change the signal. A tracker reports a number with great confidence even when the underlying signal is poor, which is why a reading is evidence to be weighed, not a measurement to be trusted blindly."
          ],
          [
            "predict",
            {
              "q": "A heart rate of 150 beats per minute is how many hertz?",
              "opts": [
                "2.5 Hz",
                "25 Hz",
                "150 Hz"
              ],
              "ans": 0,
              "why": "150 beats per minute / 60 = 2.5 beats per second = 2.5 Hz."
            }
          ]
        ]
      },
      {
        "h": "Time stamps",
        "b": [
          [
            "p",
            "A clock error or a device that is not worn can make the data look wrong. Investigators must check the device's clock and the company's records before trusting a timeline."
          ],
          [
            "p",
            "<b>Worked example.</b> A small crystal clock may be off by 20 parts per million, which is 20 &times; 10<sup>&minus;6</sup> &times; 86,400 = <b>1.7 seconds a day</b>. That is nothing for a step count, but over a year, without correction, it is about 10 minutes. Wearables normally set their clock from the phone each time they sync, and if a sync is missed, the time stamps of that period carry the drift. If a device's clock is 10 minutes slow, an event the data places at 9:00 really happened at 9:10, which could move it from before an important moment to after it. Timelines are also affected by the time zone, by the moment the data was uploaded versus recorded, and by whether the device was being worn."
          ],
          [
            "p",
            "<b>Data volume and battery.</b> One heart-rate value a second as a 4-byte number is 4 &times; 86,400 = 345,600 bytes, about <b>346 KB a day</b>, or 126 MB a year, before step counts, sleep stages and location. A 300 mAh battery at an average 1 mA lasts 300 hours, 12.5 days, which is why most wearables must be charged every week or two."
          ],
          [
            "predict",
            {
              "q": "A wearable's clock is 10 minutes slow. It shows an event at 9:00. When did it really happen?",
              "opts": [
                "9:10",
                "8:50",
                "9:00"
              ],
              "ans": 0,
              "why": "A slow clock lags behind real time, so the real time is later than the stamp: 9:10."
            }
          ]
        ]
      },
      {
        "h": "What this means for privacy and evidence",
        "b": [
          [
            "p",
            "Because the data is continuous and personal, it reveals much more than any one number: a sleep pattern shows when someone is home, a heart rate with a sudden rise shows stress or exertion, and GPS shows where someone has been. In the United States, health-privacy law (HIPAA) mostly covers healthcare providers and insurers, not most consumer device makers, so the company's own privacy policy is often the main rule that applies. As evidence, wearable data is a set of measurements that must be interpreted, and the questions to ask are the ones in this lesson: what does the sensor really measure, how accurate is it, was it worn, is the clock correct, and has the data been changed on its way from the device to the record?"
          ]
        ]
      },
      {
        "h": "Check yourself",
        "b": [
          [
            "hint",
            "1. Use the step algorithm on [1.0, 1.5, 1.0, 1.2, 1.8, 1.0, 1.45, 1.0] with the threshold 1.4. How many steps?"
          ],
          [
            "hint",
            "2. Explain three ways a step counter can report steps that did not happen, or miss steps that did."
          ],
          [
            "hint",
            "3. A tracker's clock gains 30 seconds a week. How far off is it after a year without syncing?"
          ],
          [
            "hint",
            "4. List four questions you would ask before relying on a wearable's data to decide what happened during a particular hour."
          ]
        ]
      }
    ],
    "id": "7.4",
    "lessonFile": "7-4.html",
    "codehs": "Unit 7: Home and Consumer Electronics",
    "tags": [
      "Lesson 7.4"
    ]
  };

  D["7.5"] = {
    "title": "Unit Check: Smart Home Privacy Audit",
    "deck": "This unit ends with an audit. Pick one device in a home and find out what it senses, what it sends, and what it keeps. This lesson gives you the method and a worked example to follow for your own audit.",
    "tags": [
      "Unit check"
    ],
    "sections": [
      {
        "h": "The method",
        "b": [
          [
            "p",
            "A privacy audit is an engineering document: it answers the same few questions for every device and ranks the answers by how much they matter. Five steps: <b>(1) Inventory</b> what the device senses and stores. <b>(2) Map</b> where the data goes. <b>(3) Score</b> the risks. <b>(4) Reduce</b> the biggest ones. <b>(5) Report</b> what you found and what you recommend."
          ]
        ]
      },
      {
        "h": "Steps 1 and 2: inventory and data-flow map",
        "b": [
          [
            "svg",
            "<svg viewBox=\"0 0 640 198\" role=\"img\" aria-label=\"a data-flow diagram for a video doorbell showing the camera, the home network, the maker's cloud, the phone app and other possible recipients\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"#8B9AAE\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"636\" height=\"194\" rx=\"10\" fill=\"#10141C\" stroke=\"#3A4658\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"38\" width=\"230\" height=\"118\" rx=\"10\" fill=\"#14110A\" stroke=\"#FDD877\" stroke-width=\"1.5\"/><text x=\"121\" y=\"32\" font-size=\"11\" font-weight=\"700\" fill=\"#FDD877\" text-anchor=\"middle\">INSIDE THE HOUSE</text><rect x=\"16\" y=\"60\" width=\"100\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"66.0\" y=\"84\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Camera + mic</text><text x=\"66.0\" y=\"102\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">video, audio</text><rect x=\"128\" y=\"60\" width=\"100\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"178.0\" y=\"84\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Home Wi-Fi</text><text x=\"178.0\" y=\"102\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">router</text><rect x=\"16\" y=\"108\" width=\"212\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#5FD8DF\" stroke-width=\"2\"/><text x=\"122.0\" y=\"132\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Doorbell button + chime</text><text x=\"122.0\" y=\"150\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">events</text><rect x=\"260\" y=\"38\" width=\"374\" height=\"118\" rx=\"10\" fill=\"#1A0F10\" stroke=\"#FCA5A5\" stroke-width=\"1.5\"/><text x=\"447\" y=\"32\" font-size=\"11\" font-weight=\"700\" fill=\"#FCA5A5\" text-anchor=\"middle\">OUTSIDE THE HOUSE (trust boundary crossed)</text><rect x=\"272\" y=\"60\" width=\"130\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#FCA5A5\" stroke-width=\"2\"/><text x=\"337.0\" y=\"84\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Maker's cloud</text><text x=\"337.0\" y=\"102\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">stores clips, 30 days</text><rect x=\"418\" y=\"60\" width=\"106\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#34D399\" stroke-width=\"2\"/><text x=\"471.0\" y=\"84\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Phone app</text><text x=\"471.0\" y=\"102\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">you, family</text><rect x=\"536\" y=\"60\" width=\"90\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"581.0\" y=\"84\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Others?</text><text x=\"581.0\" y=\"102\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">partners</text><rect x=\"272\" y=\"108\" width=\"352\" height=\"54\" rx=\"8\" fill=\"#151A24\" stroke=\"#3A4658\" stroke-width=\"2\"/><text x=\"448.0\" y=\"132\" font-size=\"12\" font-weight=\"700\" fill=\"#EAEFF6\" text-anchor=\"middle\">Possible: a cloud analysis service</text><text x=\"448.0\" y=\"150\" font-size=\"10\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">people, packages, faces: see the privacy policy</text><line x1=\"230\" y1=\"87\" x2=\"270\" y2=\"87\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"404\" y1=\"87\" x2=\"416\" y2=\"87\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"526\" y1=\"87\" x2=\"534\" y2=\"87\" stroke=\"#8B9AAE\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"320\" y=\"182\" font-size=\"11.5\" font-weight=\"400\" fill=\"#8B9AAE\" text-anchor=\"middle\">for every arrow ask: what data, why, how long, who sees it, what protects it</text></svg>"
          ],
          [
            "table",
            [
              "Data",
              "Collected by",
              "Sent to",
              "Kept for",
              "Who can see it",
              "Controls"
            ],
            [
              [
                "Video clips",
                "Camera",
                "Maker's cloud, your phone",
                "30 days (a typical plan)",
                "You, anyone you share with, the maker, possibly staff and partners",
                "Retention setting; shared-user list; motion zones"
              ],
              [
                "Audio",
                "Microphone",
                "Same",
                "Same, if enabled",
                "Same",
                "A switch to turn audio off"
              ],
              [
                "Motion and doorbell events",
                "Camera, button",
                "Cloud, phone",
                "Logs, often longer than video",
                "You, the maker",
                "Notification settings"
              ],
              [
                "Account and device details",
                "Setup",
                "Cloud",
                "As long as the account exists",
                "The maker",
                "Delete the account"
              ],
              [
                "Wi-Fi network name and signal",
                "Setup",
                "Cloud",
                "Unclear: check the policy",
                "The maker",
                "Use a separate IoT network"
              ]
            ]
          ],
          [
            "p",
            "<b>Worked example: how much is stored?</b> A doorbell camera streams video at 2 Mb/s and records 10 motion events a day of 5 minutes each. That is 50 minutes = 3,000 s, and 3,000 &times; 2 = 6,000 Mb = <b>750 MB a day</b>. At 30 days' retention that is 22.5 GB of video of your front yard and street, held on someone else's computer."
          ],
          [
            "predict",
            {
              "q": "A camera streams 2 Mb/s for a total of 50 minutes a day. About how much video is that per day?",
              "opts": [
                "About 750 MB",
                "About 75 MB",
                "About 7.5 GB"
              ],
              "ans": 0,
              "why": "50 min = 3,000 s. 3,000 s x 2 Mb/s = 6,000 Mb = 750 MB."
            }
          ]
        ]
      },
      {
        "h": "Step 3: score the risks",
        "b": [
          [
            "p",
            "Give each risk a <b>likelihood</b> from 1 (rare) to 5 (expected) and an <b>impact</b> from 1 (trivial) to 5 (severe), and multiply. Bands: 1 to 5 low, 6 to 12 medium, 13 to 25 high. Spend effort from the top down."
          ],
          [
            "trace",
            {
              "lang": "py",
              "code": [
                "devices = [('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                "for name, likelihood, impact in devices:",
                "    print(name, likelihood * impact)"
              ],
              "steps": [
                [
                  0,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]"
                  },
                  "",
                  "Each device gets a likelihood score and an impact score from 1 (low) to 5 (high)."
                ],
                [
                  1,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "doorbell camera",
                    "likelihood": "4",
                    "impact": "5"
                  },
                  "",
                  "Take each device in turn."
                ],
                [
                  2,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "doorbell camera",
                    "likelihood": "4",
                    "impact": "5"
                  },
                  "doorbell camera 20",
                  "Risk = likelihood times impact, so the highest scores are the ones to fix first."
                ],
                [
                  1,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "smart speaker",
                    "likelihood": "3",
                    "impact": "4"
                  },
                  "",
                  "Take each device in turn."
                ],
                [
                  2,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "smart speaker",
                    "likelihood": "3",
                    "impact": "4"
                  },
                  "smart speaker 12",
                  "Risk = likelihood times impact, so the highest scores are the ones to fix first."
                ],
                [
                  1,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "smart bulb",
                    "likelihood": "2",
                    "impact": "1"
                  },
                  "",
                  "Take each device in turn."
                ],
                [
                  2,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "smart bulb",
                    "likelihood": "2",
                    "impact": "1"
                  },
                  "smart bulb 2",
                  "Risk = likelihood times impact, so the highest scores are the ones to fix first."
                ],
                [
                  1,
                  {
                    "devices": "[('doorbell camera', 4, 5), ('smart speaker', 3, 4), ('smart bulb', 2, 1)]",
                    "name": "smart bulb",
                    "likelihood": "2",
                    "impact": "1"
                  },
                  "",
                  "Take each device in turn."
                ]
              ]
            }
          ],
          [
            "table",
            [
              "Risk",
              "Likelihood",
              "Impact",
              "Score",
              "Band"
            ],
            [
              [
                "Video accessed by someone who guesses or reuses the password",
                "3",
                "5",
                "15",
                "High"
              ],
              [
                "The maker keeps clips longer than you expect",
                "4",
                "3",
                "12",
                "Medium"
              ],
              [
                "A neighbor's or visitor's voice or face is recorded without consent",
                "5",
                "3",
                "15",
                "High"
              ],
              [
                "The device stops working when the company's service ends",
                "3",
                "2",
                "6",
                "Medium"
              ],
              [
                "Wi-Fi name and location logged",
                "4",
                "1",
                "4",
                "Low"
              ]
            ]
          ],
          [
            "p",
            "A <b>mitigation</b> lowers either factor. <b>Worked example:</b> the first risk scores 3 &times; 5 = 15. Turn on two-factor sign-in and keep the firmware updated, which lowers the likelihood from 3 to 2. Shorten retention to 7 days and limit sharing, which lowers the impact from 5 to 4. The <b>residual risk</b> is 2 &times; 4 = <b>8, medium</b>. Report both numbers, and say what is still left, so a reader can decide whether it is acceptable."
          ],
          [
            "predict",
            {
              "q": "A risk has likelihood 3 and impact 5. A control lowers the likelihood to 2 and the impact to 4. What is the new score?",
              "opts": [
                "8",
                "10",
                "15"
              ],
              "ans": 0,
              "why": "2 x 4 = 8, down from 3 x 5 = 15."
            }
          ]
        ]
      },
      {
        "h": "Rules and principles",
        "b": [
          [
            "p",
            "Several laws shape what a company may do with personal data, and a short overview helps you ask the right questions (this is a general summary, not legal advice). In the United States, <b>COPPA</b> restricts collecting data from children under 13, and <b>FERPA</b> protects student education records. California's <b>CCPA</b> and the European Union's <b>GDPR</b> give residents rights to know what a company holds, to have it deleted, and to opt out of some uses. Behind the details are shared principles: tell people what is collected, collect only what is needed, use it only for the stated purpose, keep it secure, delete it when it is no longer needed, and let people see and delete their own data."
          ]
        ]
      },
      {
        "h": "Step 5: the report",
        "b": [
          [
            "p",
            "A good audit report has the device and its purpose; the inventory table; the data-flow diagram; the scored risk table with the top three risks highlighted; the mitigations you recommend, with the residual score for each; and the settings you changed or would change. It states what you could not find out (for example, an unclear retention period) as a finding in its own right: if a company will not say how long it keeps video, that is itself a risk."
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
                "Smart-home hub",
                "A device that joins local devices and often runs rules locally."
              ],
              [
                "Trigger, condition, action",
                "The three parts of an automation rule."
              ],
              [
                "Local versus cloud control",
                "Decisions on the device or hub, versus on the maker's servers."
              ],
              [
                "Matter / Thread",
                "A cross-maker smart-home standard and a low-power IP mesh network."
              ],
              [
                "Attack surface",
                "Every way a system can be reached or tricked."
              ],
              [
                "Default credentials",
                "Factory passwords, a cause of mass compromises such as Mirai."
              ],
              [
                "Interlock",
                "A rule or device that stops a machine when it would be unsafe."
              ],
              [
                "Timeout",
                "A limit on how long a state may wait for a sensor."
              ],
              [
                "Wake word",
                "The phrase a speaker listens for before it sends audio out."
              ],
              [
                "False accept / false reject",
                "Waking when it should not; failing to wake when it should."
              ],
              [
                "Data minimization",
                "Collecting and keeping only what a feature needs."
              ],
              [
                "Retention",
                "How long data is kept."
              ],
              [
                "PPG",
                "Photoplethysmography: heart rate measured from reflected light."
              ],
              [
                "Clock drift",
                "A clock slowly gaining or losing time; 20 ppm is 1.7 s a day."
              ],
              [
                "Data-flow diagram",
                "A picture of where data originates, moves, is stored and goes."
              ],
              [
                "Trust boundary",
                "A line the data crosses when it leaves a system you control."
              ],
              [
                "Likelihood and impact",
                "How probable a harm is, and how bad; their product is a risk score."
              ],
              [
                "Mitigation / residual risk",
                "A step that lowers risk; what remains afterward."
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
                "Problem 1. A risk has likelihood 4 and impact 3. What is the score, and which band is it in (1 to 5 low, 6 to 12 medium, 13 to 25 high)?",
                "4 &times; 3 = <b>12</b>, the top of the <b>medium</b> band."
              ],
              [
                "Problem 2. A camera streams 3 Mb/s for 40 minutes a day and the maker keeps clips for 14 days. How much storage is that per camera?",
                "40 min = 2,400 s. 3 Mb/s &times; 2,400 s = 7,200 Mb = 900 MB a day. 900 MB &times; 14 = <b>12.6 GB</b>."
              ],
              [
                "Problem 3. A wake-word model has a false-accept chance of 1 in a million per frame at 50 frames a second. How many false activations a day?",
                "50 &times; 86,400 = 4.32 million frames. 4.32 million &times; 10<sup>&minus;6</sup> = <b>4.3 a day</b>."
              ],
              [
                "Problem 4. A washer's motor draws 600 W for 45 minutes. How much energy, in kWh?",
                "0.6 kW &times; 0.75 h = <b>0.45 kWh</b>."
              ],
              [
                "Problem 5. A tracker's clock has 50 ppm of error. How many seconds a day does it drift?",
                "50 &times; 10<sup>&minus;6</sup> &times; 86,400 = <b>4.3 s a day</b>."
              ],
              [
                "Problem 6. Count the steps in [1.0, 1.6, 1.0, 1.7, 1.5, 1.0] with a threshold of 1.4.",
                "The peaks above 1.4 that beat both neighbors are 1.6 and 1.7. The 1.5 is next to the higher 1.7, so it is not a peak. <b>2 steps</b>."
              ]
            ]
          ]
        ]
      },
      {
        "h": "Unit 7 quiz",
        "b": [
          [
            "predict",
            {
              "q": "A smart lock stops working when the internet is down. What design flaw is this?",
              "opts": [
                "The decision depends on the cloud when it should be local",
                "The lock is too heavy",
                "The lock uses Bluetooth"
              ],
              "ans": 0,
              "why": "A safety or access function should work locally, without depending on a remote server."
            }
          ],
          [
            "predict",
            {
              "q": "A washer must not spin with the door open. In state-machine terms, this is:",
              "opts": [
                "A transition to a safe state triggered by the door sensor",
                "A decoration",
                "A timer"
              ],
              "ans": 0,
              "why": "An interlock is a transition that moves the machine to a safe state when a sensor reading becomes unsafe."
            }
          ],
          [
            "predict",
            {
              "q": "Lowering a wake-word threshold generally causes:",
              "opts": [
                "More false accepts",
                "Fewer false accepts",
                "No change"
              ],
              "ans": 0,
              "why": "A lower threshold accepts weaker matches, so more non-wake sounds trigger the device."
            }
          ],
          [
            "predict",
            {
              "q": "A tracker's clock drifts 20 ppm. How far after 100 days?",
              "opts": [
                "About 173 s",
                "About 2 s",
                "About 20 minutes"
              ],
              "ans": 0,
              "why": "20e-6 x 86,400 x 100 = 172.8 s."
            }
          ],
          [
            "predict",
            {
              "q": "A risk is likelihood 5, impact 4. Its score and band?",
              "opts": [
                "20, high",
                "9, medium",
                "20, medium"
              ],
              "ans": 0,
              "why": "5 x 4 = 20, in the 13 to 25 high band."
            }
          ],
          [
            "predict",
            {
              "q": "Why does data minimization help privacy?",
              "opts": [
                "Data that is never collected or kept cannot be leaked or demanded",
                "It makes data bigger",
                "It encrypts data"
              ],
              "ans": 0,
              "why": "Not holding data removes the risk and the obligation."
            }
          ],
          [
            "predict",
            {
              "q": "What does a step-counting algorithm count?",
              "opts": [
                "Acceleration peaks above a threshold",
                "Each footprint",
                "Heartbeats"
              ],
              "ans": 0,
              "why": "It infers steps from peaks in the accelerometer signal."
            }
          ],
          [
            "predict",
            {
              "q": "Which is the strongest protection for a smart camera's video?",
              "opts": [
                "Two-factor sign-in, updates and short retention",
                "A longer camera name",
                "A louder chime"
              ],
              "ans": 0,
              "why": "These lower both the likelihood and the impact of exposure."
            }
          ]
        ]
      }
    ],
    "id": "7.5",
    "lessonFile": "7-5.html",
    "codehs": "Unit 7: Home and Consumer Electronics"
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
