/* Lesson 3.8: Emojis and symbols. Theme: Saved by the Bell, Zelda and Pennywise. */
(function () {
  var V = window.VID, P = V.page('Bayside High');
  V.set('l38', {
    id: 'html-emoji', out: 'ist/downloads/videos/html-emoji', lesson: 'HTML · LESSON 3.8',
    label: '3.8 Emojis and Symbols', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/emojis-symbols-notes.html',
    clips: [
      { title: 'Copy and paste an emoji',
        desc: 'Pastes an emoji and a symbol into a page. They are just text, so there is no img tag and no upload.',
        facts: [['Method', 'copy, click between the tags, paste'], ['Shortcut', 'Ctrl+C and Ctrl+V (Mac: Cmd)'], ['Needs', 'no img tag, no src']],
        intro: 'Emojis and symbols are just text. Copy and paste.', outro: 'Between the tags, never inside them.',
        base: P + '\n  <h1>Bayside High</h1>\n  <p>Friday at 6 pm at the Max</p>',
        steps: [
          { after: '<h1>Bayside High', paste: true, insert: ' 🔔', preview: true, caption: 'Paste the bell right after the words, before the closing tag.',
            pop: { kind: 'key', side: 'right', tag: 'COPY AND PASTE', title: '<kbd>Ctrl</kbd> + <kbd>C</kbd>, then <kbd>Ctrl</kbd> + <kbd>V</kbd>', text: 'On a Mac, use <kbd>Cmd</kbd>. Once pasted, it is <b>just text</b>, like any letter.' } },
          { after: 'Friday at 6', paste: true, insert: ' →', preview: true, caption: 'Symbols paste the same way. This arrow is a character, not a picture.' }
        ] },

      { title: 'Never inside the tag',
        desc: 'Pastes an emoji in the wrong place, inside the angle brackets, and sees nothing appear. Then pastes it between the tags where it belongs.',
        facts: [['Bug', 'emoji pasted inside the opening tag'], ['Fix', 'between the opening and closing tags']],
        intro: 'Where you paste matters. Try the wrong place first.', outro: 'Paste between the tags. Never inside the angle brackets.',
        base: P + '\n  <h1>Bayside High</h1>',
        steps: [
          { after: '<h1', paste: true, insert: ' 🔔', preview: true, caption: 'Pasted inside the opening tag.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing shows', text: 'Inside the angle brackets the browser treats it as part of the <b>tag</b>, not as text.' } },
          { after: '<h1 🔔', erase: 2, insert: '', preview: false, caption: 'Take it back out.' },
          { after: 'Bayside High', paste: true, insert: ' 🔔', preview: true, caption: 'Paste it between the tags instead. Now it shows.' }
        ] },

      { title: 'Symbols take your color',
        desc: 'Wraps star symbols in a span with a gold color. Symbols are text, so color works on them, but emojis keep their own colors.',
        facts: [['Tag', '<span>'], ['Property', 'color'], ['Works on', 'symbols, not emojis']],
        intro: 'Five gray stars. Turn them gold.', outro: 'Symbols take your color. Emojis keep their own.',
        base: P + '\n  <p>Rating: ★★★★★</p>',
        steps: [
          { after: 'Rating: ', insert: '<span style="color: gold;">', preview: false, caption: 'Open a span with a color, before the stars.' },
          { after: '★★★★★', insert: '</span>', preview: true, caption: 'Close it after the stars. They turn gold.',
            pop: { kind: 'why', side: 'right', title: 'Why stars, not emojis?', text: 'A symbol is a text character, so <code>color</code> works. An <b>emoji keeps its own colors</b>. Use a symbol when you want to pick.' } }
        ] },

      { title: 'A few go a long way',
        desc: 'Adds hearts and a sword to a Zelda page, and explains why a few well-placed characters look designed while a screen full looks thrown together.',
        facts: [['Rule', 'keep the words, add a few characters'], ['Avoid', 'img tags for emojis, and pages of only emojis']],
        intro: 'Emojis should add to your words, not replace them.', outro: 'Words first. A few well-placed characters on top.',
        base: V.page('Hyrule') + '\n  <h1>The Legend of Zelda</h1>',
        steps: [
          { paste: true, insert: '\n  <p>❤❤❤ Link has 3 hearts</p>', preview: true, caption: 'Hearts next to the words they explain.' },
          { paste: true, insert: '\n  <p>🗡 Master Sword: 20 rupees</p>', preview: true, caption: 'A sword in the shop list. Still words first.',
            pop: { kind: 'why', side: 'right', title: 'Keep the words', text: 'Screen readers read emojis by name, and the picture may look different on another phone. <b>A few look designed. Forty look thrown together.</b>' } }
        ] }
    ]
  });
})();
