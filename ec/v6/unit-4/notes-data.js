/* Notes for the v6 course, Unit 4: Python I: Inputs, Outputs and Timing. Rendered by ../../notes-engine.js */
(function () {
  var D = (window.NOTES_DATA = window.NOTES_DATA || {});

  /* Shared wiring picture: Raspberry Pi Pico with the pins this unit uses. */
  var PICO_WIRING = '<svg viewBox="0 0 520 220" role="img" aria-label="Raspberry Pi Pico wiring: LED on GP15, button on GP14, potentiometer on GP26"><rect x="180" y="20" width="160" height="180" rx="10" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="260" y="48" font-size="14" font-weight="700" fill="#EAEFF6" text-anchor="middle">Raspberry Pi Pico</text><text x="200" y="80" font-size="12" fill="#FDD877">GP15</text><text x="200" y="120" font-size="12" fill="#FDD877">GP14</text><text x="200" y="160" font-size="12" fill="#FDD877">GP26 (ADC0)</text><text x="320" y="80" font-size="12" fill="#B7C3D4" text-anchor="end">3V3</text><text x="320" y="120" font-size="12" fill="#B7C3D4" text-anchor="end">GND</text><path d="M180 80 H120 V120 H90" fill="none" stroke="#8B9AAE" stroke-width="2"/><path d="M180 120 H130 V150 H90" fill="none" stroke="#8B9AAE" stroke-width="2"/><path d="M180 160 H40" fill="none" stroke="#8B9AAE" stroke-width="2"/><rect x="20" y="100" width="70" height="30" rx="5" fill="#151A24" stroke="#FCA5A5" stroke-width="2"/><text x="55" y="120" font-size="11" fill="#EAEFF6" text-anchor="middle">LED + resistor</text><rect x="20" y="136" width="70" height="30" rx="5" fill="#151A24" stroke="#5FD8DF" stroke-width="2"/><text x="55" y="156" font-size="11" fill="#EAEFF6" text-anchor="middle">button</text><rect x="20" y="172" width="70" height="30" rx="5" fill="#151A24" stroke="#FDD877" stroke-width="2"/><text x="55" y="192" font-size="11" fill="#EAEFF6" text-anchor="middle">pot (dial)</text></svg>';

  D["4.1"] = {
    id: "4.1", lessonFile: "4-1.html", codehs: "Unit 4: Python I",
    title: "Blink an LED", tags: ["Lesson 4.1"],
    deck: "Your first embedded Python program turns a light on and off. Every program in this unit is a version of this loop.",
    sections: [
      { h: "The microcontroller and the program", b: [
        ["p", "The Raspberry Pi Pico runs MicroPython, a small version of Python built for microcontrollers. Your program runs on the Pico itself, not on your computer, so it keeps running when the Wokwi window is closed in a real circuit."],
        ["p", "A pin is a metal leg on the Pico. You tell MicroPython whether a pin is an output (sends voltage out) or an input (reads voltage in)."],
        ["svg", PICO_WIRING, "The wiring for this unit. The LED uses GP15, the button uses GP14, and the potentiometer uses GP26."]
      ]},
      { h: "Import and set up", b: [
        ["p", "MicroPython brings in hardware tools with import. The Pin class controls the pins, and sleep pauses the program for a set time."],
        ["code", "py", "from machine import Pin\nfrom time import sleep\n\nled = Pin(15, Pin.OUT)"],
        ["p", "Pin(15, Pin.OUT) means: pin 15 is an output. led.value(1) turns it on, and led.value(0) turns it off."]
      ]},
      { h: "The forever loop", b: [
        ["code", "py", "while True:\n    led.value(1)\n    sleep(0.5)\n    led.value(0)\n    sleep(0.5)"],
        ["p", "while True: means repeat forever. The indented lines run again and again. sleep(0.5) waits half a second, so the LED is on for half a second and off for half a second."],
        ["predict", { q: "The LED is on for 0.5 seconds, then off for 0.5 seconds. How long does one full blink (on and off) take?", code: "while True:\n    led.value(1)\n    sleep(0.5)\n    led.value(0)\n    sleep(0.5)", lang: "py", opts: ["0.5 seconds", "1 second", "2 seconds"], ans: 1, why: "On for 0.5 s plus off for 0.5 s is 1 full second per blink." }],
        ["order", { q: "Put these lines in the order that makes an LED blink on and off forever.", lines: ["from machine import Pin", "from time import sleep", "led = Pin(15, Pin.OUT)", "while True:", "    led.value(1)", "    sleep(0.5)", "    led.value(0)", "    sleep(0.5)"], why: "Imports and setup come first, then the loop.", hint: "Imports and pin setup must come before the loop uses them." }]
      ]}
    ]
  };

  D["4.2"] = {
    id: "4.2", lessonFile: "4-2.html", codehs: "Unit 4: Python I",
    title: "Read a Button", tags: ["Lesson 4.2"],
    deck: "Output sends a signal out. Input reads one in. A button is the simplest input, and every alarm, microwave, and elevator uses one.",
    sections: [
      { h: "Input and pull-up", b: [
        ["p", "A button connects a pin to ground when you press it. A pull-up resistor keeps the pin at HIGH until the button pulls it LOW. In MicroPython, Pin.PULL_UP turns the resistor on inside the Pico."],
        ["code", "py", "button = Pin(14, Pin.IN, Pin.PULL_UP)"],
        ["p", "With a pull-up, the button reads 1 when it is up and 0 when it is pressed. This is the opposite of what many people expect."]
      ]},
      { h: "Reading the button", b: [
        ["code", "py", "while True:\n    if button.value() == 0:\n        led.value(1)\n    else:\n        led.value(0)"],
        ["predict", { q: "With the pull-up wiring, what does button.value() return when the button is pressed?", code: "button = Pin(14, Pin.IN, Pin.PULL_UP)", lang: "py", opts: ["1", "0", "True"], ans: 1, why: "Pressing the button connects the pin to ground, so it reads 0." }],
        ["warn", "Common mistake: writing button.value() == 1 for pressed. With a pull-up, that check is true when the button is released."]
      ]},
      { h: "Read it once per loop", b: [
        ["p", "The loop checks the button again every time it runs. If the loop is fast, the Pico will check thousands of times a second. That is fine for a button, but it means the program must not do slow work inside the loop."],
        ["hint", "Try it: change the LED so it turns on when the button is NOT pressed. What value do you test for?"]
      ]}
    ]
  };

  D["4.3"] = {
    id: "4.3", lessonFile: "4-3.html", codehs: "Unit 4: Python I",
    title: "Loops and Counters", tags: ["Lesson 4.3"],
    deck: "A counter keeps track of how many times something happened. Embedded systems use counters to count pulses, steps, and presses.",
    sections: [
      { h: "A variable that changes", b: [
        ["p", "A variable holds a value that can change. A counter starts at 0 and goes up by one each time something happens."],
        ["code", "py", "presses = 0\n\nwhile True:\n    if button.value() == 0:\n        presses = presses + 1\n        sleep(0.3)"],
        ["p", "The sleep(0.3) stops one press from being counted many times. This is called debouncing. Mechanical buttons bounce for a few milliseconds when pressed."]
      ]},
      { h: "Trace it", b: [
        ["trace", { lang: "py", code: ["presses = 0", "for i in range(3):", "    presses = presses + 1", "print(presses)"], steps: [[0, { presses: 0 }, "", "presses starts at 0."], [1, { presses: 0, i: 0 }, "", "range(3) gives 0, 1, 2. The loop runs three times."], [2, { presses: 1, i: 0 }, "", "Add 1 to presses."], [1, { presses: 1, i: 1 }, "", "Next time through, i is 1."], [2, { presses: 2, i: 1 }, "", "Add 1 again."], [1, { presses: 2, i: 2 }, "", "Last time, i is 2."], [2, { presses: 3, i: 2 }, "", "Add 1 for the third time."], [3, { presses: 3, i: 2 }, "3", "print shows the final count."]] }],
        ["hint", "Step through the trace above, then predict: what does the program print if range(5) is used instead?"]
      ]},
      { h: "Counting with while", b: [
        ["p", "A for loop counts a set number of times. A while True loop runs forever, so the counter must be checked inside the loop to stop, or the program must be interrupted another way. Both patterns appear in embedded code."],
        ["order", { q: "Put the lines in order so the counter goes up by one every time the button is pressed.", lines: ["presses = 0", "while True:", "    if button.value() == 0:", "        presses = presses + 1", "        sleep(0.3)"], why: "The counter starts before the loop and changes inside it.", hint: "Set the counter before the loop, not inside it." }]
      ]}
    ]
  };

  D["4.4"] = {
    id: "4.4", lessonFile: "4-4.html", codehs: "Unit 4: Python I",
    title: "Read a Sensor", tags: ["Lesson 4.4"],
    deck: "A potentiometer is a dial that changes resistance. The Pico's analog pin reads that change as a number. Every sensor in Unit 3 works the same way.",
    sections: [
      { h: "The ADC in MicroPython", b: [
        ["p", "The ADC (analog-to-digital converter) reads a voltage from 0 V to 3.3 V. In MicroPython, pot.read_u16() returns a number from 0 (0 V) to 65535 (3.3 V)."],
        ["code", "py", "from machine import ADC, Pin\n\npot = ADC(Pin(26))\nraw = pot.read_u16()"],
        ["p", "The number is a scaled reading, not a voltage. To find the voltage, multiply by 3.3 and divide by 65535."]
      ]},
      { h: "Converting to volts", b: [
        ["code", "py", "volts = raw * 3.3 / 65535"],
        ["predict", { q: "The dial is turned fully up, so raw is 65535. What is volts?", code: "volts = raw * 3.3 / 65535", lang: "py", opts: ["0.0", "1.65", "3.3"], ans: 2, why: "65535 times 3.3 divided by 65535 is exactly 3.3 V." }],
        ["slider", { label: "Dial position (raw value)", min: 0, max: 65535, step: 1, val: 32768, unit: "", f: "function (x) { return 'Voltage: ' + (x * 3.3 / 65535).toFixed(2) + ' V'; }" }],
        ["warn", "Common mistake: forgetting to divide by 65535. The raw number can be thousands, which is not a voltage."]
      ]},
      { h: "Reading in a loop", b: [
        ["code", "py", "while True:\n    raw = pot.read_u16()\n    volts = raw * 3.3 / 65535\n    print(volts)\n    sleep(0.2)"],
        ["p", "Printing once every 0.2 seconds gives a readable stream of values. Printing faster than you can read is useless, and it can slow the Pico."]
      ]}
    ]
  };

  D["4.5"] = {
    id: "4.5", lessonFile: "4-5.html", codehs: "Unit 4: Python I",
    title: "Dim an LED with PWM", tags: ["Lesson 4.5"],
    deck: "A digital pin is only fully on or fully off. PWM (pulse-width modulation) switches it on and off very fast, so the LED looks dimmer or brighter.",
    sections: [
      { h: "How PWM fakes an analog level", b: [
        ["p", "PWM sends a pulse train. The duty cycle is the percent of each cycle the pin is HIGH. A 50% duty cycle looks about half as bright, because your eye averages the on and off time."],
        ["svg", '<svg viewBox="0 0 540 150" role="img" aria-label="Three PWM waves at 25, 50 and 75 percent duty cycle"><g fill="none" stroke="#5FD8DF" stroke-width="2.5"><path d="M20 40 H60 V20 H90 V40 H120"/><path d="M20 40 V40"/></g><text x="130" y="36" font-size="12" fill="#B7C3D4">25% high</text><g fill="none" stroke="#FDD877" stroke-width="2.5"><path d="M20 90 H60 V70 H120 V90 H150"/></g><text x="160" y="86" font-size="12" fill="#B7C3D4">50% high</text><g fill="none" stroke="#FCA5A5" stroke-width="2.5"><path d="M20 140 H40 V120 H160 V140 H190"/></g><text x="200" y="136" font-size="12" fill="#B7C3D4">75% high</text></svg>', "Same frequency, different duty cycles. The LED looks brighter when the pin is HIGH for a larger share of each cycle."],
        ["p", "Lesson 4.5 uses the PWM class, which makes the pin do this pulse train for you without a loop."]
      ]},
      { h: "Setting PWM in MicroPython", b: [
        ["code", "py", "from machine import PWM, Pin\n\npwm = PWM(Pin(15))\npwm.freq(1000)\npwm.duty_u16(32768)"],
        ["p", "freq(1000) sets 1,000 pulses per second. duty_u16 takes 0 (always off) to 65535 (always on). 32768 is about half."],
        ["predict", { q: "What does duty_u16(0) do to the LED?", code: "pwm.duty_u16(0)", lang: "py", opts: ["Full brightness", "Half brightness", "Off"], ans: 2, why: "A duty of 0 means the pin is never HIGH, so the LED stays off." }],
        ["hint", "Try it: set the duty to 16384, then 49152. Which one is brighter, and what percent of full is each?"]
      ]},
      { h: "Dim with a button", b: [
        ["p", "Combining the button with PWM lets one press step the brightness up. Each press adds a fixed amount to the duty cycle. The % 65536 keeps the level in range: after the top value, it wraps back to 0."],
        ["order", { q: "Put the lines in order so a button press makes the LED one step brighter.", lines: ["level = 0", "pwm = PWM(Pin(15))", "pwm.freq(1000)", "while True:", "    if button.value() == 0:", "        level = (level + 8192) % 65536", "        pwm.duty_u16(level)", "        sleep(0.3)"], why: "Setup first, then the loop that reads the button and changes the level.", hint: "The duty must be set after the level changes." }]
      ]}
    ]
  };

  D["4.6"] = {
    id: "4.6", lessonFile: "4-6.html", codehs: "Unit 4: Python I",
    title: "Print to the Serial Monitor", tags: ["Lesson 4.6"],
    deck: "print sends text to the Serial Monitor. Your program talks to you through it, and debugging an embedded system often means reading what it prints.",
    sections: [
      { h: "print", b: [
        ["p", "In Wokwi, the Serial Monitor panel shows everything the Pico prints. print() works the same in MicroPython as in regular Python."],
        ["code", "py", "print('Hello from the Pico')\nprint('Temperature:', 21.5, 'C')"],
        ["p", "print can take several values separated by commas. It puts a space between them and starts a new line at the end."],
        ["predict", { q: "What does print('Count:', 3) show on the Serial Monitor?", code: "print('Count:', 3)", lang: "py", opts: ["Count:3", "Count: 3", "Count:, 3"], ans: 1, why: "print puts one space between the values, so the output is Count: 3." }]
      ]},
      { h: "Printing sensor values", b: [
        ["code", "py", "while True:\n    raw = pot.read_u16()\n    print('raw =', raw)\n    sleep(0.5)"],
        ["p", "Labels make output easy to read. A line like raw = 40000 is clear. A line that shows only 40000 is harder to understand later."],
        ["warn", "Printing inside a very fast loop floods the Serial Monitor. Use sleep to slow the loop when you print."]
      ]},
      { h: "Debugging with print", b: [
        ["p", "When something does not work, print the values before and after a line. If a value is wrong, you have found the line that changed it. This is the simplest way to debug, and it works on every embedded system."],
        ["hint", "If the LED never turns on, print the button value. If the value never changes, the wiring or the pin number is wrong, not the loop."]
      ]}
    ]
  };

  D["4.7"] = {
    id: "4.7", lessonFile: "4-7.html", codehs: "Unit 4: Python I",
    title: "Unit Check: Dimmer Switch", tags: ["Unit check"],
    deck: "This unit ends with one circuit that uses every idea: a button, a counter, a sensor, PWM, and print.",
    sections: [
      { h: "Build it", b: [
        ["p", "Build a dimmer. The potentiometer sets the brightness, the button turns the light on and off, and the Serial Monitor prints the current brightness as a percent."],
        ["p", "Brightness percent is the raw value divided by 65535, then multiplied by 100."],
        ["order", { q: "Put the lines in an order that makes the dimmer work: read the dial, set the brightness, then print it.", lines: ["pot = ADC(Pin(26))", "pwm = PWM(Pin(15))", "pwm.freq(1000)", "while True:", "    raw = pot.read_u16()", "    pwm.duty_u16(raw)", "    print('percent =', raw * 100 // 65535)", "    sleep(0.1)"], why: "Setup first, then the loop: read, set, print, and wait.", hint: "The dial must be read before its value is used." }]
      ]},
      { h: "Check yourself", b: [
        ["p", "Explain how the program turns a raw dial reading into a brightness. Name the pin that reads the dial and the pin that drives the LED."],
        ["hint", "A strong answer names GP26 for the dial, GP15 for the LED, and says the duty cycle follows the raw number."]
      ]}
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
