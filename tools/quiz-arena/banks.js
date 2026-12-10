/* Quiz Arena: question banks. Course -> unit -> lesson -> concepts and questions.
   Each lesson keeps its own bank (saved on the server). The teacher can use all the questions,
   or pick some: click one, then Shift+click another (or turn on Range) to add everything between.
   Questions can be edited, deleted, added, and sorted by difficulty: easy, medium, difficult, very hard. */
(function () {
  'use strict';
  var QA = (window.QA = window.QA || {});
  var DIFF = [['easy', 'Easy'], ['medium', 'Medium'], ['difficult', 'Difficult'], ['very hard', 'Very hard']];
  var RANK = { easy: 1, medium: 2, difficult: 3, 'very hard': 4 };
  var esc = QA.esc;

  function B() {
    return QA.S.banks || (QA.S.banks = {
      course: '', unit: '', lesson: '', lessonId: '', loading: false, error: '',
      filter: 'all', sort: 'easy', range: false, anchor: '', sel: {},
      qs: [], concepts: [], dirty: false
    });
  }
  var curriculum = function () { return window.QA_CURRICULUM || []; };
  function course(id) { return curriculum().filter(function (c) { return c.id === id; })[0] || null; }
  function unit(c, id) { return c ? (c.units.filter(function (u) { return u.id === id; })[0] || null) : null; }
  function lesson(u, id) { return u ? (u.lessons.filter(function (l) { return l.id === id; })[0] || null) : null; }
  function selected() { var b = B(); return b.lesson ? lesson(unit(course(b.course), b.unit), b.lesson) : null; }

  function diffLabel(d) { var f = DIFF.filter(function (x) { return x[0] === d; })[0]; return f ? f[1] : 'Medium'; }
  function diffOf(q) { return RANK[q.difficulty] ? q.difficulty : 'medium'; }

  /* the rows the teacher sees: filtered, then sorted */
  function visible() {
    var b = B();
    var list = b.qs.map(function (q, i) { return { q: q, i: i }; });
    if (b.filter !== 'all') list = list.filter(function (x) { return diffOf(x.q) === b.filter; });
    if (b.sort === 'easy') list.sort(function (a, c) { return RANK[diffOf(a.q)] - RANK[diffOf(c.q)] || a.i - c.i; });
    if (b.sort === 'hard') list.sort(function (a, c) { return RANK[diffOf(c.q)] - RANK[diffOf(a.q)] || a.i - c.i; });
    return list;
  }

  /* ---------- views ---------- */
  function crumbs() {
    var b = B(), c = course(b.course), u = unit(c, b.unit), l = lesson(u, b.lesson);
    var parts = ['<button class="crumb" data-act="banks-crumb" data-level="0">Question banks</button>'];
    if (c) parts.push('<button class="crumb" data-act="banks-crumb" data-level="1">' + esc(c.name) + '</button>');
    if (u) parts.push('<button class="crumb" data-act="banks-crumb" data-level="2">' + esc(u.name) + '</button>');
    if (l) parts.push('<span class="crumb now">' + esc(l.name) + '</span>');
    return '<div class="bank-crumbs">' + parts.join('<span class="sep">›</span>') + '</div>';
  }

  function cards(items, act, sub) {
    return '<div class="bank-cards">' + items.map(function (x) {
      return '<button class="bank-card" data-act="' + act + '" data-id="' + esc(x.id) + '">' +
        '<span class="bc-name">' + esc(x.name) + '</span>' +
        '<span class="bc-sub">' + sub(x) + '</span></button>';
    }).join('') + '</div>';
  }

  function lessonPage() {
    var b = B(), l = selected();
    if (b.loading) return '<div class="empty">Loading the question bank…</div>';
    var vis = visible();
    var total = b.qs.length;
    var counts = {}; DIFF.forEach(function (d) { counts[d[0]] = 0; });
    b.qs.forEach(function (q) { counts[diffOf(q)]++; });
    var nSel = Object.keys(b.sel).length;

    var chips = '<div class="bank-chips">' +
      ['all', 'easy', 'medium', 'difficult', 'very hard'].map(function (d) {
        var n = d === 'all' ? total : counts[d];
        return '<button class="chip' + (b.filter === d ? ' solid' : '') + '" data-act="banks-filter" data-v="' + d + '">' +
          (d === 'all' ? 'All' : diffLabel(d)) + ' (' + n + ')</button>';
      }).join('') + '</div>';
    var sorts = '<div class="bank-chips">' +
      [['easy', 'Easy → very hard'], ['hard', 'Very hard → easy'], ['bank', 'Bank order']].map(function (s) {
        return '<button class="chip' + (b.sort === s[0] ? ' solid' : '') + '" data-act="banks-sort" data-v="' + s[0] + '">' + s[1] + '</button>';
      }).join('') + '</div>';

    var rows = vis.map(function (x, n) {
      var q = x.q, on = !!b.sel[q.id];
      return '<div class="bank-row' + (on ? ' on' : '') + '" data-bank-row="1" data-id="' + esc(q.id) + '">' +
        '<span class="bank-tick">' + (on ? '✓' : '') + '</span>' +
        '<span class="bank-num">' + (n + 1) + '</span>' +
        '<div class="bank-body"><div class="bank-prompt">' + esc(q.prompt) + '</div>' +
          '<div class="bank-ans">Answer: ' + esc(q.choices[q.answer]) + ' · ' + (q.choices.length - 1) + ' wrong</div></div>' +
        '<span class="bank-diff d-' + diffOf(q).replace(' ', '-') + '">' + diffLabel(diffOf(q)) + '</span>' +
        '<button class="btn sm ghost bank-edit" data-act="banks-edit" data-id="' + esc(q.id) + '">Edit</button>' +
      '</div>';
    }).join('');

    var concepts = '<div class="bank-concepts"><div class="panel-title">Concepts in this lesson</div>' +
      '<div class="bank-chips">' + b.concepts.map(function (c, i) {
        return '<span class="chip concept">' + esc(c) + ' <button class="x" data-act="banks-concept-del" data-i="' + i + '" aria-label="Remove">×</button></span>';
      }).join('') + (b.concepts.length ? '' : '<span class="help">No concepts yet. Add the ones this lesson covers.</span>') + '</div>' +
      '<div class="row wrap" style="margin-top:8px"><input id="bk-concept" class="inp" placeholder="Add a concept, e.g. Loops" maxlength="120" style="max-width:280px">' +
      '<button class="btn sm" data-act="banks-concept-add">Add concept</button></div></div>';

    return '<div class="bank-lesson">' +
      '<div class="row between wrap"><div><h2 style="font-size:24px">' + esc(l ? l.name : '') + '</h2>' +
        '<p class="small muted">' + total + ' questions in this bank</p></div>' +
        '<div class="row wrap"><button class="btn" data-act="banks-new">+ Add question</button>' +
        '<button class="btn primary" data-act="banks-save">' + (b.dirty ? 'Save changes' : 'Saved') + '</button></div></div>' +
      (b.error ? '<div class="feedback bad" style="margin-top:10px"><p>' + esc(b.error) + '</p></div>' : '') +
      concepts +
      '<div class="sep"></div>' +
      '<div class="bank-tools">' + chips + sorts + '</div>' +
      '<div class="row wrap" style="margin:10px 0">' +
        '<button class="chip' + (b.range ? ' solid' : '') + '" data-act="banks-range">Range select: ' + (b.range ? 'on' : 'off') + '</button>' +
        '<span class="help">Click one question, then click another to select everything between. Shift+click works too.</span>' +
        '<span class="sp"></span>' +
        '<button class="btn sm ghost" data-act="banks-select-visible">Select all shown</button>' +
        '<button class="btn sm ghost" data-act="banks-clear">Clear selection</button></div>' +
      (vis.length ? '<div class="bank-list">' + rows + '</div>' : '<div class="empty">' + (total ? 'No questions at this difficulty.' : 'No questions yet. Add the first one.') + '</div>') +
      '<div class="bank-use">' +
        '<button class="btn primary lg" data-act="banks-use-all"' + (total ? '' : ' disabled') + '>Use all ' + total + ' questions</button>' +
        '<button class="btn primary lg" data-act="banks-use-sel"' + (nSel ? '' : ' disabled') + '>Use ' + nSel + ' selected</button>' +
      '</div></div>';
  }

  QA.renderBanks = function () {
    var b = B();
    var body;
    if (!b.course) {
      body = cards(curriculum(), 'banks-course', function (c) {
        var lessons = c.units.reduce(function (a, u) { return a + u.lessons.length; }, 0);
        return c.units.length + ' units · ' + lessons + ' lessons';
      });
    } else if (!b.unit) {
      var c = course(b.course);
      body = cards(c.units, 'banks-unit', function (u) { return u.lessons.length + ' lessons'; });
    } else if (!b.lesson) {
      var u = unit(course(b.course), b.unit);
      body = cards(u.lessons, 'banks-lesson', function (l) {
        return l.concepts.length ? l.concepts.length + ' concepts' : 'Concepts to add';
      });
    } else {
      body = lessonPage();
    }
    var title = !b.course ? 'Pick a course' : !b.unit ? 'Pick a unit' : !b.lesson ? 'Pick a lesson' : '';
    document.getElementById('app').innerHTML = '<div class="wrap">' +
      '<div class="row between wrap" style="margin-bottom:12px"><button class="btn sm ghost" data-act="banks-back" style="padding-left:0">← Back to setup</button></div>' +
      crumbs() + (title ? '<h1 style="font-size:26px;margin:10px 0 14px">' + title + '</h1>' : '') + body + '</div>';
    if (b.lesson && b.lessonId !== b.lesson && !b.loading) loadBank();
  };

  /* ---------- server ---------- */
  function loadBank() {
    var b = B(), id = b.lesson, l = selected();
    b.loading = true; b.error = ''; b.dirty = false; b.sel = {}; b.anchor = '';
    QA.api({ action: 'bankGet', id: id, pin: QA.S.pin }).then(function (r) {
      if (B().lesson !== id) return;
      B().loading = false;
      if (r && r.ok) {
        B().qs = r.questions || [];
        B().concepts = (r.concepts && r.concepts.length) ? r.concepts : (l ? l.concepts.slice() : []);
        B().lessonId = id;
      } else { B().error = (r && r.error) || 'Could not load this bank.'; B().lessonId = id; B().qs = []; }
      QA.renderBanks();
    }).catch(function () { B().loading = false; B().error = 'Could not reach the server. Check your connection and try again.'; QA.renderBanks(); });
  }
  function saveBank() {
    var b = B();
    return QA.api({ action: 'bankSave', id: b.lesson, pin: QA.S.pin, questions: b.qs, concepts: b.concepts }).then(function (r) {
      if (r && r.ok) { B().dirty = false; B().error = ''; QA.toast('Saved ' + r.count + ' questions'); }
      else { B().error = (r && r.error) || 'Could not save.'; }
      QA.renderBanks();
    }).catch(function () { B().error = 'Could not save. Check your connection and try again.'; QA.renderBanks(); });
  }

  /* ---------- actions ---------- */
  var A = QA.actions;
  A['banks-open'] = function () { QA.stopPoll(); QA.go('banks'); };
  A['banks-back'] = function () { QA.go('setup'); };
  A['banks-course'] = function (el) { var b = B(); b.course = el.dataset.id; b.unit = ''; b.lesson = ''; QA.renderBanks(); };
  A['banks-unit'] = function (el) { var b = B(); b.unit = el.dataset.id; b.lesson = ''; QA.renderBanks(); };
  A['banks-lesson'] = function (el) { var b = B(); b.lesson = el.dataset.id; b.lessonId = ''; b.filter = 'all'; QA.renderBanks(); };
  A['banks-crumb'] = function (el) {
    var b = B(), lv = Number(el.dataset.level);
    if (lv === 0) { b.course = ''; b.unit = ''; }
    if (lv === 1) { b.unit = ''; }
    b.lesson = lv < 2 ? '' : b.lesson;
    QA.renderBanks();
  };
  A['banks-filter'] = function (el) { B().filter = el.dataset.v; QA.renderBanks(); };
  A['banks-sort'] = function (el) { B().sort = el.dataset.v; QA.renderBanks(); };
  A['banks-range'] = function () { B().range = !B().range; QA.renderBanks(); };
  A['banks-clear'] = function () { B().sel = {}; B().anchor = ''; QA.renderBanks(); };
  A['banks-select-visible'] = function () { var b = B(); visible().forEach(function (x) { b.sel[x.q.id] = true; }); QA.renderBanks(); };

  /* click handling for rows: a plain click toggles one question; with Range on, or with Shift held,
     the click selects everything between the last clicked question and this one */
  document.addEventListener('click', function (e) {
    var row = e.target.closest ? e.target.closest('[data-bank-row]') : null;
    if (!row || !QA.S.banks || QA.S.view !== 'banks') return;
    if (e.target.closest('[data-act]')) return;
    var b = B(), id = row.dataset.id, vis = visible().map(function (x) { return x.q.id; });
    var at = vis.indexOf(id), from = vis.indexOf(b.anchor);
    if ((e.shiftKey || b.range) && from >= 0 && at >= 0) {
      var lo = Math.min(from, at), hi = Math.max(from, at);
      for (var k = lo; k <= hi; k++) b.sel[vis[k]] = true;
    } else if (b.sel[id]) { delete b.sel[id]; } else { b.sel[id] = true; }
    b.anchor = id;
    QA.renderBanks();
  });

  function questionForm(q) {
    q = q || { prompt: '', choices: ['', '', '', ''], answer: 0, explain: '', difficulty: 'medium' };
    var ch = [0, 1, 2, 3, 4, 5].map(function (i) {
      var v = q.choices[i] || '';
      return '<div class="bq-choice"><input type="radio" name="bq-ans" value="' + i + '"' + (q.answer === i ? ' checked' : '') + ' title="Correct answer">' +
        '<input class="inp bq-c" data-i="' + i + '" maxlength="180" placeholder="Choice ' + 'ABCDEF'[i] + (i < 2 ? ' (required)' : ' (optional)') + '" value="' + esc(v) + '"></div>';
    }).join('');
    return '<div class="stack">' +
      '<div class="field"><label>Question</label><textarea id="bq-prompt" class="ta" maxlength="600" style="min-height:70px">' + esc(q.prompt) + '</textarea></div>' +
      '<div class="field"><label>Choices (pick the circle for the correct answer)</label>' + ch + '</div>' +
      '<div class="grid2"><div class="field"><label>Difficulty</label><select id="bq-diff" class="inp">' +
        DIFF.map(function (d) { return '<option value="' + d[0] + '"' + (diffOf(q) === d[0] ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="field"><label>Why (shown after the answer)</label><input id="bq-explain" class="inp" maxlength="300" value="' + esc(q.explain || '') + '"></div></div>' +
      '</div>';
  }

  A['banks-new'] = function () {
    QA.modal({
      title: 'Add a question',
      body: questionForm(null),
      actions: '<button class="btn ghost" data-act="modal-close">Cancel</button><button class="btn primary" data-act="banks-q-save">Add question</button>'
    });
  };
  A['banks-edit'] = function (el) {
    var q = B().qs.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!q) return;
    QA.modal({
      title: 'Edit question',
      body: questionForm(q),
      actions: '<button class="btn ghost danger" data-act="banks-q-del" data-id="' + esc(q.id) + '">Delete</button>' +
        '<button class="btn ghost" data-act="modal-close">Cancel</button><button class="btn primary" data-act="banks-q-save" data-id="' + esc(q.id) + '">Save question</button>'
    });
  };
  A['banks-q-save'] = function (el) {
    var prompt = (document.getElementById('bq-prompt') || {}).value || '';
    prompt = prompt.trim();
    var choices = [], answer = -1, checked = document.querySelector('input[name="bq-ans"]:checked');
    var want = checked ? Number(checked.value) : -1;
    document.querySelectorAll('.bq-c').forEach(function (inp) {
      var v = inp.value.trim();
      if (!v) return;
      if (Number(inp.dataset.i) === want) answer = choices.length;
      choices.push(v);
    });
    if (!prompt) return QA.toast('Write the question first.');
    if (choices.length < 2) return QA.toast('Add at least two choices.');
    if (answer < 0) return QA.toast('Circle the correct answer.');
    var q = {
      id: el.dataset.id || ('n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
      prompt: prompt, choices: choices, answer: answer,
      explain: ((document.getElementById('bq-explain') || {}).value || '').trim(),
      difficulty: (document.getElementById('bq-diff') || {}).value || 'medium', topic: ''
    };
    var b = B(), i = b.qs.findIndex(function (x) { return x.id === q.id; });
    if (i >= 0) b.qs[i] = Object.assign({}, b.qs[i], q); else b.qs.push(q);
    b.dirty = true;
    QA.closeModal();
    QA.renderBanks();
  };
  A['banks-q-del'] = function (el) {
    var b = B();
    b.qs = b.qs.filter(function (x) { return x.id !== el.dataset.id; });
    delete b.sel[el.dataset.id];
    b.dirty = true;
    QA.closeModal();
    QA.renderBanks();
  };
  A['banks-concept-add'] = function () {
    var inp = document.getElementById('bk-concept'), v = inp && inp.value.trim();
    if (!v) return;
    B().concepts.push(v); B().dirty = true; QA.renderBanks();
  };
  A['banks-concept-del'] = function (el) { B().concepts.splice(Number(el.dataset.i), 1); B().dirty = true; QA.renderBanks(); };
  A['banks-save'] = function () { saveBank(); };

  /* hand the chosen questions to the game setup */
  function useQuestions(list) {
    var b = B(), l = selected();
    if (!list.length) return QA.toast('Pick at least one question.');
    var questions = list.map(function (q) {
      return { prompt: q.prompt, choices: q.choices.slice(), answer: q.answer, topic: q.topic || (l ? l.name : 'General'), explain: q.explain || '', difficulty: diffOf(q) };
    });
    QA.S.deck = { id: b.lesson, title: l ? l.name : 'Question bank', questions: questions };
    QA.S.cfg = QA.S.cfg || {};
    QA.S.cfg.title = l ? l.name : QA.S.cfg.title;
    QA.toast(questions.length + ' questions ready');
    QA.go('setup');
  }
  A['banks-use-all'] = function () { useQuestions(B().qs.slice()); };
  A['banks-use-sel'] = function () {
    var b = B();
    useQuestions(b.qs.filter(function (q) { return b.sel[q.id]; }));
  };
})();
