/* Lesson 3.4 rebuild: Editing Tags (strong, em, br, hr) and the span tag. Same structure as 3.1 to 3.3: long walkthroughs (about 1 to 2 minutes), plus short focused videos for each idea.
   Theme: horror movies (Friday the 13th, Halloween, Nightmare on Elm Street, IT). Original text and shapes only. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.9, typos: 1 };
  V.set('n34', {
    id: 'html-editing', out: 'ist/downloads/videos/html-editing', lesson: 'HTML · LESSON 3.4',
    label: '3.4 Editing Tags: strong, em, br, hr and span', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/editing-tags-notes.html',
    max: 150000,
    clips: [

      /* ---------- LONG WALKTHROUGHS ---------- */

      { slug: '1-how-to-make-text-bold-and-italic', title: 'How to make text bold and italic',
        desc: 'Wraps words in strong for bold and em for italic. Each tag has an opening tag and a closing tag, and tags can be nested in the right order.',
        facts: [['Bold', 'strong, closing tag /strong'], ['Italic', 'em, closing tag /em'], ['Nesting', 'close the inner tag first']],
        intro: 'Some words need to stand out. Wrap them in a tag.',
        outro: 'Open it, wrap the words, close it.',
        recap: ['<code>strong</code> makes words bold, and it means important',
                '<code>em</code> makes words italic, and it means emphasis',
                'Both wrap text, so both need a <b>closing tag</b>',
                'Close the inner tag first when you nest them'],
        tryit: 'Write a sentence with one bold word and one italic word. Then wrap one phrase with both tags at once.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Strong', insert: '\n  <p>This is <strong>important</strong> text.</p>', preview: true,
            caption: '<code>strong</code> wraps the words in an opening tag and a closing tag. The words show bold.',
            points: [
              { at: '<p>This', sub: '<strong>', label: '1. Opening tag', t: 300, d: 2200 },
              { at: '<p>This', sub: '</strong>', label: '2. Closing tag', t: 2800, d: 2200 }
            ],
            pop: { kind: 'rule', side: 'right', title: 'Strong means important', text: 'It also helps screen readers. Use it for words that matter.', delay: 5400 } },
          { concept: 'Em', insert: '\n  <p>I <em>love</em> this song.</p>', preview: true,
            caption: '<code>em</code> means emphasis, like stressing a word when you say it. It shows as italic.' },
          { concept: 'Both at once', insert: '\n  <p>\n    <strong>\n      <em>Both at once.</em>\n    </strong>\n  </p>', preview: true,
            caption: 'Tags can wrap other tags. Each inside tag goes on its own indented line. Close them in the reverse order you opened them.',
            points: [{ at: '<strong>', sub: '<strong>', label: 'Outer tag', t: 400, d: 2400 },
                     { at: '<em>Both', sub: '<em>', label: 'Inside it, indented', t: 3000, d: 2400 },
                     { at: '</em>', sub: '</em>', label: 'Inner closes first', t: 5600, d: 2400 },
                     { at: '</strong>', sub: '</strong>', label: 'Then the outer one', t: 8200, d: 2400 }],
            pop: { kind: 'warn', side: 'right', title: 'Order matters', text: 'Open strong, open em, close em, close strong. The inner tag closes first.', delay: 4200 } },
          { concept: 'Plain again', insert: '\n  <p>Plain text, no tags.</p>', preview: true, hold: 1800,
            caption: 'Take the tags away and the words go back to plain text.' }
        ] },

      { slug: '2-what-happens-if-you-forget-to-close', title: 'What happens if you forget to close a tag',
        desc: 'Opens a strong tag and forgets to close it, so the bold runs on until the paragraph ends. Then adds the closing tag where it belongs.',
        facts: [['Mistake', 'opening tag with no closing tag'], ['Result', 'the bold keeps going'], ['Fix', 'add /strong after the words']],
        intro: 'What happens when a closing tag is missing?',
        outro: 'Always close what you open.',
        recap: ['An opening tag with no closing tag keeps going',
                'Put the closing tag right after the words you meant to wrap',
                'The slash in the closing tag means stop',
                'Check the page after every tag you write'],
        tryit: 'Write a paragraph with an em tag. Leave off the closing tag, look at the page, then fix it.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'No closing tag', insert: '\n  <p>This is <strong>important text.</p>', preview: true,
            caption: 'The strong tag is never closed. Look at how far the bold reaches.',
            pop: { kind: 'warn', side: 'right', title: 'Every open needs a close', text: 'Tags that wrap text need a closing tag, with a slash. Open it, wrap the words, close it.', delay: 4200 } },
          { concept: 'Close it', after: 'important text.', insert: '</strong>', preview: true,
            caption: 'Add the closing strong right after the words. The bold stops where it should.' }
        ] },

      { slug: '3-lines-that-stand-alone-br-and-hr', title: 'Lines that stand alone: br and hr',
        desc: 'Shows that the Enter key does not break a line in the page. A br tag starts a new line, and an hr tag draws a line across the page. Neither one has a closing tag.',
        facts: [['Line break', 'br, no closing tag'], ['Line across', 'hr, no closing tag'], ['Enter key', 'does not break the line']],
        intro: 'Some tags stand alone. They never get a closing tag.',
        outro: 'br and hr stand alone. Write them with no slash.',
        recap: ['Pressing Enter in your code does <b>not</b> break the line on the page',
                '<code>br</code> ends the line and starts the next one',
                '<code>hr</code> draws a line across the page to separate sections',
                'Both stand alone, so write <code>br</code> and <code>hr</code> with no slash'],
        tryit: 'Write a short poem with br between the lines. Then add an hr between two sections.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Enter does nothing', insert: '\n  <p>Roses are red\n  Violets are blue.</p>', preview: true,
            caption: 'Pressing Enter in your code does not break the line on the page. The browser shows one line.',
            pop: { kind: 'warn', side: 'right', title: 'Enter is not a line break', text: 'Only the br tag starts a new line on the page.', delay: 4200 } },
          { concept: 'Line break', after: 'Roses are red', insert: '<br>', preview: true,
            caption: '<code>br</code> ends the line and starts the next one. It has no closing tag.' },
          { concept: 'Line across', insert: '\n  <hr>\n  <p>Next section.</p>', preview: true,
            caption: '<code>hr</code> draws a line across the page to separate sections. It stands alone.' },
          { concept: 'No slash', insert: '', preview: true, hold: 2200,
            caption: 'Write them as <code>br</code> and <code>hr</code>, with no slash.',
            pop: { kind: 'tip', side: 'right', title: 'Stand alone, no closing tag', text: 'Tags that wrap need a closing tag. Tags that stand alone do not.', delay: 3000 } }
        ] },

      { slug: '4-span-a-highlighter-pen', title: 'The span tag: a highlighter pen',
        desc: 'Wraps one word in a span with no style, so nothing changes. Then adds a style attribute to the span, and only that word turns tomato.',
        facts: [['Tag', 'span, with a closing tag'], ['Alone', 'changes nothing'], ['Style', 'only the wrapped words change']],
        intro: 'A span is a blank highlighter pen. It does nothing until you give it a style.',
        outro: 'A span with a style changes only the words it wraps.',
        recap: ['A <code>span</code> with no style looks exactly the same',
                'Add a <b>style attribute</b> to change only the wrapped words',
                'A span sits inside a line. It does not start a new one',
                'Wrap it, style it, close it'],
        tryit: 'Write a sentence and wrap one word in a span with a color of your choice.',
        base: P + '\n  <p>My favorite color is <span>tomato</span>.</p>', timing: SLOW,
        steps: [
          { concept: 'Blank span', insert: '', preview: true, hold: 2400,
            caption: 'A span with no style. The page looks exactly the same. It is a blank highlighter pen.' },
          { concept: 'Add a style', after: '<span', insert: ' style="color: tomato;"', preview: true,
            caption: 'Add a style attribute to the span. Now only the wrapped word changes.',
            points: [{ at: '<span', sub: 'color', label: 'The style', t: 300, d: 2200 }],
            pop: { kind: 'rule', side: 'right', title: 'Only the wrapped words', text: 'A style on a span styles only the words inside it.', delay: 4800 } }
        ] },

      { slug: '5-span-versus-the-whole-paragraph', title: 'Span versus the whole paragraph',
        desc: 'Puts a style on a paragraph, which changes every word in it, then puts a style on a span, which changes only the wrapped words. A span stays inline inside the line.',
        facts: [['On a p', 'the whole paragraph changes'], ['On a span', 'only the wrapped words change'], ['Inline', 'stays inside the line']],
        intro: 'Where you put the style decides how much changes.',
        outro: 'Style the paragraph for everything, the span for part of it.',
        recap: ['A style on a <b>p</b> changes the whole paragraph',
                'A style on a <b>span</b> changes only the words inside it',
                'A span is <b>inline</b>: it stays inside the sentence',
                'Pick the tag for the job: paragraph for all, span for part'],
        tryit: 'Make a paragraph green, then put a span inside it that is red. Check that only the span changes.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Whole paragraph', insert: '\n  <p style="color: green;">The whole paragraph is green.</p>', preview: true,
            caption: 'A style on the paragraph changes every word in it.' },
          { concept: 'Part of a line', insert: '\n  <p>Only <span style="color: red;">this word</span> is red.</p>', preview: true,
            caption: 'A style on a span changes only the words you wrapped.' },
          { concept: 'Inline', insert: '\n  <p>A span does not start a new line. It sits right inside the sentence.</p>', preview: true,
            caption: 'A span does not start a new line. It stays inside the line, which is why it is called inline.',
            pop: { kind: 'tip', side: 'right', title: 'Inline', text: 'Stays inside the line instead of starting a new one.', delay: 4400 } }
        ] },

      { slug: '6-which-tag-do-i-use', title: 'Which tag do I use?',
        desc: 'Puts the five editing tags in one place: strong and em for words, br and hr for lines, and span for part of a sentence.',
        facts: [['Words', 'strong, em'], ['Lines', 'br, hr'], ['Part of a line', 'span with a style']],
        intro: 'Five tags, five jobs. Here they are together.',
        outro: 'Pick the tag for the job, then give it a closing tag only if it wraps.',
        recap: ['<code>strong</code> and <code>em</code> wrap words and need a closing tag',
                '<code>br</code> and <code>hr</code> stand alone and have no closing tag',
                '<code>span</code> styles part of a line with a style attribute',
                'Every style goes inside <code>style=""</code>'],
        tryit: 'Write one paragraph that uses strong, em, br and span. Check each tag on the page.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Words', insert: '\n  <p>This is <strong>bold</strong> and <em>italic</em>.</p>', preview: true,
            caption: '<code>strong</code> and <code>em</code> wrap words. Both need a closing tag.' },
          { concept: 'Lines', insert: '\n  <p>Line one<br>Line two</p>\n  <hr>', preview: true,
            caption: '<code>br</code> and <code>hr</code> stand alone. No closing tag.' },
          { concept: 'Part of a line', insert: '\n  <p>Turn <span style="color: tomato;">one word</span> red.</p>', preview: true,
            caption: '<code>span</code> styles just the words you wrap.' },
          { concept: 'Summary', insert: '', preview: true, hold: 2600,
            caption: 'Bold, italic, a line break, a line across the page, and a highlighter pen for any word you want to style.' }
        ] },

      /* ---------- SHORT FOCUSED VIDEOS ---------- */

      { slug: '7-strong-means-important', title: 'Strong means important',
        desc: 'Wraps a word in strong to make it bold, then shows where strong is useful: the words that matter most.',
        facts: [['Tag', 'strong'], ['Closing tag', '/strong'], ['Use', 'words that matter']],
        intro: 'strong makes words bold and tells the browser they matter.', outro: 'Wrap it, bold it, close it.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Bold', insert: '\n  <p>This is <strong>important</strong>.</p>', preview: true,
            caption: '<code>strong</code> wraps the word. The word shows bold.' },
          { concept: 'Why it matters', insert: '\n  <p>Use <strong>strong</strong> for words that matter.</p>', preview: true,
            caption: 'It also helps screen readers, so use it for the words that matter most.' }
        ] },

      { slug: '8-em-means-emphasis', title: 'Em means emphasis',
        desc: 'Wraps a word in em to make it italic, the way you would stress it when you speak.',
        facts: [['Tag', 'em'], ['Closing tag', '/em'], ['Use', 'titles, thoughts, words to lean on']],
        intro: 'em is for emphasis, like stressing a word out loud.', outro: 'em for emphasis. Close it.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Italic', insert: '\n  <p>I <em>love</em> this song.</p>', preview: true,
            caption: '<code>em</code> makes the word italic.' },
          { concept: 'Titles', insert: '\n  <p>Use <em>em</em> for titles and thoughts.</p>', preview: true,
            caption: 'Use em for titles, thoughts, or words you want to lean on.' }
        ] },

      { slug: '9-hr-draws-a-line', title: 'hr draws a line',
        desc: 'Puts an hr between two paragraphs to split the page into sections. hr has no closing tag.',
        facts: [['Tag', 'hr'], ['Closing tag', 'none'], ['Use', 'separate sections']],
        intro: 'hr draws a line across the page.', outro: 'hr stands alone. No closing tag.',
        base: P + '\n  <p>Chapter one.</p>', timing: SLOW,
        steps: [
          { concept: 'Line', insert: '\n  <hr>\n  <p>Chapter two.</p>', preview: true,
            caption: '<code>hr</code> draws a line across the page to split the sections.' },
          { concept: 'No closing tag', insert: '', preview: true, hold: 1800,
            caption: 'Nothing to wrap, so there is no closing tag.' }
        ] },

      { slug: '10-br-ends-the-line', title: 'br ends the line',
        desc: 'Puts a br between two lines of a poem so the second line starts on its own line. Pressing Enter in the code does not do the same thing.',
        facts: [['Tag', 'br'], ['Closing tag', 'none'], ['Enter key', 'does not break the line']],
        intro: 'br starts a new line on the page.', outro: 'br ends the line. Enter does not.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Line break', insert: '\n  <p>Roses are red<br>Violets are blue.</p>', preview: true,
            caption: '<code>br</code> ends the line and starts the next one.' },
          { concept: 'Without br', insert: '\n  <p>Roses are red Violets are blue.</p>', preview: true,
            caption: 'Without the br, both lines run together into one.' }
        ] },

      { slug: '11-a-span-does-nothing-alone', title: 'A span does nothing alone',
        desc: 'Wraps a word in a span with no style attribute. The page looks the same, because a span is a blank highlighter pen until you give it a style.',
        facts: [['Tag', 'span'], ['Without a style', 'no change at all'], ['Next step', 'add a style attribute']],
        intro: 'A span on its own changes nothing.', outro: 'The span waits for a style.',
        base: P + '\n  <p>My favorite color is <span>tomato</span>.</p>', timing: SLOW,
        steps: [
          { concept: 'No style', insert: '', preview: true, hold: 2400,
            caption: 'A span with no style attribute. The page looks exactly the same.',
            pop: { kind: 'tip', side: 'right', title: 'A blank highlighter', text: 'A span is invisible until you give it a style attribute.', delay: 3600 } },
          { concept: 'Another span', insert: '\n  <p>The span is <span>still plain</span>.</p>', preview: true,
            caption: 'Still no change. The span needs a style before anything shows.' }
        ] },

      { slug: '12-span-stays-inline', title: 'A span stays inside the line',
        desc: 'Shows that a span sits inside a sentence and does not start a new line, while a paragraph always starts a new line.',
        facts: [['Span', 'inline, stays in the line'], ['Paragraph', 'starts a new line'], ['Why it matters', 'you can style one word']],
        intro: 'A span stays inside the sentence.', outro: 'A paragraph starts a new line. A span does not.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'Inside', insert: '\n  <p>The span <span style="color: gold;">stays</span> inside the sentence.</p>', preview: true,
            caption: 'A span does not start a new line. It sits inside the sentence.' },
          { concept: 'New line', insert: '\n  <p>A paragraph starts on a new line.</p>', preview: true,
            caption: 'A paragraph always starts on a new line. A span never does.' }
        ] }
    ]
  });
})();
