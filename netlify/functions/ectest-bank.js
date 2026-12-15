// SERVER ONLY (not served to students: netlify/ is excluded from the public site).
// The Embedded Computing 1st Semester Final: 75 questions from the study guide, with the answer key.
// ans = index of the correct option (0-3). s = study guide section.
export default [
 {
  "n": 1,
  "q": "An embedded system is best described as:",
  "opts": [
   "A computer built into a larger device to do one dedicated job",
   "A general-purpose computer that runs any software a user installs",
   "A web server that stores files for many users",
   "A laptop running a full Linux operating system"
  ],
  "ans": 0,
  "s": "1.1"
 },
 {
  "n": 2,
  "q": "What is the key question for deciding whether a system is embedded?",
  "opts": [
   "How much power does it use?",
   "Was the job fixed at design time, or can a user install new software later?",
   "How many buttons does it have?",
   "How big is the device?"
  ],
  "ans": 1,
  "s": "1.1"
 },
 {
  "n": 3,
  "q": "A microcontroller has which of these on one chip?",
  "opts": [
   "A display and a speaker",
   "Only the CPU",
   "The CPU, memory and input/output",
   "Only memory"
  ],
  "ans": 2,
  "s": "1.1"
 },
 {
  "n": 4,
  "q": "How does a microprocessor differ from a microcontroller?",
  "opts": [
   "It has no CPU at all",
   "Its memory is on the same chip as the CPU",
   "It runs without any power source",
   "It is only the CPU and needs separate memory and other chips around it"
  ],
  "ans": 3,
  "s": "1.1"
 },
 {
  "n": 5,
  "q": "Embedded systems give up ______ to get reliability, low cost, low power and predictable real-time behavior.",
  "opts": [
   "flexibility",
   "speed",
   "size",
   "safety"
  ],
  "ans": 0,
  "s": "1.1"
 },
 {
  "n": 6,
  "q": "A forensic audit answers which two separate questions?",
  "opts": [
   "Who designed the chip, and when it was made",
   "What went wrong technically, and who is responsible",
   "How much it cost, and how long it took",
   "What color it is, and how big it is"
  ],
  "ans": 1,
  "s": "1.2"
 },
 {
  "n": 7,
  "q": "How many Therac-25 incidents of massive overdose does the study guide list for 1985 to 1987?",
  "opts": [
   "Two",
   "Exactly one",
   "At least six",
   "None"
  ],
  "ans": 2,
  "s": "1.2"
 },
 {
  "n": 8,
  "q": "The Therac-25 high-power X-ray beam was only safe when:",
  "opts": [
   "The software was restarted",
   "The room was cooled first",
   "The operator waited eight minutes",
   "A beam spreader was moved into place"
  ],
  "ans": 3,
  "s": "1.2"
 },
 {
  "n": 9,
  "q": "If a fast operator corrected a setup mistake within about how long, the unspread high-power beam could fire?",
  "opts": [
   "8 seconds",
   "80 seconds",
   "8 minutes",
   "8 hours"
  ],
  "ans": 0,
  "s": "1.2"
 },
 {
  "n": 10,
  "q": "A system where timing matters as much as the action is a:",
  "opts": [
   "race condition",
   "real-time system",
   "fail-safe system",
   "single point of failure"
  ],
  "ans": 1,
  "s": "1.2"
 },
 {
  "n": 11,
  "q": "A failure that can directly injure or kill is a:",
  "opts": [
   "firmware",
   "hardware interlock",
   "safety-critical system",
   "real-time system"
  ],
  "ans": 2,
  "s": "1.2"
 },
 {
  "n": 12,
  "q": "A bug where the result depends on which of two things happens first is a:",
  "opts": [
   "redundancy",
   "hardware interlock",
   "single point of failure",
   "race condition"
  ],
  "ans": 3,
  "s": "1.2"
 },
 {
  "n": 13,
  "q": "A physical safeguard that makes the danger impossible, whatever the software does, is a:",
  "opts": [
   "hardware interlock",
   "firmware",
   "redundancy",
   "race condition"
  ],
  "ans": 0,
  "s": "1.2"
 },
 {
  "n": 14,
  "q": "More than one independent safety check for the same danger is called:",
  "opts": [
   "firmware",
   "redundancy",
   "a race condition",
   "fail-safe"
  ],
  "ans": 1,
  "s": "1.2"
 },
 {
  "n": 15,
  "q": "One part that, if it fails, takes everything down with nothing to catch it is a:",
  "opts": [
   "fail-safe",
   "redundancy",
   "single point of failure",
   "hardware interlock"
  ],
  "ans": 2,
  "s": "1.2"
 },
 {
  "n": 16,
  "q": "A system that goes to a safe state when something goes wrong is:",
  "opts": [
   "real-time",
   "a race condition",
   "firmware",
   "fail-safe"
  ],
  "ans": 3,
  "s": "1.2"
 },
 {
  "n": 17,
  "q": "Low-level software running directly on the hardware is called:",
  "opts": [
   "firmware",
   "a hardware interlock",
   "a library",
   "an IDE"
  ],
  "ans": 0,
  "s": "1.2"
 },
 {
  "n": 18,
  "q": "Which statement describes the Arduino Uno?",
  "opts": [
   "A board that runs many programs at once",
   "A microcontroller board that runs one program forever, with no operating system",
   "A full computer that runs Linux and many programs at once",
   "A board that takes minutes to start up, like a laptop"
  ],
  "ans": 1,
  "s": "1.3"
 },
 {
  "n": 19,
  "q": "IoT stands for:",
  "opts": [
   "Input of Terminals",
   "Integrated Output Timer",
   "Internet of Things",
   "Intelligent Operating Tool"
  ],
  "ans": 2,
  "s": "1.3"
 },
 {
  "n": 20,
  "q": "Connecting an embedded system to a network adds:",
  "opts": [
   "a second CPU",
   "an analog signal",
   "more random-access memory",
   "a way for it to be hacked"
  ],
  "ans": 3,
  "s": "1.3"
 },
 {
  "n": 21,
  "q": "Which role chooses the chip and makes the hardware and software work together as one product?",
  "opts": [
   "Embedded systems engineer",
   "Therac-25 operator",
   "Firmware developer",
   "Forensic auditor"
  ],
  "ans": 0,
  "s": "1.3"
 },
 {
  "n": 22,
  "q": "Which of these is an example of an analog signal?",
  "opts": [
   "A CD",
   "A vinyl record",
   "Music streaming",
   "A digital file of a song"
  ],
  "ans": 1,
  "s": "2.1"
 },
 {
  "n": 23,
  "q": "What does digitalRead(pin) return?",
  "opts": [
   "A number from 0 to 255",
   "A percentage of brightness",
   "HIGH (about 5V) or LOW (0V)",
   "A number from 0 to 1023"
  ],
  "ans": 2,
  "s": "2.1"
 },
 {
  "n": 24,
  "q": "What does analogRead(pin) return?",
  "opts": [
   "A value from 0 to 13",
   "HIGH or LOW only",
   "A value from 0 to 255",
   "A value from 0 to 1023"
  ],
  "ans": 3,
  "s": "2.1"
 },
 {
  "n": 25,
  "q": "What range are the digital pins on the Uno numbered?",
  "opts": [
   "0 to 13",
   "0 to 5",
   "1 to 8",
   "0 to 255"
  ],
  "ans": 0,
  "s": "2.1"
 },
 {
  "n": 26,
  "q": "The Arduino IDE is:",
  "opts": [
   "A resistor",
   "The software you write your code in",
   "The breadboard",
   "The Uno board itself"
  ],
  "ans": 1,
  "s": "2.1"
 },
 {
  "n": 27,
  "q": "On a breadboard, the center divider:",
  "opts": [
   "Holds the LED in place",
   "Connects the two sides together",
   "Separates the holes a to e from the holes f to j",
   "Is one of the power rails"
  ],
  "ans": 2,
  "s": "2.2"
 },
 {
  "n": 28,
  "q": "On an LED, the anode is:",
  "opts": [
   "The short leg, which goes toward GND",
   "The long leg, which goes toward GND",
   "The leg that controls brightness",
   "The long leg, which goes toward 5V"
  ],
  "ans": 3,
  "s": "2.2"
 },
 {
  "n": 29,
  "q": "What happens if an LED is placed in the circuit backwards?",
  "opts": [
   "It stays dark",
   "It blinks on its own",
   "It plays a tone",
   "It burns brightly"
  ],
  "ans": 0,
  "s": "2.2"
 },
 {
  "n": 30,
  "q": "Which color bands are on a 220  ohms resistor?",
  "opts": [
   "Yellow, Violet, Brown, Gold",
   "Red, Red, Brown, Gold",
   "Brown, Black, Red, Gold",
   "Red, Red, Red, Gold"
  ],
  "ans": 1,
  "s": "2.2"
 },
 {
  "n": 31,
  "q": "How many resistors does each LED need?",
  "opts": [
   "None, if it is wired to 5V",
   "One shared resistor for all LEDs",
   "One of its own",
   "Two, one on each leg"
  ],
  "ans": 2,
  "s": "2.2"
 },
 {
  "n": 32,
  "q": "A short circuit happens when:",
  "opts": [
   "The LED has two resistors",
   "The resistor is too large",
   "Current stops completely",
   "Current gets an easier path around the part"
  ],
  "ans": 3,
  "s": "2.2"
 },
 {
  "n": 33,
  "q": "What happens if an LED has no resistor?",
  "opts": [
   "Too much current flows and the LED burns out",
   "The LED needs a servo to work",
   "The LED gets dimmer",
   "The LED turns off by itself"
  ],
  "ans": 0,
  "s": "2.2"
 },
 {
  "n": 34,
  "q": "Which function runs ONCE when the sketch starts?",
  "opts": [
   "loop()",
   "setup()",
   "delay()",
   "digitalWrite()"
  ],
  "ans": 1,
  "s": "2.3"
 },
 {
  "n": 35,
  "q": "Which function runs FOREVER?",
  "opts": [
   "pinMode()",
   "int",
   "loop()",
   "setup()"
  ],
  "ans": 2,
  "s": "2.3"
 },
 {
  "n": 36,
  "q": "What does delay(1000) do?",
  "opts": [
   "Waits 1000 seconds",
   "Waits 1 minute",
   "Waits 10 seconds",
   "Waits 1 second"
  ],
  "ans": 3,
  "s": "2.3"
 },
 {
  "n": 37,
  "q": "In the blink sketch, what happens if the second delay() is left out?",
  "opts": [
   "The LED looks always on",
   "The LED blinks twice as fast",
   "The LED stops working",
   "The code will not upload"
  ],
  "ans": 0,
  "s": "2.3"
 },
 {
  "n": 38,
  "q": "Which data type holds only true or false?",
  "opts": [
   "char",
   "boolean",
   "int",
   "byte"
  ],
  "ans": 1,
  "s": "2.4"
 },
 {
  "n": 39,
  "q": "What range of values does a byte hold?",
  "opts": [
   "-32,768 to 32,767",
   "-128 to 127",
   "0 to 255",
   "0 to 1023"
  ],
  "ans": 2,
  "s": "2.4"
 },
 {
  "n": 40,
  "q": "A byte holds 255 and you add 1 to it. What does it hold now?",
  "opts": [
   "1",
   "256",
   "255",
   "0"
  ],
  "ans": 3,
  "s": "2.4 (Check yourself 2)"
 },
 {
  "n": 41,
  "q": "Which data type holds whole numbers up to about 2.1 billion and uses 4 bytes?",
  "opts": [
   "long",
   "float",
   "char",
   "int"
  ],
  "ans": 0,
  "s": "2.4"
 },
 {
  "n": 42,
  "q": "Which data type holds decimal numbers?",
  "opts": [
   "boolean",
   "float",
   "int",
   "byte"
  ],
  "ans": 1,
  "s": "2.4"
 },
 {
  "n": 43,
  "q": "How is a char written?",
  "opts": [
   "A whole word in double quotes",
   "A number from 0 to 1023",
   "One character in single quotes, like 'A'",
   "A decimal number like 3.5"
  ],
  "ans": 2,
  "s": "2.4"
 },
 {
  "n": 44,
  "q": "Where is a global variable declared?",
  "opts": [
   "Inside delay()",
   "Inside pinMode()",
   "Inside loop()",
   "Above setup()"
  ],
  "ans": 3,
  "s": "2.4"
 },
 {
  "n": 45,
  "q": "A counter declared inside loop() does what on each pass?",
  "opts": [
   "Resets every pass",
   "Stops the program",
   "Keeps its count forever",
   "Becomes a global variable"
  ],
  "ans": 0,
  "s": "2.4"
 },
 {
  "n": 46,
  "q": "Where does Serial.begin(9600); go?",
  "opts": [
   "In loop()",
   "In setup()",
   "Inside digitalWrite()",
   "After the last } of loop()"
  ],
  "ans": 1,
  "s": "2.4"
 },
 {
  "n": 47,
  "q": "What is the difference between Serial.print() and Serial.println()?",
  "opts": [
   "They do exactly the same thing",
   "println clears the screen first",
   "println starts a new line after printing; print stays on the same line",
   "print starts a new line; println stays on the same line"
  ],
  "ans": 2,
  "s": "2.4"
 },
 {
  "n": 48,
  "q": "What is the best practice for memory on an Arduino?",
  "opts": [
   "Store every value in one big array",
   "Always use the largest type for safety",
   "Always use float for every number",
   "Use the smallest type that does the job"
  ],
  "ans": 3,
  "s": "2.4"
 },
 {
  "n": 49,
  "q": "PWM stands for:",
  "opts": [
   "Pulse Width Modulation",
   "Power Wave Module",
   "Pin Write Mode",
   "Pulse Word Machine"
  ],
  "ans": 0,
  "s": "2.5"
 },
 {
  "n": 50,
  "q": "Which pins on the Uno can do PWM?",
  "opts": [
   "A0 to A5",
   "3, 5, 6, 9, 10, 11",
   "1, 2, 4, 7, 8",
   "0 to 13"
  ],
  "ans": 1,
  "s": "2.5 (Check yourself 3)"
 },
 {
  "n": 51,
  "q": "analogWrite(pin, 128) gives about:",
  "opts": [
   "128 volts",
   "Full brightness",
   "Half brightness",
   "The LED turned off"
  ],
  "ans": 2,
  "s": "2.5"
 },
 {
  "n": 52,
  "q": "A traffic light sequence is made with:",
  "opts": [
   "analogRead() only",
   "A servo sweep",
   "setup() with no loop()",
   "digitalWrite() and delay() in a planned order"
  ],
  "ans": 3,
  "s": "2.6"
 },
 {
  "n": 53,
  "q": "delay() is described as:",
  "opts": [
   "Blocking: nothing else happens while it waits",
   "Automatic: the Uno does it without code",
   "Only allowed inside setup()",
   "Non-blocking: other code keeps running"
  ],
  "ans": 0,
  "s": "2.6"
 },
 {
  "n": 54,
  "q": "What happens to a floating pin?",
  "opts": [
   "It is always at 5V",
   "It flickers randomly between HIGH and LOW",
   "It stays HIGH always",
   "It stays LOW always"
  ],
  "ans": 1,
  "s": "2.7"
 },
 {
  "n": 55,
  "q": "A button uses INPUT_PULLUP. What does digitalRead give while the button is pressed?",
  "opts": [
   "HIGH",
   "A value of 1023",
   "LOW",
   "It flickers randomly"
  ],
  "ans": 2,
  "s": "2.7 (Check yourself 1)"
 },
 {
  "n": 56,
  "q": "A HIGH pin ______ current, and a LOW pin that current flows into ______ it.",
  "opts": [
   "blocks; stores",
   "doubles; halves",
   "sinks; sources",
   "sources (pushes out); sinks"
  ],
  "ans": 3,
  "s": "2.7"
 },
 {
  "n": 57,
  "q": "An LED needs 10 mA, and the resistor has 3 V across it. What resistance is needed?",
  "opts": [
   "300  ohms",
   "0.3  ohms",
   "30  ohms",
   "3  ohms"
  ],
  "ans": 0,
  "s": "2.7 (Check yourself 6)"
 },
 {
  "n": 58,
  "q": "An RGB LED's longest leg (the common cathode) goes to:",
  "opts": [
   "5V",
   "GND",
   "Pin 13",
   "A0"
  ],
  "ans": 1,
  "s": "3.1"
 },
 {
  "n": 59,
  "q": "Which pins are the PWM pins used for the RGB LED in the example?",
  "opts": [
   "A0, A1 and A2",
   "0, 1 and 2",
   "9, 10 and 11",
   "2, 3 and 4"
  ],
  "ans": 2,
  "s": "3.1"
 },
 {
  "n": 60,
  "q": "Mixing colored light is additive. What do red, green and blue light make together?",
  "opts": [
   "Gray",
   "Black",
   "Brown",
   "White"
  ],
  "ans": 3,
  "s": "3.1"
 },
 {
  "n": 61,
  "q": "Mixing paint is subtractive. Adding more paint makes the color:",
  "opts": [
   "Darker",
   "Lighter",
   "Brighter",
   "Clear"
  ],
  "ans": 0,
  "s": "3.1"
 },
 {
  "n": 62,
  "q": "What color is setColor(255, 0, 255)?",
  "opts": [
   "Cyan",
   "Magenta",
   "White",
   "Yellow"
  ],
  "ans": 1,
  "s": "3.1 (Check yourself 4)"
 },
 {
  "n": 63,
  "q": "What does const mean in a variable declaration?",
  "opts": [
   "The value is a pin number",
   "The value changes every loop",
   "The value never changes",
   "The variable is a servo"
  ],
  "ans": 2,
  "s": "3.1"
 },
 {
  "n": 64,
  "q": "In for (int i = 0; i <= 255; i++), how many times does the loop body run?",
  "opts": [
   "255",
   "100",
   "10",
   "256"
  ],
  "ans": 3,
  "s": "3.1"
 },
 {
  "n": 65,
  "q": "Sound frequency is measured in:",
  "opts": [
   "hertz (times per second)",
   "ohms",
   "amps",
   "volts"
  ],
  "ans": 0,
  "s": "3.2"
 },
 {
  "n": 66,
  "q": "The note A is:",
  "opts": [
   "1000 Hz",
   "440 Hz",
   "262 Hz",
   "523 Hz"
  ],
  "ans": 1,
  "s": "3.2"
 },
 {
  "n": 67,
  "q": "Which command stops a sound started with tone()?",
  "opts": [
   "delay(pin)",
   "pinMode(pin, OUTPUT)",
   "noTone(pin)",
   "servo.write(0)"
  ],
  "ans": 2,
  "s": "3.2"
 },
 {
  "n": 68,
  "q": "An array is counted starting from:",
  "opts": [
   "-1",
   "10",
   "1",
   "0"
  ],
  "ans": 3,
  "s": "3.2"
 },
 {
  "n": 69,
  "q": "Eight items in an array are stored in positions:",
  "opts": [
   "0 to 7",
   "0 to 9",
   "1 to 8",
   "0 to 8"
  ],
  "ans": 0,
  "s": "3.2"
 },
 {
  "n": 70,
  "q": "int n[] = {10, 20, 30}; What is n[1]?",
  "opts": [
   "10",
   "20",
   "30",
   "1"
  ],
  "ans": 1,
  "s": "3.2 (Check yourself 5)"
 },
 {
  "n": 71,
  "q": "What does a servo do?",
  "opts": [
   "Plays a sound at a set frequency",
   "Stores data in an array",
   "Turns to an exact angle from 0 to 180 degrees and holds it",
   "Spins continuously with no stop"
  ],
  "ans": 2,
  "s": "3.3"
 },
 {
  "n": 72,
  "q": "How many wires does a servo have?",
  "opts": [
   "One",
   "Two",
   "Four",
   "Three"
  ],
  "ans": 3,
  "s": "3.3"
 },
 {
  "n": 73,
  "q": "A library is:",
  "opts": [
   "Ready-made code brought in with #include",
   "A row on a breadboard",
   "A kind of resistor",
   "A type of LED"
  ],
  "ans": 0,
  "s": "3.3"
 },
 {
  "n": 74,
  "q": "What does myServo.attach(9) do?",
  "opts": [
   "Sets the pin to 9 volts",
   "Attaches the servo to pin 9",
   "Starts a sound on pin 9",
   "Writes 9 degrees to the servo"
  ],
  "ans": 1,
  "s": "3.3"
 },
 {
  "n": 75,
  "q": "What does a mistake in setup() do?",
  "opts": [
   "Does nothing",
   "Repeats every pass of loop()",
   "Breaks a part for the whole program",
   "Affects only one pass"
  ],
  "ans": 2,
  "s": "3.8"
 }
];
