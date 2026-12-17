/* Unit 4 Parsons puzzles (MicroPython on a Pico, run in Wokwi). Edit the lines here, then reload. Keep the indentation in each piece. */
window.V6_PARSONS = {
  unit: "4",
  title: "Unit 4: Python I",
  lessons: {
    "4.1": {
      title: "Blink an LED",
      problems: [
        {
          title: "Set up the LED",
          story: "Put the lines that set up an LED on GP15 in order.",
          steps: [
            "from machine import Pin",
            "import time",
            "led = Pin(15, Pin.OUT)"
          ],
          decoys: ["print('Hello, LED!')"],
          why: "Import the Pin class first, then create a Pin object on GP15 set as an output."
        },
        {
          title: "The blink loop",
          story: "Put the lines of a program that blinks the LED forever in order.",
          steps: [
            "while True:",
            "    led.value(1)",
            "    time.sleep(0.5)",
            "    led.value(0)",
            "    time.sleep(0.5)"
          ],
          decoys: [],
          why: "The loop turns the LED on, waits, turns it off, and waits again. The indentation tells Python what is inside the loop."
        },
        {
          title: "Turn it on, then off",
          story: "Put these lines in the order that makes the LED flash once, then stop.",
          steps: [
            "led.value(1)",
            "time.sleep(1)",
            "led.value(0)"
          ],
          decoys: ["led.value(2)"],
          why: "value(1) is on and value(0) is off. The program runs top to bottom, so the order decides what the LED does."
        },
        {
          title: "Fix the indentation",
          story: "Put the lines in order so the program blinks the LED. The loop body must be indented.",
          steps: [
            "while True:",
            "    led.toggle()",
            "    time.sleep(0.25)"
          ],
          decoys: ["print('blink')"],
          why: "Both lines in the loop body must be indented under while True. The toggle switches the LED between on and off each time through."
        }
      ]
    },
    "4.2": {
      title: "Read a Button",
      problems: [
        {
          title: "Set up the button",
          story: "Put the lines that set up a button on GP14 with a pull-up resistor in order.",
          steps: [
            "from machine import Pin",
            "button = Pin(14, Pin.IN, Pin.PULL_UP)"
          ],
          decoys: ["button = Pin(14, Pin.OUT)"],
          why: "The button is an input. The pull-up keeps the pin high until the button pulls it low."
        },
        {
          title: "Pressed reads 0",
          story: "Put the steps that decide what a button read means, in order.",
          steps: [
            "Read the pin with button.value()",
            "If the value is 0, the button is pressed",
            "If the value is 1, the button is not pressed"
          ],
          decoys: [],
          why: "With a pull-up, a pressed button pulls the pin to 0. A pressed button reads 0."
        },
        {
          title: "Button controls the LED",
          story: "Put the lines of a loop that lights the LED while the button is held, in order.",
          steps: [
            "while True:",
            "    if button.value() == 0:",
            "        led.value(1)",
            "    else:",
            "        led.value(0)"
          ],
          decoys: [],
          why: "The loop reads the button every time around and sets the LED to match the reading."
        },
        {
          title: "Count the presses",
          story: "Put the lines that count button presses, in order.",
          steps: [
            "count = 0",
            "was_pressed = False",
            "while True:",
            "    if button.value() == 0 and not was_pressed:",
            "        count = count + 1",
            "        was_pressed = True",
            "    if button.value() == 1:",
            "        was_pressed = False"
          ],
          decoys: [],
          why: "The was_pressed variable makes one press count once, even if the loop reads the button many times while it is held."
        }
      ]
    },
    "4.3": {
      title: "Loops and Counters",
      problems: [
        {
          title: "Count to five",
          story: "Put the lines of a program that counts from 1 to 5 in order.",
          steps: [
            "count = 0",
            "while count < 5:",
            "    count = count + 1",
            "    print(count)"
          ],
          decoys: [],
          why: "The counter starts at 0 and goes up by one each time through the loop until it reaches 5."
        },
        {
          title: "A for loop blink",
          story: "Put the lines that blink the LED five times with a for loop, in order.",
          steps: [
            "for i in range(5):",
            "    led.value(1)",
            "    time.sleep(0.2)",
            "    led.value(0)",
            "    time.sleep(0.2)"
          ],
          decoys: ["for i in range(0.5):"],
          why: "range(5) gives five numbers, so the loop body runs five times. range needs a whole number."
        },
        {
          title: "Stop when the count is high enough",
          story: "Put the lines of a loop that stops after the count reaches 10, in order.",
          steps: [
            "count = 0",
            "while True:",
            "    count = count + 1",
            "    if count == 10:",
            "        break"
          ],
          decoys: [],
          why: "break leaves the loop. Without it the while True loop would run forever."
        },
        {
          title: "Where did the count go?",
          story: "Put the steps of tracing a counter through two passes of a loop, in order.",
          steps: [
            "Start with count equal to 0",
            "First pass: count becomes 1",
            "Second pass: count becomes 2",
            "The loop ends when count is no longer less than 3"
          ],
          decoys: [],
          why: "Tracing a loop by hand, one pass at a time, shows exactly what the variables hold."
        }
      ]
    },
    "4.4": {
      title: "Read a Sensor",
      problems: [
        {
          title: "Set up the ADC",
          story: "Put the lines that set up the potentiometer on GP26 as an analog input in order.",
          steps: [
            "from machine import ADC, Pin",
            "pot = ADC(Pin(26))"
          ],
          decoys: ["pot = Pin(26, Pin.OUT)"],
          why: "The potentiometer is an analog input. ADC(Pin(26)) reads the voltage on GP26."
        },
        {
          title: "Read and print",
          story: "Put the lines of a loop that reads and prints the potentiometer, in order.",
          steps: [
            "while True:",
            "    value = pot.read_u16()",
            "    print(value)",
            "    time.sleep(0.2)"
          ],
          decoys: [],
          why: "read_u16 returns a number from 0 to 65535. The loop reads, prints, and waits before reading again."
        },
        {
          title: "Turn the reading into a percent",
          story: "Put the steps of turning a 16-bit reading into a percent, in order.",
          steps: [
            "Read the raw value from 0 to 65535",
            "Divide the value by 65535",
            "Multiply by 100",
            "The result is a percent from 0 to 100"
          ],
          decoys: [],
          why: "Dividing by the full scale gives a fraction, and multiplying by 100 gives a percent."
        },
        {
          title: "Reading to LED",
          story: "Put the lines of a program that lights the LED when the knob is past halfway, in order.",
          steps: [
            "while True:",
            "    value = pot.read_u16()",
            "    if value > 32768:",
            "        led.value(1)",
            "    else:",
            "        led.value(0)"
          ],
          decoys: [],
          why: "32768 is halfway up the 16-bit scale. The if compares the reading to that threshold."
        }
      ]
    },
    "4.5": {
      title: "Dim an LED with PWM",
      problems: [
        {
          title: "Set up PWM",
          story: "Put the lines that set up PWM on the LED pin in order.",
          steps: [
            "from machine import Pin, PWM",
            "led_pwm = PWM(Pin(15))",
            "led_pwm.freq(1000)"
          ],
          decoys: ["led_pwm = Pin(15, Pin.PWM)"],
          why: "PWM is its own class. Create it on the pin, then set the frequency."
        },
        {
          title: "Full, half, off",
          story: "Put the duty settings for full brightness, half brightness, and off, in order.",
          steps: [
            "led_pwm.duty_u16(65535)",
            "led_pwm.duty_u16(32768)",
            "led_pwm.duty_u16(0)"
          ],
          decoys: ["led_pwm.duty_u16(100000)"],
          why: "duty_u16 takes a value from 0 to 65535. 65535 is full, 32768 is about half, and 0 is off."
        },
        {
          title: "Fade up",
          story: "Put the lines of a loop that fades the LED up from off to full, in order.",
          steps: [
            "for level in range(0, 65536, 1024):",
            "    led_pwm.duty_u16(level)",
            "    time.sleep(0.02)"
          ],
          decoys: [],
          why: "Stepping the duty up in small jumps makes the LED brighten smoothly."
        },
        {
          title: "Knob controls brightness",
          story: "Put the lines that set the LED brightness from the knob, in order.",
          steps: [
            "while True:",
            "    led_pwm.duty_u16(pot.read_u16())",
            "    time.sleep(0.01)"
          ],
          decoys: [],
          why: "The knob's reading goes straight into the duty cycle, so the brightness follows the knob."
        }
      ]
    },
    "4.6": {
      title: "Print to the Serial Monitor",
      problems: [
        {
          title: "Print a label and a value",
          story: "Put the lines that print a label and a reading in order.",
          steps: [
            "value = pot.read_u16()",
            "print('Pot reading:', value)"
          ],
          decoys: ["print(pot.read_u16)"],
          why: "The read happens first, so the value exists when print uses it. read_u16 without () prints the function, not the reading."
        },
        {
          title: "Print a table",
          story: "Put the lines that print a numbered table of five readings, in order.",
          steps: [
            "print('n, reading')",
            "for n in range(5):",
            "    print(n, pot.read_u16())",
            "    time.sleep(1)"
          ],
          decoys: [],
          why: "The header prints first, then the loop prints one row per reading, waiting a second between rows."
        },
        {
          title: "Format the output",
          story: "Put the lines that print a reading as a percent with a label, in order.",
          steps: [
            "raw = pot.read_u16()",
            "percent = raw * 100 // 65535",
            "print('Knob is at', percent, '%')"
          ],
          decoys: [],
          why: "Integer division with // keeps the percent a whole number."
        },
        {
          title: "Find the bug",
          story: "Put the lines of a fixed program that prints a reading only when it changes, in order.",
          steps: [
            "last = -1",
            "while True:",
            "    value = pot.read_u16()",
            "    if value != last:",
            "        print(value)",
            "        last = value"
          ],
          decoys: [],
          why: "The last variable remembers the previous reading, so the program prints only when the reading changes."
        }
      ]
    },
    "4.7": {
      title: "Unit Check: Dimmer Switch",
      problems: [
        {
          title: "Dimmer plan",
          story: "Put the steps of planning a dimmer switch in order.",
          steps: [
            "Read the knob for the brightness level",
            "Read the button for on and off",
            "When the button is pressed, toggle the LED on or off",
            "When the LED is on, set its brightness from the knob"
          ],
          decoys: ["Print the knob reading in a bigger font"],
          why: "Plan the inputs first, then the decisions, then the output that the decisions control."
        },
        {
          title: "Dimmer main loop",
          story: "Put the lines of a dimmer's main loop in order.",
          steps: [
            "while True:",
            "    if button.value() == 0:",
            "        on = not on",
            "        time.sleep(0.2)",
            "    if on:",
            "        led_pwm.duty_u16(pot.read_u16())",
            "    else:",
            "        led_pwm.duty_u16(0)"
          ],
          decoys: [],
          why: "The button toggles the state. When the state is on, the knob sets the brightness. Otherwise the LED is off."
        },
        {
          title: "Test the dimmer",
          story: "Put the steps of testing the dimmer in order.",
          steps: [
            "Press the button and confirm the LED turns on",
            "Turn the knob and confirm the brightness changes",
            "Press the button again and confirm the LED turns off",
            "Record each result in your log"
          ],
          decoys: [],
          why: "Test each feature in order and record what you see, so a fault points to one feature."
        },
        {
          title: "Trace a failure",
          story: "Put the steps of tracing a dimmer that stays off, in order.",
          steps: [
            "Check the LED's pin number in the code",
            "Print the button value to confirm it reads 0 when pressed",
            "Print the on variable to confirm it changes",
            "Fix the line that is wrong, then test again"
          ],
          decoys: [],
          why: "Follow the signal from the input to the output and check each value along the way."
        }
      ]
    }
  }
};
