/* Lesson 3.5 rebuild: Google Fonts. Same structure as 3.1 to 3.4: long walkthroughs plus short focused videos.
   Long walkthroughs go through the whole process (find the font, paste the embed code, use font-family), then shorter videos target each idea.
   Theme: horror movies. Fonts used: Creepster (horror title font), Eater (heavy display), plus the built-in serif, sans-serif, monospace and cursive. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  var CREEP = '\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?family=Creepster&display=swap" rel="stylesheet">';
  V.set('n35', {
    id: 'html-fonts', out: 'ist/downloads/videos/html-fonts', lesson: 'HTML · LESSON 3.5',
    label: '3.5 Google Fonts', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/google-fonts-notes.html',
    max: 300000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-find-a-google-font', title: 'How to find a Google font',
        desc: 'Walks through fonts.google.com: type your own sample text, browse by feeling, and pick a font that fits your horror theme. Then open the embed code.',
        facts: [['Site', 'fonts.google.com'], ['Filters', 'browse by feeling'], ['Next', 'Get font, then Get embed code']],
        intro: 'Every font was chosen by someone. Let us find one for a horror page.',
        outro: 'Pick the feel first, then the font. Next comes the embed code.',
        recap: ['Go to <b>fonts.google.com</b> and type your own sample text in the preview',
                'Browse by <b>feeling</b>: fancy, playful, loud, calm or techy',
                'Click <b>Get font</b>, then <b>Get embed code</b>',
                'Choose the <b>link</b> version, not @import'],
        tryit: 'Find a Google font for a horror title and a second one for paragraphs. Type your own title in the preview to test them.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Sample text', insert: '\n  <h1>Springwood</h1>', preview: true,
            caption: 'Type your own sample text into the preview box, so every font shows your words.',
            pop: { kind: 'tip', side: 'right', title: 'Use your own words', text: 'A font that looks good on a long word may look wrong on your title. Test with your title.', delay: 4800 } },
          { concept: 'Browse by feeling', insert: '\n  <p>Fancy, playful, loud, calm or techy?</p>', preview: true,
            caption: 'Use the filters to browse by feeling, then click a font that fits your theme.' },
          { concept: 'Pick the feel first', insert: '\n  <p>Formal, modern, techy or playful? Pick the feel first.</p>', preview: true,
            caption: 'Ask yourself what the page should feel like. Then choose the font that matches.',
            pop: { kind: 'rule', side: 'right', title: 'Pick the feel first', text: 'Formal, modern, techy or playful. Then choose a font that matches.', delay: 4200 } },
          { concept: 'Get the embed code', insert: '\n  <p>Get font, then Get embed code.</p>', preview: true,
            caption: 'Click Get font, then Get embed code. In the code options, choose the link version.',
            pop: { kind: 'warn', side: 'right', title: 'Link, not @import', text: 'Choose the link version. It is the one this lesson uses.', delay: 3600 } },
          { concept: 'Ready to paste', insert: '\n  <p>Next: copy the code and paste it in the head.</p>', preview: true, hold: 2200,
            caption: 'The next video pastes the code. Keep the font page open.' }
        ] },

      { slug: '2-how-to-paste-the-embed-code', title: 'How to paste the embed code',
        desc: 'Pastes the three lines of the embed code into the head of the page: two preconnect lines and the stylesheet link that names the font.',
        facts: [['Where', 'inside the head'], ['Lines', 'two preconnect, one stylesheet'], ['Font name', 'after family= in the last line']],
        intro: 'Copy the code. It goes in the head, never the body.',
        outro: 'Three lines in the head. The font name comes after family=.',
        recap: ['The embed code has <b>three</b> lines',
                'Paste it inside the <b>head</b>, never the body',
                'The font name is the part after <code>family=</code>',
                'Click Copy code to copy all three lines at once'],
        tryit: 'Get the embed code for your own font, paste it in the head, and check that the link has your font name.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Line one', after: 'Springwood</title>', insert: '\n  <link rel="preconnect" href="https://fonts.googleapis.com">', preview: false,
            caption: 'The first line is a preconnect to the font servers. It starts the connection early.',
            points: [{ at: '<link rel', sub: 'preconnect', label: '1. Preconnect', t: 300, d: 2200 }] },
          { concept: 'Line two', after: 'fonts.googleapis.com">', insert: '\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>', preview: false,
            caption: 'The second preconnect goes to the server that holds the font files.' },
          { concept: 'Line three', after: 'crossorigin>', insert: '\n  <link href="https://fonts.googleapis.com/css2?family=Creepster&display=swap" rel="stylesheet">', preview: true,
            caption: 'The last line is the stylesheet. The font name comes after family=.',
            points: [{ at: 'family=', sub: 'Creepster', label: 'The font name', t: 300, d: 2400 }],
            pop: { kind: 'rule', side: 'right', title: 'Head, never body', text: 'The embed code always goes in the head. The browser needs it before it shows the page.', delay: 5200 } },
          { concept: 'Copy code', insert: '\n  <h1>Springwood</h1>', preview: true,
            caption: 'Click Copy code, and all three lines are copied at once. The font is loaded now.' }
        ] },

      { slug: '3-how-to-use-font-family', title: 'How to use font-family',
        desc: 'Loads a font with the link, then uses font-family inside a style attribute to make a heading use it. Loading a font is not the same as using it.',
        facts: [['Property', 'font-family'], ['Value', 'Creepster, cursive'], ['Rule', 'loading is not using']],
        intro: 'The link loads the font. font-family makes your text use it.',
        outro: 'Load it in the head, then use it with font-family.',
        recap: ['The link <b>loads</b> the font',
                '<code>font-family</code> makes text <b>use</b> it',
                'Always add a backup family after the font name, like <code>cursive</code>',
                'The font name must match the name in the link'],
        tryit: 'Use your font on an h1. Then write a paragraph that does not use it, and compare the two.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Load it', after: 'Springwood</title>', insert: CREEP.replace(/^\n/, '\n  '), preview: false, hold: 1400,
            caption: 'First, load the font. Three lines in the head.' },
          { concept: 'Use it', insert: '\n  <h1 style="font-family: Creepster, cursive;">Camp Crystal Lake</h1>', preview: true,
            caption: 'Now use it. font-family goes inside the style attribute.',
            points: [{ at: 'style="', sub: 'font-family', label: 'The property', t: 300, d: 2200 }],
            pop: { kind: 'warn', side: 'right', title: 'Loading is not using', text: 'The link only downloads the font. You still need font-family to use it.', delay: 4600 } },
          { concept: 'Not using it', insert: '\n  <p>This paragraph has no style, so it stays in the normal font.</p>', preview: true,
            caption: 'Text with no font-family stays in the normal font.' },
          { concept: 'Backup font', insert: '\n  <p style="font-family: serif;">A backup font: serif is always there.</p>', preview: true,
            caption: 'serif, sans-serif, monospace and cursive are built into every browser. Use one as the backup.',
            pop: { kind: 'tip', side: 'right', title: 'Always add a backup', text: 'If the Google font does not load, the browser uses the next name in the list.', delay: 4200 } }
        ] },

      { slug: '4-two-fonts-on-one-page', title: 'Two fonts on one page',
        desc: 'Adds a second Google font for paragraphs, with its own three lines in the head. Google shows every font you picked, so keep one at a time and copy the newest code.',
        facts: [['Fonts', 'Creepster for titles, Eater for paragraphs'], ['Where', 'both sets of lines in the head'], ['Tip', 'keep one font in the list at a time']],
        intro: 'A title font and a paragraph font. Here is how to add a second one.',
        outro: 'Two fonts, two sets of lines in the head, and font-family in each style.',
        recap: ['A second font needs its <b>own</b> three lines in the head',
                'Google mixes every font you picked into one link, so keep one at a time',
                'Use one font for titles and another for paragraphs',
                'Each element picks its own font with font-family'],
        tryit: 'Pick a horror title font and a readable paragraph font. Load both and use them on one page.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'First font', after: 'Springwood</title>', insert: CREEP, preview: false,
            caption: 'The first font, loaded with its three lines in the head.' },
          { concept: 'Title font', insert: '\n  <h1 style="font-family: Creepster, cursive;">Camp Crystal Lake</h1>', preview: true,
            caption: 'The title uses the first font.' },
          { concept: 'Second font', after: 'family=Creepster&display=swap" rel="stylesheet">', insert: '\n  <link href="https://fonts.googleapis.com/css2?family=Eater&display=swap" rel="stylesheet">', preview: false,
            caption: 'Second font, second link. Both lines stay in the head.',
            pop: { kind: 'tip', side: 'right', title: 'Keep one font in the list', text: 'Google mixes every font you picked into one link. It is easier to delete the first one and copy the newest three lines.', delay: 5600 } },
          { concept: 'Paragraph font', insert: '\n  <p style="font-family: Eater, cursive;">Eater for the paragraphs.</p>', preview: true,
            caption: 'The paragraph uses the second font. Each element names its own font.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '5-font-families', title: 'Font families: serif, sans-serif, monospace',
        desc: 'Shows the four big font families built into every browser, and what each one feels like.',
        facts: [['Serif', 'little feet, formal'], ['Sans-serif', 'no feet, modern'], ['Monospace', 'same width letters']],
        intro: 'Every font belongs to a family. Here are the four big ones.', outro: 'Pick the feel first, then the family.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Serif', insert: '\n  <p style="font-family: serif;">Little feet on the letters.</p>', preview: true,
            caption: 'serif has little feet on the letters. Classic and formal.' },
          { concept: 'Sans-serif', insert: '\n  <p style="font-family: sans-serif;">No feet, clean and modern.</p>', preview: true,
            caption: 'sans-serif means without feet. Most websites use it.' },
          { concept: 'Monospace', insert: '\n  <p style="font-family: monospace;">Every letter takes the same width.</p>', preview: true,
            caption: 'monospace looks like typed code.' },
          { concept: 'Cursive', insert: '\n  <p style="font-family: cursive;">Flowing, handwritten letters.</p>', preview: true,
            caption: 'cursive is handwriting. Fun for titles, tiring for long text.' }
        ] },

      { slug: '6-the-link-goes-in-the-head', title: 'The link goes in the head',
        desc: 'Puts the Google Fonts link in the head, where the browser needs it before it shows the page.',
        facts: [['Where', 'the head'], ['Tag', 'link'], ['Never', 'the body']],
        intro: 'Where does the font link go? In the head.', outro: 'Head, never body.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'In the head', after: 'Springwood</title>', insert: '\n  <link href="https://fonts.googleapis.com/css2?family=Creepster&display=swap" rel="stylesheet">', preview: true, hold: 2400,
            caption: 'The link sits in the head, between the title and the body.',
            pop: { kind: 'rule', side: 'right', title: 'Head, never body', text: 'The browser loads the font before it shows the page, so the link belongs in the head.', delay: 4200 } }
        ] },

      { slug: '7-loading-is-not-using-it', title: 'Loading is not using it',
        desc: 'Loads a font and shows a heading that does not use it, then adds font-family so the heading changes.',
        facts: [['Loaded', 'downloads the font'], ['Used', 'font-family in a style'], ['Both needed', 'yes']],
        intro: 'A loaded font does nothing on its own.', outro: 'Load it, then name it with font-family.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Loaded only', insert: '\n  <h1>Springwood</h1>', preview: true,
            caption: 'The font is loaded, but this heading does not name it. It stays in the normal font.' },
          { concept: 'Now used', insert: '\n  <h1 style="font-family: Creepster, cursive;">Springwood</h1>', preview: true,
            caption: 'font-family names the font. Now the heading uses it.' }
        ] },

      { slug: '8-a-backup-font', title: 'Always add a backup font',
        desc: 'Lists a Google font with a backup family after it, so the page still looks right if the font does not load.',
        facts: [['List', 'font name, then a backup'], ['Backups', 'serif, sans-serif, monospace, cursive'], ['Why', 'the page still looks right']],
        intro: 'What if the font does not load? Add a backup.', outro: 'Font name first, backup family last.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Font and backup', insert: '\n  <p style="font-family: Creepster, cursive;">If the font fails, cursive takes over.</p>', preview: true,
            caption: 'The browser tries Creepster first. If that fails, it uses cursive.',
            pop: { kind: 'tip', side: 'right', title: 'The list is in order', text: 'The browser uses the first name that works. Put the backup last.', delay: 4200 } }
        ] }
    ]
  });
})();
