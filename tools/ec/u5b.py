"""Unit 5, lessons 5.3 and 5.4."""
from ec.dia import *
from ec.trace import auto_trace

def _machine():
    o = label(60, 32, "arguments in", SOFT, 12, "middle", 400)
    o += label(70, 70, "x = 120", INK, 13, "middle", 700) + label(70, 92, "low = 0", INK, 13, "middle", 700) + label(70, 114, "high = 100", INK, 13, "middle", 700)
    o += arrow(130, 92, 238, 92, ACC)
    o += rect(240, 48, 160, 92, AMB) + label(320, 86, "clamp", INK, 17, "middle", 700) + label(320, 108, "limits x to a range", SOFT, 11, "middle", 400)
    o += arrow(402, 92, 510, 92, OK) + label(560, 86, "returns", SOFT, 12, "middle", 400) + label(560, 108, "100", OK, 20, "middle", 700)
    o += label(320, 170, "the function is a small machine: same inputs always give the same output", SOFT, 11.5, "middle", 400)
    return panel(640, 190, "a function called clamp takes x, low and high and returns 100 for x = 120", o)

def _list_boxes():
    vals = ["21.5", "22.0", "21.8", "23.1", "22.4"]
    o = label(320, 18, "readings = [21.5, 22.0, 21.8, 23.1, 22.4]", INK, 13, "middle", 700)
    for i, v in enumerate(vals):
        x = 110 + i * 90
        o += rect(x, 58, 80, 44, ACC) + label(x + 40, 87, v, INK, 15, "middle", 700) + label(x + 40, 48, str(i), AMB, 13, "middle", 700) + label(x + 40, 124, str(i - 5), SOFT, 12, "middle", 400)
    o += label(100, 52, "index", AMB, 12, "end", 600) + label(100, 128, "from the end", SOFT, 11.5, "end", 400)
    o += label(320, 160, "readings[0] is 21.5, readings[-1] is 22.4, len(readings) is 5", SOFT, 12, "middle", 400)
    return panel(640, 176, "a list of five readings with positions 0 to 4 from the front and minus 5 to minus 1 from the back", o)

CLAMP_CODE = "def clamp(x, low, high):\n    if x < low:\n        return low\n    if x > high:\n        return high\n    return x\n\nlevel = 120\nsafe = clamp(level, 0, 100)\nprint(level, safe)"
CLAMP_NOTE = lambda ln, v, out: {0: "Python reads the definition and remembers the function. Nothing runs yet.", 7: "A normal variable at the top level of the program.", 8: "Call clamp with 120, 0 and 100. The arguments are copied into the parameters x, low and high, and the program jumps into the function.", 1: "Inside the function only x, low and high exist: local scope. 120 is not below 0, so this test fails and the return on the next line is skipped.", 3: "120 is above 100, so this test is true.", 4: "Return 100. The function ends, control goes back to the main program, safe now holds 100, and x, low and high no longer exist.", 9: "Print the original level and the clamped result."}.get(ln, "")
RING_CODE = "size = 3\nbuffer = [0, 0, 0]\nindex = 0\nfor reading in [10, 20, 30, 40, 50]:\n    buffer[index] = reading\n    index = (index + 1) % size\nprint(buffer)"
RING_NOTE = lambda ln, v, out: {0: "The log keeps only the last three readings.", 1: "Three slots, all zero.", 2: "index says which slot to write next.", 3: "Take the next reading.", 4: "Overwrite the slot at index.", 5: "Move on, and wrap to 0 after the last slot: 3 % 3 is 0.", 6: "After five readings only the newest three survive: 40, 50 and 30 (the oldest, 10 and 20, were overwritten)."}.get(ln, "")
COUNT_CODE = "readings = [3, 1, 3, 2, 3]\ncounts = {}\nfor r in readings:\n    counts[r] = counts.get(r, 0) + 1\nprint(counts[3])"
COUNT_NOTE = lambda ln, v, out: {0: "Five readings, with 3 appearing three times.", 1: "An empty dictionary to hold the tallies.", 2: "Take each reading.", 3: "get(r, 0) returns the current tally, or 0 if r has not been seen. Add one and store it.", 4: "The tally for the reading 3 is three."}.get(ln, "")

