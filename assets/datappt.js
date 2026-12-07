// PIN gate and rendering for the two Data PowerPoint pages. Holds no data: it all comes from /api/datappt.
(function () {
  var KEY = 'datapptPin';
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  var gate = document.getElementById('gate'), app = document.getElementById('app'), msg = document.getElementById('msg');

  function load(pin) {
    msg.textContent = 'Checking...';
    return fetch('/api/datappt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin: pin }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.error) { sessionStorage.removeItem(KEY); msg.textContent = d.error; return; }
        sessionStorage.setItem(KEY, pin);
        msg.textContent = '';
        gate.hidden = true; app.hidden = false;
        (document.body.dataset.page === 'report' ? report : links)(d);
      })
      .catch(function () { msg.textContent = 'Could not reach the server. Try again.'; });
  }
  document.getElementById('pinForm').addEventListener('submit', function (e) {
    e.preventDefault(); load(document.getElementById('pin').value.trim());
  });
  document.getElementById('lock').addEventListener('click', function () { sessionStorage.removeItem(KEY); location.reload(); });

  function links(d) {
    var list = document.getElementById('links');
    d.meta.links.forEach(function (l) {
      list.appendChild(el('li', {}, [l[1]
        ? el('a', { href: l[1], target: '_blank', rel: 'noopener noreferrer', text: l[0] })
        : el('span', { 'class': 'nolink', text: l[0] + ' (no link on the slide)' })]));
    });
  }

  var avg = function (qs) { return Math.round(qs.reduce(function (a, q) { return a + q.pct; }, 0) / qs.length); };
  function table(head, rows) {
    return el('div', { 'class': 'scroll' }, [el('table', {}, [
      el('thead', {}, [el('tr', {}, head.map(function (h) { return el('th', { text: h }); }))]),
      el('tbody', {}, rows.map(function (r) { return el('tr', {}, r.map(function (c) { return el('td', {}, [c instanceof Node ? c : String(c)]); })); }))
    ])]);
  }
  function question(q) {
    var opts = el('ul', { 'class': 'opts' }, Object.keys(q.opts).map(function (c) {
      return el('li', { 'class': q.key.indexOf(c) > -1 ? 'right' : '', text: c + '. ' + q.opts[c] + (q.key.indexOf(c) > -1 ? '  ✓' : '') });
    }));
    return el('div', {}, [el('div', { 'class': 'stem', text: q.stem }), opts, q.note ? el('div', { 'class': 'flag', text: q.note }) : null]);
  }

  function testBlock(t) {
    var qs = t.questions, box = el('div', { 'class': 'test' });
    box.appendChild(el('h4', { text: t.title }));
    var facts = [['Took it', t.taken], ['Class average', t.avg]];
    if (t.classes) facts.push(['By class', t.classes]);
    if (t.bands) facts.push(['Performance bands', t.bands]);
    box.appendChild(el('dl', {}, facts.reduce(function (a, f) { return a.concat([el('dt', { text: f[0] }), el('dd', { text: f[1] })]); }, [])));
    if (t.warn) box.appendChild(el('p', { 'class': 'flag', text: t.warn }));

    box.appendChild(el('h5', { text: 'Test blueprint: concepts' }));
    box.appendChild(table(['Concept', 'Questions', 'DOK 1', 'DOK 2', 'DOK 3', 'Average correct'], t.topics.map(function (tp) {
      var g = qs.filter(function (q) { return q.n >= tp[0] && q.n <= tp[1]; });
      return [tp[2], tp[0] === tp[1] ? tp[0] : tp[0] + '-' + tp[1]].concat([1, 2, 3].map(function (n) { return g.filter(function (q) { return q.dok === n; }).length; }), [avg(g) + '%']);
    })));

    box.appendChild(el('h5', { text: 'Results by DOK level' }));
    box.appendChild(table(['DOK level', 'Questions', 'Share of test', 'Average correct'], [1, 2, 3].map(function (n) {
      var g = qs.filter(function (q) { return q.dok === n; });
      return ['DOK ' + n, g.length, Math.round(100 * g.length / qs.length) + '%', g.length ? avg(g) + '%' : 'none on this test'];
    })));

    box.appendChild(el('h5', { text: 'Most-missed questions' }));
    var worst = qs.slice().sort(function (a, b) { return a.pct - b.pct || a.n - b.n; }).slice(0, 5);
    box.appendChild(table(['#', 'Correct', 'DOK', 'Question', 'Wrong choices picked (%)'], worst.map(function (q) {
      return [q.n, q.pct + '%', q.dok, question(q), q.wrong || '-'];
    })));

    var all = el('details', {}, [el('summary', { text: 'All ' + qs.length + ' questions with DOK and results' })]);
    all.appendChild(table(['#', 'DOK', 'Correct', 'Question', 'Wrong choices picked (%)'], qs.map(function (q) {
      return [q.n, q.dok, q.split ? q.pct + '% (' + q.split + ')' : q.pct + '%', question(q), q.wrong || '-'];
    })));
    box.appendChild(all);
    return box;
  }

  function report(d) {
    var root = document.getElementById('report');
    document.getElementById('updated').textContent = d.meta.updated;
    var rows = [];
    d.meta.courses.forEach(function (c) {
      c.units.forEach(function (u) {
        var t = u.test && d.tests[u.test];
        if (!t) return;
        var low = t.questions.slice().sort(function (a, b) { return a.pct - b.pct; })[0];
        rows.push([c.name, 'Unit ' + u.n, t.avg, t.taken, 'Q' + low.n + ' (' + low.pct + '%)',
          [1, 2, 3].map(function (n) { return t.questions.filter(function (q) { return q.dok === n; }).length; }).join(' / ')]);
      });
    });
    root.appendChild(el('h2', { text: 'All tests at a glance' }));
    root.appendChild(table(['Course', 'Unit', 'Average', 'Took it', 'Most missed', 'DOK 1 / 2 / 3'], rows));
    d.meta.courses.forEach(function (c) {
      var sec = el('section', {}, [el('h2', { text: c.name }), el('p', { text: 'Current unit: ' + c.current })]);
      c.units.forEach(function (u) {
        var box = el('details', { 'class': 'unit' }, [el('summary', { text: 'Unit ' + u.n + ': ' + u.title + (u.test ? '' : ' (no test yet)') })]);
        box.appendChild(el('h4', { text: 'Concepts covered' }));
        box.appendChild(el('ul', {}, u.concepts.map(function (x) { return el('li', { text: x }); })));
        if (u.test && d.tests[u.test]) box.appendChild(testBlock(d.tests[u.test]));
        else box.appendChild(el('p', { 'class': 'nolink', text: u.note }));
        sec.appendChild(box);
      });
      root.appendChild(sec);
    });
    window.addEventListener('beforeprint', function () { document.querySelectorAll('details.unit').forEach(function (x) { x.open = true; }); });
  }

  var saved = sessionStorage.getItem(KEY);
  if (saved) load(saved);
})();
