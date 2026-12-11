/* Help topics for the Pico editor (the clickable bubbles). A topic is  add(id, category, title, [sections], keywords)
   and a section is one of: { p } { ex: [lines] } { anno: [[code, meaning]] } { list } { steps } { rows, head } { good } { warn } { links } { svg } */
(function (root) {
  "use strict";
  var T = root.ARD_TIPS = { topics: {}, order: [], cats: [] };
  function cat(name) { T.cats.push(name); return name; }
  function add(id, c, title, sections, keys) { T.topics[id] = { id: id, cat: c, title: title, sections: sections, keys: keys || "" }; T.order.push(id); }

  var ED = cat("Using this editor");
  add("tour", ED, "How does this editor work? (start here)", [
    { p: "The editor has three parts: your **circuit** (the Pico and breadboard in the middle), your **code** (on the right), and the **Shell** under the code, where `print()` messages and error messages appear." },
    { steps: ["Drag parts from the toolbar onto the breadboard.", "Drag from a pin on the Pico (or a breadboard hole) to another hole to make a **wire**.", "Type your MicroPython in the code box.", "Click **Start Simulation**. Your program runs on the simulated Pico, and the LEDs, buzzers and motors in your circuit react."] },
    { good: "Hover over any pin or leg to see what it is. Green dots on a leg mean it is plugged in. Red means it is not." },
    { links: ["pico", "skeleton", "startsim", "errors"] }
  ], "start tour begin how editor work");
  add("dragpart", ED, "How do I add, move, rotate or delete a part?", [
    { list: ["**Add:** click a part in the toolbar, hold the mouse button, and drag it onto the breadboard.", "**Move:** drag the part. It snaps into the holes.", "**Rotate:** click the part and press **R**.", "**Delete:** click the part (or a wire) and press **Delete**."] },
    { links: ["makewire", "plugged"] }
  ], "drag add move rotate delete part");
  add("plugged", ED, "How do I know a part is plugged in?", [
    { p: "Each leg has a small dot. **Green** means it is in a breadboard hole or connected to a pin. **Red** means it is floating in the air and not connected to anything." }
  ], "plugged green red dot leg hole");
  add("makewire", ED, "How do I make a wire?", [
    { p: "Press on a pin of the Pico or a breadboard hole and drag to another hole. Release to make the wire. Click a wire and press **Delete** to remove it." },
    { good: "Use black wires for GND, red wires for power (3V3 or VBUS), and any other color for signals. The colors do not change how it works, but they make circuits easy to read." }
  ], "wire connect jumper");
  add("startsim", ED, "How do I run my program? (Start, Stop, Reset, speed)", [
    { list: ["**Start Simulation** runs your program from the top.", "**Stop** ends it and puts every pin back to its starting state.", "**Reset** stops, replaces any burned-out LEDs, and clears the Shell.", "**Speed** makes `time.sleep()` run faster (2x, 5x, 10x) so you do not have to wait."] },
    { p: "Click the on-screen **buttons** while it runs to press them. Drag a **potentiometer** knob to turn it." },
    { p: "When your program reaches its last line it **finishes**, but the pins keep their last state, just like a real Pico. An LED you turned on stays on until you press Stop." }
  ], "start stop reset run speed finish");
  add("shell", ED, "What is the Shell?", [
    { p: "The **Shell** is where your program's `print()` output appears. It is also where error messages appear when something goes wrong. If your program uses `input()`, type your answer in the box under the Shell and press Enter." },
    { ex: ["print(\"Temperature:\", 23.5)", "name = input(\"Your name? \")"] }
  ], "shell print repl output serial input");

  var PI = cat("The Pico and MicroPython");
  add("pico", PI, "What is a Raspberry Pi Pico?", [
    { p: "The Pico is a small board with an **RP2040** microcontroller. It runs **MicroPython**, a version of Python made for tiny computers. It has **26 GPIO pins** (general purpose input/output) that your program can switch on and off, read, or use for PWM." },
    { rows: [["Logic voltage", "3.3 V. A pin that is ON gives 3.3 V."], ["Pin current", "About 12 mA safe per pin (16 mA at most)."], ["Power pins", "3V3 gives 3.3 V. VBUS gives 5 V from the USB cable. GND is ground."], ["Analog inputs", "GP26, GP27, GP28 (ADC0, ADC1, ADC2)."], ["Built-in LED", "GP25"], ["Clock", "125 MHz"]], head: ["Fact", "Value"] },
    { warn: "A Pico pin gives **3.3 V, not 5 V**. A red LED with a 220 ohm resistor gets about 6 mA, so it is bright but not at full strength. A blue or white LED needs about 3 V just to turn on, so it will look dim." },
    { links: ["gpio", "gpiopin"] }
  ], "pico rp2040 board 3.3 voltage pins");
  add("skeleton", PI, "Code guide: how a MicroPython program is built", [
    { p: "A MicroPython program is a list of instructions that runs from the **top to the bottom**. Most programs have three parts:" },
    { anno: [["from machine import Pin", "1. Import: bring in the tools you need."], ["import time", ""], ["led = Pin(15, Pin.OUT)", "2. Setup: name your pins and set their jobs."], ["while True:", "3. Loop: repeat forever."], ["    led.toggle()", "    (indented lines belong to the loop)"], ["    time.sleep(0.5)", "    wait half a second"]] },
    { warn: "**Indentation matters.** The lines inside a `while`, `if`, `for` or `def` must be indented the same amount (4 spaces). A line that ends a block statement must end with a colon `:`." },
    { links: ["imports", "loops", "ifs", "funcs"] }
  ], "skeleton structure code guide program parts while true");
  add("imports", PI, "import and from ... import", [
    { p: "Python keeps its tools in **modules**. You must import a module before you use it." },
    { ex: ["import time               # then write time.sleep(1)", "from machine import Pin   # then write Pin(15, Pin.OUT)", "from machine import Pin, PWM, ADC   # import several at once"] },
    { rows: [["machine", "Pin, PWM, ADC, Timer: talk to the hardware"], ["time", "sleep(), sleep_ms(), ticks_ms()"], ["random", "randint(), random(), choice()"], ["math", "sqrt(), sin(), pi, floor()"], ["sys, gc", "sys.exit(), gc.collect()"]], head: ["Module", "What it gives you"] },
    { warn: "If you see `NameError: name 'Pin' isn't defined`, you forgot  from machine import Pin  at the top." }
  ], "import from module machine time");
  add("loops", PI, "Loops: while and for", [
    { ex: ["while True:            # forever", "    led.toggle()", "    time.sleep(0.5)", "", "for i in range(5):       # exactly 5 times: i is 0,1,2,3,4", "    led.toggle()", "    time.sleep(0.2)"] },
    { good: "Use `while True:` for the main loop that keeps your device running. Use `for` when you know how many times to repeat." }
  ], "loop while for range repeat forever");
  add("ifs", PI, "if, elif and else", [
    { ex: ["if button.value() == 0:", "    led.on()", "elif temp > 30:", "    buzzer.duty_u16(30000)", "else:", "    led.off()"] },
    { p: "Use `==` to compare (two equal signs). One `=` stores a value. Use `and`, `or` and `not` to combine conditions." }
  ], "if else elif condition compare");
  add("funcs", PI, "Functions: def and return", [
    { ex: ["def blink(times):", "    for i in range(times):", "        led.on()", "        time.sleep(0.2)", "        led.off()", "        time.sleep(0.2)", "", "blink(3)"] },
    { p: "A **parameter** (like `times`) is a value you hand INTO a function. `return` hands a value back OUT." }
  ], "function def return parameter");

  var GP = cat("Pins and hardware");
  add("gpio", GP, "Digital output: turn an LED on and off", [
    { ex: ["from machine import Pin", "led = Pin(15, Pin.OUT)", "led.on()        # same as led.value(1)", "led.off()       # same as led.value(0)", "led.toggle()    # flip it"] },
    { p: "`Pin.OUT` makes the pin an **output**: your program decides if it is 3.3 V (1) or 0 V (0). **Every LED needs a resistor** (about 220 ohms) in series, or too much current flows and it burns out." },
    { links: ["pico", "gpioin"] }
  ], "pin out led on off toggle value output");
  add("gpioin", GP, "Digital input: read a button", [
    { ex: ["button = Pin(14, Pin.IN, Pin.PULL_UP)", "if button.value() == 0:      # pressed (connected to GND)", "    print(\"pressed\")"] },
    { p: "`Pin.PULL_UP` uses a resistor inside the Pico to pull the pin up to 3.3 V, so it reads **1** when nothing is pressed. Wire one side of the button to the pin and the other side to **GND**. Pressing it reads **0**." },
    { warn: "A pin that is an input but not connected to anything **floats**: it picks up noise and flickers between 0 and 1. Always use PULL_UP or PULL_DOWN." }
  ], "button input pull_up pull_down floating read value");
  add("gpiopin", GP, "Which pin should I use?", [
    { p: "Any of the numbered **GP** pins can be a digital input or output. Hover over a pin to see what it can do. Pins GP26, GP27 and GP28 can also read analog voltages (ADC). **Every GPIO pin can do PWM.**" },
    { warn: "GP23, GP24 and GP29 are used inside the board and are not on the header. The built-in LED is GP25." }
  ], "pin number gp which");
  add("pwm", GP, "PWM: dimming an LED and playing tones", [
    { ex: ["from machine import Pin, PWM", "led = PWM(Pin(15))", "led.freq(1000)          # 1000 on/off cycles per second", "led.duty_u16(32768)     # on half the time: half brightness"] },
    { rows: [["duty_u16(0)", "always off"], ["duty_u16(32768)", "on half the time (50%)"], ["duty_u16(65535)", "always on"]], head: ["Duty", "Meaning"] },
    { p: "For a **buzzer**, the frequency is the pitch: `buzzer.freq(440)` plays an A. Set `duty_u16(32768)` to make sound, and `duty_u16(0)` to silence it." },
    { p: "For a **servo**, use `freq(50)`. The width of the pulse sets the angle: about 1638 (0 degrees) up to 8192 (180 degrees)." },
    { ex: ["servo = PWM(Pin(16)); servo.freq(50)", "servo.duty_u16(4915)     # about 90 degrees"] }
  ], "pwm dim brightness duty freq buzzer servo tone");
  add("adc", GP, "Analog input: reading a potentiometer or sensor", [
    { ex: ["from machine import ADC", "pot = ADC(26)               # GP26 is ADC0", "raw = pot.read_u16()        # 0 to 65535", "volts = raw * 3.3 / 65535  # convert to volts"] },
    { p: "The ADC measures a voltage from **0 V to 3.3 V** and gives you a number from 0 to 65535. Wire the potentiometer's **outer legs to 3V3 and GND** and its **middle leg (the wiper) to GP26**." },
    { warn: "Never connect more than **3.3 V** to an ADC pin. The 5 V VBUS pin can damage a real Pico." }
  ], "adc analog read potentiometer sensor volts");
  add("irq", GP, "Interrupts and timers", [
    { p: "An **interrupt** pauses your main program the moment something happens, runs a short function, then continues." },
    { ex: ["def pressed(pin):", "    led.toggle()", "", "button.irq(trigger=Pin.IRQ_FALLING, handler=pressed)"] },
    { ex: ["from machine import Timer", "def tick(t):", "    led.toggle()", "", "Timer(period=500, mode=Timer.PERIODIC, callback=tick)"] },
    { good: "Keep interrupt handlers short: no `sleep()` and no long loops inside them." }
  ], "interrupt irq timer callback handler");
  add("servo", GP, "Servo motors", [
    { p: "A servo has three wires: **brown = GND**, **red = 5 V (VBUS)**, **orange = signal** (a GP pin). Power it from **VBUS (5 V)**. 3.3 V is not enough." },
    { ex: ["servo = PWM(Pin(16))", "servo.freq(50)", "servo.duty_u16(1638)   # 0 degrees", "time.sleep(1)", "servo.duty_u16(8192)   # 180 degrees"] },
    { good: "To turn an angle into a duty value: `duty = int(1638 + angle / 180 * (8192 - 1638))`." }
  ], "servo angle sweep 50 hz");

  var EL = cat("How circuits work");
  add("ohmslaw", EL, "Ohm's law: why is the resistor 220 ohms?", [
    { p: "**V = I x R**. A Pico pin gives 3.3 V. A red LED uses about 1.9 V, so the resistor gets the other 1.4 V. With 220 ohms: I = 1.4 / 220 = about 6 mA. Without a resistor the current is huge and the LED burns out." },
    { rows: [["Red LED", "about 1.9 V"], ["Yellow / green", "about 2.1 to 2.2 V"], ["Blue / white", "about 3.0 to 3.1 V (almost no room on 3.3 V)"]], head: ["LED", "Forward voltage"] }
  ], "ohm resistor 220 current voltage led");
  add("polarity", EL, "LED polarity: which way does it go?", [
    { p: "An LED is a one-way street. The **longer leg** is the **anode (+)** and goes toward the pin. The **shorter leg** is the **cathode (-)** and goes toward GND." }
  ], "led polarity anode cathode backwards");
  add("shortcircuit", EL, "What is a short circuit?", [
    { p: "A short circuit is when a power pin (3V3 or VBUS) is connected to GND with nothing in between. Huge current flows. Take the wire off." }
  ], "short circuit power gnd");

  var TR = cat("Errors and debugging");
  add("errors", TR, "How do I read an error message?", [
    { p: "When your program crashes, the Shell shows a **traceback**. Read it from the **bottom up**." },
    { ex: ["Traceback (most recent call last):", "  File \"main.py\", line 7, in <module>", "NameError: name 'led' isn't defined"] },
    { rows: [["SyntaxError", "Python cannot understand the line: a missing colon, bracket or quote. Fix it before the program starts."], ["IndentationError / indented block", "The spaces at the start of a line are wrong."], ["NameError", "You used a name that does not exist: misspelled, or you forgot to create or import it."], ["TypeError", "A value was the wrong type, like adding a number to text."], ["ValueError", "A value was the right type but not allowed, like int(\"abc\")."], ["ZeroDivisionError", "You divided by zero."], ["IndexError", "A list position that does not exist."]], head: ["Error", "Usually means"] },
    { good: "The line number points at where Python gave up. The real mistake is sometimes on the line just above it." }
  ], "error traceback syntax name type value");
  add("trouble-nolight", TR, "My LED does not light up", [
    { steps: ["Is the program **running**? Press Start.", "Did you write `Pin(15, Pin.OUT)`? Without `Pin.OUT` the pin is an input and `value(1)` does nothing.", "Is the wire on the **same GP pin number** as your code?", "Are all the **leg dots green**?", "Is the LED the right way around (long leg toward the pin)?", "Is there a **GND** wire back to the Pico?", "Is a blue or white LED running on 3.3 V? They look very dim; use a red or green one."] }
  ], "led not lighting dark off problem");
  add("trouble", TR, "My program runs but does the wrong thing", [
    { steps: ["Add `print()` lines to see what values your program is working with.", "Slow it down with longer `time.sleep()` times to watch what happens.", "Check `==` (compare) versus `=` (store).", "Check your indentation: is each line inside the loop or outside it?"] }
  ], "bug wrong debug print");
})(typeof window !== "undefined" ? window : globalThis);
