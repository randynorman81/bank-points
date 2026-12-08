/* Every fact on ec/final-study-guide.html, used by all the review games and the teacher dashboard.
   One row: [group, term, meaning, real-world example or analogy]. Wrong choices come from the same group,
   so each group needs at least 4 rows. Add new rows at the END of a lesson: the id is lesson + position. */
(function () {
"use strict";
var LESSONS = [
["1.1","Embedded systems",[
 ["chip","Embedded system","A computer built into a larger device to do one dedicated job","The control board inside a microwave"],
 ["chip","Microcontroller","CPU, memory and input/output all on one chip","A studio apartment with everything in one room"],
 ["chip","Microprocessor","A CPU that needs separate memory and other chips around it","A chef who needs a separate pantry and helpers"],
 ["chip","General-purpose computer","A user can install new software to do many different jobs","A laptop that is a game machine one hour and a typewriter the next"],
 ["why","The key test for an embedded system","Whether its job was fixed at design time","Asking if a toaster could ever be taught to play videos"],
 ["why","What embedded systems give up","Flexibility","A can opener that is great at one thing and nothing else"],
 ["why","What embedded systems gain","Reliability, low cost, low power and predictable timing","A wind-up kitchen timer that is cheap and simply works"],
 ["why","Real-time behavior","Responding on time, every time","An airbag that must open the instant of a crash"]
]],
["1.2","Forensic auditing and the Therac-25",[
 ["audit","Forensic audit","Asks what went wrong technically and who is responsible","Investigators studying a bridge collapse"],
 ["audit","Safety-critical system","A system whose failure can directly injure or kill","The brakes on a school bus"],
 ["audit","Real-time system","Timing matters as much as the action; a late answer is a failure","A smoke alarm that sounds an hour late is useless"],
 ["audit","Race condition","A bug where the result depends on which of two things happens first","Two people grabbing the last seat at the same moment"],
 ["safety","Hardware interlock","A physical safeguard that blocks the danger no matter what the software does","A microwave door switch that cuts the power when opened"],
 ["safety","Redundancy","More than one independent safety check for the same danger","A parachute with a backup parachute"],
 ["safety","Single point of failure","One part that takes everything down if it fails","One extension cord powering the whole concert"],
 ["safety","Fail-safe","When something goes wrong, the system goes to a safe state","A traffic light that falls back to flashing red"],
 ["therac","Therac-25","A radiation therapy machine that gave massive overdoses from 1985 to 1987","A medical machine now taught as a warning to engineers"],
 ["therac","Safeguard the Therac-25 removed","The hardware interlock","Taking the guard off a saw and trusting the instructions"],
 ["therac","What triggered the Therac-25 bug","A fast operator correcting a setup mistake within about 8 seconds","Typing a fix faster than the machine could catch up"],
 ["therac","Firmware","Low-level software running directly on the hardware","The built-in instructions that come inside a TV remote"]
]],
["1.3","Arduino, Raspberry Pi, IoT and careers",[
 ["board","Arduino Uno","A microcontroller board with no operating system that runs one program","A worker who does one task all day, starting instantly"],
 ["board","Raspberry Pi","A single-board computer that usually runs Linux and multitasks","A tiny laptop with no screen or keyboard attached"],
 ["board","Raspberry Pi Pico","The Raspberry Pi board that is a microcontroller","The family member who works like an Arduino"],
 ["board","ATmega328P","The chip on the Arduino Uno","The engine under the hood of one car model"],
 ["career","Arduino ecosystem","The board designs, the free IDE and the community","A hobby with its parts, its toolbox and its club"],
 ["career","IoT (Internet of Things)","Embedded devices connected to a network to send or receive data","A doorbell that sends video to your phone"],
 ["career","Firmware developer","A job writing the low-level code for a specific chip","The person who writes how one washer's board behaves"],
 ["career","Embedded systems engineer","A job choosing the chip and making hardware and software work as one product","The person designing a whole fitness watch inside and out"],
 ["career","Risk added by connecting a device","It gets a new way to be hacked","Adding another door to a house that someone could pick"]
]],
["2.1","Analog, digital and the board",[
 ["signal","Analog","A smooth, continuous signal","A ramp instead of a staircase"],
 ["signal","Digital","Information stored as steps and numbers","A staircase instead of a ramp"],
 ["signal","HIGH","About 5 volts on a digital pin","A light switch flipped on"],
 ["signal","LOW","0 volts on a digital pin","A light switch flipped off"],
 ["pins","digitalRead(pin)","Gives HIGH or LOW","Asking whether a door is open or closed"],
 ["pins","analogRead(pin)","Gives a number from 0 to 1023","Reading how full a gas tank is"],
 ["pins","A0 to A5","The analog input pins","The six jacks that can measure in-between values"],
 ["pins","Pins 0 to 13","The digital pins","The fourteen on-or-off connections"],
 ["pins","Arduino IDE","The software you write the code in","The word processor where you type the instructions"]
]],
["2.2","Circuits and the breadboard",[
 ["bread","Holes a to e in one row","Connected to each other","Five seats sharing one bench"],
 ["bread","Center divider","Separates the two sides of the breadboard","A median that splits a road"],
 ["bread","Power rails","Long + and − strips that let many parts share 5V and GND","A power strip running down the side of a desk"],
 ["bread","Both LED legs in the same row","No current goes through the LED","Cars taking a shortcut and skipping the toll booth"],
 ["part","Anode","The long positive leg of an LED, toward 5V","The entrance side of a one-way hallway"],
 ["part","Cathode","The short negative leg of an LED, toward GND","The exit side of a one-way hallway"],
 ["part","Resistor","Limits current so a part is not damaged","A narrow spot in a hose that slows the water"],
 ["part","220 ohm color bands","Red, Red, Brown, Gold","The color code you check before protecting an LED"],
 ["fault","Backwards LED","It stays dark","A one-way valve installed the wrong direction"],
 ["fault","Parallel LEDs","Each has its own path, so removing one leaves the others on","Rooms with separate light switches and wiring"],
 ["fault","Short circuit","Current takes an easier path around the part","Water bypassing the sprinkler through a big open pipe"],
 ["fault","LED with no resistor","Too much current burns it out","A garden hose blasted into a paper cup"]
]],
["2.3","Blink: the parts of a sketch",[
 ["sketch","setup()","Runs once at the start","Getting dressed once in the morning"],
 ["sketch","loop()","Runs over and over forever","A Ferris wheel that keeps going around"],
 ["sketch","pinMode(pin, OUTPUT)","Sets a pin up to send voltage out","Labeling a door as exit only"],
 ["sketch","digitalWrite(pin, HIGH)","Turns the pin on","Flipping the switch up"],
 ["sketch","delay(1000)","Waits one second","Counting one-Mississippi before moving on"],
 ["blink","Unit used by delay()","Milliseconds","A stopwatch that counts in thousandths"],
 ["blink","delay(250)","Waits a quarter of a second","A quick pause shorter than one clap"],
 ["blink","Leaving out the second delay in Blink","The LED looks like it is always on","Blinking so fast that nobody can see it"],
 ["blink","pinMode() inside loop()","Still works but repeats for no reason","Putting your name on the same paper again and again"]
]],
["2.4","Variables and data types",[
 ["type","bool","Holds true or false","A yes-or-no checkbox"],
 ["type","byte","Holds 0 to 255 in one byte","A small counter that rolls over after 255"],
 ["type","char","Holds one character in single quotes","One letter tile"],
 ["type","int","Holds whole numbers from -32,768 to 32,767","A normal whole-number score"],
 ["type","long","Holds whole numbers to about 2.1 billion","An odometer for very big counts"],
 ["type","float","Holds decimal numbers","A price with cents"],
 ["var","Global variable","Declared above setup() and keeps its value","A scoreboard that stays up the whole game"],
 ["var","Counter declared inside loop()","It resets every pass","Erasing the tally before each new mark"],
 ["var","ledState = !ledState;","Flips true to false or false to true","Pressing a push-button lamp"],
 ["var","count = count + 1;","Adds one to the variable","Clicking a hand counter once"],
 ["serial","Serial.begin(9600);","Starts serial messages, placed in setup()","Picking up the phone before talking"],
 ["serial","Serial.print()","Sends text and stays on the same line","Talking without taking a breath"],
 ["serial","Serial.println()","Sends text and then starts a new line","Pressing Enter after a sentence"],
 ["serial","Why use the smallest type","The board has very little memory","Packing light because the bag is tiny"]
]],
["2.5","PWM",[
 ["pwm","PWM","Switching a pin on and off very fast","Flicking a switch so fast the lamp looks dim"],
 ["pwm","Duty cycle","The percent of time the pin is on","How much of each minute a heater is running"],
 ["pwm","PWM pins on the Uno","3, 5, 6, 9, 10 and 11","The six pins marked with a ~"],
 ["pwm","analogWrite() range","0 to 255","A dimmer with 256 settings"],
 ["level","analogWrite(pin, 0)","Fully off","A dimmer turned all the way down"],
 ["level","analogWrite(pin, 128)","About half brightness","A dimmer set in the middle"],
 ["level","analogWrite(pin, 255)","Full brightness","A dimmer turned all the way up"],
 ["level","analogWrite(pin, 64)","About one quarter brightness","A night-light level glow"]
]],
["2.6","Timing and sequences",[
 ["seq","Sequence","digitalWrite() and delay() steps in a planned order","A traffic light taking its turns"],
 ["seq","Blocking","Nothing else happens while delay() waits","Being stuck on hold and unable to do anything else"],
 ["seq","Timing variable","A named value such as greenTime that is changed in one place","One thermostat setting that controls the whole house"],
 ["seq","Several LEDs on one board","They can share GND but each needs its own pin and resistor","Houses sharing a street but each with its own driveway"],
 ["seq","Deleting the line that turns yellow LOW","The yellow light never turns off","Forgetting to shut off the faucet"]
]],
["2.7","Buttons, pull-ups and Ohm's law",[
 ["button","Sourcing current","A HIGH pin pushes current out","A faucet pushing water out"],
 ["button","Sinking current","A LOW pin takes current flowing into it","A drain taking water in"],
 ["button","Floating pin","Connected to nothing solid, so it flickers randomly","A loose gate swinging in the wind"],
 ["button","INPUT_PULLUP","Turns on the built-in pull-up resistor","A spring that holds a lever up until you push it"],
 ["press","Pull-up button not pressed","Reads HIGH","A doorbell nobody is touching"],
 ["press","Pull-up button pressed","Reads LOW","Someone pushing the doorbell"],
 ["press","digitalWrite(ledPin, !digitalRead(buttonPin));","Lights the LED while the button is held","A flashlight that shines only while squeezed"],
 ["press","Wiring a 4-leg button","Straddle the center gap, one side to the pin and the other to GND","A bridge placed across the middle of a river"],
 ["ohm","V = I × R","Ohm's law","The rule linking push, flow and squeeze"],
 ["ohm","R = V ÷ I","Finds the resistance","Choosing how narrow the pipe should be"],
 ["ohm","I = V ÷ R","Finds the current","Working out how much water will flow"],
 ["ohm","About 40 mA","The absolute current limit of one pin","The most a single outlet can take before damage"]
]],
["2.8","Interpreted and compiled",[
 ["lang","Interpreted language","Translated line by line while running","A live translator speaking after each sentence"],
 ["lang","Compiled language","Translated all at once before running","Translating the whole book before anyone reads it"],
 ["lang","Python","An interpreted language where you do not declare types","Casual notes you can start reading right away"],
 ["lang","Arduino C++","A compiled language where you declare types","A form where every blank says what kind of answer fits"],
 ["upload","Compile step","Translates the code and catches mistakes such as a missing semicolon","A proofreader checking before printing"],
 ["upload","Upload step","Sends the machine code to the board over USB","Mailing the finished letter"],
 ["upload","Why Arduino is compiled","It has little memory and no operating system","Packing a ready-made lunch because there is no kitchen"],
 ["upload","Memory cleanup in C++","Mostly the programmer's job","Washing your own dishes with no one to do it for you"]
]],
["3.1","RGB LEDs and functions",[
 ["rgb","RGB LED","Red, green and blue in one bulb","Three tiny flashlights in one shell"],
 ["rgb","Common cathode","The longest leg of the RGB LED, wired to GND","One shared return road for three colors"],
 ["rgb","Additive mixing","Colored light combines, and all three make white","Overlapping spotlights on a stage"],
 ["rgb","Subtractive mixing","Mixing more paint makes it darker","Stirring every paint cup into muddy brown"],
 ["color","setColor(255, 255, 0)","Yellow","The color of a school bus"],
 ["color","setColor(0, 255, 255)","Cyan","A bright blue-green like a tropical pool"],
 ["color","setColor(255, 0, 255)","Magenta","A hot pinkish purple"],
 ["color","setColor(255, 255, 255)","White","The color of fresh snow"],
 ["code","const","The value never changes","A phone number written in permanent marker"],
 ["code","Function such as setColor()","Code written once and used many times","A recipe card you reuse every week"],
 ["code","for (int i = 0; i <= 255; i++)","A loop that runs 256 times","Climbing from step 0 through step 255"],
 ["code","RGB wiring","Each color has its own resistor and PWM pin","Three dimmers, one for each lamp"]
]],
["3.2","Buzzer, tones and arrays",[
 ["sound","Frequency","How many times per second something vibrates, in hertz","How fast a hummingbird flaps"],
 ["sound","Higher frequency","A higher note","A whistle compared with a tuba"],
 ["sound","440 Hz","The note A","The pitch an orchestra tunes to"],
 ["sound","Sound","Vibration","A plucked rubber band shaking the air"],
 ["tone","tone(pin, frequency)","Starts a sound","Pressing and holding a piano key"],
 ["tone","noTone(pin)","Stops the sound","Lifting your finger off the key"],
 ["tone","tone(pin, frequency, ms)","Plays a sound that stops by itself","A microwave beep of set length"],
 ["tone","Using tone() without delay()","Notes are replaced before you hear them","Talking over yourself so no word is heard"],
 ["array","Array","A list of values under one name","A row of numbered mailboxes"],
 ["array","First position in an array","0","The ground floor in some elevators"],
 ["array","Last position of 8 items","7","The eighth locker when numbering starts at zero"],
 ["array","The two arrays in a song","Notes and beats of the same length","A list of words and a matching list of how long to hold each"]
]],
["3.3","Servo motors",[
 ["servo","Servo","A motor that turns to an exact angle and holds it","The part that steers a toy car's wheels"],
 ["servo","Regular motor","Just spins","A fan blade going round and round"],
 ["servo","Servo range","0 to 180 degrees","A half turn, like a car's wiper"],
 ["servo","The three servo wires","Power, ground and signal","A lamp's two supply wires plus one for instructions"],
 ["lib","Library","Ready-made code you bring into your sketch","A boxed cake mix instead of starting from scratch"],
 ["lib","#include <Servo.h>","Brings in the servo library","Checking the right toolbox out before the job"],
 ["lib","myServo.attach(9)","Tells the code which pin the servo is on","Telling the mail carrier your house number"],
 ["lib","myServo.write(90)","Moves the servo to the 90 degree position","Pointing a clock hand at the halfway mark"],
 ["sweep","Smooth sweep","A for loop that moves one degree and waits about 15 ms","Opening a door slowly, a little at a time"],
 ["sweep","x++","Counts up by one","Walking up one stair"],
 ["sweep","x--","Counts down by one","Walking down one stair"],
 ["sweep","delay(400) after a button press","Stops one press from flipping the lock many times","Waiting a moment so one knock is not counted twice"]
]],
["3.8","Test and debug",[
 ["debug","First debugging step","Say what should happen","Reading the picture on the puzzle box"],
 ["debug","Second debugging step","Say exactly what actually happens","Telling a doctor the exact symptom"],
 ["debug","Circuit check","Look at legs, LED direction, resistors, GND and pin numbers","Checking that everything is plugged in correctly"],
 ["debug","Code check","Look at pinMode, HIGH or LOW and delays, and add Serial.println","Rereading the instructions line by line"],
 ["debug","How many changes at a time","One, then test again","Swapping one battery to find the dead one"],
 ["bug","Bug report","The symptom, the cause and the fix","A repair ticket from a mechanic"],
 ["bug","Symptom","What you see going wrong","A car making a strange noise"],
 ["bug","Mistake in setup()","Breaks a part for the whole program","Leaving the water main off all day"],
 ["bug","Mistake in loop()","Repeats on every pass","A scratched record skipping at every turn"]
]]
];
/* the terms that are real vocabulary (flash cards use only these) */
var VOCAB = ["Embedded system","Microcontroller","Microprocessor","General-purpose computer","Real-time behavior","Forensic audit","Safety-critical system","Real-time system","Race condition","Hardware interlock","Redundancy","Single point of failure","Fail-safe","Therac-25","Firmware","Arduino Uno","Raspberry Pi","ATmega328P","IoT (Internet of Things)","Firmware developer","Embedded systems engineer","Analog","Digital","HIGH","LOW","digitalRead(pin)","analogRead(pin)","Arduino IDE","Power rails","Anode","Cathode","Resistor","Parallel LEDs","Short circuit","setup()","loop()","pinMode(pin, OUTPUT)","digitalWrite(pin, HIGH)","delay(1000)","bool","byte","char","int","long","float","Global variable","Serial.begin(9600);","Serial.print()","Serial.println()","PWM","Duty cycle","Sequence","Blocking","Sourcing current","Sinking current","Floating pin","INPUT_PULLUP","Interpreted language","Compiled language","Compile step","Upload step","RGB LED","Common cathode","Additive mixing","Subtractive mixing","const","Frequency","tone(pin, frequency)","noTone(pin)","Array","Servo","Library","Smooth sweep","Bug report","Symptom"];
var CARDS = [], TITLES = {};
LESSONS.forEach(function (l) {
  TITLES[l[0]] = l[1];
  l[2].forEach(function (r, i) { CARDS.push({ id: l[0] + "-" + (i + 1), lesson: l[0], unit: l[0].charAt(0), group: r[0], term: r[1], mean: r[2], real: r[3], vocab: VOCAB.indexOf(r[1]) > -1 }); });
});
(typeof window !== "undefined" ? window : globalThis).EC_FINAL = { cards: CARDS, titles: TITLES, lessons: LESSONS.map(function (l) { return l[0]; }) };
})();
