/* Lesson 3.1: Intro to HTML and the HTML skeleton. Theme: Saved by the Bell. */
(function () {
  var V = window.VID, P = V.page('Bayside High');
  V.set('l31', {
    id: 'html-skeleton', out: 'ist/downloads/videos/html-skeleton', lesson: 'HTML · LESSON 3.1',
    label: '3.1 Intro to HTML and the HTML Skeleton', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/html-intro-notes.html',
    clips: [
      { title: 'Open it, fill it, close it',
        desc: 'Builds a heading and a paragraph for a Saved by the Bell page. An opening tag, your words and a closing tag make one element.',
        facts: [['Tags', '<h1> <p>'], ['Pattern', 'opening tag + content + closing tag'], ['Closing tag', 'starts with a slash']],
        intro: 'Every element has three parts: open, content, close.', outro: 'Open it, fill it, close it. Every single time.',
        base: P,
        steps: [
          { insert: '\n  <h1>Saved by the Bell</h1>', preview: true,
            caption: 'The opening tag <code>&lt;h1&gt;</code>, your words, then the closing tag <code>&lt;/h1&gt;</code>.',
            pop: { kind: 'rule', side: 'left', title: 'The slash means stop', text: 'Opening tag + content + closing tag is <b>one element</b>. The slash is what makes it a closing tag.' } },
          { insert: '\n  <p>Zack Morris runs Bayside High.</p>', preview: true,
            caption: 'A <code>&lt;p&gt;</code> is a paragraph: regular text. Same pattern again.' }
        ] },

      { title: 'Build the HTML skeleton',
        desc: 'Types the skeleton every web page starts with: DOCTYPE, html, head and body, with each box nested inside the one before it.',
        facts: [['Tags', '<!DOCTYPE html> <html> <head> <body>'], ['Idea', 'boxes inside boxes'], ['head', 'information about the page'], ['body', 'everything you can see']],
        intro: 'Every web page is built on the same skeleton.', outro: 'DOCTYPE, html, head, body. You will type this every time.',
        base: '', suffix: '', timing: { typos: 0, scale: 0.52 },
        steps: [
          { insert: '<!DOCTYPE html>\n<html>\n<head>\n</head>', preview: false,
            caption: 'The label first, then the big outer box <code>&lt;html&gt;</code>, then <code>&lt;head&gt;</code> inside it.',
            pop: { kind: 'why', side: 'right', title: 'Boxes inside boxes', text: '<code>head</code> sits <b>inside</b> <code>html</code>. Nothing in head shows on the page.' } },
          { insert: '\n<body>\n  <h1>The Max</h1>\n</body>\n</html>', preview: true,
            caption: 'Everything you can see lives in <code>&lt;body&gt;</code>. Close the boxes in reverse order.',
            pop: { kind: 'rule', side: 'right', title: 'DOCTYPE is the one exception', text: 'It is a label, not a box, so it has <b>no closing tag</b>.' } }
        ] },

      { title: 'Name your browser tab',
        desc: 'Adds a title tag inside the head. The words show up on the browser tab, not on the page.',
        facts: [['Tag', '<title>'], ['Goes in', '<head>'], ['Shows up', 'on the browser tab']],
        intro: 'The page has a heading, but the tab has no name yet.', outro: 'One title per page, inside the head.',
        base: V.page('', {}).replace('  <title></title>\n', '') + '\n  <h1>Bayside High</h1>',
        steps: [
          { after: '<head>', insert: '\n  <title>The Max</title>', preview: true,
            caption: 'Inside <code>&lt;head&gt;</code>, add <code>&lt;title&gt;</code> and your words.',
            pop: { kind: 'why', side: 'right', title: 'Look at the tab', text: 'The title shows on the <b>browser tab</b>, in search results, and when someone bookmarks the page.' } },
          { insert: '', preview: false, hold: 300,
            caption: 'Title goes in the head, because it is about the page, not part of it.',
            pop: { kind: 'warn', side: 'left', title: 'Head, not body', text: 'If you put <code>title</code> in the body, the tab stays unnamed.' } }
        ] },

      { title: 'Headings are an outline',
        desc: 'Types an h1, h2 and h3 for the Bayside High gang. Headings work like an outline: one title, then sections, then parts.',
        facts: [['Tags', '<h1> <h2> <h3>'], ['Rule', 'one h1 per page'], ['Order', 'do not skip levels']],
        intro: 'Think of headings as an outline from English class.', outro: 'h1 is the page, h2 a section, h3 a part.',
        base: P,
        steps: [
          { insert: '\n  <h1>Bayside High</h1>', preview: true, caption: '<code>h1</code> is the title of the whole page. Use it once.' },
          { insert: '\n  <h2>The Gang</h2>', preview: true, caption: '<code>h2</code> is a main section.' },
          { insert: '\n  <h3>Screech Powers</h3>', preview: true, caption: '<code>h3</code> is a smaller part inside that section.',
            pop: { kind: 'rule', side: 'right', title: 'Do not skip levels', text: 'Choose a heading by <b>meaning</b>, not by how big it looks. An h3 with no h2 above it breaks the outline.' } }
        ] },

      { title: 'Break it: the missing closing tag',
        desc: 'Leaves the closing tag off a heading on purpose, so you can see the paragraph underneath turn into a heading too. Then fixes it.',
        facts: [['Tags', '<h1> <p>'], ['Bug', 'missing </h1>'], ['Fix', 'close the heading right after its words']],
        intro: 'What happens if you forget a closing tag? Find out.', outro: 'The closing tag is the stop sign. Finding a missing one is most of debugging HTML.',
        base: P,
        steps: [
          { insert: '\n  <h1>Saved by the Bell', preview: false, caption: 'Type the heading, but forget the closing tag.' },
          { insert: '\n  <p>Go Tigers!</p>', preview: true, caption: 'Now a normal paragraph underneath.',
            pop: { kind: 'warn', side: 'right', title: 'The browser keeps going', text: 'No <code>&lt;/h1&gt;</code>, so the paragraph is <b>stuck inside the heading</b> and looks big and bold.' } },
          { erase: '\n  <p>Go Tigers!</p>'.length, insert: '</h1>\n  <p>Go Tigers!</p>', preview: true,
            caption: 'Close the heading, and the paragraph goes back to being a paragraph.' }
        ] },

      { title: 'HTML ignores your spacing',
        desc: 'Types a paragraph with extra spaces and a line break in the code. The page shows one space and one line, because HTML ignores formatting.',
        facts: [['Tag', '<p>'], ['Rule 1', 'extra spaces are ignored'], ['Rule 2', 'pressing Enter does not start a new line on the page']],
        intro: 'Can you fool the browser with extra spaces?', outro: 'Code lines are not page lines. HTML does its own spacing.',
        base: P,
        steps: [
          { insert: '\n  <p>The      gang      meets\n  at      The Max.</p>', preview: true,
            caption: 'Six spaces between words, and the sentence broken across two lines of code.',
            pop: { kind: 'why', side: 'right', title: 'One space. One line.', text: 'Extra spaces and the Enter key are <b>ignored</b>. The page shows a single space and one wrapped line.' } }
        ] }
    ]
  });
})();
