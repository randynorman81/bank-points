/* Lesson 3.1 rebuild (long form, 1 to 2 minutes). Theme: Saved by the Bell. */
(function () {
  var V = window.VID, P = V.page('Bayside High');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n31', {
    id: 'html-skeleton-v2', out: 'ist/downloads/videos/html-skeleton-v2', lesson: 'HTML · LESSON 3.1',
    label: '3.1 Intro to HTML and the HTML Skeleton', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/html-intro-notes.html',
    max: 130000,
    clips: [
      { title: 'Open it, fill it, close it',
        desc: 'Builds five elements for a Saved by the Bell page, then breaks one on purpose. Every element has an opening tag, content and a closing tag.',
        facts: [['Tags', '<h1> <h2> <p>'], ['Pattern', 'opening tag + content + closing tag'], ['Closing tag', 'starts with a slash']],
        intro: 'Everything on a web page is an element. Let us build some.',
        outro: 'Open it, fill it, close it. Every single time.',
        recap: ['An element = <b>opening tag</b> + <b>content</b> + <b>closing tag</b>',
                'The closing tag has a slash: <code>&lt;/h1&gt;</code>',
                'Opening and closing names must <b>match</b>',
                'Forget the slash and the page <b>swallows</b> what comes next'],
        tryit: 'Type an <code>&lt;h1&gt;</code> with your favorite show, then a <code>&lt;p&gt;</code> with one sentence about it.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The three parts', insert: '\n  <h1>Saved by the Bell</h1>', preview: true,
            caption: 'One element, three parts: an <b>opening tag</b>, your <b>content</b>, and a <b>closing tag</b>.',
            points: [
              { at: '<h1>', sub: '<h1>', label: '1. Opening tag', t: 300, d: 2800 },
              { at: '<h1>', sub: 'Saved by the Bell', label: '2. Your content', t: 3300, d: 2800 },
              { at: '<h1>', sub: '</h1>', label: '3. Closing tag', t: 6300, d: 2800 },
              { target: 'view', sel: 'h1', label: 'What visitors see', t: 9300, d: 3000 }
            ],
            pop: { kind: 'rule', side: 'left', title: 'The slash means stop', text: 'The opening tag says <b>start</b>. The closing tag has a <b>slash</b> and says <b>stop</b>. The tags themselves never show on the page.', delay: 12600 } },

          { concept: 'Same pattern, new tag', insert: '\n  <p>Zack Morris runs Bayside High.</p>', preview: true,
            caption: '<code>&lt;p&gt;</code> is a <b>paragraph</b>: regular text. A different tag, but the same three parts.',
            points: [
              { at: '<p>Zack', sub: '<p>', label: 'Open', t: 300, d: 2200 },
              { at: '<p>Zack', sub: '</p>', label: 'Close', t: 2800, d: 2200 },
              { target: 'view', sel: 'p', label: 'A paragraph', t: 5300, d: 2600 }
            ] },

          { concept: 'Two more examples', insert: '\n  <h2>The Gang</h2>', preview: true,
            caption: '<code>&lt;h2&gt;</code> is a smaller heading, good for a section title.',
            points: [
              { at: '<h2>The', sub: '<h2>', label: 'Open h2', t: 300, d: 2200 },
              { at: '<h2>The', sub: '</h2>', label: 'Close h2', t: 2800, d: 2200 },
              { target: 'view', sel: 'h2', label: 'Smaller than the h1', t: 5300, d: 2600 }
            ] },
          { insert: '\n  <p>Screech Powers is Zack\'s best friend.</p>', preview: true,
            caption: 'Another paragraph under it. Every element gets its <b>own</b> opening and closing tag.',
            points: [
              { target: 'view', sel: 'p:nth-of-type(2)', label: 'A new paragraph', t: 400, d: 2600 }
            ],
            pop: { kind: 'tip', side: 'left', title: 'Names must match', text: 'Open with <code>&lt;h2&gt;</code>? Close with <code>&lt;/h2&gt;</code>. Not <code>&lt;/p&gt;</code>.', delay: 3600 } },

          { concept: 'Break it: no slash', insert: '\n  <h2>Kelly Kapowski<h2>', preview: true,
            caption: 'Now watch what happens when the slash goes missing from the closing tag.',
            points: [
              { at: 'Kelly', sub: '<h2>', subFrom: 10, label: 'No slash!', t: 300, d: 3000 }
            ] },
          { insert: '\n  <p>Kelly is the cheerleader.</p>', preview: true,
            caption: 'A normal paragraph, but it looks <b>big and bold</b>. The heading never ended, so the paragraph got swallowed.',
            points: [
              { target: 'view', sel: 'h2 p', label: 'Stuck inside the heading', t: 600, d: 3200 }
            ],
            pop: { kind: 'warn', side: 'left', title: 'The browser keeps going', text: 'No slash means the element <b>never stops</b>, so everything after it gets pulled in.', delay: 4200 } },

          { concept: 'Fix it', after: 'Kapowski<', insert: '/', preview: true,
            caption: 'Add the slash back. The heading ends, and the paragraph is a paragraph again.',
            points: [
              { at: 'Kelly', sub: '</h2>', label: 'Slash added', t: 400, d: 2800 },
              { target: 'view', sel: 'p:nth-of-type(3)', label: 'Normal again', t: 3300, d: 2800 }
            ] }
        ] }
    ]
  });
})();
