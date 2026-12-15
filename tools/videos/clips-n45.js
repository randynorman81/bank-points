/* Lesson 4.5: Tables. table/tr/th/td, same cell count, borders, border-collapse (both values), padding, text-align, vertical-align, colors, widths, colspan, rowspan, tags inside cells. Theme: Springwood. */
(function () {
  var V = window.VID, P = V.page('Springwood');
  var SLOW = { intro: 1800, lead: 700, pause: 800, hold: 1800, tail: 8500, scale: 0.6, typos: 0 };
  /* rows = [[tag, text], ...] */
  function html(rows, tableStyle) {
    return '\n  <table' + (tableStyle ? ' style="' + tableStyle + '"' : '') + '>' + rows.map(function (r) {
      return '\n    <tr>' + r.map(function (c) { return '\n      <' + c[0] + '>' + c[1] + '</' + c[0] + '>'; }).join('') + '\n    </tr>';
    }).join('') + '\n  </table>';
  }
  /* a marker for "just after the opening tag name" of cell (row, col): built from the previous cell so earlier edits do not break it */
  function mark(rows, r, c) {
    if (r === 0 && c === 0) return '<' + rows[0][0][0];
    var pr = c > 0 ? r : r - 1, pc = c > 0 ? c - 1 : rows[r - 1].length - 1, prev = rows[pr][pc], cur = rows[r][c];
    return prev[1] + '</' + prev[0] + '>' + (c > 0 ? '\n      <' : '\n    </tr>\n    <tr>\n      <') + cur[0];
  }
  var R2 = [[['th', 'Player'], ['th', 'Score']], [['td', 'Maya'], ['td', '980']]];
  var R3 = [[['th', 'Rank'], ['th', 'Player'], ['th', 'Score']], [['td', '1'], ['td', 'Maya'], ['td', '980']], [['td', '2'], ['td', 'Jo'], ['td', '940']]];
  function eachCell(rows, style, label) {
    var steps = [];
    rows.forEach(function (row, r) { row.forEach(function (cell, c) {
      steps.push({ concept: label + ': ' + cell[1], after: mark(rows, r, c), insert: ' style="' + style + '"', preview: true,
        caption: 'Add the style to the <code>' + cell[0] + '</code> that holds <b>' + cell[1] + '</b>.',
        points: [{ at: '>' + cell[1] + '</' + cell[0] + '>', sub: 'style="' + style + '"', label: label, t: 400, d: 2200 }, { target: 'view', sel: 'body > :last-child', label: 'The table', t: 2800, d: 1800 }] });
    }); });
    return steps;
  }
  var CS = 'border: 1px solid black;';
  function htmlS(rows, tableStyle, cellStyle) {
    return '\n  <table' + (tableStyle ? ' style="' + tableStyle + '"' : '') + '>' + rows.map(function (r) {
      return '\n    <tr>' + r.map(function (c) { return '\n      <' + c[0] + (cellStyle ? ' style="' + cellStyle + '"' : '') + '>' + c[1] + '</' + c[0] + '>'; }).join('') + '\n    </tr>';
    }).join('') + '\n  </table>';
  }
  var R4 = [[['th', 'Rank'], ['th', 'Player'], ['th', 'Score']], [['td', '1'], ['td', 'Maya'], ['td', '980']], [['td', '2'], ['td', 'Jo'], ['td', '940']], [['td', '3'], ['td', 'Sam'], ['td', '910']]];

  function markS(rows, r, c, base) { return mark(rows, r, c) + ' style="' + base; }
  function addEach(rows, base, add, label, verb) {
    var steps = [];
    rows.forEach(function (row, r) { row.forEach(function (cell, c) {
      steps.push({ concept: label + ': ' + cell[1], after: markS(rows, r, c, base), insert: add, preview: true,
        caption: (verb || 'Add it to') + ' the <code>' + cell[0] + '</code> that holds <b>' + cell[1] + '</b>.',
        points: [{ at: '>' + cell[1] + '</' + cell[0] + '>', sub: add.trim().replace(/;$/, ';'), label: label, t: 400, d: 2200 }, { target: 'view', sel: 'body > :last-child', label: 'The table', t: 2800, d: 1800 }] });
    }); });
    return steps;
  }
  V.set('n45', {
    id: 'html-tables', out: 'ist/downloads/videos/html-tables', lesson: 'HTML · LESSON 4.5',
    label: '4.5 Tables', unit: 'Unit 4: Advanced HTML', page: '/ist/unit-7/tables-notes.html',
    max: 180000,
    clips: [
      { slug: '1-four-tags-nested-like-dolls', title: 'Four tags, nested like dolls',
        desc: 'Builds the smallest table: a table tag, a row, and two cells, each on its own indented line so you can see what sits inside what.',
        facts: [['table', 'the outer wrapper'], ['tr', 'one row, left to right'], ['th / td', 'one cell']],
        intro: 'A table is boxes inside boxes: a table, rows, and cells.',
        outro: 'table holds rows. tr holds cells. Close them in reverse order.',
        recap: ['<code>table</code> is the outer wrapper', '<code>tr</code> is one <b>row</b>', '<code>th</code> and <code>td</code> are <b>cells</b>', 'Cells go <b>inside</b> a row, rows inside the table'],
        tryit: 'Type a table with one row and two cells, each tag on its own indented line.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The table', insert: '\n  <table>', preview: false,
            caption: 'Start with <code>&lt;table&gt;</code>. Everything else lives inside it.',
            points: [{ at: '<table>', sub: '<table>', label: 'The master wrapper', t: 400, d: 2600 }] },
          { concept: 'A row', insert: '\n    <tr>', preview: false,
            caption: '<code>&lt;tr&gt;</code> is a table row, one step in. Only cells go directly inside a row.',
            points: [{ at: '<tr>', sub: '<tr>', label: 'One row', t: 400, d: 2600 }] },
          { concept: 'A cell', insert: '\n      <td>Maya</td>', preview: true,
            caption: '<code>&lt;td&gt;</code> is one cell, one more step in.',
            points: [{ at: '<td>', sub: '<td>Maya</td>', label: 'One cell, indented', t: 400, d: 2600 }, { target: 'view', sel: 'td', label: 'The cell', t: 3100, d: 2400 }] },
          { concept: 'Another cell', insert: '\n      <td>980</td>', preview: true,
            caption: 'A second cell, beside the first. A row goes left to right.',
            points: [{ target: 'view', sel: 'td:nth-of-type(2)', label: 'Next to Maya', t: 400, d: 2800 }] },
          { concept: 'Close the row', insert: '\n    </tr>', preview: true,
            caption: 'Close the row, lined up with where it opened.',
            points: [{ at: '</tr>', sub: '</tr>', label: 'Row closes', t: 400, d: 2600 }] },
          { concept: 'Close the table', insert: '\n  </table>', preview: true,
            caption: 'Then close the table. Last opened, first closed.',
            points: [{ at: '</table>', sub: '</table>', label: 'Table closes last', t: 400, d: 2600 }],
            pop: { kind: 'rule', side: 'left', tag: 'NESTING', title: 'Dolls inside dolls', text: '<b>table</b> holds <b>tr</b> holds <b>td</b>. The indent shows how deep each tag is.', delay: 3400 } }
        ] },

      { slug: '2-build-a-table-one-row-at-a-time', title: 'Build a table one row at a time',
        desc: 'Builds a leaderboard top to bottom: a header row, then a row for each player, each cell dropped in left to right.',
        facts: [['Order', 'one row at a time, top to bottom'], ['Within a row', 'cells left to right'], ['Rule', 'you never build a column directly']],
        intro: 'You never build a column. You build one row at a time.',
        outro: 'Rows top to bottom, cells left to right.',
        recap: ['Build <b>one row at a time</b>', 'Fill each row <b>left to right</b>', 'A column is just the same position in every row', 'Header row first'],
        tryit: 'Build a three-column leaderboard with a header and two players.',
        base: P + '\n  <table>', timing: SLOW,
        steps: [
          { concept: 'Header row', insert: '\n    <tr>\n      <th>Rank</th>\n      <th>Player</th>\n      <th>Score</th>\n    </tr>', preview: true,
            caption: 'The header row first: three <code>th</code> cells, left to right.',
            points: [{ at: '<th>Rank', sub: '<th>Rank</th>', label: 'Column 1', t: 400, d: 2000 }, { at: '<th>Player', sub: '<th>Player</th>', label: 'Column 2', t: 2600, d: 2000 }, { at: '<th>Score', sub: '<th>Score</th>', label: 'Column 3', t: 4800, d: 2000 }] },
          { concept: 'Row two: Maya', insert: '\n    <tr>\n      <td>1</td>\n      <td>Maya</td>\n      <td>980</td>\n    </tr>', preview: true,
            caption: 'Next row: three <code>td</code> cells. Rank, player, score, in the same order as the header.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(2)', label: 'Row two', t: 3300, d: 2800 }] },
          { concept: 'Row three: Jo', insert: '\n    <tr>\n      <td>2</td>\n      <td>Jo</td>\n      <td>940</td>\n    </tr>', preview: true,
            caption: 'Another row. Each player is one row.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(3)', label: 'Row three', t: 3300, d: 2800 }] },
          { concept: 'Close the table', insert: '\n  </table>', preview: true,
            caption: 'Close the table. The columns line up by themselves because each row has the same cells in the same order.',
            points: [{ target: 'view', sel: 'table', label: 'Columns line up', t: 400, d: 3000 }],
            pop: { kind: 'why', side: 'left', title: 'Columns are automatic', text: 'You never type a column. Cell 1 of every row makes column 1.', delay: 3600 } }
        ] },

      { slug: '3-th-versus-td', title: 'th versus td: header or data?',
        desc: 'Compares a header cell and a data cell: th is bold and centered by default and tells screen readers it is a title, td is plain data. Then swaps one td to a th.',
        facts: [['th', 'table header: bold and centered'], ['td', 'table data: plain'], ['Screen readers', 'announce th as a header']],
        intro: 'Two cell tags: th for titles, td for data. What is the difference?',
        outro: 'th is a title cell. td is data.',
        recap: ['<code>th</code> is a <b>header</b>: bold and centered', '<code>td</code> is <b>data</b>: plain', 'Headers usually fill the first row', 'Screen readers announce <code>th</code> as a header'],
        tryit: 'Make one cell a th and one a td and compare how they look.',
        base: P + html([[['th', 'Rank'], ['th', 'Player']], [['td', '1'], ['td', 'Maya']], [['td', '2'], ['td', 'Jo']]]), timing: SLOW,
        steps: [
          { concept: 'th: the header', insert: '', preview: true, hold: 500,
            caption: 'The top row uses <code>th</code>. Bold, and centered over the column.',
            points: [{ at: '<th>Rank', sub: '<th>Rank</th>', label: 'th: a title cell', t: 400, d: 2800 }, { target: 'view', sel: 'th', label: 'Bold and centered', t: 3400, d: 2800 }] },
          { concept: 'td: the data', insert: '', preview: true, hold: 500,
            caption: 'The rows below use <code>td</code>. Plain, left-aligned data.',
            points: [{ at: '<td>1', sub: '<td>1</td>', label: 'td: plain data', t: 400, d: 2800 }, { target: 'view', sel: 'td', label: 'Plain', t: 3400, d: 2600 }],
            pop: { kind: 'why', side: 'left', title: 'Titles versus data', text: 'A column title is <b>th</b>. Everything else in the column is <b>td</b>.', delay: 3600 } },
          { concept: 'Swap a td to a th', after: '<td>1</td>', erase: 10, insert: '<th>1</th>', preview: true,
            caption: 'Change one data cell to a <code>th</code>. It turns bold and centered, because that is what a header cell looks like.',
            points: [{ at: '<th>1</th>', sub: '<th>1</th>', label: 'Now a header cell', t: 400, d: 2800 }, { target: 'view', sel: 'tr:nth-of-type(2) th', label: 'Bold and centered', t: 3300, d: 2800 }],
            pop: { kind: 'tip', side: 'left', title: 'Use th for titles', text: 'Screen readers announce a <code>th</code> as a header, even when it looks identical to a sighted user.', delay: 6400 } }
        ] },

      { slug: '4-every-row-needs-the-same-number-of-cells', title: 'Every row needs the same number of cells',
        desc: 'Leaves a cell out of one row and watches the table misalign, then adds the missing cell. The golden rule of tables.',
        facts: [['Rule', 'every row has the same number of cells'], ['Bug', 'a missing cell shifts the row'], ['Fix', 'add the missing cell']],
        intro: 'The golden rule of tables. Break it and watch.',
        outro: 'Same number of cells in every row, every time.',
        recap: ['Every row needs the <b>same number</b> of cells', 'A missing cell leaves a hole at the end', 'Count the cells in each row', 'Fix it by adding the missing cell'],
        tryit: 'Leave one cell out of a row, look at the table, and fix it.',
        base: P + htmlS([[['th', 'Rank'], ['th', 'Player'], ['th', 'Score']], [['td', '1'], ['td', 'Maya'], ['td', '980']], [['td', '2'], ['td', 'Jo']]], 'border-collapse: collapse;', CS), timing: SLOW,
        steps: [
          { concept: 'Three header cells', insert: '', preview: true, hold: 500,
            caption: 'The header row has three cells, so the table has three columns.',
            points: [{ target: 'view', sel: 'tr', label: '3 cells', t: 500, d: 2800 }] },
          { concept: 'Row one: 3 cells', insert: '', preview: true, hold: 400,
            caption: 'Maya\'s row has three cells too. This one is fine.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(2)', label: '3 cells: fine', t: 500, d: 2800 }] },
          { concept: 'Row two: only 2', insert: '', preview: true, hold: 400,
            caption: 'Jo\'s row has only two cells. Look at the right end: the table has a hole.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(3)', label: 'Only 2 cells: a hole', t: 500, d: 3200 }],
            pop: { kind: 'warn', side: 'left', title: 'The grid breaks', text: 'A row with fewer cells leaves a gap, and the borders no longer form a clean grid.', delay: 700 } },
          { concept: 'Add the missing cell', after: 'Jo</td>', insert: '\n      <td style="border: 1px solid black;">940</td>', preview: true,
            caption: 'Add the missing score cell. Now every row has three cells and the grid is whole.',
            points: [{ at: '940', sub: '940', label: 'The missing cell', t: 400, d: 2600 }, { target: 'view', sel: 'tr:nth-of-type(3)', label: 'A whole grid', t: 3100, d: 3000 }] }
        ] },

      { slug: '5-add-borders-to-see-the-grid', title: 'Add borders to see the grid',
        desc: 'A table has no borders by default. Adds a border to each cell, one at a time, until the grid shows.',
        facts: [['Default', 'no borders'], ['Property', 'border on each td and th'], ['Example', 'border: 1px solid black;']],
        intro: 'By default a table shows no lines. Let us draw the grid.',
        outro: 'Borders go on the cells, one style per cell.',
        recap: ['A table has <b>no borders</b> by default', 'Put <code>border</code> on each <code>th</code> and <code>td</code>', 'Same border shorthand as before: size, style, color', 'Every cell needs its own'],
        tryit: 'Give every cell of a small table a 1px solid border.',
        base: P + html(R2), timing: SLOW,
        steps: [{ concept: 'No lines yet', insert: '', preview: true, hold: 500,
          caption: 'The table has the right cells, but no lines at all.',
          points: [{ target: 'view', sel: 'table', label: 'No borders by default', t: 500, d: 3000 }] }
        ].concat(eachCell(R2, CS, 'Border')).concat([{ concept: 'Double lines?', insert: '', preview: true, hold: 500,
          caption: 'Look closely: every cell has its own frame, and they sit apart with a small gap between them. The next video fixes that.',
          points: [{ target: 'view', sel: 'table', label: 'Gaps between the cells', t: 500, d: 3000 }],
          pop: { kind: 'tip', side: 'left', title: 'Each cell has its own frame', text: 'Borders go on the <b>cells</b>, not the table. By default each cell keeps its own frame with a gap between.', delay: 700 } }]) },

      { slug: '6-border-collapse-separate-versus-collapse', title: 'border-collapse: separate versus collapse',
        desc: 'Shows both border-collapse values on the same table: separate (the default, with gaps) and collapse (one shared line), plus border-spacing for the gaps.',
        facts: [['separate', 'default: each cell has its own frame'], ['collapse', 'neighbors share one line'], ['border-spacing', 'the gap, only with separate']],
        intro: 'Two ways a table can draw its borders. Compare them.',
        outro: 'collapse gives one clean line. separate leaves a gap you can size.',
        recap: ['<code>border-collapse: separate;</code> is the <b>default</b>', '<code>border-collapse: collapse;</code> merges borders into <b>one line</b>', '<code>border-spacing</code> sizes the gap when separate', 'Most tables use <code>collapse</code>'],
        tryit: 'Try separate, collapse, and border-spacing: 10px on the same table.',
        base: P + htmlS(R2, '', 'border: 2px solid black; padding: 6px;'), timing: SLOW,
        steps: [
          { concept: 'separate (default)', insert: '', preview: true, hold: 500,
            caption: 'This table uses the default, <code>separate</code>: every cell has its own frame, with a gap.',
            points: [{ target: 'view', sel: 'table', label: 'Gaps between frames', t: 500, d: 3200 }] },
          { concept: 'collapse', after: '<table', insert: ' style="border-collapse: collapse;"', preview: true,
            caption: 'Add <code>border-collapse: collapse;</code> to the table. Neighboring borders merge into one line.',
            points: [{ at: '<table style', sub: 'border-collapse: collapse;', label: 'collapse', t: 400, d: 2800 }, { target: 'view', sel: 'table', label: 'One shared line', t: 3300, d: 3000 }],
            pop: { kind: 'why', side: 'left', title: 'Clean grid lines', text: 'With <b>collapse</b>, two touching cells share one border instead of drawing two.', delay: 6500 } },
          { concept: 'separate again', after: 'border-collapse: collapse', erase: 8, insert: 'separate', preview: true,
            caption: 'Change it to <code>separate</code>: the same as the default. The gaps come back.',
            points: [{ at: '<table style', sub: 'separate', label: 'separate', t: 400, d: 2600 }, { target: 'view', sel: 'table', label: 'Gaps again', t: 3100, d: 2800 }] },
          { concept: 'border-spacing', after: 'border-collapse: separate;', insert: ' border-spacing: 10px;', preview: true,
            caption: 'With <code>separate</code> you can size the gap: <code>border-spacing: 10px;</code>.',
            points: [{ at: '<table style', sub: 'border-spacing: 10px;', label: 'Bigger gaps', t: 400, d: 2800 }, { target: 'view', sel: 'table', label: '10px gaps', t: 3300, d: 3000 }],
            pop: { kind: 'tip', side: 'left', title: 'Spacing needs separate', text: '<code>border-spacing</code> only works with <code>separate</code>. With <code>collapse</code> there is no gap to size.', delay: 6500 } }
        ] },

      { slug: '7-padding-inside-cells', title: 'Padding inside cells',
        desc: 'Adds padding to each cell of a bordered table, so the words are not squeezed against the lines.',
        facts: [['Property', 'padding on each td and th'], ['Example', 'padding: 12px;'], ['Without', 'words touch the borders']],
        intro: 'The words are touching the lines. Give each cell breathing room.',
        outro: 'Padding on every cell makes a table easy to read.',
        recap: ['Cells have <b>no padding</b> by default', '<code>padding: 12px;</code> adds room inside each cell', 'Put it on every <code>th</code> and <code>td</code>', 'Same padding rules as any box'],
        tryit: 'Add 12px of padding to every cell of a small table.',
        base: P + htmlS(R2, 'border-collapse: collapse;', CS), timing: SLOW,
        steps: [{ concept: 'No padding', insert: '', preview: true, hold: 500,
          caption: 'The words sit right against the borders.',
          points: [{ target: 'view', sel: 'table', label: 'Cramped', t: 500, d: 3000 }] }
        ].concat(addEach(R2, CS, ' padding: 12px;', 'Padding', 'Add <code>padding: 12px;</code> to')).concat([{ concept: 'Roomy', insert: '', preview: true, hold: 500,
          caption: 'Every cell now has 12px of room around its words.',
          points: [{ target: 'view', sel: 'table', label: 'Easy to read', t: 500, d: 3000 }],
          pop: { kind: 'tip', side: 'left', title: 'Same as any box', text: 'Padding in a cell works like padding anywhere: <code>padding: 12px 20px;</code> is up and down, then left and right.', delay: 700 } }]) },

      { slug: '8-align-text-in-cells', title: 'Align text in cells: left, center, right',
        desc: 'Uses text-align on table rows to push the numbers to the right, center a row, and keep the rest left-aligned.',
        facts: [['Property', 'text-align'], ['Values', 'left, center, right'], ['Where', 'on a tr to affect its cells']],
        intro: 'Numbers look best on the right. Words look best on the left. Control it.',
        outro: 'text-align on a row aligns every cell in it.',
        recap: ['<code>text-align</code> works inside cells', 'Values: <code>left</code>, <code>center</code>, <code>right</code>', 'Put it on a <code>tr</code> to align the whole row', 'Or on a single cell'],
        tryit: 'Right-align one row and center another.',
        base: P + htmlS(R3, 'border-collapse: collapse; width: 100%;', 'border: 1px solid black; padding: 8px;'), timing: SLOW,
        steps: [
          { concept: 'Default alignment', insert: '', preview: true, hold: 500,
            caption: 'By default the header cells are centered and the data cells are left-aligned.',
            points: [{ target: 'view', sel: 'th', label: 'Centered', t: 500, d: 2400 }, { target: 'view', sel: 'tr:nth-of-type(2) td', label: 'Left-aligned', t: 3100, d: 2600 }] },
          { concept: 'Right-align a row', after: 'Score</th>\n    </tr>\n    <tr', insert: ' style="text-align: right;"', preview: true,
            caption: 'Put <code>text-align: right;</code> on Maya\'s <code>tr</code>. Every cell in the row moves to the right edge of its cell.',
            points: [{ at: '<tr style', sub: 'text-align: right;', label: 'right', t: 400, d: 2600 }, { target: 'view', sel: 'tr:nth-of-type(2)', label: 'Pushed right', t: 3100, d: 3000 }] },
          { concept: 'Center a row', after: '980</td>\n    </tr>\n    <tr', insert: ' style="text-align: center;"', preview: true,
            caption: 'Put <code>text-align: center;</code> on Jo\'s row. Those cells center.',
            points: [{ at: '<tr style', sub: 'text-align: center;', label: 'center', t: 400, d: 2600 }, { target: 'view', sel: 'tr:nth-of-type(3)', label: 'Centered', t: 3100, d: 3000 }],
            pop: { kind: 'tip', side: 'left', title: 'One property, one row', text: 'Style the <code>tr</code> and every cell in it follows. No need to style each cell.', delay: 6400 } }
        ] },

      { slug: '9-vertical-align-in-cells', title: 'Vertical alignment in cells: middle, top, bottom',
        desc: 'Puts a short cell beside a tall one and uses vertical-align to place its words at the middle (the default), top and bottom.',
        facts: [['Default', 'middle'], ['top', 'words at the top of the cell'], ['bottom', 'words at the bottom']],
        intro: 'When one cell is taller than its neighbor, where do the short words go?',
        outro: 'Cells center vertically by default. vertical-align picks top, middle or bottom.',
        recap: ['Cells are <b>middle</b> aligned by default', '<code>vertical-align: top;</code> puts words at the top', '<code>vertical-align: bottom;</code> puts them at the bottom', 'It matters when a cell is taller than its neighbor'],
        tryit: 'Make one tall cell and try all three vertical-align values on its short neighbor.',
        base: P + '\n  <table style="border-collapse: collapse;">\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">Line one<br>Line two<br>Line three<br>Line four</td>\n      <td style="border: 1px solid black; padding: 8px; background-color: lightblue;">Short</td>\n    </tr>\n  </table>', timing: SLOW,
        steps: [
          { concept: 'Middle (default)', insert: '', preview: true, hold: 500,
            caption: 'The tall cell has four lines. The short cell\'s word sits in the <b>middle</b>: the default.',
            points: [{ target: 'view', sel: 'td', label: 'The tall cell', t: 500, d: 2400 }, { target: 'view', sel: 'td:nth-of-type(2)', label: 'Middle by default', t: 3100, d: 2800 }] },
          { concept: 'vertical-align: top', after: 'background-color: lightblue;', insert: ' vertical-align: top;', preview: true,
            caption: '<code>vertical-align: top;</code> sends the word to the top of its cell.',
            points: [{ at: 'Short', sub: 'vertical-align: top;', label: 'top', t: 400, d: 2600 }, { target: 'view', sel: 'td:nth-of-type(2)', label: 'At the top', t: 3100, d: 2800 }] },
          { concept: 'vertical-align: bottom', after: 'vertical-align: top', erase: 3, insert: 'bottom', preview: true,
            caption: 'Change it to <code>bottom</code>: the word drops to the bottom of the cell.',
            points: [{ at: 'Short', sub: 'vertical-align: bottom;', label: 'bottom', t: 400, d: 2600 }, { target: 'view', sel: 'td:nth-of-type(2)', label: 'At the bottom', t: 3100, d: 2800 }] },
          { concept: 'vertical-align: middle', after: 'vertical-align: bottom', erase: 6, insert: 'middle', preview: true,
            caption: 'And <code>middle</code>, written out: the same as the default.',
            points: [{ at: 'Short', sub: 'vertical-align: middle;', label: 'middle', t: 400, d: 2600 }, { target: 'view', sel: 'td:nth-of-type(2)', label: 'In the middle', t: 3100, d: 2800 }],
            pop: { kind: 'key', side: 'left', tag: 'THREE VALUES', title: 'top, middle, bottom', text: 'Table cells use the same <code>vertical-align</code> idea as div columns.', delay: 6400 } }
        ] },

      { slug: '10-color-a-header-and-stripe-the-rows', title: 'Color a header row and stripe the rows',
        desc: 'Puts a dark background and white letters on the header row, then adds colored rows so the table is easy to scan.',
        facts: [['Header', 'tr with background-color and color'], ['Stripes', 'a background on every other row'], ['Winner', 'one row in gold']],
        intro: 'Color makes a table easy to scan. Style the rows.',
        outro: 'Style the tr and every cell inside follows.',
        recap: ['<code>background-color</code> and <code>color</code> on a <code>tr</code> style the whole row', 'A dark header with white letters stands out', 'Alternate colors help the eye follow a row', 'Highlight one row for the winner'],
        tryit: 'Give a leaderboard a dark header row and a gold winner row.',
        base: P + htmlS(R4, 'border-collapse: collapse; width: 100%;', 'border: 1px solid black; padding: 8px;'), timing: SLOW,
        steps: [
          { concept: 'A plain table', insert: '', preview: true, hold: 500,
            caption: 'A bordered table with padding, but no color.',
            points: [{ target: 'view', sel: 'table', label: 'Plain', t: 500, d: 2800 }] },
          { concept: 'Dark header row', after: '<tr', insert: ' style="background-color: #1B2A4A; color: white;"', preview: true,
            caption: 'Put a dark background and white letters on the header <code>tr</code>. Every header cell follows.',
            points: [{ at: '<tr style', sub: 'background-color: #1B2A4A; color: white;', label: 'Style the row', t: 400, d: 3000 }, { target: 'view', sel: 'tr', label: 'A dark header', t: 3600, d: 2800 }],
            pop: { kind: 'why', side: 'left', title: 'Style the row, not each cell', text: 'A style on the <code>tr</code> reaches every cell in that row.', delay: 6600 } },
          { concept: 'Winner in gold', after: 'Score</th>\n    </tr>\n    <tr', insert: ' style="background-color: gold;"', preview: true,
            caption: 'Highlight the winner\'s row in gold.',
            points: [{ at: '<tr style', sub: 'background-color: gold;', label: 'Gold row', t: 400, d: 2600 }, { target: 'view', sel: 'tr:nth-of-type(2)', label: 'The winner', t: 3100, d: 2800 }] },
          { concept: 'Stripe', after: '980</td>\n    </tr>\n    <tr', insert: ' style="background-color: #EEF1F5;"', preview: true,
            caption: 'A pale gray on the next row.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(3)', label: 'Pale gray', t: 3300, d: 2800 }] },
          { concept: 'Third row', after: '940</td>\n    </tr>\n    <tr', insert: ' style="background-color: white;"', preview: true,
            caption: 'And white for the last row. Alternating colors help the eye follow a line across.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(4)', label: 'White', t: 3300, d: 2800 }],
            pop: { kind: 'tip', side: 'left', title: 'Zebra stripes', text: 'Alternating row colors make long tables easy to read.', delay: 6400 } }
        ] },

      { slug: '11-table-and-column-widths', title: 'Table and column widths',
        desc: 'Sets the table width to 100%, 50% and a fixed 300px, then sets one column wider with a width on its header cell.',
        facts: [['Default', 'as wide as the content'], ['Table', 'width: 100%, 50% or 300px'], ['Column', 'width on a th or td']],
        intro: 'A table is only as wide as it needs to be. You can change that.',
        outro: 'Set the table width, then a column width if you need one.',
        recap: ['By default a table shrinks to its content', '<code>width: 100%;</code> fills the row', '<code>width: 50%;</code> or <code>300px</code> are other sizes', 'A <code>width</code> on a header cell sets that column'],
        tryit: 'Make a table fill the page, then give one column half the width.',
        base: P + htmlS(R3, 'border-collapse: collapse;', 'border: 1px solid black; padding: 8px;'), timing: SLOW,
        steps: [
          { concept: 'Shrink to content', insert: '', preview: true, hold: 500,
            caption: 'The table is only as wide as its words.',
            points: [{ target: 'view', sel: 'table', label: 'As small as it can be', t: 500, d: 3000 }] },
          { concept: 'width: 100%', after: 'border-collapse: collapse;', insert: ' width: 100%;', preview: true,
            caption: 'Add <code>width: 100%;</code>. The table fills the whole row.',
            points: [{ at: '<table style', sub: 'width: 100%;', label: 'Full row', t: 400, d: 2600 }, { target: 'view', sel: 'table', label: 'Fills the page', t: 3100, d: 2800 }] },
          { concept: 'width: 50%', after: 'width: 100%', erase: 4, insert: '50%', preview: true,
            caption: 'Change it to <code>50%</code>. Half the row.',
            points: [{ target: 'view', sel: 'table', label: 'Half the row', t: 3300, d: 2800 }] },
          { concept: 'width: 300px', after: 'width: 50%', erase: 3, insert: '300px', preview: true,
            caption: 'Or a fixed <code>300px</code>.',
            points: [{ target: 'view', sel: 'table', label: 'Exactly 300px', t: 3300, d: 2800 }] },
          { concept: 'Back to 100%', after: 'width: 300px', erase: 5, insert: '100%', preview: true,
            caption: 'Back to <code>100%</code> so we can set one column.',
            points: [{ target: 'view', sel: 'table', label: 'Full row again', t: 3300, d: 2400 }] },
          { concept: 'A wide column', after: '<th style="border: 1px solid black; padding: 8px;', insert: ' width: 60%;', preview: true,
            caption: 'Put <code>width: 60%;</code> on the first header cell. That whole column takes 60% of the table.',
            points: [{ at: '<th style', sub: 'width: 60%;', label: 'Column width', t: 400, d: 2600 }, { target: 'view', sel: 'th', label: 'A wide first column', t: 3100, d: 3000 }],
            pop: { kind: 'rule', side: 'left', title: 'One cell sets the column', text: 'A width on one header cell is enough: the rest of that column follows it.', delay: 6400 } }
        ] },

      { slug: '12-colspan-one-cell-across-columns', title: 'colspan: one cell across several columns',
        desc: 'Adds a title row with one cell, which only fills one column, then uses colspan to stretch it across all three, and shows colspan with other numbers.',
        facts: [['Attribute', 'colspan'], ['Meaning', 'how many columns the cell spans'], ['Rule', 'the row must still add up to the full width']],
        intro: 'Sometimes one cell should stretch across the whole table, like a title.',
        outro: 'colspan stretches a cell across columns. Count: the row must still add up.',
        recap: ['<code>colspan="3"</code> makes a cell span <b>3 columns</b>', 'Great for a title row', 'A row of one cell with colspan 3 still adds up to 3', 'It is an <b>attribute</b>, written in the opening tag'],
        tryit: 'Add a title row to a three-column table with colspan.',
        base: P + htmlS(R3, 'border-collapse: collapse; width: 100%;', 'border: 1px solid black; padding: 8px;'), timing: SLOW,
        steps: [
          { concept: 'A table with 3 columns', insert: '', preview: true, hold: 500,
            caption: 'A three-column table. We want a title across the top.',
            points: [{ target: 'view', sel: 'tr', label: '3 columns', t: 500, d: 2600 }] },
          { concept: 'A title row, no colspan', after: 'width: 100%;">', insert: '\n    <tr>\n      <th style="border: 1px solid black; padding: 8px;">Leaderboard</th>\n    </tr>', preview: true,
            caption: 'Add a new first row with one <code>th</code>. It only fills the first column.',
            points: [{ at: 'Leaderboard', sub: '<th', label: 'One cell, one column', t: 400, d: 2600 }, { target: 'view', sel: 'tr', label: 'Stuck in column 1', t: 3100, d: 3000 }] },
          { concept: 'colspan="3"', after: '<th style="border: 1px solid black; padding: 8px;"', insert: ' colspan="3"', preview: true,
            caption: 'Add <code>colspan="3"</code> to that cell. It stretches across all three columns.',
            points: [{ at: 'Leaderboard', sub: 'colspan="3"', label: 'Span 3 columns', t: 400, d: 2800 }, { target: 'view', sel: 'th', label: 'Across the whole table', t: 3300, d: 3000 }],
            pop: { kind: 'rule', side: 'left', title: 'Count the columns', text: 'The title row has <b>one cell that counts as three</b>, so it still adds up to the table\'s three columns.', delay: 6600 } },
          { concept: 'colspan="2"', after: 'colspan="3', erase: 1, insert: '2', preview: true,
            caption: 'Try <code>colspan="2"</code>. The cell covers two columns and leaves the third empty.',
            points: [{ at: 'Leaderboard', sub: 'colspan="2"', label: 'Span 2 columns', t: 400, d: 2800 }, { target: 'view', sel: 'th', label: 'Only two columns wide', t: 3300, d: 3000 }],
            pop: { kind: 'warn', side: 'left', title: 'A hole', text: 'Two columns plus no cell for the third leaves a gap. Every row should add up to the same number.', delay: 6600 } },
          { concept: 'Back to 3', after: 'colspan="2', erase: 1, insert: '3', preview: true,
            caption: 'Back to <code>colspan="3"</code>: the row adds up and the grid is whole again.',
            points: [{ target: 'view', sel: 'th', label: 'Whole again', t: 400, d: 2800 }] }
        ] },

      { slug: '13-rowspan-one-cell-down-rows', title: 'rowspan: one cell down several rows',
        desc: 'Merges two matching cells in a column into one tall cell with rowspan, and removes the extra cell from the second row.',
        facts: [['Attribute', 'rowspan'], ['Meaning', 'how many rows the cell spans'], ['Then', 'delete the cell it replaces in the rows below']],
        intro: 'colspan goes across. rowspan goes down. Two rows say Red: merge them.',
        outro: 'rowspan merges cells down a column. Remove the duplicate cell below.',
        recap: ['<code>rowspan="2"</code> makes a cell span <b>2 rows</b>', 'Remove the cell it replaces from the row below', 'colspan is across, rowspan is down', 'Both are <b>attributes</b>'],
        tryit: 'Merge two cells that say the same thing using rowspan.',
        base: P + htmlS([[['th', 'Team'], ['th', 'Player'], ['th', 'Score']], [['td', 'Red'], ['td', 'Maya'], ['td', '980']], [['td', 'Red'], ['td', 'Jo'], ['td', '940']]], 'border-collapse: collapse;', 'border: 1px solid black; padding: 8px;'), timing: SLOW,
        steps: [
          { concept: 'Two Red cells', insert: '', preview: true, hold: 500,
            caption: 'Both players are on the Red team, so the word Red appears twice.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(2) td', label: 'Red', t: 500, d: 2400 }, { target: 'view', sel: 'tr:nth-of-type(3) td', label: 'Red again', t: 3100, d: 2400 }] },
          { concept: 'rowspan="2"', after: 'Score</th>\n    </tr>\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;"', insert: ' rowspan="2"', preview: true,
            caption: 'Add <code>rowspan="2"</code> to the first Red cell. It reaches down through two rows.',
            points: [{ at: 'Red</td>', sub: 'rowspan="2"', label: 'Span 2 rows', t: 400, d: 2800 }, { target: 'view', sel: 'tr:nth-of-type(2) td', label: 'Now two rows tall', t: 3300, d: 3000 }] },
          { concept: 'Remove the duplicate', after: '<tr>\n      <td style="border: 1px solid black; padding: 8px;">Red</td>', erase: 66, insert: '', preview: true,
            caption: 'The tall cell already covers the second row, so delete the second Red cell. Otherwise that row would have an extra cell.',
            points: [{ at: 'Jo', sub: 'Jo', label: 'Row two: only two cells now', t: 400, d: 2800 }, { target: 'view', sel: 'tr:nth-of-type(3)', label: 'The grid still fits', t: 3300, d: 3000 }],
            pop: { kind: 'rule', side: 'left', title: 'Delete the cell below', text: 'The merged cell takes the place of the one beneath it. <b>Remove that cell</b> or the row will have too many.', delay: 6600 } }
        ] },

      { slug: '14-put-links-images-and-lists-in-a-cell', title: 'Put links, pictures and lists inside a cell',
        desc: 'Shows that a td can hold other tags: a link, a picture and a list, with the list typed on separate indented lines.',
        facts: [['Link', 'a inside a td'], ['Picture', 'img inside a td'], ['List', 'ul inside a td, indented']],
        intro: 'A cell can hold more than words. Put other tags inside it.',
        outro: 'A cell can hold any other tag.',
        recap: ['A <code>td</code> can hold a <b>link</b>', 'Or a <b>picture</b>', 'Or a whole <b>list</b>', 'Indent the tags inside the cell'],
        tryit: 'Put a link, a picture and a short list in three cells.',
        base: P + '\n  <table style="border-collapse: collapse;">\n    <tr>\n      <th style="border: 1px solid black; padding: 8px;">Item</th>\n      <th style="border: 1px solid black; padding: 8px;">Extra</th>\n    </tr>\n  </table>', timing: SLOW,
        steps: [
          { concept: 'A link in a cell', after: 'Extra</th>\n    </tr>', insert: '\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">Store</td>\n      <td style="border: 1px solid black; padding: 8px;"><a href="https://www.wikipedia.org">View Store</a></td>\n    </tr>', preview: true,
            caption: 'A link inside a cell: <code>&lt;a&gt;</code> sits between the <code>td</code> tags.',
            points: [{ at: 'View Store', sub: '<a href="https://www.wikipedia.org">View Store</a>', label: 'A link inside the cell', t: 400, d: 3000 }, { target: 'view', sel: 'a', label: 'Clickable', t: 3600, d: 2400 }] },
          { concept: 'A picture in a cell', after: 'View Store</a></td>\n    </tr>', insert: '\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">Bell</td>\n      <td style="border: 1px solid black; padding: 8px;"><img src="bell.png" alt="A school bell" style="width: 50px;"></td>\n    </tr>', preview: true,
            caption: 'A picture inside a cell, sized with a width.',
            points: [{ at: 'bell.png', sub: '<img', label: 'A picture inside the cell', t: 400, d: 2800 }, { target: 'view', sel: 'img', label: 'In its cell', t: 3300, d: 2600 }] },
          { concept: 'A list in a cell', after: 'width: 50px;"></td>\n    </tr>', insert: '\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">Features</td>\n      <td style="border: 1px solid black; padding: 8px;">\n        <ul>\n          <li>Loud</li>\n          <li>Brass</li>\n        </ul>\n      </td>\n    </tr>', preview: true,
            caption: 'A whole list inside a cell. Each level is indented: <code>td</code>, then <code>ul</code>, then <code>li</code>.',
            points: [{ at: '<ul>', sub: '<ul>', label: 'The list, indented inside the td', t: 400, d: 3000 }, { target: 'view', sel: 'ul', label: 'A list in a cell', t: 3600, d: 2600 }],
            pop: { kind: 'rule', side: 'left', tag: 'NESTING', title: 'Indent inside the cell', text: 'A cell holding a list is nested three deep: <b>td</b> holds <b>ul</b> holds <b>li</b>. The indent shows it.', delay: 6400 } }
        ] },

      { slug: '15-build-the-leaderboard', title: 'Build the leaderboard',
        desc: 'Puts the whole lesson together: a table with a title row using colspan, a dark header row, three player rows, borders, padding and a gold winner.',
        facts: [['Tags', 'table, tr, th, td'], ['CSS', 'border-collapse, border, padding, background-color'], ['Attribute', 'colspan="3"']],
        intro: 'Everything from this lesson in one table: the leaderboard.',
        outro: 'Rows top to bottom, same number of cells, colspan for the title.',
        recap: ['<code>table</code>, <code>tr</code>, <code>th</code>, <code>td</code>', '<code>colspan</code> for the title', '<code>border-collapse: collapse</code>, borders and padding', 'Color a header row and the winner'],
        tryit: 'Build your own leaderboard with a title row, a header row and four players.',
        base: P, timing: SLOW,
        steps: [
          { concept: 'The table', insert: '\n  <table style="border-collapse: collapse; width: 100%;">', preview: false,
            caption: 'Open the table with <code>border-collapse: collapse;</code> and a full width.',
            points: [{ at: '<table', sub: 'border-collapse: collapse;', label: 'One clean grid', t: 400, d: 2600 }] },
          { concept: 'Title row (colspan)', insert: '\n    <tr style="background-color: #1B2A4A; color: white;">\n      <th colspan="3" style="border: 1px solid black; padding: 8px;">Leaderboard</th>\n    </tr>', preview: true,
            caption: 'A title row: one <code>th</code> with <code>colspan="3"</code>, on a dark row.',
            points: [{ at: 'Leaderboard', sub: 'colspan="3"', label: 'Across all three', t: 400, d: 2600 }, { target: 'view', sel: 'tr', label: 'The title', t: 3100, d: 2400 }] },
          { concept: 'Header row', insert: '\n    <tr style="background-color: #EEF1F5;">\n      <th style="border: 1px solid black; padding: 8px;">Rank</th>\n      <th style="border: 1px solid black; padding: 8px;">Player</th>\n      <th style="border: 1px solid black; padding: 8px;">Score</th>\n    </tr>', preview: true,
            caption: 'The header row: three <code>th</code> cells with a pale background.',
            points: [{ at: 'Rank', sub: '<th', label: 'Three header cells', t: 400, d: 2600 }, { target: 'view', sel: 'tr:nth-of-type(2)', label: 'Column titles', t: 3100, d: 2600 }] },
          { concept: 'Winner row', insert: '\n    <tr style="background-color: gold;">\n      <td style="border: 1px solid black; padding: 8px;">1</td>\n      <td style="border: 1px solid black; padding: 8px;">Maya</td>\n      <td style="border: 1px solid black; padding: 8px;">980</td>\n    </tr>', preview: true,
            caption: 'The winner, in a gold row. Three <code>td</code> cells to match the three columns.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(3)', label: 'The winner', t: 3300, d: 2600 }] },
          { concept: 'Two more players', insert: '\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">2</td>\n      <td style="border: 1px solid black; padding: 8px;">Jo</td>\n      <td style="border: 1px solid black; padding: 8px;">940</td>\n    </tr>\n    <tr>\n      <td style="border: 1px solid black; padding: 8px;">3</td>\n      <td style="border: 1px solid black; padding: 8px;">Sam</td>\n      <td style="border: 1px solid black; padding: 8px;">910</td>\n    </tr>', preview: true,
            caption: 'Two more rows. Always three cells each.',
            points: [{ target: 'view', sel: 'tr:nth-of-type(5)', label: 'Three cells every row', t: 3300, d: 2600 }] },
          { concept: 'Close the table', insert: '\n  </table>', preview: true,
            caption: 'Close the table. A finished leaderboard.',
            points: [{ at: '</table>', sub: '</table>', label: 'Done', t: 400, d: 2400 }, { target: 'view', sel: 'table', label: 'The leaderboard', t: 2900, d: 2800 }],
            pop: { kind: 'why', side: 'left', title: 'The whole lesson', text: 'Rows build the table. <b>Same number of cells</b> in each row. <b>colspan</b> for the title. Borders and padding on every cell.', delay: 6000 } }
        ] }
    ]
  });
})();
