"""Unit 5, lessons 5.1 and 5.2."""
from ec.dia import *
from ec.trace import auto_trace

def _zones():
    x0, W = 40, 560
    X = lambda p: round(x0 + p / 100.0 * W, 1)
    o = ""
    for a, b, name, fill, col in [(0, 30, "COLD", "#1B3340", ACC), (30, 70, "OK", "#1F3A2C", OK), (70, 100, "HOT", "#4A2A24", RED)]:
        o += f'<rect x="{X(a)}" y="50" width="{round(X(b) - X(a), 1)}" height="46" fill="{fill}" stroke="{col}" stroke-width="2"/>' + label((X(a) + X(b)) / 2, 78, name, col, 15, "middle", 700)
    for p in (0, 30, 70, 100): o += line(X(p), 96, X(p), 106, SOFT, 1.5) + label(X(p), 122, str(p) + ("%" if p == 100 else ""), SOFT, 11.5, "middle", 400)
    o += label(320, 22, "rules: x < 30 is COLD, x < 70 is OK, otherwise HOT", INK, 12.5, "middle", 700)
    tests = [0, 29, 30, 50, 69, 70, 100]
    for k, p in enumerate(tests): o += f'<circle cx="{X(p)}" cy="150" r="5" fill="{AMB}"/>' + label(X(p), 172 + (k % 2) * 14, str(p), AMB, 11, "middle", 700)
    o += label(320, 206, "test values: both sides of every boundary, and the boundaries themselves", AMB, 11.5, "middle", 400)
    return panel(640, 222, "a number line from 0 to 100 percent divided into cold, ok and hot zones with test points around each boundary", o)

def _interlock():
    o = label(185, 40, "START pressed", INK, 12.5, "end", 600) + label(185, 90, "STOP not pressed", INK, 12.5, "end", 600) + label(185, 140, "GUARD closed", INK, 12.5, "end", 600)
    for y in (36, 86, 136): o += arrow(196, y, 296, 86, ACC)
    o += rect(298, 40, 92, 92, AMB) + label(344, 92, "AND", INK, 18, "middle", 700)
    o += arrow(392, 86, 490, 86, OK) + label(560, 80, "MOTOR RUNS", OK, 14, "middle", 700) + label(560, 100, "needs all three", SOFT, 11, "middle", 400)
    o += label(320, 175, "if any input is false, or a wire breaks so that input reads false, the motor stops", SOFT, 11.5, "middle", 400)
    return panel(640, 195, "three inputs combined by AND: the motor runs only when start is pressed, stop is not pressed and the guard is closed", o)

ZONE_CODE = "levels = [20, 50, 85]\nfor level in levels:\n    if level < 30:\n        zone = 'COLD'\n    elif level < 70:\n        zone = 'OK'\n    else:\n        zone = 'HOT'\n    print(level, zone)"
ZONE_NOTE = lambda ln, v, out: {0: "Three dial positions to classify.", 1: "Take the next position.", 2: "Test the first rule.", 3: "That rule was true: this branch runs, and the others are skipped.", 4: "The first rule failed, so Python tests the next one.", 5: "True: the middle zone.", 6: "Both tests failed, so the else branch is the answer.", 7: "The last case is the catch-all.", 8: "Print the position and its zone."}.get(ln, "")

