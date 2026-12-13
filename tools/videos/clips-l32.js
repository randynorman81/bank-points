/* Lesson 3.2: The style attribute and colors. Theme: A Nightmare on Elm Street. */
(function () {
  var V = window.VID, P = V.page('Elm Street');
  var H1 = '\n  <h1 style="color: red;">Elm Street</h1>';
  V.set('l32', {
    id: 'html-style', out: 'ist/downloads/videos/html-style', lesson: 'HTML · LESSON 3.2',
    label: '3.2 The Style Attribute and Colors', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/style-attribute-notes.html',
    clips: [
      { title: 'Build the style shell',
        desc: 'Builds a style attribute one piece at a time on an Elm Street heading: the word style, the equals sign, the quotes, then the property and value.',
        facts: [['Attribute', 'style'], ['Formula', 'style="property: value;"'], ['Punctuation', 'colon in the middle, semicolon at the end']],
        intro: 'Before any color works, the browser needs the shell.', outro: 'Shell first, then the property and value inside it.',
        base: P,
        steps: [
          { insert: '\n  <h1 style', preview: false, caption: 'Inside the opening tag, type the word <code>style</code> first.' },
          { insert: '="', preview: false, caption: 'An equals sign, then open the quotes.' },
          { insert: 'color: red;', preview: false, caption: 'Now the property, a colon, the value, and a semicolon.',
            pop: { kind: 'rule', side: 'right', title: 'The formula', text: '<code>style="property: value;"</code><br>Colon in the middle. Semicolon at the end.' } },
          { insert: '">Elm Street</h1>', preview: true, caption: 'Close the quotes, close the tag. The heading turns red.' }
        ] },

      { title: 'Color the letters',
        desc: 'Colors a paragraph green with the color property. The heading above keeps its own color, because every element gets its own style.',
        facts: [['Property', 'color'], ['Value', 'a color name like green or tomato'], ['Rule', 'each element has its own style']],
        intro: 'The heading is red. Now give the paragraph a color.', outro: 'Color names are lowercase, one word.',
        base: P + H1,
        steps: [
          { insert: '\n  <p style="color: green;">Welcome to Springwood.</p>', preview: true,
            caption: 'Same shell, new value. This paragraph is green.',
            pop: { kind: 'tip', side: 'right', title: 'Each tag needs its own style', text: 'Styling the h1 did <b>not</b> change the paragraph. Use a color name like <code>tomato</code> or <code>teal</code>.' } },
          { insert: '\n  <p style="color: gold;">Sweet dreams.</p>', preview: true, caption: 'A third element, a third color. Gold is a color name too.' }
        ] },

      { title: 'Letters versus background',
        desc: 'Adds background-color to a heading inside the same style attribute. color changes the letters and background-color fills the space behind them.',
        facts: [['Properties', 'color and background-color'], ['Chaining', 'two properties, one style attribute'], ['Separator', 'a semicolon after each one']],
        intro: 'color changes the letters. Something else changes what is behind them.', outro: 'Two properties, one pair of quotes, a semicolon after each.',
        base: P + H1, codeSize: 15,
        steps: [
          { after: 'color: red;', insert: ' background-color: black;', preview: true,
            caption: 'Add a second property inside the <b>same</b> quotes. Do not start a second style.',
            pop: { kind: 'why', side: 'right', title: 'Two jobs', text: '<code>color</code> = the letters.<br><code>background-color</code> = behind the letters.' } },
          { insert: '\n  <p style="color: white; background-color: green;">Welcome to Springwood.</p>', preview: true,
            caption: 'Chaining works on any element. Each property ends with a semicolon.' }
        ] },

      { title: 'Color the whole page',
        desc: 'Puts background-color on the body tag to turn the whole page black. Color on the body would only change the text.',
        facts: [['Tag', '<body>'], ['Property', 'background-color'], ['Result', 'the whole page changes']],
        intro: 'Want the whole page one color? Style the body.', outro: 'background-color on the body fills the page.',
        base: P + H1,
        steps: [
          { after: '<body', insert: ' style="background-color: black;"', preview: true,
            caption: 'Everything you can see lives inside <code>&lt;body&gt;</code>, so its background is the page background.',
            pop: { kind: 'tip', side: 'right', title: 'Where the style goes decides what changes', text: 'On <code>body</code> the whole page changes. On a <code>p</code> only that paragraph changes.' } },
          { insert: '', preview: false, hold: 200, caption: 'And the letters? That is still <code>color</code>.',
            pop: { kind: 'warn', side: 'right', title: 'Wrong property', text: '<code>body style="color: blue;"</code> does <b>not</b> make the page blue. For the page, use <code>background-color</code>.' } }
        ] },

      { title: 'Break it: the missing semicolon',
        desc: 'Writes two properties without a semicolon between them and watches the style stop working. Then fixes it with the semicolon.',
        facts: [['Bug', 'no semicolon between properties'], ['Result', 'the browser ignores the whole style'], ['Fix', 'a semicolon after every value']],
        intro: 'The heading is half written. Finish it, but skip one semicolon.', outro: 'Debugging styles is mostly checking for a missing colon, semicolon or quote.',
        base: P + '\n  <h1 style="color: red', timing: { scale: 0.5 },
        steps: [
          { insert: ' font-size: 40px;">Elm St</h1>', preview: true,
            caption: 'Red and 40px should work. Look at the page.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing happened', text: 'No semicolon after <code>red</code>, so the browser cannot tell where one property ends. It <b>ignores the whole style</b>.' } },
          { erase: ' font-size: 40px;">Elm St</h1>'.length, insert: '; font-size: 40px;">Elm St</h1>', preview: true,
            caption: 'Put the semicolon back. Both properties work again.' }
        ] },

      { title: 'Colors people can read',
        desc: 'Adds black text to a black page and watches it disappear, then switches the text to white so it can be read.',
        facts: [['Property', 'color'], ['Rule', 'text and background must stand apart'], ['Fix', 'light text on a dark page']],
        intro: 'The page is black. What happens to black text?', outro: 'Always pick colors that stand apart.',
        base: V.page('Elm Street', { bodyStyle: 'background-color: black;' }) + H1,
        steps: [
          { insert: '\n  <p style="color: black;">Wake up.</p>', preview: true, caption: 'A paragraph in black, on a black page.',
            pop: { kind: 'warn', side: 'right', title: 'Where did it go?', text: 'Black on black is invisible. Make sure people can read it.' } },
          { erase: 'black;">Wake up.</p>'.length, insert: 'white;">Wake up.</p>', preview: true, caption: 'Swap the value to <code>white</code>. Now it stands out.' }
        ] }
    ]
  });
})();
