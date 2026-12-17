/* Unit 10 Parsons puzzles (some MicroPython in Wokwi). Edit the steps here, then reload. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "10",
  title: "Unit 10: When Systems Fail",
  lessons: {
    "10.1": {
      title: "How Systems Fail",
      problems: [
        {
          title: "Chain of failure",
          story: "Put the steps of a small fault becoming a system failure, in order.",
          steps: [
            "A sensor gives one wrong reading",
            "The controller acts on the wrong reading",
            "The system's output goes outside its safe range",
            "The failure reaches the user"
          ],
          decoys: ["The sensor's case gets a scratch"],
          why: "Most failures start small. The danger comes when no check stops the chain before the output."
        },
        {
          title: "Types of failure",
          story: "Put these failure types in order, from the one that is easiest to notice to the one that is hardest.",
          steps: [
            "Total failure: the device stops and says so",
            "Partial failure: the device works but one feature is off",
            "Silent failure: the device gives a wrong answer and says nothing"
          ],
          decoys: [],
          why: "Silent failures are the most dangerous because nothing tells anyone something is wrong."
        },
        {
          title: "Find the root cause",
          story: "Put the steps of a root cause analysis, in order.",
          steps: [
            "Describe what happened, with the time and the data",
            "Ask why it happened, and write the answer",
            "Keep asking why until you reach a cause you can change",
            "Write the fix for that cause"
          ],
          decoys: [],
          why: "Asking why repeatedly moves from the symptom to the cause that can actually be fixed."
        },
        {
          title: "Design for failure",
          story: "Put the steps of designing a system that expects faults, in order.",
          steps: [
            "List the faults that are possible",
            "Decide what the system should do for each fault",
            "Build the check or the safe state for each fault",
            "Test each fault on purpose"
          ],
          decoys: ["Assume nothing will ever fail"],
          why: "A system designed for faults lists them, decides a safe response, and tests the response."
        }
      ]
    },
    "10.2": {
      title: "Case: Therac-25",
      problems: [
        {
          title: "What the machine did",
          story: "Put the steps of the Therac-25 failures as they are described in the case file, in order at a general level.",
          steps: [
            "The operator entered a treatment setting and then changed it quickly",
            "A software fault let the machine fire without the correct setup",
            "The machine delivered doses far higher than intended",
            "Patients were seriously injured, and the cause was found only after several incidents"
          ],
          decoys: ["The machine was painted a new color"],
          why: "Software faults and missing hardware checks combined to cause the accidents."
        },
        {
          title: "Why a software-only check was not enough",
          story: "Put the steps of why the older machines had hardware interlocks and the Therac-25 relied on software, in order.",
          steps: [
            "Older models had hardware locks that stopped unsafe settings",
            "The newer design removed some of those hardware locks",
            "The software was trusted to catch every unsafe state",
            "When the software had a fault, nothing else stopped the dose"
          ],
          decoys: [],
          why: "A safety check should not depend on one layer, especially when that layer is software."
        },
        {
          title: "What engineers should do",
          story: "Put the steps of a safety response to this kind of failure, in order.",
          steps: [
            "Investigate every reported incident",
            "Find the root cause in the design",
            "Add an independent hardware or software check",
            "Test the fix against the failure that caused the harm"
          ],
          decoys: [],
          why: "Investigate, find the cause, add an independent check, and test against the real failure."
        },
        {
          title: "Your own safety review",
          story: "Put the steps of reviewing a device you build for safety, in order.",
          steps: [
            "List what could cause harm",
            "Decide which checks stop each harm",
            "Make sure at least one check does not depend on the same software",
            "Test each check"
          ],
          decoys: ["Sell the device quickly"],
          why: "A review identifies harms, then independent checks, then tests them."
        }
      ]
    },
    "10.3": {
      title: "Case: Ariane 5 and the Overflow",
      problems: [
        {
          title: "What overflowed",
          story: "Put the steps of the Ariane 5 failure as it is described in the case file, in order at a general level.",
          steps: [
            "A 64-bit number was converted to a 16-bit number",
            "The value was too large for 16 bits",
            "The conversion overflowed and the software failed",
            "The rocket's guidance failed and the flight was lost"
          ],
          decoys: ["The rocket was painted red"],
          why: "The conversion had no range check. A value outside 16 bits broke the software."
        },
        {
          title: "Range check in Python",
          story: "Put the lines of a function that checks a value fits in a signed 16-bit range, in order.",
          steps: [
            "def to_int16(x):",
            "    if x < -32768 or x > 32767:",
            "        raise ValueError('out of range')",
            "    return int(x)"
          ],
          decoys: ["    return x * 2"],
          why: "The check runs before the conversion. A value outside the range raises an error instead of silently breaking."
        },
        {
          title: "Test the boundary",
          story: "Put the steps of testing a range check at its edges, in order.",
          steps: [
            "Test the largest valid value, 32767",
            "Test the smallest valid value, -32768",
            "Test one value above 32767",
            "Confirm the error is raised for the value above the range"
          ],
          decoys: [],
          why: "Errors happen at the edges, so test both edges and one value just outside."
        },
        {
          title: "Handle the error",
          story: "Put the steps of handling an out-of-range error safely, in order.",
          steps: [
            "Catch the error",
            "Keep the last safe value",
            "Log the error with the time",
            "Tell the operator the system needs attention"
          ],
          decoys: [],
          why: "A safe system catches the error, holds a safe value, logs it, and alerts someone."
        }
      ]
    },
    "10.4": {
      title: "Fail-Safe and Fail-Secure",
      problems: [
        {
          title: "Fail-safe door",
          story: "Put the steps of a fail-safe door lock during a power outage, in order.",
          steps: [
            "The power goes out",
            "The lock releases its hold",
            "People can leave the room",
            "The door opens freely until power returns"
          ],
          decoys: [],
          why: "A fail-safe design chooses the safe state for people, even when the power is gone."
        },
        {
          title: "Fail-secure door",
          story: "Put the steps of a fail-secure door during a power outage, in order.",
          steps: [
            "The power goes out",
            "The lock keeps its hold",
            "The door stays locked",
            "An emergency release lets people out"
          ],
          decoys: ["The door opens and closes by itself"],
          why: "A fail-secure design keeps the door locked, so it needs an emergency exit."
        },
        {
          title: "Choose for the room",
          story: "Put the steps of choosing between fail-safe and fail-secure for a server room, in order.",
          steps: [
            "Ask what is the greater harm: a stolen server or a blocked exit",
            "Choose fail-secure if theft is the greater risk",
            "Add an emergency exit that works without power",
            "Test the emergency exit"
          ],
          decoys: [],
          why: "The right choice depends on which harm is greater, and an exit must never depend on the lock alone."
        },
        {
          title: "Code a safe state",
          story: "Put the lines of a controller that moves to a safe state on a sensor fault, in order.",
          steps: [
            "if sensor_ok() is False:",
            "    valve.value(0)",
            "    state = 'safe'",
            "else:",
            "    state = 'run'"
          ],
          decoys: [],
          why: "On a fault, the controller closes the valve and enters the safe state. Otherwise it keeps running."
        }
      ]
    },
    "10.5": {
      title: "Watchdogs, Resets and Brownouts",
      problems: [
        {
          title: "A watchdog timer",
          story: "Put the steps of a watchdog timer recovering a frozen program, in order.",
          steps: [
            "The program feeds the watchdog each time through its loop",
            "The program freezes and stops feeding it",
            "The watchdog timer runs out",
            "The watchdog resets the microcontroller"
          ],
          decoys: ["The watchdog plays a sound"],
          why: "A watchdog resets the device when the program stops proving it is alive."
        },
        {
          title: "Brownout",
          story: "Put the steps of a brownout causing a reset, in order.",
          steps: [
            "The supply voltage drops below the chip's minimum",
            "The chip may behave unpredictably",
            "A brownout detector forces a reset",
            "The chip restarts cleanly once the voltage recovers"
          ],
          decoys: [],
          why: "A brownout detector protects the chip from running on a voltage that is too low to work safely."
        },
        {
          title: "Safe restart",
          story: "Put the steps of a device restarting safely after a reset, in order.",
          steps: [
            "Read the last saved state from memory",
            "Check the state is valid",
            "Set the outputs to a safe state",
            "Resume normal operation"
          ],
          decoys: [],
          why: "After a reset, the device checks its saved state and returns the outputs to safety before running."
        },
        {
          title: "Feed the watchdog in code",
          story: "Put the lines of a loop that feeds a watchdog, in order.",
          steps: [
            "while True:",
            "    read_sensors()",
            "    update_outputs()",
            "    wdt.feed()"
          ],
          decoys: [],
          why: "The watchdog is fed only after the work of each loop, so a frozen loop stops feeding it."
        }
      ]
    },
    "10.6": {
      title: "Redundancy and Voting",
      problems: [
        {
          title: "Three sensors, one answer",
          story: "Put the steps of three sensors voting on one reading, in order.",
          steps: [
            "Three sensors read the same value",
            "The system sorts the three readings",
            "The system takes the middle reading, the median",
            "The median is used, and a sensor far from it is flagged"
          ],
          decoys: ["The system uses the largest reading only"],
          why: "The median ignores one bad sensor, because it is always the middle of three."
        },
        {
          title: "Why not average?",
          story: "Put the steps of why the average can be fooled by one bad sensor, in order.",
          steps: [
            "One sensor reads a very large wrong value",
            "The average includes that value in its total",
            "The average moves far from the true value",
            "The median would have ignored that one bad value"
          ],
          decoys: [],
          why: "An average gives every value a say, so one extreme value moves it. The median does not."
        },
        {
          title: "Redundancy in code",
          story: "Put the lines of a median voter for three readings, in order.",
          steps: [
            "a, b, c = read_a(), read_b(), read_c()",
            "values = sorted([a, b, c])",
            "median = values[1]"
          ],
          decoys: ["median = values[0]"],
          why: "Sorting puts the three readings in order, and the middle one is the median."
        },
        {
          title: "The 737 MAX lesson",
          story: "Put the steps of why one sensor disagreement mattered in the 737 MAX case, in order, at a general level.",
          steps: [
            "A single angle sensor gave a wrong reading",
            "The system relied on that one sensor",
            "The system pushed the nose down in response",
            "The case showed the need for redundancy and clear pilot information"
          ],
          decoys: [],
          why: "Relying on one sensor left no way to catch its error. Redundancy and clear warnings are the lesson."
        }
      ]
    },
    "10.7": {
      title: "Unit Check: Failure Analysis Report",
      problems: [
        {
          title: "Analysis plan",
          story: "Put the steps of a failure analysis plan in order.",
          steps: [
            "Describe the failure and when it happened",
            "Find the root cause with the why chain",
            "List the checks that should have caught it",
            "Write the fix and how you will test it"
          ],
          decoys: ["Count the bolts on the device"],
          why: "The analysis moves from the failure to the cause, the missing checks, and the test that proves the fix."
        },
        {
          title: "Why chain",
          story: "Put the steps of a why chain in order for a device that overheated.",
          steps: [
            "The device overheated",
            "The fan stopped",
            "The fan's power wire came loose",
            "The connector was not checked during assembly"
          ],
          decoys: [],
          why: "A why chain ends at a cause that can be changed, such as the assembly check."
        },
        {
          title: "Test the fix",
          story: "Put the steps of testing a fix for an overheating device, in order.",
          steps: [
            "Run the device under the same load that caused the overheating",
            "Record the temperature over time",
            "Confirm the temperature stays under the limit",
            "Test with the fan blocked to confirm the safe state works"
          ],
          decoys: [],
          why: "Test the fix under the original conditions, and test the safe state for the worst case."
        },
        {
          title: "Write the report",
          story: "Put the parts of a failure analysis report in order.",
          steps: [
            "The failure summary",
            "The root cause",
            "The missing checks",
            "The fix, the tests, and what remains"
          ],
          decoys: ["A list of your favorite games"],
          why: "A failure report summarizes the failure, the cause, the missing checks, and the fix with its tests."
        }
      ]
    }
  }
};
