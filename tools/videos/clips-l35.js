/* Lesson 3.5: Google Fonts. Theme: The Legend of Zelda. */
(function () {
  var V = window.VID;
  var LINK = function (fam) { return '<link href="https://fonts.googleapis.com/css2?family=' + fam + '" rel="stylesheet">'; };
  var FOUR = '\n  <h1>Zelda in serif</h1>\n  <h2>Zelda in sans-serif</h2>';
  V.set('l35', {
    id: 'html-fonts', out: 'ist/downloads/videos/html-fonts', lesson: 'HTML · LESSON 3.5',
    label: '3.5 Google Fonts', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/google-fonts-notes.html',
    clips: [
      { title: 'Serif and sans-serif',
        desc: 'Compares the two most common font families. Serif letters have little feet and feel classic. Sans-serif letters are clean and modern.',
        facts: [['Property', 'font-family'], ['serif', 'little feet, classic and formal'], ['sans-serif', 'no feet, clean and modern']],
        intro: 'Every font belongs to a family. Meet the first two.', outro: 'Pick the feel first, then the font.',
        base: V.page('Hyrule') + FOUR, timing: { typos: 0 },
        steps: [
          { after: '<h1', insert: ' style="font-family: serif;"', preview: true, caption: 'Serif: little feet on the letters. Classic, like a book.',
            pop: { kind: 'why', side: 'right', title: 'Serif = feet', text: 'Look at the ends of the letters. Serif fonts feel <b>formal</b> and traditional.' } },
          { after: '<h2', insert: ' style="font-family: sans-serif;"', preview: true, caption: 'Sans-serif: sans means without. No feet, clean and modern.' }
        ] },

      { title: 'Monospace and cursive',
        desc: 'Meets the other two font families. Monospace gives every letter the same width like typed code. Cursive is flowing and handwritten.',
        facts: [['Property', 'font-family'], ['monospace', 'every letter the same width'], ['cursive', 'flowing, handwritten']],
        intro: 'Two more families. One looks like code. One looks handwritten.', outro: 'Cursive for titles. Never for long paragraphs.',
        base: V.page('Hyrule') + '\n  <h1>Zelda in monospace</h1>\n  <h2>Zelda in cursive</h2>', timing: { typos: 0 },
        steps: [
          { after: '<h1', insert: ' style="font-family: monospace;"', preview: true, caption: 'Monospace: every letter takes the same width, like typed code.' },
          { after: '<h2', insert: ' style="font-family: cursive;"', preview: true, caption: 'Cursive: flowing and handwritten.',
            pop: { kind: 'tip', side: 'right', title: 'Match the feel', text: 'Is the page formal, modern, techy or playful? <b>Choose the family that fits.</b>' } }
        ] },

      { title: 'Add a Google font',
        desc: 'Pastes a Google Fonts link into the head, then uses font-family to make a heading use Pacifico. Loading a font and using it are two separate steps.',
        facts: [['Tag', '<link>'], ['Goes in', '<head>'], ['Property', 'font-family'], ['Quotes', "single quotes around the font name"]],
        intro: 'Your computer has few fonts. Google has hundreds, free.', outro: 'Link it in the head, then use it with font-family.',
        base: V.page('Hyrule') + '\n  <h1>The Legend of Zelda</h1>', codeSize: 14, timing: { typos: 0 },
        steps: [
          { after: '<head>', paste: true, insert: '\n  ' + LINK('Pacifico'), preview: true, caption: 'Copy the link from fonts.google.com and paste it inside the head.',
            pop: { kind: 'key', side: 'right', tag: 'COPY AND PASTE', title: '<kbd>Ctrl</kbd> + <kbd>C</kbd>, then <kbd>Ctrl</kbd> + <kbd>V</kbd>', text: 'On a Mac, use <kbd>Cmd</kbd>. <b>Loading a font is not using it</b>: the heading has not changed yet.' } },
          { after: '<h1', insert: ' style="font-family: \'Pacifico\';"', preview: true, caption: 'Now use it: <code>font-family</code>, then the font name in quotes.',
            pop: { kind: 'rule', side: 'right', title: 'Single quotes inside', text: 'The style already uses double quotes, so the font name uses <b>single</b> quotes.' } }
        ] },

      { title: 'Give each font a job',
        desc: 'Uses a display font for the heading and an easy-to-read font for the paragraph. Real designers use two to four fonts and give each a job.',
        facts: [['Display font', 'big and fancy, for titles'], ['Body font', 'easy to read, for paragraphs'], ['Fonts per page', '2 to 4']],
        intro: 'A fancy font for the title. A plain one for the reading.', outro: 'Two fonts, two jobs.',
        base: V.page('Hyrule', { head: [LINK('Pacifico'), LINK('Roboto')] }) + '\n  <h1>The Legend of Zelda</h1>\n  <p>Link wakes in a quiet forest and takes up the sword.</p>',
        codeSize: 13, timing: { typos: 0 },
        steps: [
          { after: '<h1', insert: ' style="font-family: \'Pacifico\';"', preview: true, caption: 'Pacifico for the title: big, friendly, memorable.' },
          { after: '<p', insert: ' style="font-family: \'Roboto\';"', preview: true, caption: 'Roboto for the paragraph: simple and easy to read.',
            pop: { kind: 'why', side: 'right', title: 'More fonts is not better', text: 'A different font for every word looks <b>messy</b>. Use 2 to 4 fonts and give each one a job.' } }
        ] },

      { title: 'One word in a different font',
        desc: 'Wraps one word in a span that has its own font-family, overriding the font for just that word.',
        facts: [['Tag', '<span>'], ['Property', 'font-family'], ['Effect', 'only the wrapped word changes']],
        intro: 'Only the word Zelda should use the fancy font.', outro: 'A span can change the font, just like it changed a color.',
        base: V.page('Hyrule', { head: [LINK('Pacifico')] }) + '\n  <h1>The Legend of Zelda</h1>', codeSize: 14, timing: { typos: 0 },
        steps: [
          { after: 'Legend of ', insert: '<span style="font-family: \'Pacifico\';">', preview: false, caption: 'Open a span with the font, just before the word.' },
          { after: 'Zelda', insert: '</span>', preview: true, caption: 'Close it. Only <b>Zelda</b> changed fonts.',
            pop: { kind: 'tip', side: 'right', title: 'Overrides the paragraph', text: 'The span font beats the surrounding font for those words only.' } }
        ] }
    ]
  });
})();
