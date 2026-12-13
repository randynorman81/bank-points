/* Lesson 3.3: Text size, alignment and case. Theme: The Legend of Zelda. */
(function () {
  var V = window.VID, P = V.page('Hyrule');
  var BODYP = '\n  <h1>The Legend of Zelda</h1>\n  <p>Link sets out to save Hyrule.</p>';
  V.set('l33', {
    id: 'html-text', out: 'ist/downloads/videos/html-text', lesson: 'HTML · LESSON 3.3',
    label: '3.3 Text Size, Alignment and Case', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/text-size-align-notes.html',
    clips: [
      { title: 'Make text bigger',
        desc: 'Adds font-size to a Legend of Zelda heading and leaves the paragraph alone, so you can see the biggest text should carry the biggest idea.',
        facts: [['Property', 'font-size'], ['Value', '48px: a number and px, no space'], ['Regular text', '16px']],
        intro: 'Size is a style, like color. One property changes it.', outro: 'A number and px, always together.',
        base: P,
        steps: [
          { insert: '\n  <h1 style="', preview: false, caption: 'The same shell you used for color.' },
          { insert: 'font-size: 48px;', preview: false, caption: '<code>font-size</code> takes a number and <code>px</code>. Regular text is 16px.',
            pop: { kind: 'rule', side: 'right', title: 'Number and px stay together', text: '<code>48px</code>, never <code>48</code> or <code>48 px</code>.' } },
          { insert: '">The Legend of Zelda</h1>', preview: true, caption: 'Three times as big as regular text.' },
          { insert: '\n  <p>Link sets out to save Hyrule.</p>', preview: true, caption: 'No style, so it stays 16px. The big idea gets the big text.' }
        ] },

      { title: 'Move text across the page',
        desc: 'Adds text-align to the heading and then the paragraph. The words stay the same and only where they sit changes.',
        facts: [['Property', 'text-align'], ['Values', 'left center right'], ['Default', 'left']],
        intro: 'Same words. New place on the page.', outro: 'left, center, right: one property, three values.',
        base: P + BODYP,
        steps: [
          { after: '<h1', insert: ' style="text-align: center;"', preview: true, caption: 'The heading jumps to the middle.',
            pop: { kind: 'tip', side: 'right', title: 'left is the default', text: 'You only write <code>text-align</code> when you want something <b>other</b> than left.' } },
          { after: '<p', insert: ' style="text-align: right;"', preview: true, caption: 'Each element obeys only its own style. This one slides to the right.' }
        ] },

      { title: 'Change the case',
        desc: 'Uses text-transform to show capitals and small letters on the page while the code keeps the lowercase words that were typed.',
        facts: [['Property', 'text-transform'], ['Values', 'uppercase lowercase capitalize'], ['Code', 'never changes']],
        intro: 'Type lowercase. Show capitals.', outro: 'uppercase, lowercase, capitalize: three values, one property.',
        base: P + '\n  <h1>the legend of zelda</h1>\n  <p>the master sword sleeps in the forest.</p>', codeSize: 14,
        steps: [
          { after: '<h1', insert: ' style="text-transform: uppercase;"', preview: true, caption: 'The page shows capitals.',
            pop: { kind: 'why', side: 'right', title: 'Look at the code', text: 'The words in your code are still <b>lowercase</b>. Only the page changed, so you never retype anything.' } },
          { after: '<p', insert: ' style="text-transform: capitalize;"', preview: true, caption: '<code>capitalize</code> makes the first letter of every word a capital.' }
        ] },

      { title: 'Build a title screen',
        desc: 'Stacks three text properties on one heading on a black page: text-align, text-transform and font-size. One style attribute holds all three.',
        facts: [['Properties', 'text-align text-transform font-size'], ['Rule', 'a semicolon after each one'], ['Quotes', 'all three live inside the same quotes']],
        intro: 'Three properties, one heading. Build a game title screen.', outro: 'Chain as many properties as you need. Semicolon after each.',
        base: V.page('Hyrule', { bodyStyle: 'background-color: black; color: gold;' }) + '\n  <h1>zelda</h1>\n  <p style="color: white; text-align: center;">A Link to the Past</p>',
        timing: { scale: 0.5, typos: 0 }, codeSize: 13,
        steps: [
          { after: '<h1', insert: ' style="text-align: center;"', preview: true, caption: 'Centered. The gold comes from the body style above.' },
          { after: 'text-align: center;', insert: ' text-transform: uppercase; font-size: 48px;', preview: true,
            caption: 'Add case and size in the same quotes. Nothing else changes.',
            pop: { kind: 'tip', side: 'right', title: 'One style, many properties', text: 'Keep going <b>inside the same quotes</b>. Each property ends with a semicolon.' } }
        ] },

      { title: 'Break it: the missing quote',
        desc: 'Deletes the closing quote from a style attribute and shows the page break, then puts it back.',
        facts: [['Bug', 'closing quote missing'], ['Result', 'the browser cannot tell where the style ends'], ['Fix', 'put the quote back']],
        intro: 'Delete one tiny character and see what breaks.', outro: 'Missing quotes are one of the top three style mistakes.',
        base: P + '\n  <h1 style="text-align: center;">Hyrule</h1>\n  <p style="color: gold;">Link</p>',
        steps: [
          { after: 'center;"', erase: 1, insert: '', preview: true, caption: 'The closing quote after <code>center;</code> is gone.',
            pop: { kind: 'warn', side: 'right', title: 'The page breaks', text: 'Without the closing quote, the browser <b>cannot tell where the style ends</b>.' } },
          { after: 'center;', insert: '"', preview: true, caption: 'Type the quote back. Everything works again.' }
        ] }
    ]
  });
})();
