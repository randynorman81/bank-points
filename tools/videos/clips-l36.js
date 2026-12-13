/* Lesson 3.6: Borders. Theme: Saved by the Bell. */
(function () {
  var V = window.VID, P = V.page('Bayside High');
  V.set('l36', {
    id: 'html-borders', out: 'ist/downloads/videos/html-borders', lesson: 'HTML · LESSON 3.6',
    label: '3.6 Borders', unit: 'Unit 3: Web Design, HTML', page: '/ist/unit-6/borders-notes.html',
    clips: [
      { title: 'The border formula',
        desc: 'Draws a border around a Bayside High heading. A border has three parts, always in the same order: thickness, style, color.',
        facts: [['Property', 'border'], ['Three parts', 'thickness, style, color'], ['Example', 'border: 4px solid navy;']],
        intro: 'A border has three parts. Order matters.', outro: 'Thickness, style, color.',
        base: P + '\n  <h1>Bayside High</h1>',
        steps: [
          { after: '<h1', insert: ' style="border: 4px solid navy;"', preview: true, caption: 'Inside the style shell: <code>border</code>, then three parts.',
            pop: { kind: 'rule', side: 'right', title: '4px  solid  navy', text: '<b>Thickness</b> (4px), <b>style</b> (solid), <b>color</b> (navy). Always in that order.' } }
        ] },

      { title: 'The six border styles',
        desc: 'Changes the middle word of the border shortcut one style at a time: solid, dashed, dotted, double, groove and ridge.',
        facts: [['Property', 'border'], ['Styles', 'solid dashed dotted double groove ridge'], ['Thick enough', 'double, groove and ridge need 3px or more']],
        intro: 'Same border. Change one word. Six looks.', outro: 'The middle word picks the look.',
        base: P + '\n  <p style="border: 4px solid navy;">Principal Belding office</p>', timing: { typos: 0, hold: 450 },
        steps: [
          { after: 'border: 4px solid', erase: 5, insert: 'dashed', preview: true, caption: '<code>dashed</code>: a row of dashes.' },
          { after: 'border: 4px dashed', erase: 6, insert: 'dotted', preview: true, caption: '<code>dotted</code>: a row of dots.' },
          { after: 'border: 4px dotted', erase: 6, insert: 'double', preview: true, caption: '<code>double</code>: two parallel lines.' },
          { after: 'border: 4px double', erase: 6, insert: 'groove', preview: true, caption: '<code>groove</code>: looks carved into the page.' },
          { after: 'border: 4px groove', erase: 6, insert: 'ridge', preview: true, caption: '<code>ridge</code>: looks raised off the page.',
            pop: { kind: 'warn', side: 'right', title: 'Thick enough?', text: '<code>double</code>, <code>groove</code> and <code>ridge</code> need <b>at least 3px</b> to look right.' } }
        ] },

      { title: 'Frame just one side',
        desc: 'Uses border-bottom and border-left to frame a single side, for an underlined headline and a quote bar.',
        facts: [['Properties', 'border-top border-right border-bottom border-left'], ['Same parts', 'thickness, style, color'], ['Versus', 'border = all four sides']],
        intro: 'You do not always want a full frame.', outro: 'border is all four sides. border-bottom is one side.',
        base: P + '\n  <h1>Breaking News</h1>\n  <p>The bell rings at 8.</p>', codeSize: 16,
        steps: [
          { after: '<h1', insert: ' style="border-bottom: 3px solid navy;"', preview: true, caption: 'A line under the headline, like a newspaper.' },
          { after: '<p', insert: ' style="border-left: 6px solid gold;"', preview: true, caption: 'A bar on the left, like a quote.',
            pop: { kind: 'tip', side: 'right', title: 'Same three parts', text: 'Only the property name changes. Do not use <code>border</code> and <code>border-bottom</code> together unless you want the bottom to be different.' } }
        ] },

      { title: 'Build the Wanted poster',
        desc: 'Combines properties from 3.2 and 3.6: a maroon double-underlined heading and a tan paragraph in a ridge border.',
        facts: [['Properties', 'color border-bottom background-color border'], ['Idea', 'borders work best with the properties you know']],
        intro: 'Borders plus colors. Build a Wanted poster.', outro: 'Everything chains inside one style attribute.',
        base: P + '\n  <h1>WANTED</h1>\n  <p>Reward: $500</p>', timing: { scale: 0.5, typos: 0 }, codeSize: 15,
        steps: [
          { after: '<h1', insert: ' style="color: maroon; border-bottom: 4px double maroon;"', preview: true, caption: 'Maroon letters, a double line underneath.' },
          { after: '<p', insert: ' style="background-color: tan; border: 6px ridge brown;"', preview: true, caption: 'A tan background and a raised ridge frame.' }
        ] },

      { title: 'Break it: no style word',
        desc: 'Writes a border without the style word and sees nothing appear, then adds solid to fix it.',
        facts: [['Bug', 'border: 4px navy;'], ['Result', 'nothing is drawn'], ['Fix', 'add the style word, such as solid']],
        intro: 'The border is written. Will it show?', outro: 'No style word, no border.',
        base: P + '\n  <p>Principal Belding office</p>',
        steps: [
          { after: '<p', insert: ' style="border: 4px navy;"', preview: true, caption: 'Thickness and color, but the middle part is missing.',
            pop: { kind: 'warn', side: 'right', title: 'Nothing drawn', text: 'The <b>style word</b> (solid, dashed, and so on) is the part the browser needs most.' } },
          { after: 'border: 4px', insert: ' solid', preview: true, caption: 'Add <code>solid</code> in the middle. The border appears.' }
        ] }
    ]
  });
})();
