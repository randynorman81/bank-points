/* Lesson 3.3 rebuild: Text Size, Alignment and Case. Same structure as 3.1 and 3.2: long walkthroughs (about 1 to 2 minutes), plus short focused videos for each idea.
   Theme: horror movies (Friday the 13th, Halloween, Nightmare on Elm Street, IT). Original text and shapes only. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  var H1 = '\n  <h1 style="color: navy;">Springwood</h1>';
  V.set('n33', {
    id: 'html-text', out: 'ist/downloads/videos/html-text', lesson: 'HTML · LESSON 3.3',
    label: '3.3 Text Size, Alignment and Case', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/text-size-align-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-change-text-size', title: 'How to change text size',
        desc: 'Adds font-size to a heading inside its existing style, then tries bigger and smaller pixel sizes on paragraphs. Pixels are written as a number and px together.',
        facts: [['Property', 'font-size'], ['Unit', 'px, number and px with no space'], ['Example', '28px']],
        intro: 'Text size is one more property. It goes in the same style attribute.',
        outro: 'Number and px together, inside the same quotes.',
        recap: ['<code>font-size</code> changes how big the letters are',
                'Size is measured in <b>pixels</b>: write <code>28px</code>, with no space',
                'The biggest text should be the most important text',
                'Every new property goes inside the <b>same</b> quotes'],
        tryit: 'Make a heading 60px tall and a paragraph 18px. Put the paragraph in a style with one more property.',
        base: P + H1, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'font-size', after: 'color: navy;', insert: ' font-size: 48px;', preview: true,
            caption: 'Add <code>font-size</code> inside the same quotes, after the color. Size is measured in pixels.',
            points: [
              { at: 'style="', sub: 'font-size', label: 'Property', t: 300, d: 2000 },
              { at: 'style="', sub: '48px', label: 'Value in px', t: 2500, d: 2200 }
            ],
            pop: { kind: 'rule', side: 'right', title: 'Number and px together', text: 'Write <code>48px</code>. Not <code>48</code>, and not <code>48 px</code> with a space.', delay: 5200 } },
          { concept: 'Small text', insert: '\n  <p style="font-size: 20px;">Small text, 20px.</p>', preview: true,
            caption: 'A paragraph at 20px. Regular text is usually 16px.' },
          { concept: 'Huge text', insert: '\n  <p style="font-size: 80px;">Huge.</p>', preview: true,
            caption: 'Bigger number, bigger letters.',
            pop: { kind: 'tip', side: 'right', title: 'Visual hierarchy', text: 'The biggest, most important text should be the biggest size. That is a visual hierarchy.', delay: 4000 } },
          { concept: 'Three sizes', insert: '\n  <p style="font-size: 14px;">Small</p>\n  <p style="font-size: 28px;">Medium</p>\n  <p style="font-size: 56px;">Big</p>', preview: true, hold: 2400,
            caption: 'Three sizes on three paragraphs. Each one has its own style.' }
        ] },

      { slug: '2-how-to-move-text-across-the-page', title: 'How to move text across the page',
        desc: 'Adds text-align to a heading so the words move to the center, then to the right. Left is the default, so a paragraph with no alignment starts on the left.',
        facts: [['Property', 'text-align'], ['Values', 'left, center, right'], ['Default', 'left']],
        intro: 'Want the words somewhere else on the page? Use text-align.',
        outro: 'text-align moves the words. The words themselves stay the same.',
        recap: ['<code>text-align</code> sets where the words sit across the page',
                'The values are <code>left</code>, <code>center</code> and <code>right</code>',
                '<b>left</b> is the default, so you only need it to change something',
                'Only the position changes, the words stay the same'],
        tryit: 'Make a paragraph centered and a paragraph right-aligned. Add a font-size to the centered one, in the same style.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Center it', insert: H1.replace('color: navy;', 'color: navy; text-align: center;'), preview: true,
            caption: '<code>text-align</code> sets where the words sit. <code>center</code> puts them in the middle.',
            points: [{ at: 'style="', sub: 'text-align', label: 'Property', t: 300, d: 2200 }] },
          { concept: 'Right side', insert: '\n  <p style="text-align: right;">Signed, the reporter</p>', preview: true,
            caption: '<code>right</code> pushes the words to the right edge.' },
          { concept: 'Left is the default', insert: '\n  <p>Left is where text starts.</p>', preview: true,
            caption: 'Nothing added, so the text sits on the left. Left is the default.',
            pop: { kind: 'tip', side: 'right', title: 'Only the words move', text: 'The words stayed the same. Only where they sit changed.', delay: 4200 } },
          { concept: 'Left on purpose', insert: '\n  <p style="text-align: left;">Left on purpose.</p>', preview: true, hold: 2200,
            caption: 'You can name <code>left</code> too. It gives the same result as the default.' }
        ] },

      { slug: '3-how-to-change-letter-case', title: 'How to change letter case',
        desc: 'Uses text-transform to show a sentence in capitals, in small letters, and with every word capitalized. The words in the code stay exactly as they were typed.',
        facts: [['Property', 'text-transform'], ['Values', 'uppercase, lowercase, capitalize'], ['Rule', 'the code keeps the words you typed']],
        intro: 'Letter case is a style too. Change how the letters look without retyping them.',
        outro: 'text-transform changes the look. The words in your code stay the same.',
        recap: ['<code>text-transform</code> changes the letter case',
                '<code>uppercase</code> makes every letter a capital',
                '<code>lowercase</code> makes every letter small',
                '<code>capitalize</code> makes the first letter of each word a capital'],
        tryit: 'Write a sentence in small letters, then make it uppercase with text-transform. Then try capitalize.',
        base: P + H1, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Uppercase', insert: '\n  <p style="text-transform: uppercase;">Who is the killer?</p>', preview: true,
            caption: '<code>text-transform</code> changes the letter case. The page shows capitals.',
            pop: { kind: 'rule', side: 'right', title: 'Only the look changes', text: 'Your code still has the words you typed. The browser just shows them in capitals.', delay: 5200 } },
          { concept: 'Lowercase', insert: '\n  <p style="text-transform: lowercase;">NOBODY IS SAFE.</p>', preview: true,
            caption: '<code>lowercase</code> turns every letter small, even the ones you typed as capitals.' },
          { concept: 'Capitalize', insert: '\n  <p style="text-transform: capitalize;">camp crystal lake</p>', preview: true,
            caption: '<code>capitalize</code> makes the first letter of every word a capital.' },
          { concept: 'Why not retype?', insert: '', preview: true, hold: 2400,
            caption: 'Want every heading to look normal? Change one word in the style instead of retyping everything.',
            pop: { kind: 'tip', side: 'right', title: 'One word to change', text: 'Switch <code>uppercase</code> to <code>none</code> and the look goes back to normal. The words never change.', delay: 3800 } }
        ] },

      { slug: '4-size-alignment-and-case-in-one-style', title: 'Size, alignment and case in one style',
        desc: 'Builds one heading with font-size, text-align and text-transform, all inside one pair of quotes. Then gives a paragraph its own style, which does not change the heading.',
        facts: [['Attribute', 'one style="" per tag'], ['Properties', 'font-size, text-align, text-transform, color'], ['Separator', 'a semicolon after each one']],
        intro: 'Three text jobs, one style attribute. Let us stack them.',
        outro: 'One style, one pair of quotes, a semicolon after every property.',
        recap: ['Size, alignment and case all go in <b>one</b> style attribute',
                'Every property needs a <b>semicolon</b> after its value',
                'Each tag has its <b>own</b> style',
                'Check the page after each property you add'],
        tryit: 'Make an h2 that is 40px, centered and uppercase. Add a paragraph that is right-aligned with its own font-size.',
        base: P, timing: SLOW, codeSize: 11,
        steps: [
          { concept: 'Size first', insert: '\n  <h2 style="font-size: 40px;">Camp Crystal Lake</h2>', preview: true,
            caption: 'Start with the size. The property, the colon, the value and the semicolon.' },
          { concept: 'Add alignment', after: 'font-size: 40px;', insert: ' text-align: center;', preview: true,
            caption: 'Alignment next, still inside the same quotes.' },
          { concept: 'Add case', after: 'text-align: center;', insert: ' text-transform: uppercase;', preview: true,
            caption: 'Three properties, one style attribute, one pair of quotes.',
            points: [{ at: 'style="', sub: 'text-transform', label: 'Property 3', t: 300, d: 2200 }] },
          { concept: 'Add color', after: 'text-transform: uppercase;', insert: ' color: darkred;', preview: true,
            caption: 'A fourth property. Each one gets its own semicolon.',
            pop: { kind: 'rule', side: 'right', title: 'One style, many properties', text: 'Every property sits inside one pair of quotes, with a semicolon after each one.', delay: 4400 } },
          { concept: 'Its own style', insert: '\n  <p style="text-align: right; font-size: 18px;">Signed, the reporter</p>', preview: true, hold: 2200,
            caption: 'The paragraph has its own style. Styling the heading did not change it.' }
        ] },

      { slug: '5-break-it-no-semicolon', title: 'Break it: no semicolon between properties',
        desc: 'Writes font-size and text-align with no semicolon after the size, watches the browser ignore the whole style, then puts the semicolon back.',
        facts: [['Bug', 'no semicolon after a value'], ['Result', 'the whole style is ignored'], ['Fix', 'a semicolon after every value']],
        intro: 'The heading is half written. Finish it, but skip one semicolon.',
        outro: 'Missing semicolons are the most common style mistake. Check every one.',
        recap: ['No semicolon after a value: the browser ignores <b>every</b> property in that style',
                'Put a semicolon after <b>every</b> value',
                'Look at the page after each change',
                'The Web Editor problems list shows the line with the mistake'],
        tryit: 'Write a heading with two properties. Take out one semicolon and watch the page. Then put it back.',
        base: P + '\n  <h2 style="font-size: 40px', timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Forget the semicolon', insert: ' text-align: center;">Camp Crystal Lake</h2>', preview: true,
            caption: 'No semicolon after <code>40px</code>. Look at the page. Nothing is centered.',
            pop: { kind: 'warn', side: 'right', title: 'Ignored', text: 'Without a semicolon the browser cannot tell where one property ends, so it ignores the whole style.', delay: 4800 } },
          { concept: 'Put it back', after: 'font-size: 40px', insert: ';', preview: true,
            caption: 'Add the semicolon back. Centered again, and the size works too.' }
        ] },

      { slug: '6-break-it-misspelled-property', title: 'Break it: a misspelled property',
        desc: 'Spells colour the British way, which the browser does not know, so the style is ignored. Then spells it color and the heading turns red.',
        facts: [['Bug', 'a property name spelled wrong'], ['Result', 'the browser ignores it'], ['Fix', 'spell the property exactly right']],
        intro: 'Property names must be spelled exactly right. Here is what happens when they are not.',
        outro: 'Check the spelling of every property name.',
        recap: ['A property name must be spelled <b>exactly</b> right',
                'The browser ignores a property it does not know',
                'The Web Editor problems list catches most misspellings',
                'Check the page after every new property'],
        tryit: 'Write a paragraph with a misspelled property, then fix it so the text changes the way you wanted.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Misspelled', insert: '\n  <h2 style="colour: red;">Camp Crystal Lake</h2>', preview: true, hold: 2000,
            caption: '<code>colour</code> is not a property the browser knows. The heading stays black.',
            pop: { kind: 'warn', side: 'right', title: 'Check the spelling', text: 'Property names must match exactly. Use <code>color</code>.', delay: 3600 } },
          { concept: 'Spelled right', insert: '\n  <h2 style="color: red;">Camp Crystal Lake</h2>', preview: true,
            caption: '<code>color</code> is spelled correctly. The heading turns red.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '7-pixels-number-and-px-together', title: 'Pixels: number and px together',
        desc: 'Writes a font-size with the number and px together, then leaves off px to show the size is ignored.',
        facts: [['Right', '28px'], ['Wrong', '28, or 28 px with a space'], ['Rule', 'number and px together']],
        intro: 'Font sizes need their unit.', outro: 'Write the number and px together, with no space.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Right', insert: '\n  <p style="font-size: 28px;">28px works.</p>', preview: true,
            caption: 'Write the number and <code>px</code> together, with no space.' },
          { concept: 'No unit', insert: '\n  <p style="font-size: 28;">No unit.</p>', preview: true,
            caption: 'Leave off <code>px</code> and the browser ignores the size.',
            pop: { kind: 'warn', side: 'right', title: 'No unit, no size', text: 'Use <code>28px</code>. Not <code>28</code>, and not <code>28 px</code>.', delay: 2800 } }
        ] },

      { slug: '8-left-is-the-default', title: 'Left is the default',
        desc: 'Shows a paragraph with no alignment, which sits on the left, next to a right-aligned paragraph.',
        facts: [['Default', 'left'], ['Other values', 'center, right'], ['Rule', 'add text-align only to change it']],
        intro: 'Where does text start on a page? On the left.', outro: 'You only need text-align when you want something else.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'The default', insert: '\n  <p>Left is the starting point.</p>', preview: true, hold: 1600,
            caption: 'Nothing added, so the text starts on the left.' },
          { concept: 'Change it', insert: '\n  <p style="text-align: right;">Right side</p>', preview: true,
            caption: 'Add <code>text-align: right;</code> and the words move to the right edge.' }
        ] },

      { slug: '9-uppercase-changes-the-look', title: 'Uppercase changes the look, not the words',
        desc: 'Writes a sentence in lowercase letters, then shows it in capitals with text-transform. The code still holds the small letters.',
        facts: [['Property', 'text-transform'], ['Value', 'uppercase'], ['Rule', 'the code keeps the words']],
        intro: 'Capitals without retyping.', outro: 'The look changes. The words in the code do not.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'In the code', insert: '\n  <p style="text-transform: uppercase;">who is the killer?</p>', preview: true,
            caption: 'The code has small letters. The page shows capitals.',
            pop: { kind: 'tip', side: 'right', title: 'Only the look changes', text: 'The browser displays the capitals. Your code is unchanged.', delay: 3600 } },
          { concept: 'Lowercase too', insert: '\n  <p style="text-transform: lowercase;">NOBODY IS SAFE.</p>', preview: true,
            caption: 'lowercase works the same way in the other direction.' }
        ] },

      { slug: '10-capitalize-every-word', title: 'Capitalize every word',
        desc: 'Uses capitalize to put a capital on the first letter of each word, then uses none to turn the change off.',
        facts: [['Property', 'text-transform'], ['Value', 'capitalize'], ['Off switch', 'none']],
        intro: 'capitalize makes the first letter of each word a capital.', outro: 'capitalize for titles. none to turn it off.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Capitalize', insert: '\n  <p style="text-transform: capitalize;">camp crystal lake</p>', preview: true,
            caption: 'Every word now starts with a capital.' },
          { concept: 'Turn it off', insert: '\n  <p style="text-transform: none;">camp crystal lake</p>', preview: true,
            caption: '<code>none</code> turns the change off. The text goes back to normal.' }
        ] },

      { slug: '11-visual-hierarchy', title: 'Visual hierarchy: biggest text first',
        desc: 'Sets three sizes in order, a big title, a smaller heading and regular text, so the most important words stand out first.',
        facts: [['Idea', 'visual hierarchy'], ['Order', 'biggest is the most important'], ['Regular text', 'about 16px']],
        intro: 'Which words should stand out? Give them the biggest size.', outro: 'Biggest for the title, smaller for each level below it.',
        base: P, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Title', insert: '\n  <h1 style="font-size: 48px;">Camp Crystal Lake</h1>', preview: true,
            caption: 'The title gets the biggest size.' },
          { concept: 'Heading', insert: '\n  <h2 style="font-size: 28px;">The Counselors</h2>', preview: true,
            caption: 'The next level is smaller.',
            pop: { kind: 'tip', side: 'right', title: 'Visual hierarchy', text: 'The most important text should be the biggest. That order is a visual hierarchy.', delay: 3800 } },
          { concept: 'Regular text', insert: '\n  <p style="font-size: 16px;">Regular text is usually 16px.</p>', preview: true, hold: 2000,
            caption: 'Regular text sits at the bottom of the order.' }
        ] },

      { slug: '12-type-it-in-capitals-or-transform', title: 'Why use text-transform',
        desc: 'Shows the same paragraph in capitals with text-transform, then switches it back to normal by changing one word in the style.',
        facts: [['Benefit', 'one word to change'], ['Property', 'text-transform'], ['Switch back', 'none']],
        intro: 'Why not just type in capitals?', outro: 'One word in the style beats retyping every word.',
        base: P + H1, timing: SLOW, codeSize: 14,
        steps: [
          { concept: 'Capitals', insert: '\n  <p style="text-transform: uppercase;">Read every word.</p>', preview: true,
            caption: 'The look is in capitals.' },
          { concept: 'One word', insert: '\n  <p style="text-transform: none;">Read every word.</p>', preview: true,
            caption: 'Change one word in the style to switch the look, instead of retyping every word.' }
        ] }
    ]
  });
})();
