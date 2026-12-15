/* Lesson 3.8 rebuild: Emojis and Symbols. Same structure as 3.1 to 3.7: long walkthroughs plus short focused videos.
   Copy and paste only: characters are pasted between tags. No HTML entities anywhere.
   Theme: horror movies with horror-friendly emojis and symbols (pumpkin, ghost, moon, spider, bat, flashlight, warning). */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n38', {
    id: 'html-emoji', out: 'ist/downloads/videos/html-emoji', lesson: 'HTML · LESSON 3.8',
    label: '3.8 Emojis and Symbols', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/emojis-symbols-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-an-emoji-is-a-character', title: 'An emoji is a character, not a picture',
        desc: 'Pastes a pumpkin emoji into a heading. It is text, like the letters next to it, so it needs no img tag, no src and no upload.',
        facts: [['Type', 'a character, like a letter'], ['Needs', 'nothing extra'], ['Not', 'an img tag']],
        intro: 'Every emoji you ever sent was a character, not a photo. Let us paste one.',
        outro: 'An emoji is text. Copy it, paste it, done.',
        recap: ['An emoji is a <b>character</b>, not a picture',
                'It lives inside a heading or paragraph, like any letter',
                'No <code>src</code>, no <code>alt</code>, no upload',
                'Copy it from the pad, click in your code, paste'],
        tryit: 'Paste three different emojis into a paragraph. Check that none of them needs an img tag.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Paste it', insert: '\n  <h2>Pumpkin Night 🎃</h2>', preview: true,
            caption: 'Paste the pumpkin between the tags. It is a character, like the letters next to it.',
            pop: { kind: 'rule', side: 'right', title: 'Text, not a file', text: 'An emoji is text. An image is a file that needs src and alt.', delay: 5000 } },
          { concept: 'Not an image', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'An image is a different thing. It needs a file, a src and an alt. An emoji does not.' },
          { concept: 'Text rules', insert: '\n  <p>Emojis follow the same rules as the letters.</p>', preview: true, hold: 1800,
            caption: 'You can put an emoji in a heading, a paragraph or a list item. The text rules apply.' }
        ] },

      { slug: '2-paste-between-the-tags', title: 'Paste between the tags',
        desc: 'Pastes a ghost emoji and a copyright symbol between the opening and closing tags of a paragraph. Never inside the angle brackets.',
        facts: [['Where', 'between the opening and closing tags'], ['Symbol', '© copyright'], ['Never', 'inside the angle brackets']],
        intro: 'Where you paste matters. Between the tags, not inside them.',
        outro: 'Between the tags, with the other text.',
        recap: ['Paste between the opening and closing tags',
                'Never inside the angle brackets of a tag',
                'Symbols like © and ♥ are characters too',
                'Click the pad to copy, then paste with Ctrl+V'],
        tryit: 'Write a paragraph with a ghost emoji and a heart symbol. Check both sit between the tags.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Between the tags', insert: '\n  <p>Boo, the ghost is here 👻</p>', preview: true,
            caption: 'The ghost sits between the opening and closing tags, with the other words.' },
          { concept: 'A symbol', insert: '\n  <p>Camp Crystal Lake © 1980 ♥</p>', preview: true,
            caption: 'The copyright sign and the heart are characters too. Paste them the same way.',
            pop: { kind: 'warn', side: 'right', title: 'Not inside a tag', text: 'Never paste an emoji inside the angle brackets of a tag. It becomes part of the tag, so nothing shows on the page.', delay: 4800 } }
        ] },

      { slug: '3-make-an-emoji-bigger', title: 'Make an emoji bigger',
        desc: 'Puts a spider emoji in a paragraph, then adds font-size so the emoji grows, the same way it would make a word bigger.',
        facts: [['Property', 'font-size'], ['Size', '60px'], ['Why', 'an emoji is text']],
        intro: 'An emoji is text, so font-size works on it.', outro: 'font-size makes an emoji bigger, like any word.',
        recap: ['An emoji is text, so <code>font-size</code> works on it',
                'Add it inside the same style attribute',
                'Use px, like <code>60px</code>',
                'Keep it readable: a huge emoji can push the page'],
        tryit: 'Put a bat emoji in a paragraph and make it 60px. Then make it 30px.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Small', insert: '\n  <p>A spider crawls in 🕷️</p>', preview: true,
            caption: 'The spider is the same size as the words next to it.' },
          { concept: 'Bigger', insert: '\n  <p style="font-size: 60px;">🕷️</p>', preview: true,
            caption: 'font-size: 60px makes the spider big, the same way it makes a word big.',
            pop: { kind: 'tip', side: 'right', title: 'Size works on emojis', text: 'An emoji is text, so font-size makes it bigger, just like a word.', delay: 4400 } }
        ] },

      { slug: '4-center-an-emoji', title: 'Center an emoji with text-align',
        desc: 'Centers a moon emoji and a heading with text-align, using the same property that centers text.',
        facts: [['Property', 'text-align'], ['Value', 'center'], ['Works on', 'emojis and words']],
        intro: 'Emojis line up like text. text-align works on them too.',
        outro: 'text-align center works on any text, emojis included.',
        recap: ['<code>text-align: center;</code> centers emojis and words',
                'The emoji is text, so the same rules apply',
                'Put the style on the heading or the paragraph',
                'Check the preview after every change'],
        tryit: 'Center a heading with a moon emoji in it. Then right-align a paragraph with a bat.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Left', insert: '\n  <h2>Moon over the lake 🌙</h2>', preview: true,
            caption: 'The heading starts on the left, with the moon in it.' },
          { concept: 'Centered', insert: '\n  <h2 style="text-align: center;">Moon over the lake 🌙</h2>', preview: true,
            caption: 'text-align: center; moves the heading and its moon to the middle.' }
        ] },

      { slug: '5-symbols-copyright-heart-arrow', title: 'Symbols: copyright, heart and arrow',
        desc: 'Pastes three symbols, a copyright sign, a heart and an arrow, into a footer line. Symbols are characters too.',
        facts: [['Copyright', '©'], ['Heart', '♥'], ['Arrow', '→']],
        intro: 'Symbols are characters, just like emojis.', outro: 'Copy the symbol, paste it between the tags.',
        recap: ['A symbol is a character, like an emoji',
                'Copy it from the pad or a symbols list, then paste it',
                'Symbols go between the tags, with the other text',
                'No file, no src, no upload'],
        tryit: 'Write a footer line with a copyright sign, your name and a heart. Use an arrow to point to a link.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Copyright', insert: '\n  <p>Camp Crystal Lake © 1980</p>', preview: true,
            caption: 'The copyright sign is a symbol. Paste it, no file needed.' },
          { concept: 'Heart and arrow', insert: '\n  <p>Love it ♥ → Read more</p>', preview: true,
            caption: 'A heart and an arrow, pasted the same way.' },
          { concept: 'Where to find them', insert: '\n  <p>Search for symbols list in your browser, then copy and paste.</p>', preview: true, hold: 2000,
            caption: 'Search for symbols list or emoji list. Click, copy, paste.' }
        ] },

      { slug: '6-weather-report', title: 'Build a weather report',
        desc: 'Builds a small weather report for Camp Crystal Lake with a moon for tonight, a bat for the forecast and a warning symbol. Every emoji is pasted between tags.',
        facts: [['Pieces', 'heading, forecast, warning'], ['Emojis', 'moon, bat, warning'], ['Rule', 'paste between tags']],
        intro: 'Let us put a few characters together into a weather report.',
        outro: 'A few well-placed characters give a page its own personality.',
        recap: ['Emojis and symbols are text, so you can mix them with words',
                'Paste each one between the tags of its paragraph',
                'Use text-align and font-size on them like any text',
                'A few characters go a long way'],
        tryit: 'Make your own weather report for a place you like. Use at least three emojis or symbols.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Heading', insert: '\n  <h1 style="text-align: center;">Weather Report 🌙</h1>', preview: true,
            caption: 'A centered heading with a moon.' },
          { concept: 'Forecast', insert: '\n  <p>Tonight: 🦇 bats over the lake.</p>', preview: true,
            caption: 'A bat in the forecast, between the tags.' },
          { concept: 'Warning', insert: '\n  <p>⚠️ Stay indoors after dark. ♥ Sweet dreams.</p>', preview: true,
            caption: 'A warning sign and a heart. Pasted, not drawn.',
            pop: { kind: 'tip', side: 'right', title: 'A few go a long way', text: 'One or two characters can give a plain page a personality.', delay: 4600 } }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '7-emoji-is-a-character', title: 'An emoji is a character',
        desc: 'Puts an emoji and an image next to each other, to show that only the image needs a file.',
        facts: [['Emoji', 'text, no file'], ['Image', 'needs src and alt'], ['Pick', 'text when you can']],
        intro: 'Text or file? Pick text when you can.', outro: 'Emoji is text. Image is a file.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Emoji', insert: '\n  <p>A ghost 👻</p>', preview: true,
            caption: 'An emoji is text. It loads instantly and never breaks.' },
          { concept: 'Image', insert: '\n  <img src="bell.png" alt="A school bell">', preview: true,
            caption: 'An image is a file. It needs src and alt.' }
        ] },

      { slug: '8-never-inside-the-brackets', title: 'Never inside the angle brackets',
        desc: 'Pastes an emoji inside an opening tag, which breaks the tag, then moves it between the tags.',
        facts: [['Wrong', 'inside < >'], ['Right', 'between the tags'], ['Result', 'the tag breaks']],
        intro: 'Where the emoji goes is everything.', outro: 'Between the tags, never inside the brackets.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Inside the brackets', insert: '\n  <p 👻>Boo</p>', preview: true,
            caption: 'The ghost is inside the angle brackets, so it becomes part of the tag. Look at the page: nothing shows.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing shows', text: 'Emojis never go inside the angle brackets of a tag.', delay: 3800 } },
          { concept: 'Between the tags', insert: '\n  <p>Boo 👻</p>', preview: true,
            caption: 'Between the tags it works.' }
        ] },

      { slug: '9-a-symbol-is-text-too', title: 'A symbol is text too',
        desc: 'Pastes a copyright sign into a paragraph. A symbol is a character, so it needs no file.',
        facts: [['Symbol', '©'], ['File needed', 'none'], ['Paste', 'between the tags']],
        intro: 'Symbols are characters, not files.', outro: 'Copy it, paste it, no file.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Copyright', insert: '\n  <p>Camp Crystal Lake © 1980</p>', preview: true,
            caption: 'The copyright sign is a character. It sits with the words.' }
        ] },

      { slug: '10-emoji-size-with-font-size', title: 'Emoji size with font-size',
        desc: 'Makes a bat emoji bigger with font-size, the same way it makes a word bigger.',
        facts: [['Property', 'font-size'], ['Value', '60px'], ['Works on', 'emojis, like words']],
        intro: 'font-size changes an emoji the way it changes a word.', outro: 'Same property, same rules.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Bigger bat', insert: '\n  <p style="font-size: 60px;">🦇</p>', preview: true,
            caption: 'font-size: 60px makes the bat big.' }
        ] },

      { slug: '11-center-an-emoji', title: 'Center an emoji',
        desc: 'Centers a moon emoji with text-align center, the same property that centers words.',
        facts: [['Property', 'text-align'], ['Value', 'center'], ['Works on', 'emojis and words']],
        intro: 'Center an emoji like you center a word.', outro: 'text-align: center for any text.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Centered', insert: '\n  <p style="text-align: center;">🌙</p>', preview: true,
            caption: 'The moon moves to the middle of the line.' }
        ] },

      { slug: '12-text-not-images', title: 'Pick text over images',
        desc: 'Compares an emoji pasted as text with an image of the same thing. The emoji loads instantly and never breaks.',
        facts: [['Emoji', 'loads instantly, never breaks'], ['Image', 'needs a file and can break'], ['Rule', 'pick text when you can']],
        intro: 'When you have a choice, pick the text.', outro: 'Text when you can. Image when you must.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Text', insert: '\n  <p>Tonight 🎃</p>', preview: true,
            caption: 'The pumpkin is text. It loads instantly.' },
          { concept: 'Image', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'The image needs a file. If the file is missing, the picture breaks.' }
        ] }
    ]
  });
})();
