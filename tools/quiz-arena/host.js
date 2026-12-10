/* Quiz Arena: home screen, host setup, and the live host display. */
(function () {
  'use strict';
  var QA = window.QA;
  var store = QA.store;
  var esc = QA.esc;
  var A = QA.actions;

  QA.MODES = {
    gauntlet: { name: 'Trivia Gauntlet', icon: 'bolt', tag: 'live', tagText: 'Live · everyone', pace: 'host',
      blurb: 'One question on the board. Faster correct answers and streaks pay more.' },
    crown: { name: 'Crown Clash', icon: 'crown', tag: 'live', tagText: 'Live · competitive', pace: 'host',
      blurb: 'First correct answer steals the crown. The crown scores 1.5x until someone takes it.' },
    goldrush: { name: 'Gold Rush', icon: 'coins', tag: 'live', tagText: 'Live · speed', pace: 'self',
      blurb: 'Your own pace, your own questions. Wrong answers cost gold and reset your streak.' },
    heist: { name: 'Vault Heist', icon: 'key', tag: 'risk', tagText: 'Live · risk', pace: 'self',
      blurb: 'Every correct answer fills your bag. Bank it to keep it, or push for a bonus of 1.5% per push. Each push brings harder questions, and a miss loses the bag. When time is up, any bag still in the vault is banked.' },
    relay: { name: 'Boss Raid', icon: 'flame', tag: 'coop', tagText: 'Live · class co-op', pace: 'self',
      blurb: 'The whole class chips away at one boss. Every correct answer is a hit; misses cost hearts.' },
    solo: { name: 'Solo Run', icon: 'map', tag: 'solo', tagText: 'Individual route', pace: 'solo',
      blurb: 'Five stages, three hearts. Clear the route at your own pace and chase three stars.' }
  };

  function modeCard(m, key) {
    var x = QA.MODES[key];
    return '<button class="mode-card" data-act="mode-start" data-mode="' + key + '" data-mode-card="' + key + '">' +
      '<div class="emoji">' + QA.icon(x.icon, 24) + '</div>' +
      '<h3>' + esc(x.name) + '</h3>' +
      '<p>' + esc(x.blurb) + '</p>' +
      '<span class="tag ' + x.tag + '">' + esc(x.tagText) + '</span>' +
      '</button>';
  }

  /* ==================== HOME ==================== */
  QA.renderHome = function () {
    var S = QA.S;
    QA.setMode('home');
    var modes = ['gauntlet', 'crown', 'goldrush', 'heist', 'relay', 'solo'];
    var resume = S.hostCode && S.pin
      ? '<div class="card tight" style="margin-bottom:16px;border-color:rgba(184,255,60,.4);background:rgba(184,255,60,.07)">' +
        '<div class="row between wrap"><div><b>You have a room open:</b> <span class="mono">' + esc(S.hostCode) + '</span>' +
        '<div class="help">Pick up where you left off.</div></div>' +
        '<button class="btn sm primary" data-act="host-resume">Resume hosting</button></div></div>'
      : '';
    document.getElementById('app').innerHTML =
      '<div class="wrap">' + resume +
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="tag live">Live classroom games</span>' +
          '<h1 style="margin-top:14px">Any content.<br><em>Whole-class energy.</em></h1>' +
          '<p class="lede">Run a live game with your class in under a minute: pick a deck or paste your own questions, share the room code, and watch the leaderboard move. Five live modes plus a solo route, all scored on the server.</p>' +
          '<div class="hero-actions">' +
            '<button class="btn primary lg" data-act="host-open">Host a game</button>' +
            '<button class="btn lg" data-act="solo-open">Play solo</button>' +
          '</div>' +
          '<p class="help" style="margin-top:12px">No student accounts needed. They join with a code and a nickname.</p>' +
        '</div>' +
        '<div class="hero-side">' +
          '<div class="card float-card" style="padding:22px">' +
            '<div class="row between"><span class="tag">Join a live game</span>' + QA.icon('play', 20) + '</div>' +
            '<div class="stack" style="margin-top:14px">' +
              '<input id="home-code" class="inp mono" placeholder="ROOM CODE" maxlength="8" autocomplete="off" style="text-transform:uppercase;letter-spacing:.18em;font-size:19px;text-align:center" value="' + esc(S.pendingCode || '') + '">' +
              '<input id="home-name" class="inp" placeholder="Your nickname" maxlength="24" autocomplete="off" value="' + esc(S.name || '') + '">' +
              '<button class="btn primary wide" data-act="join-inline">Join the game</button>' +
            '</div>' +
            '<p class="help" style="margin-top:10px;text-align:center">Ask your teacher for the code on the board.</p>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="section-head"><h2>Pick a game</h2><span class="hint">Five live modes, one solo route</span></div>' +
      '<div class="mode-grid">' + modes.map(function (k) { return modeCard(null, k); }).join('') + '</div>' +
      '<div class="section-head"><h2>How a class period runs</h2><span class="hint">About 90 seconds of setup</span></div>' +
      '<div class="steps">' +
        '<div class="step"><div class="n">STEP 01</div><h4>Pick questions + a mode</h4><p>Use a starter deck, paste a unit review, or add questions one at a time. Then choose how the class plays.</p></div>' +
        '<div class="step"><div class="n">STEP 02</div><h4>Project the code</h4><p>Students open this page, type the four-letter code and a nickname, and land in the lobby.</p></div>' +
        '<div class="step"><div class="n">STEP 03</div><h4>Play, then debrief</h4><p>Every answer is graded on the server. Finish on the podium and export the results to a spreadsheet.</p></div>' +
      '</div>' +
      '<div class="section-head"><h2>Bring your own content</h2><span class="hint">Any topic, any unit</span></div>' +
      '<div class="card">' +
        '<div class="grid2">' +
          '<div><h4 style="font-size:16px;margin-bottom:6px">Paste a list, one question per line</h4>' +
            '<p class="small muted">Separate the question, the correct answer and the wrong answers with <b>|</b>, tabs or commas. Two or more answers are required; four is the sweet spot.</p>' +
            '<pre class="mono" style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(0,0,0,.4);font-size:11.5px;line-height:1.6;overflow:auto;border:1px solid var(--line)">Which tag makes a link? | &lt;a&gt; | &lt;link&gt; | &lt;url&gt;\nWhat is 7 % 2? | 1 | 3 | 2 | 0.5</pre>' +
          '</div>' +
          '<div><h4 style="font-size:16px;margin-bottom:6px">…or paste JSON</h4>' +
            '<p class="small muted">An array of <span class="mono">{prompt, choices, answer}</span> objects, or <span class="mono">{q, a, w}</span> objects. Import from a quiz builder and play it here.</p>' +
            '<pre class="mono" style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(0,0,0,.4);font-size:11.5px;line-height:1.6;overflow:auto;border:1px solid var(--line)">[{"prompt":"2 + 2?","choices":["4","5"],"answer":0}]</pre>' +
            '<p class="help" style="margin-top:10px">Saved decks get a share code, so the whole department can reuse them.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="help center" style="margin-top:26px">Built for Social Circle High School computer science · <a href="../../index.html">back to the site</a></p>' +
      '</div>';
  };

  /* ==================== HOST AUTH ==================== */
  function pinModal(message) {
    QA.modal({
      title: 'Teacher PIN',
      body: '<p>' + esc(message || 'Hosting needs the class PIN. Students never need it.') + '</p>' +
        '<input id="pin-input" class="inp mono" type="password" inputmode="numeric" placeholder="PIN" style="margin-top:14px;letter-spacing:.3em;text-align:center;font-size:19px">',
      actions: '<button class="btn ghost" data-act="modal-close">Cancel</button><button class="btn primary" data-act="pin-save">Unlock</button>'
    });
  }

  async function loadDecks() {
    try {
      var r = await QA.api({ action: 'deckList', pin: QA.S.pin });
      if (r.ok) QA.S.savedDecks = r.decks || [];
    } catch (e) { QA.S.savedDecks = []; }
  }

  A['host-open'] = async function () {
    var S = QA.S;
    if (!S.pin) return pinModal();
    try {
      var r = await QA.api({ action: 'checkPin', pin: S.pin });
      if (!r.ok) throw new Error(r.error);
    } catch (e) {
      S.pin = '';
      return pinModal('That PIN did not work. Try again.');
    }
    await loadDecks();
    QA.go('setup');
  };

  A['pin-save'] = async function () {
    var S = QA.S;
    var v = (document.getElementById('pin-input') || {}).value || '';
    v = v.trim();
    if (!v) return QA.toast('Type the PIN.');
    try {
      var r = await QA.api({ action: 'checkPin', pin: v });
      if (!r.ok) throw new Error(r.error);
    } catch (e) { return QA.toast('That PIN did not work.'); }
    S.pin = v;
    store.set('pin', v);
    QA.closeModal();
    await loadDecks();
    QA.go('setup');
  };

  A['host-resume'] = async function () {
    var S = QA.S;
    try {
      var st = await QA.api({ action: 'state', code: S.hostCode, pin: S.pin });
      if (!st.exists) { S.hostCode = ''; store.del('hostCode'); return QA.toast('That room has closed.'); }
      S.hostData = st;
      S.sig = '';
      QA.go('live');
      QA.startHostPoll();
    } catch (e) { QA.toast(e.message); }
  };

  A['host-leave'] = function () {
    QA.stopPoll();
    QA.go('home');
  };

  /* ==================== SETUP ==================== */
  function deckTabs() {
    var S = QA.S;
    var tabs = [['starter', 'Starter decks'], ['bank', 'Course question banks'], ['paste', 'Paste / import'], ['manual', 'Add one'], ['saved', 'Saved decks']];
    return '<div class="tabs">' + tabs.map(function (t) {
      return '<button class="tab' + (S.tab === t[0] ? ' on' : '') + '" data-act="tab" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }

  function deckPanel() {
    var S = QA.S;
    if (S.tab === 'bank') {
      return '<div class="stack"><p class="small muted">Every course, unit, and lesson has its own bank of questions, sorted from easy to very hard. Pick all of them, or just the ones you want.</p>' +
        '<div><button class="btn primary" data-act="banks-open">Open course question banks →</button></div></div>';
    }
    if (S.tab === 'starter') {
      return '<div class="deck-cards">' + window.QA_CONTENT.DECKS.map(function (d, i) {
        return '<button class="deck-card" data-act="pick-starter" data-idx="' + i + '">' +
          '<div class="row between"><span class="deck-mark">' + d.emoji + '</span><span class="tiny muted">' + d.questions.length + ' Q</span></div>' +
          '<div class="t">' + esc(d.title) + '</div><div class="m">' + esc(d.blurb) + '</div></button>';
      }).join('') + '</div>';
    }
    if (S.tab === 'paste') {
      return '<textarea id="paste-box" class="ta" placeholder="Which loop repeats while a condition is true? | while | for | if | def&#10;What is stored in variables[1]? | the second item | the first item | the list length">' + esc(S.draft || '') + '</textarea>' +
        '<div class="row wrap" style="margin-top:10px">' +
          '<button class="btn primary sm" data-act="import">Add to deck</button>' +
          '<button class="btn sm" data-act="import-replace">Replace deck</button>' +
          '<span class="help">One question per line. Question first, then the correct answer, then wrong answers.</span>' +
        '</div>';
    }
    if (S.tab === 'manual') {
      return '<div class="stack">' +
        '<div class="field"><label>Question</label><input id="m-prompt" class="inp" placeholder="What does len(\"abc\") return?"></div>' +
        '<div class="grid2">' +
          '<div class="field"><label>Correct answer</label><input id="m-correct" class="inp" placeholder="3"></div>' +
          '<div class="field"><label>Wrong answer</label><input id="m-w1" class="inp" placeholder="2"></div>' +
          '<div class="field"><label>Wrong answer</label><input id="m-w2" class="inp" placeholder="4"></div>' +
          '<div class="field"><label>Wrong answer (optional)</label><input id="m-w3" class="inp" placeholder="abc"></div>' +
        '</div>' +
        '<div class="field"><label>Why (shown after the answer)</label><input id="m-explain" class="inp" placeholder="len counts the characters."></div>' +
        '<button class="btn primary sm" data-act="manual-add" style="align-self:flex-start">Add question</button>' +
      '</div>';
    }
    var S2 = QA.S;
    if (!S2.savedDecks) return '<div class="empty">Loading saved decks…</div>';
    if (!S2.savedDecks.length) return '<div class="empty">No saved decks yet. Build one, then use <b>Save deck</b> on the right.</div>';
    return '<div class="stack">' + S2.savedDecks.map(function (d) {
      return '<div class="row between card tight" style="padding:10px 12px">' +
        '<div><div style="font-weight:700;font-size:13px">' + esc(d.title) + '</div><div class="help">' + esc(d.code) + ' · ' + d.count + ' questions</div></div>' +
        '<div class="row"><button class="btn sm" data-act="load-saved" data-code="' + esc(d.code) + '">Load</button>' +
        '<button class="btn sm ghost danger" data-act="delete-saved" data-code="' + esc(d.code) + '">Delete</button></div></div>';
    }).join('') + '</div>';
  }

  function questionList() {
    var S = QA.S;
    if (!S.deck || !S.deck.questions.length) {
      return '<div class="empty">No questions yet. Pick a starter deck or paste your own.</div>';
    }
    return '<div class="q-list">' + S.deck.questions.map(function (q, i) {
      return '<div class="q-row"><div class="q-num">' + (i + 1) + '</div>' +
        '<div><div class="q-prompt">' + esc(q.prompt) + '</div>' +
        '<div class="q-meta"><span class="q-ans">' + QA.icon('check', 12) + ' ' + esc(q.choices[q.answer]) + '</span> · ' + (q.choices.length - 1) + ' wrong</div></div>' +
        '<button class="q-remove" data-act="remove-q" data-idx="' + i + '" title="Remove">' + QA.icon('x', 14) + '</button></div>';
    }).join('') + '</div>';
  }

  function modeList() {
    var S = QA.S;
    return '<div class="mode-pick">' + ['gauntlet', 'crown', 'goldrush', 'heist', 'relay'].map(function (k) {
      var m = QA.MODES[k];
      return '<button class="mode-opt' + (S.mode === k ? ' on' : '') + '" data-act="pick-mode" data-mode="' + k + '">' +
        '<span class="e">' + QA.icon(m.icon, 19) + '</span><span><span class="n">' + esc(m.name) + '</span><br><span class="d">' + esc(m.blurb) + '</span></span></button>';
    }).join('') + '</div>';
  }

  function settingsFields() {
    var S = QA.S, m = QA.MODES[S.mode];
    var out = '';
    if (m.pace === 'host') {
      out += '<div class="field"><label>Seconds per question</label><input class="inp" type="number" min="8" max="120" data-bind="cfg.qsec" value="' + S.cfg.qsec + '"></div>';
    } else {
      out += '<div class="field"><label>Questions per player</label><input class="inp" type="number" min="3" max="60" data-bind="cfg.per" value="' + S.cfg.per + '"></div>';
      out += '<div class="field"><label>Round length (minutes)</label><input class="inp" type="number" min="1" max="30" data-bind="cfg.minutes" value="' + S.cfg.minutes + '"></div>';
    }
    if (S.mode === 'relay') {
      out += '<div class="grid2"><div class="field"><label>Team hearts</label><input class="inp" type="number" min="1" max="9" data-bind="cfg.hearts" value="' + S.cfg.hearts + '"></div>' +
        '<div class="field"><label>Boss HP</label><input class="inp" type="number" min="500" max="20000" step="100" data-bind="cfg.bossHp" value="' + S.cfg.bossHp + '"></div></div>';
      out += '<div class="field"><label>Boss heals on a miss (% of max HP)</label>' +
        '<input class="inp" type="number" min="0" max="50" step="1" data-bind="cfg.bossHeal" value="' + S.cfg.bossHeal + '">' +
        '<span class="help">0 turns it off. At 5%, a miss on a 9,000 HP boss gives back 450.</span></div>';
      out += '<p class="help">Boss HP about 300 per player keeps a 30-student raid to roughly ten questions each.</p>';
    }
    out += '<div class="field"><label>Teams (optional)</label><select class="inp" data-bind="cfg.teams">' +
      [0, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (S.cfg.teams === n ? ' selected' : '') + '>' + (n ? n + ' teams' : 'No teams') + '</option>'; }).join('') +
      '</select></div>';
    return out;
  }

  QA.renderSetup = function () {
    var S = QA.S;
    QA.setMode(S.mode);
    var count = S.deck ? S.deck.questions.length : 0;
    document.getElementById('app').innerHTML =
      '<div class="wrap">' +
        '<div class="row between wrap" style="margin-bottom:16px">' +
          '<div><button class="btn sm ghost" data-act="home" style="padding-left:0">← Back</button>' +
          '<h1 style="font-size:28px;margin-top:6px">Host a game</h1>' +
          '<p class="small muted">Pick questions, pick a mode, launch. Everything else happens on the board.</p></div>' +
          '<span class="tag live">' + (count ? count + ' questions ready' : 'Step 1: add questions') + '</span>' +
        '</div>' +
        '<div class="setup-grid">' +
          '<div class="stack">' +
            '<div class="card">' +
              '<div class="row between"><div class="panel-title">1 · Your questions</div>' +
              '<div class="row"><button class="btn sm" data-act="save-deck">Save deck</button><button class="btn sm ghost danger" data-act="clear-deck">Clear</button></div></div>' +
              deckTabs() + deckPanel() +
              '<div class="sep"></div>' +
              '<div class="row between" style="margin-bottom:8px"><b style="font-size:13px">' + esc(S.deck ? S.deck.title : 'Deck') + '</b>' +
              '<span class="help">' + count + ' questions</span></div>' +
              questionList() +
            '</div>' +
          '</div>' +
          '<div class="stack">' +
            '<div class="card"><div class="panel-title">2 · Game mode</div>' + modeList() + '</div>' +
            '<div class="card"><div class="panel-title">3 · Settings</div><div class="stack">' +
              '<div class="field"><label>Game title</label><input class="inp" data-bind="cfg.title" value="' + esc(S.cfg.title) + '" placeholder="Unit 4 review" maxlength="80"></div>' +
              settingsFields() + '</div></div>' +
            '<div class="card tight"><button class="btn primary wide lg" data-act="launch">Launch room →</button>' +
            '<p class="help center" style="margin-top:8px">You get a 4-letter code to project.</p></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  };

  A['tab'] = function (el) { QA.S.tab = el.dataset.tab; QA.renderSetup(); };
  A['home'] = function () { QA.stopPoll(); QA.go('home'); };
  A['mode-start'] = function (el) { QA.S.mode = el.dataset.mode; A['host-open'](); };

  A['pick-starter'] = function (el) {
    var d = window.QA_CONTENT.DECKS[Number(el.dataset.idx)];
    if (!d) return;
    QA.S.deck = JSON.parse(JSON.stringify(d));
    QA.S.deck.id = d.id;
    if (!QA.S.cfg.title) QA.S.cfg.title = d.title;
    QA.S.tab = 'starter';
    QA.beep('click');
    QA.toast('Loaded ' + d.title + ' · ' + d.questions.length + ' questions');
    QA.renderSetup();
  };

  function currentEditor() {
    var S = QA.S;
    if (!S.deck) S.deck = { id: 'custom-' + Date.now().toString(36), title: 'My questions', questions: [] };
    return S.deck;
  }

  A['import'] = function () { doImport(false); };
  A['import-replace'] = function () { doImport(true); };

  function doImport(replace) {
    var S = QA.S;
    var raw = (document.getElementById('paste-box') || {}).value || '';
    S.draft = raw;
    var res = window.QA_CONTENT.parse(raw);
    if (res.error) return QA.toast(res.error);
    var deck = currentEditor();
    if (replace) deck.questions = res.questions;
    else deck.questions = deck.questions.concat(res.questions);
    if (!S.cfg.title) S.cfg.title = deck.title;
    S.draft = '';
    QA.beep('correct');
    QA.toast('Added ' + res.questions.length + ' questions' + (res.skipped ? ' · skipped ' + res.skipped : ''));
    QA.renderSetup();
  }

  A['manual-add'] = function () {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
    var prompt = g('m-prompt'), correct = g('m-correct'), explain = g('m-explain');
    var wrongs = [g('m-w1'), g('m-w2'), g('m-w3')].filter(Boolean);
    if (!prompt) return QA.toast('Type the question.');
    if (!correct) return QA.toast('Type the correct answer.');
    if (!wrongs.length) return QA.toast('Add at least one wrong answer.');
    var deck = currentEditor();
    deck.questions.push({ prompt: prompt, choices: [correct].concat(wrongs), answer: 0, explain: explain, topic: 'Custom' });
    QA.beep('join');
    QA.toast('Question added');
    QA.renderSetup();
  };

  A['remove-q'] = function (el) {
    var i = Number(el.dataset.idx);
    if (!QA.S.deck) return;
    QA.S.deck.questions.splice(i, 1);
    QA.renderSetup();
  };

  A['clear-deck'] = function () {
    if (!QA.S.deck) return;
    if (!confirm('Remove every question from this deck?')) return;
    QA.S.deck.questions = [];
    QA.renderSetup();
  };

  A['save-deck'] = async function () {
    var S = QA.S;
    if (!S.deck || !S.deck.questions.length) return QA.toast('Add questions before saving.');
    try {
      var r = await QA.api({ action: 'deckSave', pin: S.pin, deck: { title: S.cfg.title || S.deck.title, questions: S.deck.questions } });
      if (r.error) throw new Error(r.error);
      QA.toast('Deck saved · share code ' + r.code);
      await loadDecks();
      QA.renderSetup();
    } catch (e) { QA.toast(e.message); }
  };

  A['load-saved'] = async function (el) {
    try {
      var r = await QA.api({ action: 'deckGet', pin: QA.S.pin, code: el.dataset.code });
      if (r.error) throw new Error(r.error);
      QA.S.deck = { id: 'saved-' + r.deck.code, title: r.deck.title, questions: r.deck.questions };
      QA.S.cfg.title = r.deck.title;
      QA.S.tab = 'starter';
      QA.toast('Loaded ' + r.deck.title);
      QA.renderSetup();
    } catch (e) { QA.toast(e.message); }
  };

  A['delete-saved'] = async function (el) {
    if (!confirm('Delete this saved deck?')) return;
    try {
      await QA.api({ action: 'deckDelete', pin: QA.S.pin, code: el.dataset.code });
      await loadDecks();
      QA.renderSetup();
      QA.toast('Deck deleted');
    } catch (e) { QA.toast(e.message); }
  };

  A['pick-mode'] = function (el) { QA.S.mode = el.dataset.mode; QA.renderSetup(); };

  /* ==================== LAUNCH ==================== */
  A['launch'] = async function (el) {
    var S = QA.S;
    if (!S.deck || !S.deck.questions.length) return QA.toast('Pick a deck or add questions first.');
    if (S.deck.questions.length < 3) QA.toast('Only ' + S.deck.questions.length + ' questions — the game will be very short.');
    var btn = el;
    btn.disabled = true;
    try {
      var r = await QA.api({
        action: 'roomCreate',
        pin: S.pin,
        room: {
          mode: S.mode,
          title: S.cfg.title || S.deck.title,
          deckTitle: S.deck.title,
          questionSec: Number(S.cfg.qsec) || 25,
          durationSec: Math.max(60, (Number(S.cfg.minutes) || 6) * 60),
          questionsPerPlayer: Number(S.cfg.per) || 12,
          teams: Number(S.cfg.teams) || 0,
          hearts: Number(S.cfg.hearts) || 3,
          bossHp: Number(S.cfg.bossHp) || 3000,
          bossHeal: Number(S.cfg.bossHeal) || 0
        },
        questions: S.deck.questions.map(function (q) {
          return { prompt: q.prompt, choices: q.choices, answer: q.answer, explain: q.explain, topic: q.topic };
        })
      });
      if (r.error) throw new Error(r.error);
      S.hostCode = r.code;
      store.set('hostCode', r.code);
      var st = await QA.api({ action: 'state', code: r.code, pin: S.pin });
      S.hostData = st;
      S.sig = '';
      QA.beep('join');
      QA.go('live');
      QA.startHostPoll();
    } catch (e) {
      QA.toast(e.message);
      btn.disabled = false;
    }
  };

  /* ==================== LIVE HOST ==================== */
  /* shortest and typeable on a Chromebook: schscomputerscience.com/ABCD */
  function joinUrl(code) {
    return location.origin + '/' + code;
  }

  function lobbyMarkup(room, d) {
    var players = d.players || [];
    var m = QA.MODES[room.mode];
    return '<div class="wrap">' +
      '<div class="live-head">' +
        '<div class="code-block"><span class="klabel">Join code</span><span class="kcode">' + esc(room.code) + '</span></div>' +
        '<div class="live-actions">' +
          '<button class="btn sm" data-act="copy-link">' + QA.icon('link', 15) + 'Copy student link</button>' +
          '<button class="btn sm ghost" data-act="copy-code">Copy code</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="row between wrap" style="gap:20px">' +
          '<div><span class="tag live">Lobby open</span>' +
            '<h1 style="font-size:28px;margin-top:10px">' + esc(room.title) + '</h1>' +
            '<p class="small muted" style="margin-top:4px">' + esc(m.name + ' · ' + room.questionCount + ' questions') + '</p></div>' +
          '<div style="text-align:right">' +
            '<p class="small muted">Students open <b class="mono">schscomputerscience.com/quiz</b></p>' +
            '<p class="small muted">or the short link <b class="mono">schscomputerscience.com/' + esc(room.code) + '</b></p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-head"><h2>In the lobby</h2><span class="hint">' + players.length + ' of 60 joined</span></div>' +
      (players.length ? '<div class="grid3">' + players.map(function (p) {
        return '<div class="card tight"><div class="row">' + QA.avatar(p.name) +
          '<div style="min-width:0"><div style="font-weight:800;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(p.name) + '</div>' +
          '<div class="help">' + (p.team ? QA.teamDot(p.team) + esc(p.team) : 'Ready to play') + '</div></div></div></div>';
      }).join('') + '</div>'
        : '<div class="empty">Waiting for the first student… share the code <b class="mono">' + esc(room.code) + '</b></div>') +
      '<div class="launch-bar"><div class="row between wrap">' +
        '<button class="btn primary lg" data-act="host-start"' + (players.length ? '' : ' disabled') + '>Start the game ' + QA.icon('arrow', 18) + '</button>' +
        '<button class="btn ghost danger sm" data-act="host-close">Close room</button>' +
      '</div></div>' +
    '</div>';
  }

  function optionsMarkup(room, d) {
    var counts = {}, answered = 0;
    (d.players || []).forEach(function (p) {
      if (p.answered && p.choice >= 0) { counts[p.choice] = (counts[p.choice] || 0) + 1; answered++; }
    });
    var q = QA.S.hostQuestion; // filled by paintHost from the answer key we do not have
    var choices = QA.S.hostChoices || [];
    return choices.map(function (c, i) {
      var pct = answered ? Math.round(((counts[i] || 0) / answered) * 100) : 0;
      var isRight = room.phase === 'reveal' && i === QA.S.hostAnswer;
      return '<div class="opt c' + i + (isRight ? ' correct' : '') + (room.phase === 'reveal' && !isRight ? ' dim' : '') + '">' +
        '<span class="fill" style="width:' + pct + '%"></span>' +
        '<span class="key">' + 'ABCDEF'[i] + '</span><span class="txt">' + esc(c) + '</span>' +
        '<span class="count">' + (pct ? pct + '%' : '') + '</span></div>';
    }).join('');
  }

  function boardMarkup(players, meId) {
    if (!players || !players.length) return '<div class="board-row empty-row">No players yet.</div>';
    var top = players.slice(0, 40);
    var max = Math.max.apply(null, players.map(function (p) { return p.score || 0; }).concat([1]));
    return '<div class="board">' + top.map(function (p) {
      var badge = p.rank <= 3 ? ' r' + p.rank : '';
      return '<div class="board-row' + badge + (p.pid === meId ? ' me' : '') + '">' +
        '<div class="bar" style="width:' + Math.round(((p.score || 0) / max) * 100) + '%"></div>' +
        '<div class="board-rank">' + p.rank + '</div>' +
        '<div class="board-name">' + QA.teamDot(p.team) + esc(p.name) +
          (p.streak > 1 ? '<span class="streak">' + QA.icon('flame', 12) + p.streak + '</span>' : '') + '</div>' +
        '<div class="board-score">' + QA.fmt(p.score) + '</div></div>';
    }).join('') + '</div>';
  }

  function modeBand(mode, compact) {
    var m = QA.MODES[mode];
    return '<div class="mode-band' + (compact ? ' compact' : '') + '">' + QA.icon(m.icon, compact ? 16 : 18) +
      '<span class="band-name">' + esc(m.name) + '</span><span class="band-tag">' + esc(m.tagText) + '</span></div>';
  }

  function marquee() {
    var dots = '';
    for (var i = 0; i < 16; i++) dots += '<i></i>';
    return '<div class="marquee" aria-hidden="true">' + dots + '</div>';
  }

  /* the hero of a self-paced board: each mode gets its own projected layout, not a shared stat card */
  function modeHero(room, d) {
    var players = d.players || [];
    if (room.mode === 'relay') {
      var boss = room.boss || { hp: 0, maxHp: 1 };
      var pct = Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100));
      var healPct = Number(room.settings.bossHeal) || 0;
      var healAmt = Math.round((boss.maxHp || 0) * healPct / 100);
      var hearts = '';
      for (var i = 0; i < (room.team.maxHearts || 3); i++) hearts += '<span class="pip' + (i < room.team.hearts ? ' on' : '') + '">' + QA.icon('heart', 18) + '</span>';
      var fighters = players.slice().sort(function (a, b) { return (b.damage || 0) - (a.damage || 0); }).slice(0, 5);
      return '<div class="row between wrap"><div class="panel-title" style="margin:0">' + QA.icon('flame', 18) + 'The boss' +
          '<span class="boss-mood">' + QA.bossMood(pct) + '</span></div>' +
        '<span class="chip">' + QA.icon('clock', 14) + '<span id="match-clock" class="mono">—</span></span></div>' +
        '<div class="boss-hero" style="margin-top:10px">' +
        '<div class="boss-portrait" style="width:184px">' + QA.bossSvg(pct, 184) + '</div>' +
        '<div class="boss-hp segmented"><div class="hp" style="width:' + pct + '%"></div>' +
        '<div class="lbl"><span>' + QA.fmt(boss.hp) + ' / ' + QA.fmt(boss.maxHp) + ' HP</span></div></div>' +
        '<div class="heart-row" style="margin-top:12px"><span class="hearts">' + hearts + '</span><span class="ember-combo">COMBO x' +
        (1 + Math.min(12, room.team.combo || 0) * 0.1).toFixed(1) + '</span></div>' +
        (healAmt ? '<p class="help center" style="margin-top:10px">A miss costs a heart and heals the boss ' + QA.fmt(healAmt) + ' HP.</p>' : '') +
        '<div class="grid3" style="margin-top:18px">' +
          '<div class="metric"><div class="k">Damage dealt</div><div class="v">' + QA.fmt(room.team.damage) + '</div></div>' +
          '<div class="metric"><div class="k">Hits landed</div><div class="v">' + QA.fmt(room.team.solved) + '</div></div>' +
          '<div class="metric"><div class="k">Best combo</div><div class="v">x' + (1 + Math.min(12, room.team.bestCombo || 0) * 0.1).toFixed(1) + '</div></div>' +
        '</div>' +
        '<div class="row wrap" style="gap:8px;justify-content:center;margin-top:16px">' + (fighters.length ? fighters.map(function (p) {
          return '<span class="chip plain">' + QA.avatar(p.name) + ' ' + esc(p.name) + ' · ' + QA.fmt(p.damage) + ' dmg</span>';
        }).join('') : '<span class="help">Nobody has landed a hit yet.</span>') + '</div>' +
        '</div>';
    }
    if (room.mode === 'goldrush') {
      var per = room.settings.questionsPerPlayer || 12;
      var racers = players.slice().sort(function (a, b) { return (b.qi || 0) - (a.qi || 0) || b.score - a.score; }).slice(0, 8);
      return '<div class="row between wrap"><div class="panel-title" style="margin:0">' + QA.icon('coins', 18) + 'First to the mine wins</div>' +
        '<span class="chip">' + QA.icon('clock', 14) + '<span id="match-clock" class="mono">—</span></span></div>' +
        '<div class="timer-track" style="margin:12px 0 16px"><div class="timer-fill" id="match-fill" style="width:100%"></div></div>' +
        '<div class="stack" style="gap:0">' + (racers.length ? racers.map(function (p) {
          var pp = Math.max(2, Math.min(97, ((p.qi || 0) / per) * 100));
          return '<div class="race-row">' +
            '<div class="race-who">' + QA.avatar(p.name) + '<span class="race-name">' + esc(p.name) + '</span>' +
              '<span class="help">' + (p.qi || 0) + '/' + per + '</span></div>' +
            '<div class="rail"><span class="ties"></span><span class="cart" style="left:' + pp + '%">' + (p.finishMs ? QA.icon('flag', 13) : '<i></i>') + '</span><span class="mine">' + QA.icon('flag', 13) + '</span></div>' +
            '<div class="race-score">' + QA.fmt(p.score) + '</div>' +
          '</div>';
        }).join('') : '<div class="empty">Waiting for the first miner…</div>') + '</div>' +
        '<p class="help center" style="margin-top:14px">Everyone answers at their own pace. A wrong answer costs gold and resets the streak.</p>';
    }
    if (room.mode === 'heist') {
      var bankedTotal = players.reduce(function (a, p) { return a + (p.banked || 0); }, 0);
      var atRisk = players.reduce(function (a, p) { return a + (p.bag || 0); }, 0);
      var biggest = players.slice().sort(function (a, b) { return (b.bag || 0) - (a.bag || 0); })[0];
      var vault = players.slice().sort(function (a, b) {
        return ((b.banked || 0) + (b.bag || 0)) - ((a.banked || 0) + (a.bag || 0)) || (b.bag || 0) - (a.bag || 0);
      }).slice(0, 6);
      return '<div class="row between wrap"><div class="panel-title" style="margin:0">' + QA.icon('key', 18) + 'The vault floor</div>' +
        '<span class="chip">' + QA.icon('clock', 14) + '<span id="match-clock" class="mono">—</span></span></div>' +
        '<div class="vault-hero vault-hero-wide" style="margin-top:16px">' +
          QA.vaultScene(vault[0] || {}, room, { mini: true }) +
          '<div><div class="vault-figures">' +
            '<div class="metric"><div class="k">Banked</div><div class="v">' + QA.fmt(bankedTotal) + '</div></div>' +
            '<div class="metric"><div class="k">At risk right now</div><div class="v">' + QA.fmt(atRisk) + '</div></div>' +
          '</div><div class="help" style="margin-top:10px">' + (biggest && biggest.bag ? 'Biggest bag: ' + esc(biggest.name) + ' · ' + QA.fmt(biggest.bag) : 'No bags on the table yet.') + '</div></div>' +
        '</div>' +
        '<div class="stack" style="margin-top:16px;gap:7px">' + (vault.length ? vault.map(function (p) {
          return '<div class="row between"><span class="row" style="gap:8px">' + QA.avatar(p.name) + '<span class="small" style="font-weight:700">' + esc(p.name) + '</span></span>' +
            '<span class="row" style="gap:6px"><span class="chip gold">' + QA.icon('bank', 13) + QA.fmt(p.banked) + '</span><span class="chip">' + QA.icon('bag', 13) + QA.fmt(p.bag) + '</span></span></div>';
        }).join('') : '<div class="empty">Waiting for the first heist…</div>') + '</div>';
    }
    return '';
  }

  function liveMarkup(room, d) {
    var m = QA.MODES[room.mode];
    var players = d.players || [];
    var hostPaced = m.pace === 'host';
    var q = hostPaced ? (QA.S.hostQ || null) : null;
    var answered = players.filter(function (p) { return p.answered; }).length;

    var stage = hostPaced
      ? '<div class="card stage-card">' +
          (room.mode === 'gauntlet' ? marquee() : '') +
          '<div class="q-head"><span>Question ' + (room.qIndex + 1) + ' of ' + room.questionCount + '</span>' +
            '<span id="timer-sec" class="mono">—</span></div>' +
          '<div class="timer-track"><div class="timer-fill" id="timer-fill" style="width:100%"></div></div>' +
          (q ? '<div class="prompt-big">' + esc(q.prompt) + '</div><div class="opts">' + optionsMarkup(room, d) + '</div>' +
            (room.phase === 'reveal' && q.explain ? '<div class="feedback good" style="margin-top:16px"><h4>' + QA.icon('check', 16) + 'Why</h4><p>' + esc(q.explain) + '</p></div>' : '')
            : '<div class="empty">Loading question…</div>') +
          '<p class="answered-note">' + answered + ' of ' + players.length + ' locked in</p>' +
          '<div class="host-controls">' +
            (room.phase === 'question'
              ? '<button class="btn" data-act="host-reveal">' + QA.icon('check', 16) + 'Reveal answer</button><button class="btn primary" data-act="host-next">Next question' + QA.icon('arrow', 16) + '</button>'
              : '<button class="btn primary" data-act="host-next">Next question' + QA.icon('arrow', 16) + '</button>') +
            '<button class="btn ghost danger" data-act="host-end">End game</button>' +
          '</div>' +
        '</div>'
      : '<div class="card stage-card"><div class="hero-body">' + modeHero(room, d) + '</div>' +
          '<div class="host-controls"><button class="btn ghost danger" data-act="host-end">End game</button></div>' +
        '</div>';

    return '<div class="wrap">' +
      '<div class="live-head">' +
        '<div class="code-block"><span class="klabel">Room</span><span class="kcode">' + esc(room.code) + '</span></div>' +
        '<div class="live-actions">' +
          '<button class="btn sm" data-act="copy-link">' + QA.icon('link', 15) + 'Copy student link</button>' +
          '<button class="btn sm ghost" data-act="host-leave">Home</button>' +
        '</div>' +
      '</div>' +
      modeBand(room.mode) +
      (room.mode === 'crown' ? crownBanner(room, players) : '') +
      '<div class="live-grid' + (hostPaced ? '' : ' self') + '">' +
        stage +
        '<aside class="card"><div class="panel-title">' + QA.icon('trophy', 17) + 'Leaderboard</div>' + boardMarkup(players, '') + '</aside>' +
      '</div>' +
    '</div>';
  }

  QA.modeBand = modeBand;

  function crownBanner(room, players) {
    var crown = players.find(function (p) { return p.pid === room.crownUid; });
    return '<div class="crown-banner"><span class="crown-icon">' + QA.icon('crown', 24) + '</span>' +
      '<div><div class="crown-label">Crown holder</div><div class="crown-name">' + (crown ? esc(crown.name) : 'Up for grabs') + '</div></div>' +
      '<div class="crown-hint">First correct answer each question takes the crown. The holder scores 1.5x.</div></div>';
  }

  function resultsMarkup(room, d) {
    var res = room.results || { players: d.players || [] };
    var rows = (res.players || []).slice();
    var m = QA.MODES[room.mode];
    var top = rows.slice(0, 3);
    var banner = room.mode === 'relay'
      ? (res.won ? '<div class="card center"><div class="boss-portrait" style="width:108px">' + QA.bossSvg(0, 108, true) + '</div><h1 style="font-size:32px;margin-top:10px">Boss down</h1><p class="muted">The whole class beat it together.</p></div>'
        : '<div class="card center"><div class="boss-portrait" style="width:118px">' + QA.bossSvg(((room.boss || {}).hp || 0) / (((room.boss || {}).maxHp) || 1) * 100, 118) + '</div><h1 style="font-size:32px;margin-top:10px">The boss survived</h1><p class="muted">Run it back with more hearts or less HP.</p></div>')
      : '<div class="card center"><div style="display:grid;place-items:center;color:var(--gold)">' + QA.icon('trophy', 48) + '</div>' +
        '<h1 style="font-size:30px;margin-top:10px">' + esc((top[0] || {}).name || 'Nobody') + ' takes it</h1>' +
        '<p class="muted">' + esc(m.name) + ' · ' + esc(room.deckTitle) + '</p></div>';

    return '<div class="wrap">' +
      banner +
      '<div class="podium">' +
        ['p2', 'p1', 'p3'].map(function (cls, i) {
          var order = [1, 0, 2];
          var p = top[order[i]];
          if (!p) return '<div class="podium-slot ' + cls + '"><div class="place">—</div><div class="who">—</div></div>';
          return '<div class="podium-slot ' + cls + '"><div class="place">' + (order[i] + 1) + (order[i] === 0 ? 'ST' : order[i] === 1 ? 'ND' : 'RD') + '</div>' +
            '<div class="who">' + esc(p.name) + '</div><div class="sc">' + QA.fmt(p.score) + '</div>' +
            (p.team ? '<div class="help">' + QA.teamDot(p.team) + esc(p.team) + '</div>' : '') + '</div>';
        }).join('') +
      '</div>' +
      '<div class="card">' +
        '<div class="row between wrap"><div class="panel-title">Full results</div>' +
        '<div class="row"><button class="btn sm" data-act="export-csv">Export CSV</button>' +
        '<button class="btn sm primary" data-act="host-rematch">Run it again</button>' +
        '<button class="btn sm ghost" data-act="host-leave">Done</button></div></div>' +
        '<table class="results"><thead><tr><th>#</th><th>Player</th><th>Team</th><th>Score</th><th>Correct</th><th>Missed</th>' +
        (room.mode === 'relay' ? '<th>Damage</th>' : '') + '<th>Best streak</th></tr></thead><tbody>' +
        rows.map(function (p) {
          return '<tr><td class="mono">' + p.rank + '</td><td><b>' + esc(p.name) + '</b></td><td>' + esc(p.team || '—') + '</td>' +
            '<td class="mono" style="font-weight:700">' + QA.fmt(p.score) + '</td><td>' + (p.correct || 0) + '</td><td>' + (p.wrong || 0) + '</td>' +
            (room.mode === 'relay' ? '<td class="mono">' + QA.fmt(p.damage) + '</td>' : '') +
            '<td>' + (p.bestStreak || 0) + '</td></tr>';
        }).join('') + '</tbody></table>' +
      '</div>' +
      '<p class="help center" style="margin-top:18px">Everyone can close the tab. <button class="btn sm ghost" data-act="host-leave">Back to home</button></p>' +
    '</div>';
  }

  QA.paintHost = function () {
    var S = QA.S, d = S.hostData;
    if (!d || !d.room) return;
    var room = d.room;
    QA.setMode(room.mode);
    QA.syncClock(room, d.serverNow);
    QA.clock.matchTotal = (room.durationSec || 0) * 1000;
    document.getElementById('app').innerHTML = room.status === 'lobby' ? lobbyMarkup(room, d)
      : room.status === 'live' ? liveMarkup(room, d)
      : resultsMarkup(room, d);
    if (room.status === 'results') QA.beep('win');
  };

  /* host needs the question text + answer for the projector; fetched once per question from the room */
  QA.loadHostQuestion = async function () {
    var S = QA.S;
    var d = S.hostData;
    if (!d || !d.room) return;
    var room = d.room;
    var m = QA.MODES[room.mode];
    if (m.pace !== 'host') return;
    var key = room.code + ':' + room.qIndex;
    if (S.hostQKey === key) return;
    try {
      var r = await QA.api({ action: 'hostQuestion', pin: S.pin, code: room.code, index: room.qIndex });
      if (r && r.question) {
        S.hostQ = r.question;
        S.hostChoices = r.question.choices;
        S.hostAnswer = r.question.answer;
        S.hostQKey = key;
        QA.paintHost();
      }
    } catch (e) { /* the projector keeps the previous question */ }
  };

  /* ==================== HOST ACTIONS ==================== */
  async function hostAct(action, extra) {
    var S = QA.S;
    try {
      var r = await QA.api(Object.assign({ action: action, pin: S.pin, code: S.hostCode }, extra || {}));
      if (r.error) throw new Error(r.error);
      if (r.room) { S.hostData = { room: r.room, players: r.players, serverNow: r.serverNow }; }
      S.sig = '';
      if (action === 'roomStart' || action === 'roomNext') QA.beep('click');
      QA.paintHost();
      QA.loadHostQuestion();
      return r;
    } catch (e) { QA.toast(e.message); }
  }

  A['host-start'] = function () { hostAct('roomStart'); };
  A['host-next'] = function () { hostAct('roomNext'); };
  A['host-reveal'] = function () { hostAct('roomReveal', { show: true }); };
  A['host-end'] = async function () {
    if (!confirm('End the game and show the results?')) return;
    await hostAct('roomEnd');
    QA.stopPoll();
  };
  A['host-close'] = async function () {
    if (!confirm('Close the room? Students will be removed.')) return;
    try { await QA.api({ action: 'roomClose', pin: QA.S.pin, code: QA.S.hostCode }); } catch (e) {}
    QA.S.hostCode = ''; store.del('hostCode');
    QA.stopPoll();
    QA.go('home');
  };
  A['host-rematch'] = async function () {
    var S = QA.S;
    if (!S.deck || !S.deck.questions.length) return QA.toast('The questions are no longer loaded. Start a new game from home.');
    A['launch'](document.createElement('button'));
  };
  A['copy-code'] = function () { QA.copy(QA.S.hostCode || ''); };
  A['copy-link'] = function () { QA.copy(joinUrl(QA.S.hostCode || '')); };
  A['export-csv'] = function () {
    var d = QA.S.hostData;
    var rows = ((d.room.results || {}).players) || d.players || [];
    var head = ['Rank', 'Player', 'Team', 'Score', 'Correct', 'Missed', 'Best streak'];
    var csv = [head.join(',')].concat(rows.map(function (p) {
      return [p.rank, '"' + String(p.name).replace(/"/g, '""') + '"', p.team || '', p.score, p.correct || 0, p.wrong || 0, p.bestStreak || 0].join(',');
    })).join('\r\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'quiz-arena-' + (QA.S.hostCode || 'results') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 800);
  };
})();
