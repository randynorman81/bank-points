"""Unit 1, lesson 1.3."""
from ec.dia import *

def _usage_bars():
    o = text(330, 20, "A compile report for a small program on an Arduino Uno", 13, MU)
    o += text(10, 62, "Flash (program)", 13, DK, "start") + rect(150, 44, 400, 26, LINE, BG, 4, 1.5) + rect(150, 44, 400 * 0.372, 26, ACC, "#1F3A44", 4, 2) + text(560, 62, "37%", 14, CD, "start", 700)
    o += text(10, 112, "SRAM (variables)", 13, DK, "start") + rect(150, 94, 400, 26, LINE, BG, 4, 1.5) + rect(150, 94, 400 * 0.439, 26, AMB, "#3D3517", 4, 2) + text(560, 112, "44%", 14, AD, "start", 700)
    o += text(150, 145, "12,000 of 32,256 bytes", 12, MU, "start") + text(150, 160, "900 of 2,048 bytes", 12, MU, "start")
    return svg(640, 175, "flash is 37 percent used and SRAM is 44 percent used", o)

def _duty():
    # current vs time: tiny sleep current with a short tall pulse
    o = line(60, 140, 600, 140, MU, 1.5) + line(60, 20, 60, 140, MU, 1.5)
    o += text(52, 28, "10 mA", 11, MU, "end") + text(52, 143, "5 &micro;A", 11, MU, "end")
    pts = [(60, 136), (150, 136), (150, 30), (162, 30), (162, 136), (360, 136), (360, 30), (372, 30), (372, 136), (580, 136)]
    o += poly(pts, CD, 2.5)
    o += text(155, 20, "awake: 20 ms", 11, CD) + text(261, 122, "asleep most of the minute", 12, DK) + text(365, 20, "awake again", 11, CD)
    o += text(330, 165, "time (one pulse every 60 seconds; the pulses are not drawn to scale)", 11, MU)
    return svg(640, 178, "current draw is tiny while asleep with short spikes while awake", o)

