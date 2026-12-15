/* Lesson 3.9 rebuild: Links and Clickable Images. Same structure as 3.1 to 3.8: long walkthroughs plus short focused videos.
   Theme: horror movies (links to a Camp Crystal Lake rules page, a Haddonfield history page, a Derry map). Example addresses use wikipedia.org so the links are real. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n39', {
    id: 'html-links', out: 'ist/downloads/videos/html-links', lesson: 'HTML · LESSON 3.9',
    label: '3.9 Links', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/links-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-your-first-link', title: 'Your first link',
        desc: 'Builds a link one piece at a time: the anchor tag, the href address, the link text, and the closing tag. Forget the closing tag and the whole rest of the page becomes one link.',
        facts: [['Tag', 'a'], ['Address', 'href="https://..."'], ['Closing tag', '/a']],
        intro: 'The web is pages connected by links. Let us build one.',
        outro: 'Open the anchor, give the address, write the words, close it.',
        recap: ['The link is the <b>a</b> tag, the anchor',
                'The address goes in <code>href="..."</code>',
                'The words between the tags are what people click',
                'Always close it with <code>&lt;/a&gt;</code>'],
        tryit: 'Make a link to a real site you like. Say where it goes in the link text, not click here.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Open the anchor', insert: '\n  <a', preview: false,
            caption: 'Open the anchor tag with the letter a. Leave a space before the next part.' },
          { concept: 'The address', insert: ' href="https://www.wikipedia.org"', preview: false,
            caption: 'href holds the full web address, in quotes. Start it with https://.',
            points: [{ at: '<a', sub: 'href', label: 'Where it goes', t: 300, d: 2400 }] },
          { concept: 'The words', insert: '>Wikipedia', preview: false,
            caption: 'The link text is the part people click. Say what it is.' },
          { concept: 'Close it', insert: '</a>', preview: true,
            caption: 'Close it with /a. Forget this and the rest of the page becomes one giant link.',
            points: [
              { at: '<a', sub: '<a', label: 'Opening tag', t: 300, d: 2000 },
              { at: '>Wikipedia', sub: '</a>', label: 'Closing tag', t: 2600, d: 2200 }
            ],
            pop: { kind: 'warn', side: 'right', title: 'Close the link', text: 'Without the closing tag, everything after it becomes part of the link.', delay: 5200 } }
        ] },

      { slug: '2-same-tab-or-new-tab', title: 'Same tab or new tab?',
        desc: 'Compares a link to a page on your own site, which keeps the tab, with a link that leaves your site, which opens a new tab with target="_blank".',
        facts: [['Your own pages', 'keep the same tab'], ['Other sites', 'target="_blank"'], ['Opens', 'a new tab']],
        intro: 'Should a link open in the same tab or a new one?',
        outro: 'Your own pages stay in the tab. Other sites get target="_blank".',
        recap: ['A link to your own page keeps the <b>same</b> tab',
                'A link to another site can open in a <b>new</b> tab',
                'Add <code>target="_blank"</code> inside the opening tag',
                'Keep the alt and link text clear'],
        tryit: 'Make one link that stays in the tab and one that opens a new tab. Click each in the preview.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Same tab', insert: '\n  <a href="https://www.wikipedia.org">Same tab</a>', preview: true,
            caption: 'No target: the link opens in the same tab.' },
          { concept: 'New tab', insert: '\n  <a href="https://www.wikipedia.org" target="_blank">New tab</a>', preview: true,
            caption: 'target="_blank" tells the browser to open a new tab.',
            points: [{ at: '<a href', sub: 'target', label: 'New tab', t: 300, d: 2400 }],
            pop: { kind: 'rule', side: 'right', title: 'Leaving your site', text: 'Links that leave your site get target="_blank". Your own pages do not need it.', delay: 5000 } }
        ] },

      { slug: '3-link-to-a-page-you-made', title: 'Link to a page you made',
        desc: 'Links to a page on your own site by typing its file name, exactly, with .html on the end. No https:// is needed for a page you made.',
        facts: [['Address', 'the file name, like lesson.html'], ['https://', 'not needed'], ['Spelling', 'exact, with .html']],
        intro: 'Link to a page you made. You only need the file name.',
        outro: 'File name exactly, with .html on the end.',
        recap: ['Link to your own page with its <b>file name</b>',
                'No https:// is needed for your own page',
                'Type the name <b>exactly</b>, including .html',
                'Check that the file is in the same folder'],
        tryit: 'Make a page called haunted.html and link to it from your home page.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'File name', insert: '\n  <a href="haunted.html">Enter the haunted house</a>', preview: true,
            caption: 'The address is just the file name, exactly as it is saved.',
            points: [{ at: '<a href', sub: 'haunted.html', label: 'The file name', t: 300, d: 2400 }],
            pop: { kind: 'tip', side: 'right', title: 'Spell it exactly', text: 'A link to haunted.html breaks if the file is called Haunted.html. Match the name.', delay: 5000 } }
        ] },

      { slug: '4-make-anything-a-link', title: 'Make anything a link',
        desc: 'Wraps bold words, a heading and a whole paragraph in an anchor, so each one is clickable. Close the inside tag first.',
        facts: [['Wrap', 'bold words, headings, paragraphs'], ['Order', 'close the inside tag first'], ['Result', 'the whole thing is clickable']],
        intro: 'Anything can be a link. Wrap it.',
        outro: 'Wrap it in an a tag, close the inside first, then the link.',
        recap: ['You can wrap <b>any</b> text, heading or paragraph in an <code>a</code> tag',
                'Close the inside tag first, then the <code>a</code>',
                'The whole wrapped thing becomes clickable',
                'Wrapping does not change how the text looks'],
        tryit: 'Make a heading a link, and make one bold word in a paragraph a link too.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Bold word', insert: '\n  <p>\n    Read about\n    <a href="https://www.wikipedia.org">\n      <strong>\n        Camp Crystal Lake\n      </strong>\n    </a>\n  </p>', preview: true,
            caption: 'A bold word wrapped in a link, each tag on its own indented line. Close the strong first, then the link.',
            points: [{ at: '<a href', sub: '<a href', label: 'Outer: the link', t: 400, d: 2400 },
                     { at: '<strong>', sub: '<strong>', label: 'Inside it, indented', t: 3000, d: 2400 },
                     { at: '</strong>', sub: '</strong>', label: 'Inner closes first', t: 5600, d: 2400 },
                     { at: '</a>', sub: '</a>', label: 'Then the link', t: 8200, d: 2400 }],
            pop: { kind: 'warn', side: 'right', title: 'Close the inside first', text: 'Close strong before a, the same order as the nested tags in 3.4.', delay: 4600 } },
          { concept: 'Heading', insert: '\n  <a href="https://www.wikipedia.org">\n    <h2>Haddonfield</h2>\n  </a>', preview: true,
            caption: 'A whole heading can be a link too. The heading sits inside the link, on its own indented line.',
            points: [{ at: '<h2>', sub: '<h2>Haddonfield</h2>', label: 'The heading, inside the link', t: 400, d: 3000 }] },
          { concept: 'Paragraph', insert: '\n  <a href="https://www.wikipedia.org">\n    <p>The whole paragraph is clickable.</p>\n  </a>', preview: true,
            caption: 'Even a whole paragraph can be wrapped in a link, on its own indented line.',
            points: [{ at: '<p>The whole', sub: '<p>', label: 'The paragraph, inside the link', t: 400, d: 3000 }] }
        ] },

      { slug: '5-make-a-picture-a-link', title: 'Make a picture a link',
        desc: 'Wraps the whole img tag in an anchor, so the picture is clickable. The alt text stays on the picture.',
        facts: [['Wrap', 'the whole img tag'], ['Keep', 'the alt text'], ['Rule', 'every picture is a link']],
        intro: 'Make the picture itself clickable.',
        outro: 'Wrap the whole img in the link. Keep the alt.',
        recap: ['Wrap the <b>whole</b> img tag in an <code>a</code> tag',
                'The picture is clickable, and the alt stays',
                'Every picture in this course is a link',
                'Test the link by clicking the picture in the preview'],
        tryit: 'Wrap a picture in a link to a real site. Make sure the alt text describes the picture.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The picture', insert: '\n  <img src="balloon.png" alt="A red balloon">', preview: true,
            caption: 'A plain picture. Clicking it does nothing yet.' },
          { concept: 'Wrapped', insert: '\n  <a href="https://www.wikipedia.org">\n    <img src="bell.png" alt="An old school bell">\n  </a>', preview: true,
            caption: 'The whole img sits inside the link: link opens, picture indented, link closes. Clicking the picture opens the address.',
            points: [{ at: '<a href', sub: '<a href', label: 'Line 1: the link opens', t: 300, d: 2400 },
                     { at: 'bell.png', sub: '<img', label: 'Line 2: the picture, inside', t: 3000, d: 2600 },
                     { at: '</a>', sub: '</a>', label: 'Line 3: the link closes', t: 5800, d: 2400 }],
            pop: { kind: 'rule', side: 'left', tag: 'NESTING', title: 'Indent what is inside', text: 'The <code>&lt;img&gt;</code> is on its own line, indented one step. That indent is how you <b>see</b> it sits inside the link.', delay: 8600 } }
        ] },

      { slug: '6-link-text-that-works', title: 'Link text that works',
        desc: 'Compares a link that says click here with one that says the name of the page it goes to. The second one tells people where they are going.',
        facts: [['Bad', 'click here'], ['Good', 'the name of the place'], ['Why', 'people know where it goes']],
        intro: 'What should the words in a link say?',
        outro: 'Say where the link goes, in the words people click.',
        recap: ['Say where the link goes in the link text',
                '<b>click here</b> tells nobody anything',
                'People scan links, so the words must stand alone',
                'Use the name of the place or page'],
        tryit: 'Write two links to the same site. Make one say click here and the other say what it is.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Click here', insert: '\n  <p>Learn more <a href="https://www.wikipedia.org">click here</a></p>', preview: true,
            caption: 'click here tells nobody where the link goes.',
            pop: { kind: 'warn', side: 'right', title: 'Not helpful', text: 'Click here does not say where the link goes. Say the name of the place.', delay: 4200 } },
          { concept: 'Name of the place', insert: '\n  <p>Read the <a href="https://www.wikipedia.org">Camp Crystal Lake history</a></p>', preview: true,
            caption: 'Now the link says where it goes. People know before they click.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '7-the-anchor-tag', title: 'The anchor tag',
        desc: 'Shows the a tag, the anchor, as the tag that makes a link. It has an opening tag and a closing tag.',
        facts: [['Tag', 'a'], ['Name', 'anchor'], ['Closing tag', 'yes']],
        intro: 'The anchor tag makes a link.', outro: 'a is the anchor. Always close it.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The anchor', insert: '\n  <a href="https://www.wikipedia.org">Wikipedia</a>', preview: true,
            caption: 'The a tag is the anchor. It wraps the words people click.' }
        ] },

      { slug: '8-href-holds-the-address', title: 'href holds the address',
        desc: 'Shows that href is an attribute in the opening tag, holding the address of the link.',
        facts: [['Attribute', 'href'], ['Holds', 'the address'], ['Where', 'inside the opening tag']],
        intro: 'href holds the address the link opens.', outro: 'href is the address, inside the opening tag.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'href', insert: '\n  <a href="https://www.wikipedia.org">Wikipedia</a>', preview: true,
            caption: 'href stands for hypertext reference. It holds the address.',
            points: [{ at: '<a href', sub: 'href', label: 'The address', t: 300, d: 2400 }] }
        ] },

      { slug: '9-forgot-the-closing-tag', title: 'Forgot the closing tag',
        desc: 'Writes a link with no closing tag, so everything after it becomes part of the link. Then closes it.',
        facts: [['Mistake', 'no closing a'], ['Result', 'the rest of the page is a link'], ['Fix', 'add /a']],
        intro: 'What happens if the link is never closed?', outro: 'Close every a you open.',
        base: P + '\n  <a href="https://www.wikipedia.org">Wikipedia', timing: SLOW,
        steps: [
          { concept: 'No close', insert: '\n  <p>Everything after this is part of the link.</p>', preview: true,
            caption: 'No closing a. The browser keeps the link open.',
            pop: { kind: 'warn', side: 'right', title: 'Close it', text: 'Without /a the rest of the page is one link.', delay: 4000 } },
          { concept: 'Fixed', after: 'Wikipedia', insert: '</a>', preview: true,
            caption: 'Add the closing a after the link text. Only the words are clickable.' }
        ] },

      { slug: '10-click-here-is-not-a-name', title: 'Click here is not a name',
        desc: 'Compares click here with a link that names its destination. The name tells people where they are going.',
        facts: [['Avoid', 'click here'], ['Use', 'the name of the place'], ['Why', 'people scan links']],
        intro: 'Click here tells nobody anything.', outro: 'Name the place in the link.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Avoid', insert: '\n  <a href="https://www.wikipedia.org">click here</a>', preview: true,
            caption: 'click here says nothing about where the link goes.' },
          { concept: 'Use', insert: '\n  <a href="https://www.wikipedia.org">Haddonfield history</a>', preview: true,
            caption: 'Haddonfield history says where it goes.' }
        ] },

      { slug: '11-new-tab-with-target', title: 'Open a new tab with target',
        desc: 'Adds target="_blank" to a link, so it opens in a new tab.',
        facts: [['Attribute', 'target="_blank"'], ['Opens', 'a new tab'], ['Use', 'for other sites']],
        intro: 'target="_blank" opens a link in a new tab.', outro: 'target="_blank" for a new tab.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'New tab', insert: '\n  <a href="https://www.wikipedia.org" target="_blank">Open in a new tab</a>', preview: true,
            caption: 'target="_blank" tells the browser to open a new tab.' }
        ] },

      { slug: '12-link-a-heading', title: 'Link a heading',
        desc: 'Wraps a heading in an anchor, so the whole heading is clickable.',
        facts: [['Wrap', 'a heading'], ['Result', 'the heading is clickable'], ['Rule', 'close the heading first']],
        intro: 'A heading can be a link too.', outro: 'Close the heading, then close the link.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Heading link', insert: '\n  <a href="https://www.wikipedia.org">\n    <h2>Derry</h2>\n  </a>', preview: true,
            caption: 'The whole heading is clickable. It sits inside the link, indented.',
            points: [{ at: '<h2>Derry', sub: '<h2>Derry</h2>', label: 'The heading, inside the link', t: 400, d: 3000 }] }
        ] }
    ]
  });
})();
