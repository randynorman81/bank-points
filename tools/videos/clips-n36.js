/* Lesson 3.6 rebuild: Borders. Same structure as 3.1 to 3.5: long walkthroughs plus short focused videos.
   Theme: horror movies (a Wanted poster, Halloween, Friday the 13th). Original text and shapes only. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n36', {
    id: 'html-borders', out: 'ist/downloads/videos/html-borders', lesson: 'HTML · LESSON 3.6',
    label: '3.6 Borders', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/borders-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-add-a-border', title: 'How to add a border',
        desc: 'Builds a border inside a style attribute: thickness first, then the style word, then the color. Without the style word, the border draws nothing.',
        facts: [['Shortcut', 'border: thickness style color'], ['Order', 'thickness, style, color'], ['Needed', 'the style word, like solid']],
        intro: 'A border is a picture frame for your content. It goes in the style attribute.',
        outro: 'Thickness, then style, then color. Always the style word.',
        recap: ['A <b>border</b> is a frame around the element',
                'The shortcut is <code>border: thickness style color;</code>',
                'Without the <b>style word</b>, no border shows',
                'Border sits inside the same style attribute as color and size'],
        tryit: 'Put a border on a paragraph: 6px, dashed, and a color you pick.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Shell', insert: '\n  <h1 style="color: navy;">Springwood</h1>', preview: true,
            caption: 'Start with the heading and its style attribute.' },
          { concept: 'No style word', after: 'color: navy;', insert: ' border: 4px navy;', preview: true,
            caption: 'Add a border with no style word. Look at the page: nothing shows.',
            pop: { kind: 'warn', side: 'right', title: 'No style word, no border', text: 'The browser needs the style word, like solid, to draw the frame.', delay: 4800 } },
          { concept: 'Add solid', after: 'border: 4px', insert: ' solid', preview: true,
            caption: 'Add the style word: solid. Now the frame shows.',
            points: [{ at: 'border:', sub: 'solid', label: 'The style word', t: 300, d: 2400 }] },
          { concept: 'Thickness, style, color', insert: '\n  <p style="border: 6px dashed gold;">Thickness, style, color.</p>', preview: true,
            caption: 'Thickness first, then the style, then the color. Each part has its own place.',
            pop: { kind: 'rule', side: 'right', title: 'Three parts, in order', text: 'thickness, style, color. Swap them and the border breaks.', delay: 4000 } }
        ] },

      { slug: '2-the-six-border-styles', title: 'The six border styles',
        desc: 'Shows all six border styles on paragraphs: solid, dashed, dotted, double, groove and ridge. Double, groove and ridge need at least 3px to look right.',
        facts: [['Styles', 'solid, dashed, dotted, double, groove, ridge'], ['Thickness', 'at least 3px for double, groove, ridge'], ['Best for', 'frames, coupons, dividers']],
        intro: 'Six styles, six moods. Here they are one after another.',
        outro: 'Pick the style for the feel you want. Give double, groove and ridge at least 3px.',
        recap: ['<b>solid</b> is one unbroken line',
                '<b>dashed</b> is a row of dashes, like a coupon',
                '<b>dotted</b> is a row of dots',
                '<b>double</b>, <b>groove</b> and <b>ridge</b> need at least 3px'],
        tryit: 'Put three of the six styles on three paragraphs. Keep the thickness at 3px or more.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Solid', insert: '\n  <p style="border: 3px solid black;">Solid: one unbroken line.</p>', preview: true,
            caption: 'solid is the everyday frame.' },
          { concept: 'Dashed', insert: '\n  <p style="border: 3px dashed black;">Dashed: cut here.</p>', preview: true,
            caption: 'dashed is a row of dashes, like a coupon.' },
          { concept: 'Dotted', insert: '\n  <p style="border: 3px dotted black;">Dotted: soft and playful.</p>', preview: true,
            caption: 'dotted is a row of dots.' },
          { concept: 'Double', insert: '\n  <p style="border: 4px double black;">Double: two parallel lines.</p>', preview: true,
            caption: 'double shows two lines. It needs about 3px or more.',
            pop: { kind: 'tip', side: 'right', title: 'At 1px it looks plain', text: 'double, groove and ridge need at least 3px to look right.', delay: 4200 } },
          { concept: 'Groove and ridge', insert: '\n  <p style="border: 4px groove gray;">Groove: carved in.</p>\n  <p style="border: 4px ridge gray;">Ridge: raised off the page.</p>', preview: true, hold: 2400,
            caption: 'groove looks carved into the page. ridge looks raised off it.' }
        ] },

      { slug: '3-frame-just-one-side', title: 'Frame just one side',
        desc: 'Puts a border on the bottom of a heading to make an underline, and on the left of a paragraph to make a bar. border-top, border-right, border-bottom and border-left use the same three parts.',
        facts: [['Sides', 'top, right, bottom, left'], ['Use', 'underlines and quote bars'], ['Parts', 'thickness, style, color']],
        intro: 'Sometimes you only want one side framed. A line under a headline, or a bar beside a quote.',
        outro: 'One side is border-bottom, border-left and so on. border is all four.',
        recap: ['<code>border</code> frames all four sides',
                '<code>border-bottom</code>, <code>border-top</code>, <code>border-left</code> and <code>border-right</code> frame one side',
                'They use the same thickness, style and color',
                'Do not use <code>border</code> and one side on the same element unless you want that'],
        tryit: 'Put a bottom border under a heading, and a left border beside a quote paragraph.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Bottom side', insert: '\n  <h2 style="color: maroon; border-bottom: 3px solid maroon;">Springwood</h2>', preview: true,
            caption: 'border-bottom draws the line under the heading only.',
            points: [{ at: 'border-bottom', sub: 'solid', label: 'Bottom side only', t: 300, d: 2400 }] },
          { concept: 'Left bar', insert: '\n  <p style="border-left: 6px solid gold; padding-left: 12px;">The door was open.</p>', preview: true,
            caption: 'border-left makes a bar on the left. Good for a quote.',
            pop: { kind: 'tip', side: 'right', title: 'Bars and underlines', text: 'A newspaper headline gets a line underneath. A quote gets a bar on the left.', delay: 4400 } },
          { concept: 'Top side', insert: '\n  <p style="border-top: 2px dashed gray;">A dashed line above.</p>', preview: true,
            caption: 'border-top is the same idea on the top side.' }
        ] },

      { slug: '4-build-a-wanted-poster', title: 'Build a Wanted poster',
        desc: 'Builds a Wanted poster with a heading that has a double bottom border, a paragraph with a ridged frame and a background color. Every piece has its own style.',
        facts: [['Heading', 'border-bottom, double'], ['Paragraph', 'background-color and a ridge border'], ['Rule', 'each tag has its own style']],
        intro: 'Put the frame and the color together to make a Wanted poster.',
        outro: 'Each tag gets its own style. Mix sides, styles and colors.',
        recap: ['A heading can have a <b>bottom</b> border and a color',
                'A paragraph can have a <b>background-color</b> and a full border',
                'Every tag has its <b>own</b> style attribute',
                'Use one border style per element to keep it clean'],
        tryit: 'Make your own Wanted poster on one page: one heading with a bottom border, and one framed paragraph.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'The heading', insert: '\n  <h1 style="color: maroon; border-bottom: 4px double maroon;">WANTED</h1>', preview: true,
            caption: 'A heading with a double line under it.' },
          { concept: 'The frame', insert: '\n  <p style="background-color: tan; border: 6px ridge saddlebrown;">Last seen at Camp Crystal Lake.</p>', preview: true,
            caption: 'The paragraph has a tan background and a ridged frame. Two properties, one style.',
            pop: { kind: 'rule', side: 'right', title: 'One style attribute', text: 'Both properties sit inside one pair of quotes, with a semicolon after each one.', delay: 4800 } },
          { concept: 'The reward', insert: '\n  <p style="border-top: 2px dashed maroon;">Reward: sweet dreams.</p>', preview: true, hold: 2000,
            caption: 'A dashed line above the last line, like a torn coupon.' }
        ] },

      { slug: '5-break-it-no-style-word', title: 'Break it: no style word',
        desc: 'Writes a border with the thickness and color but no style word, so nothing shows. Then adds solid and the frame appears.',
        facts: [['Bug', 'no style word'], ['Result', 'no border shows'], ['Fix', 'add solid, dashed and so on']],
        intro: 'The border is written, but something is missing.', outro: 'Thickness, style, color. All three, every time.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Missing style', insert: '\n  <p style="border: 4px navy;">Nothing is framed.</p>', preview: true,
            caption: 'Thickness and color, no style word. Look at the page.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing shows', text: 'border: 4px navy; draws nothing. The style word is the part the browser needs most.', delay: 4600 } },
          { concept: 'Add solid', insert: '\n  <p style="border: 4px solid navy;">Now the frame shows.</p>', preview: true,
            caption: 'Add solid, and the frame appears.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '6-the-three-parts-of-a-border', title: 'The three parts of a border',
        desc: 'Writes the three parts of a border in order: thickness, style, then color.',
        facts: [['1st', 'thickness, like 4px'], ['2nd', 'style, like solid'], ['3rd', 'color, like navy']],
        intro: 'A border has three parts, always in this order.', outro: 'Thickness, style, color.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Thickness', insert: '\n  <p style="border: 4px;">Thickness only.</p>', preview: true,
            caption: 'Thickness alone is not enough.' },
          { concept: 'All three', insert: '\n  <p style="border: 4px solid navy;">Thickness, style, color.</p>', preview: true,
            caption: 'Thickness, then style, then color.' }
        ] },

      { slug: '7-double-needs-3px', title: 'Double needs 3px or more',
        desc: 'Shows a double border at 1px, which looks like a plain line, and at 4px, where both lines show.',
        facts: [['Thin', '1px looks like a plain line'], ['Thick', '3px or more shows two lines'], ['Styles', 'double, groove, ridge']],
        intro: 'double looks like a plain line when it is too thin.', outro: 'double, groove and ridge need at least 3px.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Too thin', insert: '\n  <p style="border: 1px double black;">Looks like one line.</p>', preview: true,
            caption: 'At 1px, double looks like a plain line.' },
          { concept: 'Thick enough', insert: '\n  <p style="border: 4px double black;">Now it shows two lines.</p>', preview: true,
            caption: 'At 4px, both lines show.' }
        ] },

      { slug: '8-one-side-only', title: 'Border on one side only',
        desc: 'Puts a border on the bottom of a paragraph, so only one side shows a line.',
        facts: [['Tag', 'border-bottom'], ['Result', 'one side only'], ['Parts', 'thickness, style, color']],
        intro: 'One side is enough for an underline.', outro: 'border-bottom, one side.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'Bottom', insert: '\n  <p style="border-bottom: 3px solid black;">Underlined.</p>', preview: true,
            caption: 'border-bottom draws a line under the words only.' }
        ] },

      { slug: '9-border-is-all-four-sides', title: 'border is all four sides',
        desc: 'Puts border on a paragraph, which frames all four sides. Then border-bottom on another paragraph, which frames one.',
        facts: [['border', 'all four sides'], ['border-bottom', 'one side'], ['Rule', 'do not use both on one element']],
        intro: 'Plain border frames everything. Side borders frame one side.', outro: 'border for all four. Side properties for one.',
        base: P, timing: SLOW, codeSize: 10,
        steps: [
          { concept: 'All four sides', insert: '\n  <p style="border: 3px solid black;">Framed on all four sides.</p>', preview: true,
            caption: 'border draws the frame on every side.' },
          { concept: 'One side', insert: '\n  <p style="border-bottom: 3px solid black;">Only the bottom.</p>', preview: true,
            caption: 'border-bottom draws the line on one side.' }
        ] }
    ]
  });
})();