LESSON_13 = {
    "title": "The Hardware Family",
    "deck": "Embedded systems run on very different chips, from a few cents to hundreds of dollars. Choosing one is an engineering calculation with real numbers, not a matter of taste.",
    "sections": [
        {"h": "The chips you will meet", "b": [
            ["p", "Engineers do not ask which chip is best. They ask which chip is <i>enough</i>, at the lowest cost and power, with a safe margin. Learn the family first."],
            ["table", ["Type", "What it is", "Runs an OS?", "Typical use", "Main trade-off"], [
                ["Microcontroller (MCU)", "A whole small computer on one chip: processor, RAM, flash and I/O pins", "Usually no", "Appliances, toys, sensors, car body parts", "Little memory and speed, but cheap, low power and predictable"],
                ["Microprocessor (MPU)", "A processor only; memory and I/O are separate chips", "Yes", "Routers, set-top boxes, industrial displays", "More capable, but more chips, more power and a more complex board"],
                ["System on a chip (SoC)", "Processor, graphics, memory controller and radios on one chip", "Yes", "Phones, tablets, smart TVs", "Powerful and compact, but costly to design around and hard to repair"],
                ["Single-board computer (SBC)", "A complete small computer on one board, such as a Raspberry Pi", "Yes", "Prototypes, kiosks, home servers", "Easy to start with, but power-hungry and not meant for mass production"],
                ["Digital signal processor (DSP)", "A processor built for fast repeated multiply-and-add math on signals", "Sometimes", "Audio effects, radio, radar", "Excellent at signals, awkward at general programs"],
                ["FPGA", "A chip whose internal circuits can be rewired after it is made", "No (it is the hardware)", "High-speed signal handling, prototyping chips", "Very fast and flexible, but costly and difficult to program"],
                ["ASIC", "A chip designed for exactly one job", "No", "A camera's image processor, a bitcoin miner", "Cheapest and fastest per unit at huge volume, but enormous design cost"],
                ["PLC", "A rugged industrial controller programmed in ladder logic", "A small real-time one", "Factory lines, elevators, water plants", "Built for noise, heat and decades of service, not for speed or low cost"]]],
            ["match", [["Microcontroller", "A whole computer on one chip, no OS"], ["SoC", "Processor, graphics and radios in one phone chip"], ["FPGA", "Rewire its circuits after it is manufactured"], ["ASIC", "Designed for one job; pays off at huge volume"], ["PLC", "Rugged controller for a factory line"], ["DSP", "Fast multiply-and-add for audio and radio"]]]
        ]},
        {"h": "What is inside a microcontroller", "b": [
            ["p", "An MCU is small enough that you can name every part. The <b>processor core</b> runs the instructions. <b>Memory</b> holds the program and the data, and three kinds matter:"],
            ["table", ["Memory", "Keeps data with power off?", "Holds", "Notes"], [
                ["Flash", "Yes", "Your program (firmware)", "Rewritten only a limited number of times; the ATmega328P is rated for 10,000"],
                ["SRAM", "No", "Variables while the program runs", "Fast, but small: 2 KB on an Uno"],
                ["EEPROM", "Yes", "A few settings, such as a calibration value", "Small and slow to write, but survives power loss"]]],
            ["p", "Around the core sit the <b>peripherals</b>: pins for digital input and output (GPIO), timers that count without the program's help, an ADC for analog signals, and ports for talking to other chips. You will use all of them in later units. Because they are built into the chip, they work at the same time as the processor, and that is why an MCU can read a sensor, blink a light and count a pulse together."],
            ["p", "Chips are also described by their <b>word size</b>. An 8-bit chip like the ATmega328P handles numbers 8 bits at a time, so adding two 16-bit numbers takes several steps. A 32-bit chip like the RP2040 does it in one. Word size is not a quality score, though. The 8-bit chip costs less and uses less power, and many products never need more."],
            ["p", "<b>Worked example: will my program fit?</b> The Arduino software reports the size of every program it builds. Suppose a program uses 12,000 bytes of program storage and 900 bytes of variables. The Uno has 32,256 bytes available for programs (32 KB, minus 512 bytes used by its bootloader) and 2,048 bytes of SRAM. Flash used = 12,000 &divide; 32,256 = <b>37%</b>. SRAM used = 900 &divide; 2,048 = <b>44%</b>."],
            ["svg", _usage_bars()],
            ["p", "Engineers leave a margin. Running out of SRAM does not stop the program politely. The stack and the variables run into each other and the program behaves strangely, with no error message. A common rule is to stay below about 70&ndash;75% of RAM."],
            ["predict", {"q": "A program uses 12,000 bytes of an Uno's 32,256 bytes of flash. About what percent of flash is used?", "opts": ["12%", "37%", "63%"], "ans": 1, "why": "12,000 / 32,256 = 0.372, which is 37%."}],
            ["predict", {"q": "Which memory holds your variables while the program runs and loses them when power is removed?", "opts": ["Flash", "SRAM", "EEPROM"], "ans": 1, "why": "SRAM is fast working memory that is erased when power is off. Flash and EEPROM keep their contents."}]
        ]},
        {"h": "Reading a datasheet", "b": [
            ["p", "Every chip comes with a <b>datasheet</b>, a document from the manufacturer that lists exactly what it can do. Professionals read the same few numbers first:"],
            ["table", ["Look for", "Why it matters"], [
                ["Operating voltage", "A 3.3 V chip damaged by 5 V is a classic beginner failure"],
                ["Maximum clock speed", "Sets how fast one instruction can run"],
                ["Flash and RAM size", "Decides whether your program fits"],
                ["Current per pin, and total", "Decides what a pin can drive without a driver"],
                ["Active and sleep current", "Decides battery life"],
                ["Temperature range", "Decides where the product can be used"],
                ["Peripherals (ADC bits, timers, interfaces)", "Decides whether the chip can talk to your sensors"]]],
            ["p", "Temperature range comes in standard grades. A <b>commercial</b> part is rated 0 to 70 &deg;C, an <b>industrial</b> part &minus;40 to 85 &deg;C, and an <b>automotive</b> part up to 125 &deg;C or more. A chip that works on a desk can fail inside an engine bay or a car parked in summer sun, and the datasheet is where you find out before it matters."]
        ]},
        {"h": "Battery life: a calculation you will use all year", "b": [
            ["p", "A battery stores charge, measured in <b>milliamp-hours</b> (mAh). A device that draws a steady current <i>I</i> lasts <b>life (hours) = capacity (mAh) &divide; current (mA)</b>. A CR2032 coin cell holds about 225 mAh."],
            ["p", "Most embedded devices do not draw a steady current. A sensor wakes up, measures, sends a reading and goes back to sleep. Then you use the <b>average current</b>: add each current multiplied by the fraction of time it is drawn."],
            ["p", "<b>Worked example.</b> A sensor draws 10 mA for 20 ms once every 60 seconds, and 5 &micro;A (0.005 mA) while asleep. Fraction awake = 0.020 &divide; 60 = 0.000333. Average current = 0.000333 &times; 10 + (1 &minus; 0.000333) &times; 0.005 = 0.00333 + 0.00500 = <b>0.00833 mA</b>. Life = 225 &divide; 0.00833 = 27,000 hours, which is about <b>3.1 years</b>. If it did not sleep and drew 10 mA all the time, the same battery would last 225 &divide; 10 = 22.5 hours."],
            ["svg", _duty()],
            ["slider", {"label": "Time awake every minute", "min": 1, "max": 5000, "step": 1, "val": 20, "unit": " ms", "f": "function(x){var fr=x/60000,avg=fr*10+(1-fr)*0.005;return 'Average current ' + avg.toFixed(4) + ' mA, so a 225 mAh coin cell lasts about ' + (225/avg/8760).toFixed(2) + ' years (ideal, with no battery self-discharge).';}"}],
            ["p", "Notice what the slider shows. Staying awake 1 second a minute instead of 20 milliseconds cuts the life from 3 years to about 2 months. This is why firmware engineers obsess over how long a chip is awake. Real batteries also lose charge by themselves and deliver less in the cold, so the calculation is an upper limit."],
            ["predict", {"q": "A device draws an average of 0.01 mA from a 225 mAh battery. About how long does the battery last?", "opts": ["About 2.6 months", "About 2.6 years", "About 26 years"], "ans": 1, "why": "225 / 0.01 = 22,500 hours, and 22,500 / 8,760 hours per year is about 2.6 years."}]
        ]},
        {"h": "Choosing a chip: two tools", "b": [
            ["p", "<b>Tool 1: a decision matrix.</b> List the requirements, give each a weight for how much it matters, score each candidate from 1 to 5, and add up weight &times; score. Suppose the product is a battery-powered soil moisture sensor. Cost is worth 3, power 5, speed 1 and ease of development 2."],
            ["table", ["Candidate", "Cost (&times;3)", "Power (&times;5)", "Speed (&times;1)", "Ease (&times;2)", "Total (max 55)"], [
                ["Microcontroller", "5 &rarr; 15", "5 &rarr; 25", "2 &rarr; 2", "4 &rarr; 8", "<b>50</b>"],
                ["Single-board computer", "2 &rarr; 6", "1 &rarr; 5", "5 &rarr; 5", "5 &rarr; 10", "26"],
                ["FPGA", "2 &rarr; 6", "3 &rarr; 15", "5 &rarr; 5", "1 &rarr; 2", "28"]]],
            ["p", "The matrix does not pick the answer for you. It makes your reasoning visible, so a teammate can argue with a weight instead of with a feeling. Change the weights and the winner can change, and that tells you which requirement the decision really depends on."],
            ["p", "<b>Tool 2: break-even volume.</b> A custom chip costs a lot to design once, called the <b>NRE</b> (non-recurring engineering) cost, and then a small amount per chip. A standard microcontroller costs little to design around and more per chip. Use these hypothetical numbers. ASIC: NRE $2,000,000 and $1.50 per unit. MCU: NRE $50,000 and $4.00 per unit. They cost the same when 2,000,000 + 1.50<i>n</i> = 50,000 + 4.00<i>n</i>. Subtract: 1,950,000 = 2.50<i>n</i>, so <i>n</i> = <b>780,000 units</b>. Below that volume the microcontroller is cheaper. Above it, the ASIC wins."],
            ["predict", {"q": "Using the break-even example, a product will sell about 100,000 units in its lifetime. Which design is cheaper overall?", "opts": ["The ASIC, because it costs less per unit", "The microcontroller, because 100,000 is below the break-even volume of 780,000", "They cost the same"], "ans": 1, "why": "Below 780,000 units the design-cost saving of the microcontroller outweighs the ASIC's lower unit price."}],
            ["predict", {"q": "A factory conveyor must run for 20 years in a dusty, electrically noisy plant, and technicians will program it in ladder logic. What is the best fit?", "opts": ["A PLC", "A phone SoC", "A DSP"], "ans": 0, "why": "PLCs are built for exactly this: rugged, long-lived and programmed in ladder logic."}],
            ["predict", {"q": "A phone chip design will be built into 50 million products. Which kind of chip can justify millions of dollars of design cost to save a few cents each?", "opts": ["An ASIC or a custom SoC", "A breadboard", "An SBC"], "ans": 0, "why": "At very high volume, a design cost spread over millions of units becomes small per unit, so a custom chip pays off."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Why would a smoke alarm use an MCU and not a Raspberry Pi? Give three reasons from this lesson, at least one with a number."],
            ["hint", "2. A program uses 1,500 bytes of variables on an Uno. Calculate the percent of SRAM used and say whether you would be comfortable shipping it."],
            ["hint", "3. A pet-tracker draws 40 mA for 2 seconds every 10 minutes and 20 &micro;A the rest of the time. Calculate the average current and the life on a 1,000 mAh battery. Show each step."],
            ["hint", "4. Change one weight in the decision matrix above so the single-board computer wins. What does that tell you about the product?"]
        ]}
    ]
}

NOTES = {"1.3": LESSON_13}