LESSON_53 = {
    "title": "Functions",
    "deck": "A function is a named block of code you can use again. Writing a conversion once and calling it everywhere keeps programs short and, more importantly, correct, because a mistake only has to be fixed in one place.",
    "sections": [
        {"h": "Defining and calling", "b": [
            ["code", "py", "def to_volts(raw):\n    return raw * 3.3 / 65535\n\nvolts = to_volts(32768)        # volts is now 1.65"],
            ["p", "<code>def</code> starts the definition. <code>to_volts</code> is the function's name, <code>raw</code> is its <b>parameter</b> (a name for the value passed in), and <code>return</code> sends a value back to whoever called it. The call <code>to_volts(32768)</code> copies the <b>argument</b> 32,768 into <code>raw</code> and evaluates to the returned value. Defining a function does not run it. Nothing happens until it is called."],
            ["svg", _machine()],
            ["p", "A function <i>returns</i> a value, and <code>print</code> only <i>shows</i> one. A function that prints its answer cannot be used in a calculation: <code>x = to_volts(raw) * 2</code> fails if <code>to_volts</code> prints instead of returning, because it returns <code>None</code>. Use <code>return</code> for answers and <code>print</code> only for reports."],
            ["predict", {"q": "A function ends with print(result) and has no return statement. What does <code>x = f(5)</code> store in x?", "opts": ["The result", "None", "An error is raised"], "ans": 1, "why": "Without a return, a function returns None. The print only displayed the number."}]
        ]},
        {"h": "Trace a function, and meet scope", "b": [
            ["p", "Step through the call below and watch the variables panel. While the program is <i>inside</i> <code>clamp</code> the panel shows <code>x</code>, <code>low</code> and <code>high</code>, and after the call returns they are gone. That is <b>scope</b>: names created inside a function are <b>local</b> and exist only while it runs."],
            ["trace", auto_trace(CLAMP_CODE, CLAMP_NOTE)],
            ["p", "A function can <i>read</i> a variable defined outside it, but to <i>change</i> one it must say <code>global</code>. Use <code>global</code> sparingly: a function whose result depends on hidden outside variables is harder to test and to trust. Prefer to <b>pass data in as parameters and send results out with return</b>. (Lessons 4.2 and 4.6 used <code>global</code> deliberately, for an interrupt handler and a debounce function. You will meet a cleaner way later.)"],
            ["predict", {"q": "A variable named total is created inside a function. What happens if the program tries to print total after the function has finished?", "opts": ["It prints the last value", "NameError, because total was local to the function", "It prints 0"], "ans": 1, "why": "Local names vanish when the function returns, so total is not defined in the main program."}]
        ]},
        {"h": "Why use functions", "b": [
            ["table", ["Reason", "Example"], [
                ["Write once, fix once", "The conversion <code>raw * 3.3 / 65535</code> appears 5 times in a program. When the board changes to 5 V, you edit one line, not five."],
                ["Names explain intent", "<code>if is_overheating(temp):</code> reads like the requirement. <code>if temp &gt; 85 and fan == 0:</code> does not."],
                ["Test in isolation", "A small function can be tested on its own with known inputs before it is wired into the whole device."],
                ["Smaller thoughts", "A 100-line loop is hard to hold in your head. Ten functions of ten lines each are not."]]],
            ["code", "py", "def clamp(x, low, high):\n    if x < low:\n        return low\n    if x > high:\n        return high\n    return x\n\ndef to_percent(raw):\n    return clamp(raw * 100 // 65535, 0, 100)\n\ndef to_volts(raw, vref=3.3):          # vref has a default, so to_volts(raw) still works\n    return raw * vref / 65535\n\ndef min_max(values):\n    return min(values), max(values)    # a function can return two values\n\nlow, high = min_max([21.5, 22.0, 23.1])   # unpack them into two names"],
            ["p", "Notice the three features: a <b>default value</b> (<code>vref=3.3</code>), used if the caller leaves it out; <b>returning two values</b> as a tuple, which you unpack into two names; and one function calling another (<code>to_percent</code> calls <code>clamp</code>)."]
        ]},
        {"h": "Test a function before you trust it", "b": [
            ["p", "An <code>assert</code> statement checks a condition and raises an <code>AssertionError</code> if it is False. A short block of asserts at the top of a program is a <b>test</b> that runs every time the program starts, and a failing one stops you early with a clear message. Choose test values the same way as in 5.1: the boundaries, the middle and the odd cases."],
            ["code", "py", "assert clamp(120, 0, 100) == 100        # above the top\nassert clamp(-5, 0, 100) == 0          # below the bottom\nassert clamp(50, 0, 100) == 50         # inside: unchanged\nassert clamp(100, 0, 100) == 100       # exactly on the limit\nassert abs(to_volts(32768) - 1.65) < 0.001   # floats: compare with a tolerance\nassert to_percent(65535) == 100"],
            ["table", ["Call", "Expected", "What it tests"], [["<code>clamp(120, 0, 100)</code>", "100", "Value above the range"], ["<code>clamp(-5, 0, 100)</code>", "0", "Value below the range"], ["<code>clamp(100, 0, 100)</code>", "100", "Exactly on the upper limit"], ["<code>to_volts(0)</code>", "0.0", "The bottom of the ADC range"], ["<code>to_volts(65535)</code>", "3.3", "The top of the ADC range"]]],
            ["predict", {"q": "What does <code>clamp(-3, 0, 100)</code> return?", "opts": ["-3", "0", "100"], "ans": 1, "why": "-3 is below low = 0, so the function returns low, which is 0."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write <code>to_celsius(volts)</code> for the TMP36 (T = (V - 0.5) / 0.01) and three asserts that test it, including the 0.5 V case."],
            ["hint", "2. Explain the difference between a parameter and an argument, using <code>to_volts(raw)</code> and the call <code>to_volts(40000)</code>."],
            ["hint", "3. A function uses a global variable <code>count</code> without declaring it global and tries <code>count = count + 1</code>. What error does it raise, and why?"],
            ["hint", "4. Refactor the Unit 4 dimmer so the button reading, the brightness calculation and the PWM output are three functions. Which of them has inputs and a return value, and which has neither?"]
        ]}
    ]
}

# ---------------------------------------------------------------- 5.4
LESSON_54 = {
    "title": "Lists, Tuples and Dictionaries",
    "deck": "A log of readings needs a list. A set of named limits needs a dictionary. A fixed pair of pins needs a tuple. Choosing the right container makes code easier to read, harder to break, and kinder to a memory of only 264 KB.",
    "sections": [
        {"h": "Lists: ordered and changeable", "b": [
            ["svg", _list_boxes()],
            ["code", "py", "readings = [21.5, 22.0, 21.8, 23.1, 22.4]\nreadings.append(22.9)           # add to the end\nlen(readings)                   # 6\nreadings[0]                     # 21.5, the first (counting starts at 0)\nreadings[-1]                    # 22.9, the last\nsum(readings) / len(readings)   # the mean\nmin(readings), max(readings)    # smallest and largest\nsorted(readings)                # a new sorted list; the original is unchanged\nif 23.1 in readings:            # membership test\n    print('found it')\nfor i, value in enumerate(readings):\n    print(i, value)"],
            ["p", "<b>Worked example.</b> For the first five readings, the mean is 110.8 &divide; 5 = <b>22.16</b>. To find the <b>median</b>, sort them to 21.5, 21.8, 22.0, 22.4, 23.1 and take the middle one: <b>22.0</b>. The range is 23.1 &minus; 21.5 = <b>1.6</b>. The median is useful because, as lesson 3.5 showed, one wild reading changes the mean but hardly moves the median."],
            ["code", "py", "def median(values):\n    s = sorted(values)\n    mid = len(s) // 2\n    if len(s) % 2 == 1:\n        return s[mid]\n    return (s[mid - 1] + s[mid]) / 2       # an even count: average the middle two"],
            ["predict", {"q": "For <code>readings = [21.5, 22.0, 21.8, 23.1, 22.4]</code>, what is <code>readings[-2]</code>?", "opts": ["21.8", "23.1", "22.4"], "ans": 1, "why": "Negative positions count from the end: -1 is 22.4 and -2 is 23.1."}],
            ["predict", {"q": "A list has 5 items. What happens with <code>readings[5]</code>?", "opts": ["It returns the last item", "IndexError, because the valid positions are 0 to 4", "It returns None"], "ans": 1, "why": "Positions run from 0 to len - 1, so position 5 does not exist."}]
        ]},
        {"h": "Memory: logs that cannot grow forever", "b": [
            ["p", "The Pico has 264 KB of RAM, shared by the interpreter, your code and your data. A program that appends a reading every second without limit will eventually fail with a <code>MemoryError</code>. There are two defenses. First, store numbers compactly: an <code>array</code> of unsigned 16-bit values, <code>array('H')</code>, uses <b>2 bytes per reading</b>, so 1,000 raw ADC readings take 2,000 bytes, which is 0.76% of the RAM. Second, bound the log with a <b>ring buffer</b>: a fixed-size list in which the newest reading overwrites the oldest, found with the modulo operator from lesson 4.3."],
            ["trace", auto_trace(RING_CODE, RING_NOTE)],
            ["code", "py", "from array import array\n\nSIZE = 100\nlog = array('H', [0] * SIZE)      # 100 readings, 200 bytes, never grows\nindex = 0\n\ndef record(raw):\n    global index\n    log[index] = raw\n    index = (index + 1) % SIZE"],
            ["predict", {"q": "An array('H') stores 5,000 readings. How many bytes does it use?", "opts": ["5,000", "10,000", "40,000"], "ans": 1, "why": "Each 'H' value is 2 bytes, so 5,000 x 2 = 10,000 bytes."}]
        ]},
        {"h": "Tuples: fixed groups", "b": [
            ["p", "A <b>tuple</b> is a list that cannot be changed after it is made, written with round brackets. Use one for values that should never change, such as pins, coordinates or a (low, high) pair of limits, and to return several values from a function. Trying to change one raises an error, which is the point: it protects the data."],
            ["code", "py", "LED_PINS = (13, 14, 15)          # fixed for this circuit\nlimits = (20.0, 45.0)\nlow, high = limits               # unpack into two names\n\nlimits[0] = 18.0                 # TypeError: 'tuple' object doesn't support item assignment"],
            ["warn", "Common mistake: trying to append to or change a tuple. If the data has to change, use a list. If it must not change, use a tuple and let Python enforce it."]
        ]},
        {"h": "Dictionaries: values stored by name", "b": [
            ["p", "A <b>dictionary</b> stores values under <b>keys</b> and looks them up by key, like a table. It is the right tool for settings, lookup tables, and counting."],
            ["code", "py", "settings = {'warn_temp': -15.0, 'alarm_temp': -10.0, 'warn_door_s': 10}\nsettings['warn_temp']                  # -15.0\nsettings['alarm_door_s'] = 30          # add or change a value\nsettings.get('missing', 0)             # 0: a safe lookup with a default\nfor name, value in settings.items():   # walk through every entry\n    print(name, value)\n\nnext_mode = {'AUTO': 'ON', 'ON': 'OFF', 'OFF': 'AUTO'}   # a transition table, as in lesson 4.7"],
            ["p", "Looking up a key that is not there raises a <code>KeyError</code>, and <code>.get(key, default)</code> avoids it. One of the most useful patterns is <b>counting</b>: build a histogram by using each reading as a key."],
            ["trace", auto_trace(COUNT_CODE, COUNT_NOTE)],
            ["table", ["Need", "Use", "Why"], [
                ["A growing record of readings in order", "List (or array)", "Ordered, can add and change"],
                ["A fixed set, such as pin numbers", "Tuple", "Cannot be changed by accident"],
                ["Named settings or limits", "Dictionary", "Look up by meaning, not position"],
                ["A transition table for a state machine", "Dictionary", "state to next state"],
                ["A rolling history that must not grow", "List or array as a ring buffer", "Bounded memory"]]],
            ["predict", {"q": "settings = {'a': 1}. What happens with <code>settings['b']</code>?", "opts": ["It returns None", "KeyError, because the key 'b' does not exist", "It returns 0"], "ans": 1, "why": "A missing key raises KeyError. Use settings.get('b', 0) for a default."}],
            ["predict", {"q": "Which container is best for the pin numbers a circuit uses, which should never change while the program runs?", "opts": ["A list", "A tuple", "A dictionary"], "ans": 1, "why": "A tuple is fixed, so a bug cannot overwrite a pin number."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write code that records 10 readings in a list and then prints the mean, the median, the minimum, the maximum and the range."],
            ["hint", "2. Explain why a ring buffer of size 8 gives the last 8 readings, and write the line that advances the index."],
            ["hint", "3. A dictionary maps each state to its blink period in seconds: OK none, WARN 0.5, ALARM 0.1. Write it, then write the lookup for the state 'WARN'."],
            ["hint", "4. A program logs one 16-bit reading each second for 24 hours. Calculate the bytes needed as an array, and say whether it fits in 264 KB."]
        ]}
    ]
}

NOTES = {"5.3": LESSON_53, "5.4": LESSON_54}
