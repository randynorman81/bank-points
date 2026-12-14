/* Lesson 3.2 rebuild: The Style Attribute and Colors. Same structure as 3.1: long walkthroughs (1 to 2.5 minutes), plus short focused videos for each idea.
   Theme: horror movies (Nightmare on Elm Street, Friday the 13th, Halloween, IT). Original text and shapes only. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  var QUICK = { intro: 1200, lead: 500, pause: 600, hold: 1400, tail: 4000, scale: 0.9, typos: 1 };
  V.set('n32', {
    id: 'html-style', out: 'ist/downloads/videos/html-style', lesson: 'HTML · LESSON 3.2',
    label: '3.2 The Style Attribute and Colors', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/style-attribute-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-add-a-style-attribute', title: 'How to add a style attribute',
        desc: 'Builds a style attribute one piece at a time on a Springwood heading: the word style, the equals sign, the quotes, then the property, the colon, the value and the semicolon.',
        facts: [['Attribute', 'style'], ['Formula', 'style="property: value;"'], ['Punctuation', 'colon in the middle, semicolon at the end']],
        intro: 'Before any color works, the browser needs the shell. Let us build it.',
        outro: 'Shell first, then the property and value inside it. Every time.',
        recap: ['The style attribute goes <b>inside the opening tag</b>',
                'The formula is <code>style="property: value;"</code>',
                'A <b>colon</b> between property and value, a <b>semicolon</b> after the value',
                'Close the quotes, then close the tag'],
        tryit: 'Type an <code>&lt;h2&gt;</code> with a style attribute that makes it <code>green</code>. Then add a <code>&lt;p&gt;</code> with its own color.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The shell', insert: '\n  <h1 style', preview: false,
            caption: 'Inside the opening tag, type the word <code>style</code> first. It is an attribute, like a setting on the tag.',
            points: [{ at: '<h1', sub: 'style', label: '1. The attribute', t: 300, d: 2400 }] },
          { concept: 'Quotes', insert: '=""', preview: false,
            caption: 'An equals sign, then a pair of quotes. Everything between the quotes is the style.',
            points: [{ at: 'style=', sub: '""', label: '2. Quotes hold the style', t: 300, d: 2400 }] },
          { concept: 'The formula', insert: 'color: red;', after: 'style="', preview: false,
            caption: 'Now the property, a colon, the value, and a semicolon.',
            points: [
              { at: 'style="', sub: 'color', label: 'Property', t: 300, d: 2000 },
              { at: 'style="', sub: 'red', label: 'Value', t: 2500, d: 2000 }
            ],
            pop: { kind: 'rule', side: 'right', title: 'The formula', text: '<code>style="property: value;"</code><br>Colon in the middle. Semicolon at the end.', delay: 4800 } },
          { concept: 'Close it', insert: '>Springwood</h1>', after: 'red;"', preview: true,
            caption: 'Close the quotes, close the tag. The heading turns red, and the tags never show on the page.' },
          { concept: 'A second heading', insert: '\n  <h2 style="color: gold;">The Counselors</h2>', preview: true,
            caption: 'Same formula, new tag. Every heading can have its own style.',
            points: [{ at: '<h2', sub: 'gold', label: 'The value', t: 300, d: 2200 }] },
          { concept: 'Read it back', insert: '\n  <p style="color: white;">Jason is watching.</p>', preview: true,
            caption: 'Read the style out loud: color, colon, white, semicolon. Then check the page.',
            pop: { kind: 'tip', side: 'right', title: 'Read it out loud', text: 'Property, colon, value, semicolon. If one piece is missing, the style fails.', delay: 4800 } }
        ] },

      { slug: '2-how-to-color-text-and-backgrounds', title: 'How to color text and backgrounds',
        desc: 'Colors a paragraph with the color property, then adds background-color inside the same style attribute. color paints the letters, background-color fills the space behind them.',
        facts: [['Properties', 'color and background-color'], ['Chaining', 'two properties, one style attribute'], ['Separator', 'a semicolon after each one']],
        intro: 'Color changes the letters. Something else changes what is behind them.',
        outro: 'Two properties, one pair of quotes, a semicolon after each.',
        recap: ['<code>color</code> changes the <b>letters</b>',
                '<code>background-color</code> changes the <b>space behind</b> them',
                'Put both in <b>one</b> style attribute, separated by a semicolon',
                'Every tag gets its own style'],
        tryit: 'Make a paragraph with white letters on a dark green background. Then make a second paragraph with a color name you pick.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Color the letters', insert: '\n  <p style="color: green;">Welcome to Springwood.</p>', preview: true,
            caption: 'Same shell, new property. The paragraph letters are green.',
            points: [
              { at: '<p style', sub: 'color', label: 'color = the letters', t: 300, d: 2400 },
              { target: 'view', sel: 'p', label: 'The green paragraph', t: 3000, d: 2400 }
            ],
            pop: { kind: 'tip', side: 'right', title: 'Each tag needs its own style', text: 'The heading above did <b>not</b> change. Every element gets its own style.', delay: 6000 } },
          { concept: 'Background color', after: 'color: green;', insert: ' background-color: black;', preview: true,
            caption: 'Add a second property inside the <b>same</b> quotes. Do not start a second style.',
            pop: { kind: 'why', side: 'right', title: 'Two jobs', text: '<code>color</code> = the letters.<br><code>background-color</code> = behind the letters.', delay: 4200 } },
          { concept: 'Chaining', insert: '\n  <p style="color: white; background-color: darkred;">Sweet dreams.</p>', preview: true,
            caption: 'Chaining works on any element. Each property ends with a semicolon.' },
          { concept: 'Dark on light', insert: '\n  <p style="color: black; background-color: gold;">Do not turn around.</p>', preview: true,
            caption: 'Flip it: dark letters on a light background. Both properties, one style.' },
          { concept: 'Three in a row', insert: '\n  <p style="color: white; background-color: tomato;">The door is open.</p>', preview: true,
            caption: 'Every paragraph gets its own style, so each one can look different.',
            pop: { kind: 'tip', side: 'right', title: 'Each element is separate', text: 'Changing one paragraph does not change the others.', delay: 4200 } }
        ] },

      { slug: '3-how-to-color-the-whole-page', title: 'How to color the whole page',
        desc: 'Puts background-color on the body tag to turn the whole page black. Color on the body would only change the text, so the page background needs its own property.',
        facts: [['Tag', '<body>'], ['Property', 'background-color'], ['Result', 'the whole page changes']],
        intro: 'Want the whole page one color? Style the body tag.',
        outro: 'background-color on the body fills the page. color only changes the text.',
        recap: ['Everything you can see lives inside <code>&lt;body&gt;</code>',
                'Style the <b>body</b> to change the whole page',
                '<code>background-color</code> is the page color, <code>color</code> is the text',
                'Style the body first, then the paragraphs on top'],
        tryit: 'Make the whole page dark red with <code>background-color</code> on the body. Then put a white heading on it.',
        base: P + '\n  <h1>Springwood</h1>\n  <p>Nobody sleeps here.</p>', timing: SLOW,
        steps: [
          { concept: 'Body style', after: '<body', insert: ' style="background-color: black;"', preview: true,
            caption: 'The style goes on the <code>&lt;body&gt;</code> tag. Its background is the background of the whole page.',
            pop: { kind: 'tip', side: 'right', title: 'Where the style goes decides what changes', text: 'On <code>body</code> the whole page changes. On a <code>p</code> only that paragraph changes.', delay: 5000 } },
          { concept: 'Wrong property', insert: '', preview: false, hold: 200,
            caption: 'And the letters? Those still use <code>color</code>, not background-color.',
            pop: { kind: 'warn', side: 'right', title: 'Wrong property', text: 'A <code>body</code> with <code>color: blue;</code> does <b>not</b> make the page blue. For the page, use <code>background-color</code>.', delay: 1000 } },
          { concept: 'Text on the page', insert: '', preview: true, hold: 1600,
            caption: 'The <code>color</code> property is for the letters. The page background is a separate property.' },
          { concept: 'Page and text', insert: '\n  <p style="color: gold;">Nobody sleeps here.</p>', preview: true,
            caption: 'Body sets the page, the paragraph sets its own letters. They work together.' }
        ] },

      { slug: '4-how-to-break-a-style-and-fix-it', title: 'How to break a style and fix it',
        desc: 'Writes a style with the semicolon missing, watches the browser ignore the whole style, then puts the semicolon back and fixes the quote and property mistakes in the same way.',
        facts: [['Bug', 'a missing semicolon or quote'], ['Result', 'the browser ignores the style'], ['Fix', 'check every colon, semicolon and quote']],
        intro: 'The heading is half written. Finish it, but skip one semicolon.',
        outro: 'Debugging styles is mostly checking for a missing colon, semicolon or quote.',
        recap: ['No semicolon between properties: the browser ignores the <b>whole</b> style',
                'Every value ends with a <b>semicolon</b>',
                'Check the <b>quotes</b> too: one open quote breaks the rest of the page',
                'Look at the page after each fix'],
        tryit: 'Write a heading with two properties, leave out one semicolon, and watch what happens. Then fix it.',
        base: P + '\n  <h1 style="color: red', timing: { scale: 0.7, pause: 600, hold: 1200, intro: 1000, lead: 500, tail: 4000, typos: 1 },
        steps: [
          { concept: 'Missing semicolon', insert: ' font-size: 40px;">Elm St</h1>', preview: true,
            caption: 'Red and 40px should both work. Look at the page.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing happened', text: 'No semicolon after <code>red</code>, so the browser cannot tell where one property ends. It <b>ignores the whole style</b>.', delay: 4500 } },
          { concept: 'Put it back', erase: ' font-size: 40px;">Elm St</h1>'.length, insert: '; font-size: 40px;">Elm St</h1>', preview: true,
            caption: 'Put the semicolon back. Both properties work again.' },
          { concept: 'Missing quote', erase: '; font-size: 40px;">Elm St</h1>'.length, insert: '; font-size: 40px>Elm St</h1>', preview: true,
            caption: 'Now leave off a closing quote. The style breaks again.',
            pop: { kind: 'warn', side: 'right', title: 'Quotes must pair up', text: 'Every opening quote needs a closing quote before the tag closes.', delay: 3200 } },
          { concept: 'Fix the quote', erase: '; font-size: 40px>Elm St</h1>'.length, insert: '; font-size: 40px">Elm St</h1>', preview: true,
            caption: 'Add the quote back. Fixed.' }
        ] },

      { slug: '5-how-to-pick-a-readable-color', title: 'How to pick a readable color',
        desc: 'Puts black text on a black page and watches it disappear, then switches the text to white so it stands out.',
        facts: [['Property', 'color'], ['Rule', 'text and background must stand apart'], ['Fix', 'light text on a dark page']],
        intro: 'The page is black. What happens to black text?',
        outro: 'Always pick colors that stand apart.',
        recap: ['Black text on a black page is <b>invisible</b>',
                'Pick a text color that stands <b>apart</b> from the background',
                'Light text works well on a dark page',
                'Test the page, then change the color if people cannot read it'],
        tryit: 'Make a dark page with a light paragraph that people can read. Then try a bad combination and see why it fails.',
        base: V.page('Springwood', { bodyStyle: 'background-color: black;' }) + '\n  <h1 style="color: red;">Springwood</h1>', timing: SLOW,
        steps: [
          { concept: 'Black on black', insert: '\n  <p style="color: black;">Wake up.</p>', preview: true,
            caption: 'A paragraph in black, on a black page.',
            pop: { kind: 'warn', side: 'right', title: 'Where did it go?', text: 'Black on black is invisible. Make sure people can read it.', delay: 4000 } },
          { concept: 'Switch to white', erase: 'black;">Wake up.</p>'.length, insert: 'white;">Wake up.</p>', preview: true,
            caption: 'Swap the value to <code>white</code>. Now it stands out.' },
          { concept: 'Silver too', insert: '\n  <p style="color: silver;">The lights go out.</p>', preview: true,
            caption: 'Silver is light enough to read on black. Test the color before you publish the page.' }
        ] },

      { slug: '6-every-named-color', title: 'Every named color',
        desc: 'Writes one paragraph in a few named colors and looks at how each one shows on a dark page. Color names are one lowercase word, and the browser knows over a hundred of them.',
        facts: [['Names', 'red, green, gold, tomato, teal, darkred'], ['Spelling', 'one word, all lowercase'], ['Check', 'a color name is only right if the browser knows it']],
        intro: 'The browser knows more than a hundred color names. Here are a few.',
        outro: 'Color names are lowercase, one word. Check the spelling first.',
        recap: ['Color names are <b>one word</b>, all <b>lowercase</b>',
                'The browser knows over a hundred names, like <code>tomato</code> and <code>teal</code>',
                'A misspelled name is ignored, so check the spelling',
                'Try a few names on the same page to compare them'],
        tryit: 'Pick three color names you like. Write one paragraph for each, all on the same page.',
        base: V.page('Springwood', { bodyStyle: 'background-color: black;' }) + '\n  <h1>Springwood</h1>', timing: SLOW,
        steps: [
          { concept: 'A named color', insert: '\n  <p style="color: tomato;">The lights flicker.</p>', preview: true,
            caption: '<code>tomato</code> is a color name. The browser knows it and paints the letters.',
            points: [{ at: 'style="', sub: 'tomato', label: 'A color name', t: 300, d: 2400 }] },
          { concept: 'Another name', insert: '\n  <p style="color: gold;">Sweet dreams.</p>', preview: true,
            caption: 'Another name, another color. <code>gold</code> is one word too.' },
          { concept: 'Spelling counts', insert: '\n  <p style="color: teal;">Do not wake up.</p>', preview: true,
            caption: '<code>teal</code> is correct. Watch the spelling of every name.',
            pop: { kind: 'tip', side: 'right', title: 'Misspelled names are ignored', text: 'Type <code>tomatoe</code> and the browser skips it. Check every name.', delay: 4800 } },
          { concept: 'More names', insert: '\n  <p style="color: lightgray;">Something is behind you.</p>', preview: true,
            caption: 'Some names are two words run together, like <code>lightgray</code>. Each one is still lowercase.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '7-style-goes-inside-the-opening-tag', title: 'The style goes inside the opening tag',
        desc: 'Puts a style attribute inside an opening tag and shows where the closing tag goes.',
        facts: [['Where', 'inside the opening tag'], ['Attribute', 'style'], ['Closing tag', 'stays as it is']],
        intro: 'Where does the style go? Inside the opening tag.', outro: 'Inside the opening tag, before the closing angle bracket.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Inside the tag', insert: '\n  <h1 style="color: red;">Springwood</h1>', preview: true,
            caption: 'The style sits <b>inside</b> the opening tag, before its closing angle bracket.',
            pop: { kind: 'rule', side: 'right', title: 'Inside the opening tag', text: 'Attributes go inside the opening tag. The closing tag is only <code>&lt;/h1&gt;</code>.', delay: 4000 } }
        ] },

      { slug: '8-the-formula-and-its-punctuation', title: 'The formula and its punctuation',
        desc: 'Writes the style formula with a colon in the middle and a semicolon at the end, then leaves each piece out once to show what breaks.',
        facts: [['Formula', 'property: value;'], ['Colon', 'between property and value'], ['Semicolon', 'after the value']],
        intro: 'Three punctuation marks. Each one matters.', outro: 'Colon in the middle, semicolon at the end.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'The formula', insert: '\n  <h1 style="color: red;">Springwood</h1>', preview: true,
            caption: 'The formula is <code>property: value;</code>. Colon between, semicolon at the end.',
            points: [
              { at: 'style="', sub: 'color', label: 'Property', t: 300, d: 2000 },
              { at: 'style="', sub: 'red', label: 'Value', t: 2400, d: 2000 }
            ] }
        ] },

      { slug: '9-color-changes-the-letters', title: 'Color changes the letters',
        desc: 'Sets the color property on a paragraph so the letters turn green. The page background stays the same.',
        facts: [['Property', 'color'], ['Changes', 'the letters only'], ['Value', 'a color name']],
        intro: 'The color property paints the letters.', outro: 'color changes the letters. Nothing else.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Letters', insert: '\n  <p style="color: green;">Welcome to Springwood.</p>', preview: true,
            caption: '<code>color</code> makes the letters green. The background is not touched.' }
        ] },

      { slug: '10-background-color-fills-behind-the-letters', title: 'background-color fills behind the letters',
        desc: 'Adds background-color to a paragraph that already has a color, so the space behind the letters turns dark red.',
        facts: [['Property', 'background-color'], ['Changes', 'the space behind the letters'], ['Pair', 'often used with color']],
        intro: 'Something else can change what is behind the letters.', outro: 'background-color is the space behind the letters.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Behind', insert: '\n  <p style="color: white; background-color: darkred;">Sweet dreams.</p>', preview: true,
            caption: '<code>background-color</code> fills the space behind the letters, so they stand out.' }
        ] },

      { slug: '11-two-properties-one-semicolon-between', title: 'One style attribute, many properties',
        desc: 'Puts color, background-color, border and text-align on one paragraph, all inside one pair of quotes. A tag gets one style attribute. Every property goes inside it, with a semicolon after each one.',
        facts: [['Attribute', 'one style="" per tag'], ['Properties', 'color, background-color, border, text-align'], ['Separator', 'a semicolon after each one']],
        intro: 'You can change a lot about one tag. Every change goes in one style attribute.',
        outro: 'One style attribute, one pair of quotes, a semicolon after every property.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 11,
        steps: [
          { concept: 'Two properties', insert: '\n  <p style="color: white; background-color: black;">Lights out.</p>', preview: true,
            caption: 'Two properties, one style attribute. Both sit inside the same pair of quotes.',
            points: [
              { at: 'style="', sub: 'color', label: 'Property 1', t: 300, d: 2000 },
              { at: 'style="', sub: 'background-color', label: 'Property 2', t: 2500, d: 2200 }
            ] },
          { concept: 'Add a border', after: 'background-color: black;', insert: ' border: 2px solid red;', preview: true,
            caption: 'Add a third property. Do not open a second style. Just add a semicolon and keep typing inside the quotes.',
            pop: { kind: 'rule', side: 'right', title: 'One style, many properties', text: 'One <code>style=""</code> per tag. Put every property inside it, with a semicolon after each one.', delay: 4200 } },
          { concept: 'Add text-align', after: 'border: 2px solid red;', insert: ' text-align: center;', preview: true,
            caption: 'A fourth property, still inside the same quotes. <code>text-align</code> centers the words.',
            points: [{ at: 'style="', sub: 'text-align', label: 'Property 4', t: 300, d: 2200 }] },
          { concept: 'The whole tag', insert: '', preview: true, hold: 2600,
            caption: 'Four properties, one style attribute. This paragraph now has all four changes.',
            pop: { kind: 'warn', side: 'right', title: 'Do not add a second style=""', text: 'A tag can have only one style attribute. Put every property inside it instead.', delay: 3600 } }
        ] },

      { slug: '12-color-names-are-one-lowercase-word', title: 'Color names are one lowercase word',
        desc: 'Writes a color name in lowercase, then in a misspelled form, to show that the browser only knows the correct spelling.',
        facts: [['Format', 'one word, all lowercase'], ['Example', 'tomato'], ['Mistake', 'a misspelled name is ignored']],
        intro: 'Color names have one rule. Spelling counts.', outro: 'One word, all lowercase.',
        base: P + '\n  <h1>Springwood</h1>', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Correct', insert: '\n  <p style="color: tomato;">The lights flicker.</p>', preview: true,
            caption: '<code>tomato</code> is one word, all lowercase. The browser knows it.' },
          { concept: 'Misspelled', insert: '\n  <p style="color: tomatoe;">Do not wake up.</p>', preview: true,
            caption: '<code>tomatoe</code> is not a color, so the browser ignores it.',
            pop: { kind: 'warn', side: 'right', title: 'Ignored', text: 'A misspelled color name does nothing. The text keeps its normal color.', delay: 3000 } }
        ] },

      { slug: '13-break-it-the-missing-quote', title: 'Break it: the missing quote',
        desc: 'Leaves off the closing quote of a style attribute and watches the rest of the page break, then adds the quote back.',
        facts: [['Bug', 'missing closing quote'], ['Result', 'the rest of the tag breaks'], ['Fix', 'pair every opening quote']],
        intro: 'Quotes must come in pairs. Leave one off.', outro: 'Every opening quote needs a closing quote.',
        base: P + '\n  <h1 style="color: red;', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'No closing quote', insert: '>Springwood</h1>', preview: true,
            caption: 'The closing quote is missing, so the browser reads the rest of the tag as style.',
            pop: { kind: 'warn', side: 'right', title: 'Quotes pair up', text: 'Every opening quote needs a closing quote before the tag closes.', delay: 3600 } },
          { concept: 'Fixed', erase: '>Springwood</h1>'.length, insert: '">Springwood</h1>', preview: true,
            caption: 'Add the closing quote back. The heading is red again.' }
        ] }
    ]
  });
})();
