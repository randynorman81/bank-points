/* Lesson 3.4: Editing tags and the span tag. Theme: Pennywise (IT). */
(function () {
  var V = window.VID, P = V.page('Derry, Maine');
  V.set('l34', {
    id: 'html-editing', out: 'ist/downloads/videos/html-editing', lesson: 'HTML · LESSON 3.4',
    label: '3.4 Editing Tags: strong, em, br, hr and span', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/editing-tags-notes.html',
    clips: [
      { title: 'Bold and italic',
        desc: 'Wraps words in strong and em on a Derry, Maine page. Both tags wrap, so both need a closing tag.',
        facts: [['Tags', '<strong> <em>'], ['strong', 'bold, and important'], ['em', 'italic, and emphasis'], ['Closing tag', 'yes, both wrap text']],
        intro: 'Make some words bold and some italic.', outro: 'Tags that wrap need a closing tag.',
        base: P + '\n  <p>Pennywise is the dancing clown of Derry.</p>', codeSize: 16,
        steps: [
          { after: 'Pennywise is the ', insert: '<strong>', preview: true, caption: 'Open <code>&lt;strong&gt;</code> before the words you want bold.',
            pop: { kind: 'warn', side: 'right', title: 'No closing tag yet', text: 'Everything after it is bold until you close it.' } },
          { after: 'dancing clown', insert: '</strong>', preview: true, caption: 'Close it after the last word. Now only those two words are bold.' },
          { after: 'clown</strong> of ', insert: '<em>', preview: false, caption: 'Now italic: open <code>&lt;em&gt;</code> before Derry.' },
          { after: 'Derry', insert: '</em>', preview: true, caption: 'Close it. <code>strong</code> means important, <code>em</code> means emphasis.' }
        ] },

      { title: 'Lines that stand alone',
        desc: 'Adds an hr and br to a Losers Club page. These two tags stand alone, so they never get a closing tag.',
        facts: [['Tags', '<hr> <br>'], ['hr', 'a line across the page'], ['br', 'a line break'], ['Closing tag', 'no, they stand alone']],
        intro: 'Two tags that have nothing to wrap.', outro: 'Wrap tags close. Stand-alone tags never do.',
        base: P + '\n  <h2>The Losers Club</h2>',
        steps: [
          { insert: '\n  <hr>', preview: true, caption: '<code>&lt;hr&gt;</code> draws a line across the page.',
            pop: { kind: 'rule', side: 'right', title: 'No closing tag', text: 'There is nothing to wrap, so <code>hr</code> and <code>br</code> are written <b>by themselves</b>.' } },
          { insert: '\n  <p>Bill<br>Beverly<br>Ritchie</p>', preview: true, caption: '<code>&lt;br&gt;</code> ends the line and starts the next one.',
            pop: { kind: 'why', side: 'right', title: 'Why not the Enter key?', text: 'Pressing Enter in your code does <b>not</b> break a line on the page. Only <code>br</code> does.' } }
        ] },

      { title: 'The span tag',
        desc: 'Wraps one word in a span with a color. A span does nothing alone, so it needs a style attribute, and then it styles just the words inside it.',
        facts: [['Tag', '<span>'], ['Needs', 'a style attribute'], ['Stays', 'inside the line (inline)']],
        intro: 'Color one word without coloring the whole sentence.', outro: 'Wrap it. Style it. Close it.',
        base: P + '\n  <p>The balloon is red and the clown is silly.</p>', codeSize: 14,
        steps: [
          { after: 'The balloon is ', insert: '<span style="color: red;">', preview: false, caption: 'Open a <code>&lt;span&gt;</code> with a style, right before the word.' },
          { after: 'is red', insert: '</span>', preview: true, caption: 'Close the span after the word. Only <b>red</b> changed.',
            pop: { kind: 'why', side: 'right', title: 'A blank highlighter pen', text: 'On its own a span does <b>nothing</b>. Add a style and it styles only the words you wrapped.' } }
        ] },

      { title: 'Span versus the whole heading',
        desc: 'Wraps one word of a heading in a span with a bigger size and a color, so only that word changes.',
        facts: [['Tag', '<span>'], ['Properties', 'color font-size'], ['Compare', 'style on h1 = the whole heading, on span = some words']],
        intro: 'One word of the heading should stand out.', outro: 'Style the h1 for everything. Style a span for part of it.',
        base: P + '\n  <h1>Welcome to Derry</h1>', codeSize: 15,
        steps: [
          { after: '<h1>Welcome to ', insert: '<span style="color: red; font-size: 60px;">', preview: false, caption: 'Open the span with two properties, just before Derry.' },
          { after: 'Derry', insert: '</span>', preview: true, caption: 'Close it. Only Derry grew and turned red.',
            pop: { kind: 'tip', side: 'right', title: 'Which one do I use?', text: 'Style on the <code>h1</code> changes the <b>whole</b> heading. Style on a <code>span</code> changes only the wrapped words.' } }
        ] }
    ]
  });
})();
