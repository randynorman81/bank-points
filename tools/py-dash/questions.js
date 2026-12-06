/* Py Dash question bank: APCSP Python, one topic per level.
   Each gate shows a prompt (and often a snippet), then two answers:
     option 0 hangs low  -> you stay on the ground  (A)
     option 1 hangs high -> you jump                (B)
   `correct` is the index of the right answer. Correct answers are split evenly between
   A and B on purpose, so "always jump" is never a winning strategy.

   `run` is the check that proves the answer: tools/py-dash/check.mjs runs that Python
   and compares the real output with the right-hand option. */
(function (root) {
  "use strict";

  const Q = {
    vars: [
      {
        prompt: "What does this print?",
        code: 'print("7" + "2")',
        opts: ["72", "9"],
        correct: 0,
        why: 'Both values are strings, so + glues them together: "7" + "2" is "72". No addition happens.',
        run: { code: 'print("7" + "2")', out: "72" }
      },
      {
        prompt: "What does this print?",
        code: "x = 5\nx = x + 3\nprint(x)",
        opts: ["53", "8"],
        correct: 1,
        why: "x + 3 makes 8, and = stores that new value in x. The old 5 is replaced, so 8 is printed.",
        run: { code: "x = 5\nx = x + 3\nprint(x)", out: "8" }
      },
      {
        prompt: "What does this print?",
        code: "print(7 // 2)",
        opts: ["3", "3.5"],
        correct: 0,
        why: "// is integer division: how many whole 2s fit in 7? Three, with 1 left over. Use / if you want 3.5.",
        run: { code: "print(7 // 2)", out: "3" }
      },
      {
        prompt: "What does this print?",
        code: "print(2 ** 3)",
        opts: ["6", "8"],
        correct: 1,
        why: "** means exponent, not multiply: 2 ** 3 is 2 * 2 * 2 = 8.",
        run: { code: "print(2 ** 3)", out: "8" }
      },
      {
        prompt: "What does this print?",
        code: "print(10 % 3)",
        opts: ["1", "3"],
        correct: 0,
        why: "% is the remainder (MOD). 3 fits into 10 three times with 1 left over, so 10 % 3 is 1.",
        run: { code: "print(10 % 3)", out: "1" }
      },
      {
        prompt: "What does this print?",
        code: "print(3 / 2)",
        opts: ["1", "1.5"],
        correct: 1,
        why: "A single / always gives a float in Python 3: 3 / 2 is 1.5. Use // for 1.",
        run: { code: "print(3 / 2)", out: "1.5" }
      },
      {
        prompt: "What happens when this runs?",
        code: 'age = "16"\nprint(age + 1)',
        opts: ["17", "TypeError"],
        correct: 1,
        why: 'age holds the string "16", and Python will not add a string to an int. Convert first: int(age) + 1.',
        run: { code: 'age = "16"\nprint(age + 1)', err: "TypeError" }
      },
      {
        prompt: "What does this print?",
        code: 'print(int("4") + 1)',
        opts: ["5", "41"],
        correct: 0,
        why: 'int("4") turns the string into the number 4, then 4 + 1 is 5. Without int() you would get "41".',
        run: { code: 'print(int("4") + 1)', out: "5" }
      }
    ],

    strings: [
      {
        prompt: "What does this print?",
        code: 'word = "python"\nprint(len(word))',
        opts: ["6", "5"],
        correct: 0,
        why: 'len() counts characters: p-y-t-h-o-n is 6. Python has no .length property.',
        run: { code: 'word = "python"\nprint(len(word))', out: "6" }
      },
      {
        prompt: "What does this print?",
        code: 'word = "python"\nprint(word[0])',
        opts: ["py", "p"],
        correct: 1,
        why: "Indexes start at 0, and one index gives one character. word[0] is the first letter, p.",
        run: { code: 'word = "python"\nprint(word[0])', out: "p" }
      },
      {
        prompt: "What does this print?",
        code: 'print("Hi " + "Ada")',
        opts: ["HiAda", "Hi Ada"],
        correct: 1,
        why: 'The first string ends with a space, so gluing them gives "Hi Ada". Python adds nothing on its own.',
        run: { code: 'print("Hi " + "Ada")', out: "Hi Ada" }
      },
      {
        prompt: "What does this print?",
        code: 'word = "PYTHON"\nprint(word[1:3])',
        opts: ["YT", "YP"],
        correct: 0,
        why: "A slice keeps from the first index up to, but not including, the second: [1:3] is letters 1 and 2, YT.",
        run: { code: 'word = "PYTHON"\nprint(word[1:3])', out: "YT" }
      },
      {
        prompt: "What does this print?",
        code: 'word = "banana"\nprint(word[-1])',
        opts: ["b", "a"],
        correct: 1,
        why: "A negative index counts back from the end, so [-1] is the last character: a.",
        run: { code: 'word = "banana"\nprint(word[-1])', out: "a" }
      },
      {
        prompt: "What does this print?",
        code: 'print(f"Score: {5+5}")',
        opts: ["Score: 10", "Score: {5+5}"],
        correct: 0,
        why: "The f in front of the quotes makes it an f-string: anything inside { } is calculated first.",
        run: { code: 'print(f"Score: {5+5}")', out: "Score: 10" }
      },
      {
        prompt: 'name = input("Name: ")',
        code: "What type is name?",
        opts: ["a string", "a number"],
        correct: 0,
        why: "input() always gives back a string, even if the student typed digits. Use int(input(...)) for numbers.",
        run: { code: 'name = input("Name: ")\nprint(type(name).__name__)', stdin: "16\n", out: "Name: str" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'word = "abc"\nprint(word.upper())',
        opts: ["abc", "ABC"],
        correct: 1,
        why: "upper() returns a new uppercase string; it does not change word itself.",
        run: { code: 'word = "abc"\nprint(word.upper())', out: "ABC" }
      }
    ],

    cond: [
      {
        prompt: "In an if statement, what does == test?",
        code: "if x == 5:",
        opts: ["whether x equals 5", "sets x to 5"],
        correct: 0,
        why: "One = assigns a value; == asks a question. if needs the question, or you get a SyntaxError.",
        run: { code: "x = 5\nprint(x == 5)", out: "True" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'x = 9\nif x > 10:\n    print("A")\nelse:\n    print("B")',
        opts: ["A", "B"],
        correct: 1,
        why: "9 > 10 is False, so the else branch runs and prints B.",
        run: { code: 'x = 9\nif x > 10:\n    print("A")\nelse:\n    print("B")', out: "B" }
      },
      {
        prompt: "What does this print?",
        code: "print(3 > 2 and 1 > 5)",
        opts: ["True", "False"],
        correct: 1,
        why: "and needs both sides True. 3 > 2 is True but 1 > 5 is False, so the whole thing is False.",
        run: { code: "print(3 > 2 and 1 > 5)", out: "False" }
      },
      {
        prompt: "When does the body of this run?",
        code: "if a > 0 and b > 0:",
        opts: ["when both a and b are above 0", "when either a or b is above 0"],
        correct: 0,
        why: "and means both conditions must be True. or would let either one be enough.",
        run: { code: "a = 5\nb = -2\nprint(a > 0 and b > 0)\nprint(a > 0 or b > 0)", out: "False\nTrue" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
        opts: ["even", "odd"],
        correct: 1,
        why: "% 2 is the remainder after dividing by 2. 7 % 2 is 1, not 0, so 7 is odd.",
        run: { code: 'x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")', out: "odd" }
      },
      {
        prompt: "When does this body run?",
        code: "if not ready:",
        opts: ["when ready is False", "when ready is True"],
        correct: 0,
        why: "not flips a boolean: not True is False, not False is True. So the body runs when ready is False.",
        run: { code: "ready = False\nprint(not ready)", out: "True" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'print("5" == 5)',
        opts: ["True", "False"],
        correct: 1,
        why: 'A string is never equal to an int, even when they look alike. "5" == 5 is False.',
        run: { code: 'print("5" == 5)', out: "False" }
      },
      {
        prompt: "When does this body run?",
        code: "if score >= 0 and score <= 10:",
        opts: ["when score is between 0 and 10", "when score is 0 or 10 only"],
        correct: 0,
        why: "Two comparisons joined with and make a range: any score from 0 through 10 passes.",
        run: { code: "score = 6\nprint(score >= 0 and score <= 10)", out: "True" }, match: false
      }
    ],

    loops: [
      {
        prompt: "What does this print?",
        code: "for i in range(3):\n    print(i)",
        opts: ["0 1 2", "1 2 3"],
        correct: 0,
        why: "range(3) starts at 0 and stops before 3, so i is 0, then 1, then 2.",
        run: { code: "for i in range(3):\n    print(i)", out: "0\n1\n2" }
      },
      {
        prompt: "What does this print?",
        code: "for i in range(1, 4):\n    print(i)",
        opts: ["1 2 3 4", "1 2 3"],
        correct: 1,
        why: "The first number is where it starts; the second is where it stops, and that stop is never reached.",
        run: { code: "for i in range(1, 4):\n    print(i)", out: "1\n2\n3" }
      },
      {
        prompt: "What does this print?",
        code: "for i in range(0, 10, 2):\n    print(i)",
        opts: ["0 2 4 6 8", "2 4 6 8 10"],
        correct: 0,
        why: "The third number is the step: start at 0 and add 2 until you reach 10, which is not printed.",
        run: { code: "for i in range(0, 10, 2):\n    print(i)", out: "0\n2\n4\n6\n8" }
      },
      {
        prompt: "What does this print?",
        code: "total = 0\nfor n in [2, 4, 6]:\n    total += n\nprint(total)",
        opts: ["6", "12"],
        correct: 1,
        why: "The loop adds each item in turn: 0 + 2, then + 4, then + 6 is 12.",
        run: { code: "total = 0\nfor n in [2, 4, 6]:\n    total += n\nprint(total)", out: "12" }
      },
      {
        prompt: "How many times does the body run?",
        code: "x = 0\nwhile x < 3:\n    x += 1",
        opts: ["3", "4"],
        correct: 0,
        why: "x goes 1, 2, 3. The test x < 3 fails as soon as x is 3, so the body ran three times.",
        run: { code: "x = 0\nn = 0\nwhile x < 3:\n    x += 1\n    n += 1\nprint(n)", out: "3" }
      },
      {
        prompt: "What does this print?",
        code: 'for i in range(5):\n    print("hi")',
        opts: ["0 1 2 3 4", "hi five times"],
        correct: 1,
        why: 'The code inside prints "hi" every time. i counts 0 to 4 but is never printed.',
        run: { code: 'for i in range(5):\n    print("hi")', out: "hi\nhi\nhi\nhi\nhi" }, match: false
      },
      {
        prompt: "What is i in this loop?",
        code: "for i in range(len(nums)):",
        opts: ["each index of nums", "each item of nums"],
        correct: 0,
        why: "range(len(nums)) counts 0, 1, 2 ... so i is an index. Use nums[i] to get the item.",
        run: { code: "nums = [9, 8, 7]\nfor i in range(len(nums)):\n    print(i)", out: "0\n1\n2" }, match: false
      },
      {
        prompt: "What does this print?",
        code: "print(sum(range(1, 4)))",
        opts: ["10", "6"],
        correct: 1,
        why: "range(1, 4) is 1, 2, 3. Those add up to 6; 4 is not included.",
        run: { code: "print(sum(range(1, 4)))", out: "6" }
      }
    ],

    lists: [
      {
        prompt: "What does this print?",
        code: "nums = [4, 7, 9]\nprint(nums[1])",
        opts: ["4", "7"],
        correct: 1,
        why: "Indexes start at 0, so nums[1] is the second item, 7.",
        run: { code: "nums = [4, 7, 9]\nprint(nums[1])", out: "7" }
      },
      {
        prompt: "What does this do?",
        code: "nums = [4, 7, 9]\nnums.append(5)",
        opts: ["adds 5 to the end", "adds 5 to the front"],
        correct: 0,
        why: "append() always adds to the end, so nums becomes [4, 7, 9, 5].",
        run: { code: "nums = [4, 7, 9]\nnums.append(5)\nprint(nums)", out: "[4, 7, 9, 5]" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'letters = ["a", "b", "c"]\nprint(len(letters))',
        opts: ["2", "3"],
        correct: 1,
        why: "len() on a list counts the items, not the indexes: three items, so 3.",
        run: { code: 'letters = ["a", "b", "c"]\nprint(len(letters))', out: "3" }
      },
      {
        prompt: "What does this print?",
        code: "nums = [4, 7, 9]\nprint(nums[-1])",
        opts: ["the last item, 9", "an error"],
        correct: 0,
        why: "A negative index counts from the end, so [-1] is the last item, 9.",
        run: { code: "nums = [4, 7, 9]\nprint(nums[-1])", out: "9" }
      },
      {
        prompt: "What does this print?",
        code: "nums = [1, 2, 3]\nnums[0] = 9\nprint(nums)",
        opts: ["[1, 2, 9]", "[9, 2, 3]"],
        correct: 1,
        why: "Setting nums[0] replaces the first item, so the list becomes [9, 2, 3].",
        run: { code: "nums = [1, 2, 3]\nnums[0] = 9\nprint(nums)", out: "[9, 2, 3]" }
      },
      {
        prompt: "In this loop, n is...",
        code: "for n in nums:",
        opts: ["each item in nums", "each index of nums"],
        correct: 0,
        why: "Looping over a list directly gives the items. Use for i in range(len(nums)) if you want indexes.",
        run: { code: "nums = [3, 6]\nfor n in nums:\n    print(n)", out: "3\n6" }, match: false
      },
      {
        prompt: "What does this print?",
        code: "print(len([1, 2] + [3]))",
        opts: ["2", "3"],
        correct: 1,
        why: "+ joins two lists into one, so [1, 2] + [3] is [1, 2, 3], which has 3 items.",
        run: { code: "print(len([1, 2] + [3]))", out: "3" }
      },
      {
        prompt: "What does this print?",
        code: "nums = [5, 10, 15]\nprint(nums.index(10))",
        opts: ["1", "2"],
        correct: 0,
        why: "index() gives the position where the value sits. 10 is the second item, at index 1.",
        run: { code: "nums = [5, 10, 15]\nprint(nums.index(10))", out: "1" }
      }
    ],

    funcs: [
      {
        prompt: "What does this print?",
        code: "def double(n):\n    return n * 2\nprint(double(4))",
        opts: ["8", "44"],
        correct: 0,
        why: "The call double(4) puts 4 into n, so the function returns 4 * 2, which is 8.",
        run: { code: "def double(n):\n    return n * 2\nprint(double(4))", out: "8" }
      },
      {
        prompt: "What does return do?",
        code: "# compare return and print",
        opts: ["prints a value on screen", "sends a value back to the caller"],
        correct: 1,
        why: "return hands a value back so the caller can use it. print only shows text; it gives back nothing.",
        run: { code: "def f():\n    return 5\nprint(f() + 1)", out: "6" }, match: false
      },
      {
        prompt: "What does this print?",
        code: 'def greet(name):\n    print("Hi " + name)\ngreet("Ada")',
        opts: ["Hi Ada", "an error"],
        correct: 0,
        why: 'The parameter name receives "Ada", so the function prints Hi Ada. It has no return value, but it still runs.',
        run: { code: 'def greet(name):\n    print("Hi " + name)\ngreet("Ada")', out: "Hi Ada" }
      },
      {
        prompt: "What does this print?",
        code: "def add(a, b):\n    return a + b\nprint(add(2, 5))",
        opts: ["25", "7"],
        correct: 1,
        why: "Arguments fill parameters in order: a is 2 and b is 5, so it returns 7.",
        run: { code: "def add(a, b):\n    return a + b\nprint(add(2, 5))", out: "7" }
      },
      {
        prompt: "What does this print?",
        code: "def area(w, h):\n    return w * h\nprint(area(3, 4))",
        opts: ["12", "7"],
        correct: 0,
        why: "The function multiplies its two parameters: 3 * 4 is 12.",
        run: { code: "def area(w, h):\n    return w * h\nprint(area(3, 4))", out: "12" }
      },
      {
        prompt: "What does this print?",
        code: "def f(x):\n    return x + 1\nprint(f(f(1)))",
        opts: ["2", "3"],
        correct: 1,
        why: "Work from the inside out: f(1) is 2, then f(2) is 3.",
        run: { code: "def f(x):\n    return x + 1\nprint(f(f(1)))", out: "3" }
      },
      {
        prompt: "Which line is correct Python?",
        code: "a function with two parameters",
        opts: ["def add a, b:", "def add(a, b):"],
        correct: 1,
        why: "A def line needs the name, the parameters in parentheses, and a colon at the end.",
        run: { code: "def add(a, b):\n    return a + b\nprint(add(1, 2))", out: "3" }, match: false
      },
      {
        prompt: "What does this print?",
        code: "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)",
        opts: ["6", "123"],
        correct: 0,
        why: "total grows by each item: 1, then 3, then 6. Adding numbers is not gluing text.",
        run: { code: "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)", out: "6" }
      }
    ]
  };

  root.PY_QUESTIONS = Q;
})(typeof window !== "undefined" ? window : globalThis);
