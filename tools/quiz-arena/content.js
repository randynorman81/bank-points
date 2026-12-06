/* Quiz Arena content: starter decks, the paste importer, and local storage helpers.
   A deck is { id, title, emoji, blurb, questions:[{prompt, choices, answer, explain, topic}] }.
   Compact source rows are [prompt, correct, [wrongs], explain]. */
(function () {
  'use strict';

  function build(title, emoji, blurb, rows, topic) {
    return {
      title: title,
      emoji: emoji,
      blurb: blurb,
      questions: rows.map(function (r) {
        return {
          prompt: r[0],
          choices: [r[1]].concat(r[2] || []),
          answer: 0,
          explain: r[3] || '',
          topic: r[4] || topic || 'General'
        };
      })
    };
  }

  var PY = [
    ['Which line prints Hello in Python?', 'print("Hello")', ['echo "Hello"', 'console.log("Hello")', 'say("Hello")'], 'print() sends text to the screen.', 'Output'],
    ['What does a variable do?', 'Stores a value under a name', ['Runs a loop', 'Prints a value', 'Ends the program'], 'A variable is a name that points at a value.', 'Variables'],
    ['After x = 5 and x = x + 2, what is x?', '7', ['5', '2', '52'], 'The right side is calculated first, then stored back in x.', 'Variables'],
    ['Which is a valid Python variable name?', 'total_score', ['2total', 'total-score', 'total score'], 'Names cannot start with a digit or contain spaces or dashes.', 'Variables'],
    ['What is type("42")?', 'str', ['int', 'float', 'bool'], 'The quotes make it a string, even though it looks like a number.', 'Types'],
    ['What is int("7") + 3?', '10', ['73', '"73"', 'Error'], 'int("7") converts the text to the number 7, then adds 3.', 'Types'],
    ['What does "ab" + "cd" produce?', '"abcd"', ['"ab cd"', '"cdab"', 'Error'], 'The + joins two strings end to end.', 'Strings'],
    ['What is len("python")?', '6', ['5', '7', 'python'], 'len counts characters, and python has six.', 'Strings'],
    ['What does 5 % 2 give?', '1', ['2', '2.5', '0'], '% is remainder: 5 divided by 2 is 2 with 1 left over.', 'Math'],
    ['What numbers does range(3) produce?', '0, 1, 2', ['1, 2, 3', '0, 1, 2, 3', '3'], 'range(n) counts from 0 up to but not including n.', 'Loops'],
    ['What does this print? for i in range(3): print(i)', '0 1 2', ['1 2 3', '0 1 2 3', '3 2 1'], 'The loop runs three times with i equal to 0, 1 and 2.', 'Loops'],
    ['A while loop keeps repeating while its condition is…', 'True', ['False', 'a number', 'indented'], 'A while loop runs as long as the test is True.', 'Loops'],
    ['What causes an infinite while loop?', 'The condition never becomes False', ['Using print inside the loop', 'Indenting the body', 'Setting a variable before the loop'], 'If nothing changes the condition, the loop never ends.', 'Loops'],
    ['Which line creates a list?', 'nums = [1, 2, 3]', ['nums = (1, 2, 3)', 'nums = {1, 2, 3}', 'nums = <1, 2, 3>'], 'Square brackets create a list.', 'Lists'],
    ['What is nums[0]?', 'The first item', ['The last item', 'The length of the list', 'An error'], 'Python lists start counting at 0.', 'Lists'],
    ['What does nums.append(4) do?', 'Adds 4 to the end of the list', ['Adds 4 to the front', 'Sorts the list', 'Removes the last item'], 'append adds one item at the end.', 'Lists'],
    ['What is len([10, 20, 30])?', '3', ['2', '30', '60'], 'len counts how many items the list holds.', 'Lists'],
    ['What does nums[1:3] give?', 'The items at index 1 and 2', ['The items at index 1, 2 and 3', 'The first three items', 'The last three items'], 'A slice stops before the second number.', 'Lists'],
    ['In def area(w, h):, what are w and h?', 'Parameters', ['Arguments', 'Returns', 'Variables outside the function'], 'The names in the parentheses of def are parameters.', 'Functions'],
    ['What does return do?', 'Sends a value back to the caller', ['Prints a value', 'Restarts the function', 'Stops the whole program'], 'return hands a result back to whoever called the function.', 'Functions'],
    ['In area(3, 4), the 3 and 4 are…', 'Arguments', ['Parameters', 'Indexes', 'Strings'], 'Values passed into a call are arguments.', 'Functions'],
    ['What is print("a" + str(2))?', 'a2', ['a 2', 'a + 2', 'Error'], 'str(2) turns the number into text so + can join it.', 'Types'],
    ['Which operator checks whether two values are equal?', '==', ['=', '=>', '!='], '== compares; = assigns.', 'Booleans'],
    ['What is the value of not True?', 'False', ['True', '0', 'Error'], 'not flips a boolean.', 'Booleans'],
    ['If x > 10:, what must the next line be?', 'Indented', ['A comment', 'Blank', 'Another if'], 'Python uses indentation to mark the block that belongs to the if.', 'Conditionals']
  ];

  var HTML = [
    ['Which tag makes the largest heading?', '<h1>', ['<h6>', '<head>', '<big>'], 'h1 is the top-level heading; h6 is the smallest.', 'HTML'],
    ['Which tag creates a link?', '<a href="page.html">', ['<link href="page.html">', '<url>', '<go>'], 'The anchor tag plus href makes a clickable link.', 'HTML'],
    ['What is the alt attribute on an image for?', 'Text shown if the image cannot load', ['The image size', 'The image border color', 'The file path'], 'alt describes the image for screen readers and broken images.', 'HTML'],
    ['Which tag starts a bulleted list?', '<ul>', ['<ol>', '<li>', '<list>'], 'ul is an unordered (bulleted) list; ol is numbered.', 'HTML'],
    ['Which tag puts one item in a list?', '<li>', ['<item>', '<ul>', '<p>'], 'Each list item lives in its own li.', 'HTML'],
    ['Which tag forces a line break?', '<br>', ['<lb>', '<break>', '<hr>'], 'br is a line break; hr draws a horizontal rule.', 'HTML'],
    ['Which selector targets class="card"?', '.card', ['#card', 'card', '*card'], 'A dot means class; a hash means id.', 'CSS'],
    ['Which selector targets id="header"?', '#header', ['.header', 'header()', '*header'], 'A hash selects an id.', 'CSS'],
    ['Which property changes text color?', 'color', ['font', 'text-color', 'foreground'], 'color sets the text color in CSS.', 'CSS'],
    ['Which property changes the background?', 'background-color', ['color', 'bg', 'backdrop'], 'background-color paints the element box behind the text.', 'CSS'],
    ['In the box model, what is outside the border?', 'margin', ['padding', 'content', 'outline'], 'content, then padding, then border, then margin.', 'CSS'],
    ['Which tag loads an external stylesheet?', '<link rel="stylesheet" href="style.css">', ['<style src="style.css">', '<css href="style.css">', '<script src="style.css">'], 'The link tag in the head loads a stylesheet.', 'HTML'],
    ['What is the default direction of display: flex?', 'A row', ['A column', 'A grid', 'A stack of blocks'], 'Flex items line up in a row until you change flex-direction.', 'CSS'],
    ['Which element is a block container for grouping content?', '<div>', ['<span>', '<p>', '<b>'], 'div is a general block container; span is inline.', 'HTML'],
    ['Which tag makes text important and bold?', '<strong>', ['<em>', '<b1>', '<bold>'], 'strong marks importance; em marks emphasis.', 'HTML'],
    ['Which property centers text inside its box?', 'text-align: center', ['align: center', 'center: true', 'text: middle'], 'text-align centers inline content.', 'CSS'],
    ['Which tag pair builds a table row?', '<tr> … </tr>', ['<row> … </row>', '<td> … </td>', '<table> … </table>'], 'tr is a table row; td is a cell inside it.', 'HTML'],
    ['Which property adds space inside the border?', 'padding', ['margin', 'gap', 'inset'], 'Padding is space between the content and the border.', 'CSS']
  ];

  var ARD = [
    ['Which function runs once when an Arduino starts?', 'setup()', ['loop()', 'start()', 'begin()'], 'setup() runs a single time at power-up.', 'Arduino'],
    ['Which function repeats forever?', 'loop()', ['setup()', 'repeat()', 'main()'], 'After setup(), the board repeats loop() endlessly.', 'Arduino'],
    ['Which line makes pin 13 an output?', 'pinMode(13, OUTPUT);', ['pinMode(13, INPUT);', 'digitalWrite(13, OUTPUT);', 'setMode(13, OUT);'], 'pinMode sets the direction of a pin.', 'Arduino'],
    ['Which line turns on an LED wired to pin 13?', 'digitalWrite(13, HIGH);', ['digitalWrite(13, LOW);', 'analogRead(13);', 'pinMode(13, HIGH);'], 'HIGH supplies 5 volts, which lights the LED.', 'Arduino'],
    ['What does delay(1000); do?', 'Waits about one second', ['Waits one millisecond', 'Repeats 1000 times', 'Sets a pin to 1000'], 'delay is measured in milliseconds: 1000 ms is one second.', 'Arduino'],
    ['Which line opens the serial monitor at 9600 baud?', 'Serial.begin(9600);', ['Serial.print(9600);', 'Serial.open(9600);', 'beginSerial(9600);'], 'Serial.begin sets the communication speed.', 'Arduino'],
    ['On an Arduino Uno, analogRead(A0) returns a value from…', '0 to 1023', ['0 to 255', '0 to 5', '0 to 100'], 'The Uno has a 10-bit analog-to-digital converter.', 'Arduino'],
    ['Which function dims an LED using PWM?', 'analogWrite(9, 128);', ['digitalWrite(9, 128);', 'analogRead(9, 128);', 'pwmWrite(9, 128);'], 'analogWrite takes 0 to 255 on a PWM pin.', 'Arduino'],
    ['Which type holds a whole number?', 'int', ['String', 'float', 'bool'], 'int stores whole numbers such as 7 or -3.', 'C++'],
    ['How do you write a one-line comment in Arduino code?', '// comment', ['<!-- comment -->', '# comment', '/* comment'], 'Two slashes comment out the rest of the line.', 'C++'],
    ['What does an if statement do?', 'Runs code only when a condition is true', ['Repeats code forever', 'Defines a function', 'Sets a pin high'], 'if chooses whether its block runs.', 'C++'],
    ['Which loop repeats a known number of times?', 'for', ['while', 'if', 'loop'], 'for packs a start, a test and an update into one line.', 'C++'],
    ['Why does an LED need a resistor?', 'To limit the current', ['To make it brighter', 'To store code', 'To change its color'], 'Without a resistor the LED can draw too much current and burn out.', 'Circuits'],
    ['What does GND mean on the board?', 'Ground (0 volts)', ['Green LED', 'General input', 'Gain'], 'GND is the 0-volt reference every circuit shares.', 'Circuits'],
    ['What does const int LED = 13; do?', 'Names pin 13 and prevents the value changing', ['Turns pin 13 on', 'Sets pin 13 as input', 'Creates a loop'], 'const marks a value that must not change.', 'C++']
  ];

  var CULTURE = [
    ['What does "no cap" mean?', 'No lie, for real', ['No hat', 'No money', 'No chance'], 'Cap means a lie, so no cap means you are serious.', 'Slang'],
    ['If someone calls a movie "mid", they mean it is…', 'Average or mediocre', ['Amazing', 'Very long', 'Scary'], 'Mid sits in the middle: not bad, not good.', 'Slang'],
    ['What does "sus" mean?', 'Suspicious', ['Suspension', 'Super', 'Sunny'], 'Short for suspicious, popularized by games like Among Us.', 'Slang'],
    ['What does AFK stand for?', 'Away from keyboard', ['Always free kill', 'A fast knockout', 'All for keeps'], 'AFK means the player stepped away.', 'Gaming'],
    ['What does "GG" mean at the end of a match?', 'Good game', ['Go again', 'Got gold', 'Great goal'], 'GG is the standard sign-off after a match.', 'Gaming'],
    ['A "clutch" play is one that…', 'Wins at the last possible moment', ['Fails badly', 'Uses a glitch', 'Ends in a tie'], 'Clutch means pulling off the win under pressure.', 'Gaming'],
    ['What is a speedrun?', 'Finishing a game as fast as possible', ['Running a game on low settings', 'A race to install a game', 'A practice match'], 'Speedrunners chase records down to the split second.', 'Gaming'],
    ['Which app is known for short vertical videos and a For You page?', 'TikTok', ['LinkedIn', 'Excel', 'Zoom'], 'TikTok built its feed around the For You page.', 'Apps'],
    ['Which platform is best known for live-streaming gameplay?', 'Twitch', ['Google Docs', 'Spotify', 'Canvas'], 'Twitch is built around live streams and chat.', 'Apps'],
    ['Which of these is a battle royale game?', 'Fortnite', ['Minecraft', 'Tetris', 'Solitaire'], 'Battle royale drops many players into one shrinking map.', 'Gaming'],
    ['Which app made photo and video messages that disappear after viewing famous?', 'Snapchat', ['Pinterest', 'Reddit', 'Discord'], 'Snapchat popularized disappearing messages and streaks.', 'Apps'],
    ['Which company owns YouTube?', 'Google', ['Microsoft', 'Apple', 'Amazon'], 'Google bought YouTube in 2006.', 'Tech'],
    ['What does IRL mean?', 'In real life', ['In room lobby', 'Instant replay live', 'Internet relay link'], 'IRL separates offline life from online.', 'Slang'],
    ['In a video game, an NPC is…', 'A computer-controlled character', ['A ranked player', 'A cheat code', 'A server error'], 'NPC means non-player character.', 'Gaming'],
    ['An Easter egg in a game is…', 'A hidden surprise the developers added', ['A bonus level you must buy', 'A type of enemy', 'A save file'], 'Easter eggs are hidden jokes and secrets.', 'Gaming'],
    ['What does lag mean?', 'A delay between your input and the game', ['A powerful item', 'A team strategy', 'A graphics setting'], 'Lag is the delay caused by a slow connection or server.', 'Gaming'],
    ['What is a stream sniper?', 'Someone who joins a streamer\u2019s game to target them', ['A mod who bans chat', 'A camera operator', 'A high-ranked player'], 'Stream snipers use the live stream to find the player in game.', 'Gaming'],
    ['Telling someone to "touch grass" means…', 'Go outside and take a break', ['Water the lawn', 'Play a farming game', 'Stand still'], 'It is a joke about spending too long online.', 'Slang'],
    ['Which of these is a real programming language?', 'Python', ['CobraScript', 'Swiftly', 'Java+'], 'Python is used in AP CSP and far beyond.', 'Tech'],
    ['What does "W" mean in chat after a win?', 'Win', ['Wait', 'Wrong', 'With'], 'W means win; L means loss.', 'Slang']
  ];

  var DECKS = [
    build('AP CSP \u00b7 Python Basics', '\ud83d\udc0d', 'Variables, strings, conditionals, loops, lists and functions.', PY, 'Python'),
    build('IST \u00b7 HTML & CSS', '\ud83c\udf10', 'Tags, selectors, the box model and layout basics.', HTML, 'Web'),
    build('Embedded \u00b7 Arduino', '\ud83d\udd0c', 'setup, loop, pins, sensors and circuits.', ARD, 'Arduino'),
    build('Culture Check \u00b7 Slang & Games', '\ud83d\ude0e', 'Current slang, apps and gaming culture.', CULTURE, 'Culture')
  ];
  DECKS.forEach(function (d, i) { d.id = 'starter-' + i; });

  /* ---------- paste importer ---------- */

  function stripQuotes(s) {
    s = String(s == null ? '' : s).trim();
    if (s.length > 1 && ((s[0] === '"' && s[s.length - 1] === '"') || (s[0] === "'" && s[s.length - 1] === "'"))) s = s.slice(1, -1);
    return s.replace(/""/g, '"').trim();
  }

  function splitCSV(line) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (q) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out;
  }

  function fromJSON(raw) {
    var data;
    try { data = JSON.parse(raw); } catch (e) { return { error: 'That JSON could not be read. Check for a missing comma or quote.' }; }
    var list = Array.isArray(data) ? data : (data.questions || []);
    if (!Array.isArray(list)) return { error: 'The JSON needs an array of questions.' };
    var out = [], skipped = 0;
    list.forEach(function (q) {
      if (!q) { skipped++; return; }
      var prompt = stripQuotes(q.prompt || q.question || q.q || '');
      var explain = stripQuotes(q.explain || q.why || q.explanation || '');
      var topic = stripQuotes(q.topic || '');
      var choices = [];
      var answer = 0;
      if (Array.isArray(q.choices)) {
        choices = q.choices.map(stripQuotes).filter(Boolean);
        answer = Number(q.answer);
        if (!(answer >= 0 && answer < choices.length)) answer = 0;
      } else {
        var correct = stripQuotes(q.correct || q.a || q.answer || '');
        var wrongs = q.wrong || q.w || q.distractors || [];
        if (!Array.isArray(wrongs)) wrongs = [wrongs];
        choices = [correct].concat(wrongs.map(stripQuotes).filter(Boolean));
        answer = 0;
      }
      if (!prompt || choices.length < 2) { skipped++; return; }
      out.push({ prompt: prompt, choices: choices, answer: answer, explain: explain, topic: topic || 'Imported' });
    });
    return { questions: out, skipped: skipped };
  }

  /* Accepts a pipe table, a tab table, or CSV, one question per line:
       question | correct answer | wrong 1 | wrong 2 | wrong 3
     A header line (question, correct, wrong...) is detected and skipped. */
  function fromLines(raw) {
    var lines = raw.split(/\r?\n/);
    var questions = [], skipped = 0, errors = [];
    lines.forEach(function (line, n) {
      var t = line.trim();
      if (!t || t.indexOf('//') === 0 || t[0] === '#') return;
      var parts;
      if (t.indexOf('|') > -1) parts = t.split('|');
      else if (t.indexOf('\t') > -1) parts = t.split('\t');
      else if (t.indexOf(',') > -1) parts = splitCSV(t);
      else { skipped++; if (errors.length < 4) errors.push('Line ' + (n + 1) + ': use | between the question and answers.'); return; }
      parts = parts.map(stripQuotes).filter(function (x) { return x !== ''; });
      if (parts.length && /^(question|prompt)$/i.test(parts[0])) return;
      if (parts.length < 3) { skipped++; if (errors.length < 4) errors.push('Line ' + (n + 1) + ': needs a question, the correct answer, and at least one wrong answer.'); return; }
      questions.push({ prompt: parts[0], choices: parts.slice(1, 6), answer: 0, explain: '', topic: 'Imported' });
    });
    return { questions: questions, skipped: skipped, errors: errors };
  }

  function parse(raw) {
    var text = String(raw || '').trim();
    if (!text) return { error: 'Paste some questions first.', questions: [], skipped: 0 };
    var res = (text[0] === '[' || text[0] === '{') ? fromJSON(text) : fromLines(text);
    if (res.error) return res;
    if (!res.questions.length) {
      return { error: 'No questions found. Each line needs: question | correct | wrong | wrong', questions: [], skipped: res.skipped || 0, errors: res.errors || [] };
    }
    return res;
  }

  /* ---------- storage ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('qa.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('qa.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem('qa.' + k); } catch (e) {} }
  };

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  window.QA_CONTENT = { DECKS: DECKS, parse: parse, shuffle: shuffle, store: store };
})();
