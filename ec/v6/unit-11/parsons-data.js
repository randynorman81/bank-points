/* Unit 11 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "11",
  title: "Unit 11: Crime and Justice",
  lessons: {
    "11.1": {
      title: "Sensors as Witnesses",
      problems: [
        {
          title: "What a sensor records",
          story: "Put the steps of a sensor recording an event, in order.",
          steps: [
            "The sensor detects a change in its environment",
            "It converts the change into a signal",
            "It stores or sends a record with a time",
            "The record can be checked later by people"
          ],
          decoys: ["The sensor records the color of the car's paint"],
          why: "A sensor is a witness that records a signal and a time. Its record is only as reliable as the sensor and its clock."
        },
        {
          title: "Clock matters",
          story: "Put the steps of why a wrong clock can ruin a sensor record, in order.",
          steps: [
            "Two sensors record the same event",
            "Their clocks disagree by a few seconds",
            "The order of events looks wrong",
            "The record can point to the wrong person or place"
          ],
          decoys: [],
          why: "Evidence depends on time. Synchronized clocks are part of the record's reliability."
        },
        {
          title: "Who checks the record?",
          story: "Put the steps of checking a sensor record before it is used as evidence, in order.",
          steps: [
            "Confirm the sensor's calibration and maintenance log",
            "Confirm the clock was correct",
            "Compare the record with other sources",
            "Report the limits of the record"
          ],
          decoys: ["Trust the first record without questions"],
          why: "A record should be checked against its tools, its clock, and other sources before anyone relies on it."
        },
        {
          title: "Record and retain",
          story: "Put the steps of how long sensor data is kept, in order, from collection to deletion.",
          steps: [
            "Data is collected and stored",
            "A retention policy sets how long it is kept",
            "The data is reviewed or used when needed",
            "The data is deleted when the policy ends"
          ],
          decoys: [],
          why: "A retention policy controls how long records exist, which affects both privacy and evidence."
        }
      ]
    },
    "11.2": {
      title: "Gunshot Detection by Sound",
      problems: [
        {
          title: "Locate the sound",
          story: "Put the steps of locating a sound with several microphones, in order.",
          steps: [
            "Several microphones hear the same sound",
            "Each microphone records the time it heard the sound",
            "The system finds the difference in arrival times between microphones",
            "The system estimates the location from those time differences"
          ],
          decoys: ["The system guesses from the color of the microphones"],
          why: "Time difference of arrival locates a sound. The sound reaches each microphone at a slightly different time."
        },
        {
          title: "Why time matters",
          story: "Put the steps of why a microphone's clock error changes the location, in order.",
          steps: [
            "The sound travels at about 343 meters per second in air",
            "A 1 millisecond clock error is about 34 centimeters of error",
            "Errors add up across microphones",
            "The estimated location moves away from the true location"
          ],
          decoys: [],
          why: "Sound is slow, so small timing errors become large distance errors."
        },
        {
          title: "Filter the false alarms",
          story: "Put the steps of filtering a bang that is not a gunshot, in order.",
          steps: [
            "The system detects a loud sound",
            "It compares the sound's shape with known patterns",
            "A firework or a car backfire may match part of the pattern",
            "The system flags the sound for a human to review"
          ],
          decoys: [],
          why: "Detection systems need human review, because many loud sounds look similar to gunshots."
        },
        {
          title: "What the system cannot do",
          story: "Put the steps of a limit of sound detection, in order.",
          steps: [
            "The system works only where microphones are installed",
            "Wind, traffic, or buildings can change the sound",
            "The result is an estimate, not a certainty",
            "The result must be checked against other evidence"
          ],
          decoys: [],
          why: "A sound location is an estimate with error bars. It should never be the only evidence."
        }
      ]
    },
    "11.3": {
      title: "License Plate Readers",
      problems: [
        {
          title: "Read a plate",
          story: "Put the steps of a license plate reader capturing and reading a plate, in order.",
          steps: [
            "The camera captures an image of the vehicle",
            "The software finds the plate in the image",
            "The software reads the characters",
            "The reader stores the plate, time, and location"
          ],
          decoys: ["The camera plays music for the driver"],
          why: "A plate reader finds the plate, reads it, and stores a record with a time and place."
        },
        {
          title: "Where errors come from",
          story: "Put the steps of how a plate misread can happen, in order.",
          steps: [
            "Dirt, glare, or an angle hides a character",
            "The software reads a similar character, such as 8 for B",
            "The stored plate does not match the real plate",
            "A person who checks the image can catch the error"
          ],
          decoys: [],
          why: "Small visual changes can cause a misread, which is why a human check matters."
        },
        {
          title: "Retention and access",
          story: "Put the steps of a plate record's life, in order.",
          steps: [
            "The reader stores the record",
            "A policy sets how long records are kept",
            "Access is limited to people with a reason",
            "The record is deleted when the policy ends"
          ],
          decoys: [],
          why: "Retention and access rules determine how much a stored record can reveal about people."
        },
        {
          title: "A hit is not an arrest",
          story: "Put the steps of an alert from a plate reader, in order.",
          steps: [
            "The reader matches a plate to a list",
            "The system sends an alert",
            "A person checks the image and the list entry",
            "Officers decide what to do after the check"
          ],
          decoys: ["The system issues a ticket automatically"],
          why: "An alert is a lead to check. A person has to confirm it before anything happens."
        }
      ]
    },
    "11.4": {
      title: "Ankle Monitors and GPS Gaps",
      problems: [
        {
          title: "How a GPS track is made",
          story: "Put the steps of a GPS ankle monitor recording a location, in order.",
          steps: [
            "The GPS receiver gets signals from satellites",
            "It calculates its position",
            "It stores the position with a time",
            "It sends the record when it has a connection"
          ],
          decoys: ["It sends the record by carrier pigeon"],
          why: "A GPS track is a series of stored positions with times, sent when a connection is available."
        },
        {
          title: "Why the track has gaps",
          story: "Put the steps of how a gap appears in a GPS track, in order.",
          steps: [
            "The device goes inside a building or underground",
            "The GPS signal is blocked",
            "No position is recorded during that time",
            "The track shows a gap that may not mean a violation"
          ],
          decoys: [],
          why: "Buildings block satellite signals, so a gap in the track does not always mean the person did anything wrong."
        },
        {
          title: "Check the gap",
          story: "Put the steps of checking a gap in a track before drawing a conclusion, in order.",
          steps: [
            "Look at the locations before and after the gap",
            "Check the device's battery and signal logs",
            "Check whether the gap matches a known building or area",
            "Report the gap with its limits"
          ],
          decoys: [],
          why: "A careful review checks the device logs and the surroundings before it calls a gap a violation."
        },
        {
          title: "Privacy of the track",
          story: "Put the steps of limiting access to a monitoring track, in order.",
          steps: [
            "Define who may see the track and why",
            "Limit access to those people",
            "Log each time the track is viewed",
            "Delete the track when the purpose ends"
          ],
          decoys: [],
          why: "A location history reveals a lot about a person, so access and retention must be limited."
        }
      ]
    },
    "11.5": {
      title: "Facial Recognition and Error Rates",
      problems: [
        {
          title: "How a match is made",
          story: "Put the steps of a facial recognition system making a match, in order.",
          steps: [
            "The camera captures a face",
            "The system turns the face into a set of numbers",
            "It compares those numbers with stored faces",
            "It reports the best match and a confidence score"
          ],
          decoys: ["It reports the best match by the color of the shirt"],
          why: "The system compares numbers, not pictures. The score is a comparison, not a certainty."
        },
        {
          title: "Two kinds of error",
          story: "Put the steps of the two error types in order, from the one that wrongly matches a person to the one that misses a true match.",
          steps: [
            "False match: the system matches the wrong person",
            "False non-match: the system misses the right person",
            "Each error type has its own cost to people"
          ],
          decoys: [],
          why: "A system has two error rates, and each one harms people in a different way."
        },
        {
          title: "Why error rates differ by group",
          story: "Put the steps of how error rates can differ across groups, in order.",
          steps: [
            "The training images may not represent every group equally",
            "The system performs better on groups it saw more often",
            "Error rates can be higher for some groups",
            "Testing must report error rates for each group"
          ],
          decoys: [],
          why: "Unequal training data can produce unequal error rates. Good testing reports the rates for each group."
        },
        {
          title: "Set a threshold",
          story: "Put the steps of choosing a match threshold, in order.",
          steps: [
            "Lower the threshold to find more matches",
            "Watch the false match rate go up",
            "Raise the threshold to reduce false matches",
            "Choose the threshold that matches the stakes of the use"
          ],
          decoys: ["Set the threshold to whatever is the default"],
          why: "The threshold trades false matches against missed matches. The right setting depends on the stakes."
        }
      ]
    },
    "11.6": {
      title: "Unit Check: Evidence Audit",
      problems: [
        {
          title: "Audit plan",
          story: "Put the steps of an evidence audit of a sensor system, in order.",
          steps: [
            "Identify the sensor and the record it produces",
            "Check the clock, the calibration, and the maintenance log",
            "Compare the record with another source",
            "Write the limits and the level of confidence"
          ],
          decoys: ["Count the number of wires in the cable"],
          why: "An audit checks the record's source, its tools, its corroboration, and its limits."
        },
        {
          title: "Rate the evidence",
          story: "Put these records in order, from the strongest evidence to the weakest.",
          steps: [
            "A calibrated sensor record that a second source confirms",
            "A calibrated sensor record with no second source",
            "An uncalibrated sensor record with an unknown clock"
          ],
          decoys: [],
          why: "Calibration and corroboration make a record stronger. An unknown clock makes it weak."
        },
        {
          title: "Find the error",
          story: "Put the steps of finding a misread in a plate record, in order.",
          steps: [
            "Look at the stored image",
            "Compare the image with the stored plate text",
            "Find the character that differs",
            "Record the error and the cause"
          ],
          decoys: [],
          why: "Checking the image against the stored text finds the misread."
        },
        {
          title: "Write the audit",
          story: "Put the parts of an evidence audit report in order.",
          steps: [
            "The system and its records",
            "The checks you ran and their results",
            "The errors and limits you found",
            "Your confidence in the record and the reason"
          ],
          decoys: ["A list of the local weather"],
          why: "An audit report states the system, the checks, the errors, and the confidence with its reason."
        }
      ]
    }
  }
};