LESSON_51 = {
    "title": "Making Decisions",
    "deck": "An embedded system acts differently depending on what it senses. if, elif and else are how a program chooses, and testing at the boundaries is how an engineer proves it chooses correctly.",
    "sections": [
        {"h": "if, elif and else", "b": [
            ["p", "An <code>if</code> statement runs its indented block only when its condition is <b>True</b>. <code>else</code> runs when it is False. <code>elif</code> (else if) adds more conditions in between. Python tests them <b>from the top, runs the first one that is True, and skips the rest</b>."],
            ["code", "py", "from machine import ADC, Pin\n\npot = ADC(Pin(26))\npercent = pot.read_u16() * 100 // 65535\n\nif percent < 30:\n    zone = 'COLD'\nelif percent < 70:\n    zone = 'OK'\nelse:\n    zone = 'HOT'"],
            ["svg", _zones()],
            ["trace", auto_trace(ZONE_CODE, ZONE_NOTE)],
            ["p", "Notice that the second condition does not need to say <code>percent &gt;= 30 and percent &lt; 70</code>. It is only reached when the first test already failed, so <code>percent &lt; 70</code> is enough. That is why <b>the order of an elif chain is part of the logic</b>."]
        ]},
        {"h": "Comparison operators, and three classic mistakes", "b": [
            ["table", ["Operator", "Means", "Example", "Result when x = 30"], [
                ["<code>==</code>", "equal to", "<code>x == 30</code>", "True"], ["<code>!=</code>", "not equal to", "<code>x != 30</code>", "False"], ["<code>&lt;</code> <code>&gt;</code>", "less than, greater than", "<code>x &lt; 30</code>", "False"], ["<code>&lt;=</code> <code>&gt;=</code>", "or equal to", "<code>x &lt;= 30</code>", "True"]]],
            ["p", "<b>Mistake 1: = versus ==.</b> A single <code>=</code> assigns a value (<code>x = 30</code>); a double <code>==</code> compares (<code>x == 30</code>). Writing <code>if x = 30:</code> is a <code>SyntaxError</code>, which is the friendly outcome because it stops you. <b>Mistake 2: testing a float for equality.</b> Floating-point numbers are approximations, so <code>0.1 + 0.2 == 0.3</code> is False in standard Python, and may be True or False on a board with 32-bit floats. For measured values, never use <code>==</code>. Use a tolerance, <code>abs(a - b) &lt; 0.01</code>, or a range. <b>Mistake 3: the boundary.</b> Is exactly 30 COLD or OK? <code>&lt;</code> and <code>&lt;=</code> give different answers, and the specification must say which. In the chain above, 29 is COLD and 30 is OK."],
            ["predict", {"q": "With <code>if x &lt; 30: ... elif x &lt; 70: ... else: ...</code>, which branch runs when x is exactly 70?", "opts": ["The if branch", "The elif branch", "The else branch"], "ans": 2, "why": "70 is not less than 30 and not less than 70, so only the else branch applies."}],
            ["predict", {"q": "Which line is a comparison, not an assignment?", "opts": ["limit = 30", "limit == 30", "limit += 30"], "ans": 1, "why": "A double equals sign compares two values and gives True or False."}]
        ]},
        {"h": "Test at the boundaries", "b": [
            ["p", "Bugs in decisions almost always hide at the edges. A reliable method is <b>boundary testing</b>: for every threshold, test the value just below it, the value exactly on it, and the value just above it, then add one comfortable value inside each zone. For thresholds at 30 and 70 the tests are 0, 29, 30, 50, 69, 70 and 100, the amber dots in the figure."],
            ["table", ["Test value", "Expected", "What it checks"], [["0", "COLD", "The bottom of the range"], ["29", "COLD", "Just below the first threshold"], ["30", "OK", "Exactly on the first threshold"], ["50", "OK", "A value inside the zone"], ["69", "OK", "Just below the second threshold"], ["70", "HOT", "Exactly on the second threshold"], ["100", "HOT", "The top of the range"]]],
            ["p", "<b>Overlapping rules.</b> The order of tests matters when ranges overlap. If a programmer writes <code>if x &gt; 30: 'OK'</code> first and <code>elif x &gt; 70: 'HOT'</code> second, the HOT branch can never run, because every value above 70 was already caught by the first test. Reading the chain and asking <i>can every branch actually be reached?</i> finds this bug without running anything."],
            ["predict", {"q": "A program checks <code>if x &gt; 30: zone = 'OK'</code> and then <code>elif x &gt; 70: zone = 'HOT'</code>. What zone does x = 90 get?", "opts": ["HOT", "OK", "It raises an error"], "ans": 1, "why": "90 is greater than 30, so the first branch runs and the HOT test is never reached. The chain's order is wrong."}]
        ]},
        {"h": "Decisions with memory: hysteresis in code", "b": [
            ["p", "A single threshold on a noisy signal flickers, as you saw in lessons 1.2 and 4.4. The fix is two thresholds, with the output keeping its previous value in between. That needs a variable that remembers, which is why this lesson leads to state in 5.5."],
            ["code", "py", "heater_on = False\nwhile True:\n    temp = read_temp()\n    if temp < 20.5:\n        heater_on = True\n    elif temp > 21.5:\n        heater_on = False\n    # between 20.5 and 21.5: no branch runs, so heater_on keeps its old value\n    heater.value(1 if heater_on else 0)\n    sleep(0.5)"],
            ["p", "The last line uses a <b>conditional expression</b>, <code>a if condition else b</code>, which picks one of two values in a single line. The branches of the chain intentionally cover only two of the three cases: the 'do nothing' case between the thresholds <i>is</i> the memory."],
            ["predict", {"q": "In the thermostat code, the heater is on and the temperature reads 21.0. What does the heater do?", "opts": ["It stays on, because 21.0 is inside the band and no branch changes it", "It turns off", "It turns off and on rapidly"], "ans": 0, "why": "21.0 is neither below 20.5 nor above 21.5, so neither branch runs and heater_on keeps its previous value."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. Write an if/elif/else chain for four zones (under 25, 25 to 49, 50 to 74, 75 and over), and list the boundary tests you would run."],
            ["hint", "2. Explain why <code>if temp == 21.5:</code> is a poor test on a measured value and give a better one."],
            ["hint", "3. Explain why the chain <code>if percent &gt; 30: zone = 'OK'</code> followed by <code>elif percent &gt; 70: zone = 'HOT'</code> never reports HOT, and write the corrected chain."],
            ["hint", "4. Write the three-zone classifier so that each zone lights a different LED, and say what happens at exactly 30%."]
        ]}
    ]
}

# ---------------------------------------------------------------- 5.2
LESSON_52 = {
    "title": "Comparisons and Logic",
    "deck": "Real devices check more than one thing at once. A machine will not start unless the start button is pressed and the guard is closed. and, or and not combine tests, and truth tables prove the combination does what you intended.",
    "sections": [
        {"h": "and, or, not", "b": [
            ["p", "<code>and</code> is True only when <b>both</b> sides are True. <code>or</code> is True when <b>at least one</b> side is True. <code>not</code> flips True and False. Combined with the comparisons from 5.1 they let one <code>if</code> make a decision from several inputs."],
            ["code", "py", "if button.value() == 0 and percent > 50:       # both must hold\n    led.value(1)\n\nif temp > 28 or humidity > 70:                # either is enough\n    fan.value(1)\n\nif not window_open:                           # the opposite\n    fan.value(1)"],
            ["table", ["A", "B", "A and B", "A or B", "not A"], [["False", "False", "False", "False", "True"], ["False", "True", "False", "True", "True"], ["True", "False", "False", "True", "False"], ["True", "True", "True", "True", "False"]]],
            ["p", "<b>Precedence.</b> Python applies <code>not</code> first, then <code>and</code>, then <code>or</code>, so <code>a or b and c</code> means <code>a or (b and c)</code>. This is a common source of bugs. <b>Always add brackets</b> to show your intention, even where they are not strictly required."],
            ["predict", {"q": "What is <code>True or False and False</code>?", "opts": ["True, because and is applied first: False and False is False, then True or False is True", "False", "It is an error"], "ans": 0, "why": "and binds tighter than or, so the expression is True or (False and False) = True or False = True."}]
        ]},
        {"h": "Truth tables: proving a rule", "b": [
            ["p", "For a safety rule you cannot just try a few cases and hope. A <b>truth table</b> lists <i>every</i> combination of inputs and the output you require. With <i>n</i> inputs there are 2<sup>n</sup> rows: two inputs give 4, three give 8, and ten give 1,024, which is why complicated logic cannot be tested by hand and has to be designed with care."],
            ["slider", {"label": "Number of independent inputs", "min": 1, "max": 16, "step": 1, "val": 3, "unit": " inputs", "f": "function(x){var n = Math.pow(2, x); return n.toLocaleString() + ' rows in the complete truth table' + (n > 1000 ? '. Testing every one by hand is not realistic, so you break the logic into small parts.' : '.');}"}],
            ["p", "<b>Worked example: a machine interlock.</b> A motor may run only if START is pressed, STOP is not pressed, and the guard is closed. Run = START and (not STOP) and GUARD. Write the table first, then the code, then check each row."],
            ["svg", _interlock()],
            ["table", ["START", "STOP", "GUARD", "Run?", "Why"], [
                ["0", "0", "1", "no", "Not started"], ["1", "0", "1", "<b>yes</b>", "All conditions met"], ["1", "1", "1", "no", "Stop pressed"], ["1", "0", "0", "no", "Guard open"], ["1", "1", "0", "no", "Stop and guard both wrong"], ["0", "1", "0", "no", "Nothing satisfied"], ["0", "0", "0", "no", "Nothing satisfied"], ["0", "1", "1", "no", "Not started and stop pressed"]]],
            ["code", "py", "run = start and (not stop) and guard"],
            ["p", "Count the rows: only <b>1 of the 8</b> combinations runs the motor. Safety logic is designed so that the dangerous action is the rare special case."]
        ]},
        {"h": "Short-circuit evaluation, De Morgan and any / all", "b": [
            ["p", "Python evaluates <code>and</code> and <code>or</code> <b>left to right and stops as soon as the answer is known</b>. In <code>a and b</code>, if <code>a</code> is False, <code>b</code> is never evaluated. That is useful for guarding a risky test: <code>if count != 0 and total / count &gt; 5:</code> never divides by zero, because when <code>count</code> is 0 the right side is skipped."],
            ["p", "<b>De Morgan's laws</b> let you rewrite a negated condition: <code>not (a and b)</code> equals <code>(not a) or (not b)</code>, and <code>not (a or b)</code> equals <code>(not a) and (not b)</code>. <b>Worked example:</b> 'Do not run unless the guard is closed and the stop is not pressed' becomes: stop the motor if the guard is open <i>or</i> the stop is pressed. Both say the same thing, and the second is often easier to read as an alarm rule."],
            ["p", "To test a group of conditions, <code>all([...])</code> is True when every item is True, and <code>any([...])</code> is True when at least one is. <code>all([door_closed, temp_ok, power_ok])</code> reads like the English requirement it came from. For a <b>range check</b>, Python allows a chained comparison, <code>20 &lt;= temp &lt;= 45</code>, which means exactly <code>20 &lt;= temp and temp &lt;= 45</code>."],
            ["predict", {"q": "Which is equivalent to <code>not (door_closed and temp_ok)</code>?", "opts": ["(not door_closed) or (not temp_ok)", "(not door_closed) and (not temp_ok)", "door_closed or temp_ok"], "ans": 0, "why": "De Morgan: the negation of an and is an or of the negations."}],
            ["predict", {"q": "What does <code>if count != 0 and total / count &gt; 5:</code> do when count is 0?", "opts": ["Raises ZeroDivisionError", "Skips the division, because the left side is already False", "Evaluates total / 0 to infinity"], "ans": 1, "why": "Python stops at the first False in an and, so the division is never run."}]
        ]},
        {"h": "Fail-safe logic", "b": [
            ["p", "Choose the wiring and the logic so that a broken wire leads to the <i>safe</i> outcome. In the interlock, the guard switch is wired so that a closed guard reads True and a cut wire reads False, so a fault stops the motor. If it were wired the other way, a fault would let the motor run with the guard open. This is the same idea as the normally-closed emergency stop in lesson 2.7. Write the safe state down first, then choose which reading means what."],
            ["predict", {"q": "A guard switch is wired so that a cut wire reads as 'closed'. Is this a good design for a machine interlock?", "opts": ["Yes, because the machine keeps running", "No, because a fault leaves the machine running with the guard possibly open", "It makes no difference"], "ans": 1, "why": "A safe design makes the fault look like the unsafe condition, so the machine stops."}]
        ]},
        {"h": "Check yourself", "b": [
            ["hint", "1. A fan runs when (temp &gt; 28 or humidity &gt; 70) and the window is not open. Write the expression and fill in the 8-row truth table for temp-high, humidity-high and window-open."],
            ["hint", "2. Rewrite <code>not (a or b)</code> using only and and not. Check your answer with a four-row truth table."],
            ["hint", "3. Write a single range check that is True for a temperature from 20 to 45 inclusive, and say what <code>20 &lt; temp &lt; 45</code> changes."],
            ["hint", "4. A two-hand control requires both buttons pressed within 0.5 s of each other, so an operator cannot hold one down with a weight. Describe the extra variable and the logic you need."]
        ]}
    ]
}

NOTES = {"5.1": LESSON_51, "5.2": LESSON_52}
