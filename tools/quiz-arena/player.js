/* Quiz Arena: joining, the player screen, and the solo route. */
(function () {
  'use strict';
  var QA = window.QA;
  var store = QA.store;
  var esc = QA.esc;
  var A = QA.actions;

  function shell(inner) {
    document.getElementById('app').innerHTML = '<div class="wrap narrow">' + inner + '</div>';
  }

  /* ==================== JOIN ==================== */
  QA.renderJoin = function () {
    var S = QA.S;
    QA.setMode('home');
    shell(
      '<div class="card" style="max-width:470px;margin:30px auto 0;padding:26px">' +
        '<div class="row between"><span class="tag">Player</span>' + QA.icon('users', 22) + '</div>' +
        '<h1 style="font-size:27px;margin-top:12px">Join a game</h1>' +
        '<p class="small muted" style="margin-top:4px">Type the code on the board and pick a nickname. Your teacher sees the nickname, so keep it school-appropriate.</p>' +
        '<div class="stack" style="margin-top:18px">' +
          '<div class="field"><label>Room code</label><input id="code-input" class="inp mono" maxlength="8" placeholder="ABCD" autocomplete="off" style="text-transform:uppercase;letter-spacing:.2em;font-size:22px;text-align:center" value="' + esc(S.pendingCode || '') + '"></div>' +
          '<div class="field"><label>Nickname</label><input id="name-input" class="inp" maxlength="24" placeholder="Your name" autocomplete="off" value="' + esc(S.name || '') + '"></div>' +
          '<button class="btn primary wide lg" data-act="join">Join game</button>' +
        '</div>' +
        '<p class="help" style="margin-top:14px">Stuck? Ask your teacher for the code. If a game already started you can still join.</p>' +
        '<button class="btn ghost sm wide" data-act="home" style="margin-top:10px">← Back</button>' +
      '</div>'
    );
  };

  async function doJoin(code, name) {
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    name = String(name || '').trim();
    if (code.length < 3) return QA.toast('Type the room code first.');
    if (name.length < 2) return QA.toast('Pick a nickname with at least 2 letters.');
    var r;
    try { r = await QA.api({ action: 'join', code: code, name: name }); }
    catch (e) { return QA.toast(e.message); }
    if (r.error) return QA.toast(r.error);
    var S = QA.S;
    S.name = name;
    store.set('name', name);
    S.seat = { code: r.code, pid: r.pid, token: r.token };
    store.set('seat.' + r.code, S.seat);
    S.playerData = null;
    S.sig = '';
    QA.beep('join');
    QA.go('play');
    QA.startPlayerPoll();
  }

  A['join'] = function () {
    var c = document.getElementById('code-input'), n = document.getElementById('name-input');
    doJoin(c ? c.value : '', n ? n.value : '');
  };
  A['join-inline'] = function () {
    var c = document.getElementById('home-code'), n = document.getElementById('home-name');
    doJoin(c ? c.value : '', n ? n.value : '');
  };

  A['leave-room'] = function () {
    var S = QA.S;
    if (S.seat) {
      QA.api({ action: 'leave', code: S.seat.code, pid: S.seat.pid, token: S.seat.token }).catch(function () {});
      store.del('seat.' + S.seat.code);
      S.seat = null;
    }
    S.playerData = null;
    QA.stopPoll();
    QA.go('home');
  };

  /* ==================== PLAYER SCREEN ==================== */
  function bossBar(room) {
    var boss = room.boss || { hp: 0, maxHp: 1 };
    var pct = Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100));
    var hearts = '';
    for (var i = 0; i < (room.team.maxHearts || 3); i++) hearts += '<span class="pip' + (i < room.team.hearts ? ' on' : '') + '">' + QA.icon('heart', 15) + '</span>';
    var mult = (1 + Math.min(12, room.team.combo || 0) * 0.1).toFixed(1);
    return '<div class="card tight" style="margin-bottom:14px">' +
      '<div class="row between"><span class="row" style="gap:6px;font-weight:800;font-size:13px">' + QA.icon('flame', 17) + 'Class boss' +
        '<span class="boss-mood">' + QA.bossMood(pct) + '</span></span>' +
      '<span class="row"><span class="hearts">' + hearts + '</span><span class="chip">x' + mult + ' combo</span></span></div>' +
      '<div class="row" style="gap:10px;margin-top:8px">' +
        '<div class="boss-portrait sm">' + QA.bossSvg(pct, 56) + '</div>' +
        '<div class="boss-hp" style="flex:1"><div class="hp" style="width:' + pct + '%"></div>' +
        '<div class="lbl"><span>' + QA.fmt(boss.hp) + ' HP left</span></div></div>' +
      '</div></div>';
  }

  function flashCard() {
    var f = QA.S.flash;
    if (!f) return '';
    return '<div class="feedback ' + (f.correct ? 'good' : 'bad') + '" style="margin-bottom:12px">' +
      '<div class="row between"><h4>' + (f.correct ? QA.icon('check', 16) + 'Correct' : QA.icon('x', 16) + 'Missed it') + '</h4>' +
      '<span class="pts-pop">' + (f.pts > 0 ? '+' + QA.fmt(f.pts) : f.tag || '') + '</span></div>' +
      (f.explain ? '<p>' + esc(f.explain) + '</p>' : (f.tag ? '<p>' + esc(f.tag) + '</p>' : '')) +
      '</div>';
  }

  function answerButtons(q, chosen, locked, revealAnswer, chosenCorrect) {
    return '<div class="answer-grid">' + q.choices.map(function (c, i) {
      var cls = '';
      if (chosen === i) cls = chosenCorrect ? ' correct' : ' wrong';
      else if (revealAnswer != null && revealAnswer === i) cls = ' correct';
      else if (chosen != null || revealAnswer != null) cls = ' dim';
      return '<button class="answer c' + i + cls + '" data-act="answer" data-choice="' + i + '"' + (locked ? ' disabled' : '') + '>' +
        '<span class="key">' + 'ABCDEF'[i] + '</span><span>' + esc(c) + '</span></button>';
    }).join('') + '</div>';
  }

  function lobbyView(room, me, players) {
    var m = QA.MODES[room.mode];
    return '<div class="card center" style="padding:34px">' +
      '<div style="display:grid;place-items:center">' + QA.avatar(me ? me.name : QA.S.name, 'lg') + '</div>' +
      '<h1 style="font-size:30px;margin-top:12px">You\'re in</h1>' +
      '<p class="muted" style="margin-top:4px">' + esc(me ? me.name : QA.S.name) + ' · room <b class="mono">' + esc(room.code) + '</b></p>' +
      '<div class="row" style="justify-content:center;margin-top:14px">' +
        '<span class="chip plain">' + QA.icon(m.icon, 14) + esc(m.name) + '</span>' +
        '<span class="chip plain">' + players.length + ' players ready</span></div>' +
      '<p class="small muted" style="margin-top:16px">Waiting for the host to start.</p>' +
    '</div>' +
    (players.length ? '<div class="card" style="margin-top:14px"><div class="panel-title">In the lobby</div><div class="row wrap" style="gap:7px">' +
      players.map(function (p) {
        return '<span class="chip plain">' + QA.avatar(p.name) + esc(p.name) + '</span>';
      }).join('') + '</div></div>' : '');
  }

  function finishedView(me, room) {
    return '<div class="card center" style="padding:30px">' +
      '<div style="display:grid;place-items:center;color:var(--accent)">' + QA.icon('flag', 40) + '</div>' +
      '<h1 style="font-size:28px;margin-top:8px">You finished</h1>' +
      '<p class="muted">' + QA.fmt(me.score) + ' points · rank #' + me.rank + '</p>' +
      '<p class="small muted" style="margin-top:10px">Hang tight — the board keeps moving until the host ends the game.</p>' +
      '</div>';
  }

  function playerResults(room, me, players) {
    var rows = (room.results && room.results.players) || players;
    var myRank = me.rank;
    var won = room.mode === 'relay' ? (room.results && room.results.won) : myRank === 1;
    return '<div class="card center" style="padding:30px">' +
      '<div style="display:grid;place-items:center;color:' + (won ? 'var(--gold)' : 'var(--accent)') + '">' + QA.icon(won ? 'trophy' : 'target', 46) + '</div>' +
      '<h1 style="font-size:30px;margin-top:8px">' + (room.mode === 'relay' ? (room.results && room.results.won ? 'The class won!' : 'The boss survived') : 'You placed #' + myRank) + '</h1>' +
      '<p class="muted">' + QA.fmt(room.mode === 'heist' ? me.banked : me.score) + ' points · ' + me.correct + ' correct · ' + me.wrong + ' missed</p>' +
      '<div class="podium" style="margin-top:18px">' +
        [1, 0, 2].map(function (idx) {
          var p = rows[idx];
          if (!p) return '<div class="podium-slot"><div class="who">—</div></div>';
          return '<div class="podium-slot ' + (idx === 0 ? 'p1' : '') + '"><div class="place">#' + (idx + 1) + '</div>' +
            '<div class="who">' + esc(p.name) + '</div><div class="sc">' + QA.fmt(p.score) + '</div></div>';
        }).join('') +
      '</div>' +
      '<button class="btn primary" data-act="leave-room">Back to home</button>' +
      '</div>';
  }

  QA.paintPlayer = function () {
    var S = QA.S, d = S.playerData;
    if (!d || !d.room) {
      shell('<div class="card center" style="margin-top:40px"><h1 style="font-size:24px">Looking for the room…</h1><p class="small muted" style="margin-top:8px">If this stays here, rejoin with the code.</p><button class="btn sm" data-act="home" style="margin-top:14px">Back to home</button></div>');
      return;
    }
    var room = d.room, me = d.me, players = d.players || [];
    QA.setMode(room.mode);
    QA.syncClock(room, d.serverNow);
    QA.clock.matchTotal = (room.durationSec || 0) * 1000;

    if (!me) {
      shell('<div class="card center" style="margin-top:30px"><h1 style="font-size:24px">Your seat expired</h1>' +
        '<p class="small muted" style="margin-top:6px">Rejoin room ' + esc(room.code) + ' with the same nickname.</p>' +
        '<button class="btn primary" data-act="home" style="margin-top:14px">Rejoin</button></div>');
      return;
    }

    if (room.status === 'lobby') { shell(lobbyView(room, me, players)); return; }
    if (room.status === 'results') { shell(playerResults(room, me, players)); QA.beep('win'); return; }

    var m = QA.MODES[room.mode];
    var hostPaced = m.pace === 'host';
    var top = '<div class="player-top">' +
      '<div class="row">' + QA.avatar(me.name) +
        '<div><div style="font-weight:800;font-size:14.5px">' + esc(me.name) + '</div>' +
        '<div class="help" style="display:flex;align-items:center;gap:5px">' + QA.icon(m.icon, 13) + esc(m.name) + ' · room ' + esc(room.code) + '</div></div></div>' +
      '<div class="row wrap">' +
        (room.mode === 'heist'
          ? '<span class="score-chip">' + QA.icon('bank', 16) + '<span class="v">' + QA.fmt(me.banked) + '</span></span>'
          : '<span class="score-chip">' + QA.icon('star', 16) + '<span class="v">' + QA.fmt(me.score) + '</span></span>') +
        '<span class="chip">#' + me.rank + '</span>' +
        (me.streak > 1 ? '<span class="chip gold">' + QA.icon('flame', 13) + me.streak + '</span>' : '') +
        (room.mode === 'crown' && room.crownUid === me.pid ? '<span class="chip crown">' + QA.icon('crown', 13) + 'CROWN</span>' : '') +
      '</div></div>';

    var body = QA.modeBand(room.mode, true);
    if (room.mode === 'relay') body += bossBar(room);
    if (room.mode === 'heist') body += QA.vaultScene(me, room, { track: true });
    body += flashCard();

    if (me.deciding) {
      body += '<div class="decision vault-decision">' +
        '<div class="small muted" style="font-weight:700">The bag is yours… for now</div>' +
        '<div class="bag">' + QA.fmt(me.bag) + '</div>' +
        '<div class="small muted">' + (me.pushes ? 'Push bonus so far: +' + Math.round(me.pushes * 15) / 10 + '%. Harder questions now.' : 'Bank it to keep it, or push for a bonus and harder questions.') + '</div>' +
        '<div class="choices">' +
          '<button class="btn primary lg" data-act="bank">' + QA.icon('bank', 18) + 'Bank it</button>' +
          '<button class="btn hot lg" data-act="push">' + QA.icon('bolt', 18) + 'Push my luck (+' + (Math.round(((me.pushes || 0) + 1) * 15) / 10) + '%)</button>' +
        '</div></div>' +
        '<div class="card tight" style="margin-top:14px"><div class="panel-title">' + QA.icon('trophy', 16) + 'Leaderboard</div>' + board(players, me.pid) + '</div>';
      shell(top + body);
      return;
    }

    if (me.finishMs) {
      body += finishedView(me, room);
      body += '<div class="card tight" style="margin-top:14px"><div class="panel-title">' + QA.icon('trophy', 16) + 'Leaderboard</div>' + board(players, me.pid) + '</div>';
      shell(top + body);
      return;
    }

    var q = me.question;
    if (!q) {
      body += '<div class="card center" style="padding:30px"><h1 style="font-size:24px">' +
        (hostPaced ? (room.phase === 'reveal' ? 'Answer revealed' : 'Locked in') : 'Waiting…') + '</h1>' +
        '<p class="small muted" style="margin-top:8px">' + (hostPaced ? 'The host is moving the game along.' : 'Hold tight.') + '</p></div>';
      shell(top + body);
      return;
    }

    var answeredNow = !!(hostPaced && me.lastAnswer && me.lastAnswer.qIndex === room.qIndex);
    var chosen = answeredNow ? me.lastAnswer.choice : null;
    var revealAnswer = hostPaced && room.phase === 'reveal' && me.reveal ? me.reveal.answer : null;

    body += '<div class="card" id="q-card">' +
      '<div class="q-head"><span>' + (hostPaced ? 'Question ' + (room.qIndex + 1) + ' / ' + room.questionCount : 'Your question ' + (me.qi + 1)) + '</span>' +
      (hostPaced ? '<span id="timer-sec" class="mono">—</span>' : '<span class="mono">' + Math.round((room.remainingMs || 0) / 1000) + 's</span>') + '</div>' +
      (hostPaced ? '<div class="timer-track"><div class="timer-fill" id="timer-fill" style="width:100%"></div></div>' : '<div class="sep"></div>') +
      '<div class="prompt">' + esc(q.prompt) + '</div>' +
      answerButtons(q, chosen, hostPaced ? me.answered : false, revealAnswer, answeredNow ? me.lastAnswer.correct : false) +
      (answeredNow
        ? '<div class="feedback ' + (me.lastAnswer.correct ? 'good' : 'bad') + '" style="margin-top:14px">' +
            '<div class="row between"><h4>' + (me.lastAnswer.correct ? QA.icon('check', 16) + 'Locked in' : QA.icon('x', 16) + 'Not this time') + '</h4>' +
            '<span class="pts-pop">' + (me.lastAnswer.pts > 0 ? '+' + QA.fmt(me.lastAnswer.pts) : 'no points') + '</span></div>' +
            '<p>' + esc(me.lastAnswer.tag || (me.lastAnswer.correct ? 'Nice.' : 'Streak reset.')) + '</p></div>'
        : '') +
      (revealAnswer != null && me.reveal && me.reveal.explain ? '<div class="feedback good" style="margin-top:10px"><h4>Why</h4><p>' + esc(me.reveal.explain) + '</p></div>' : '') +
      '</div>';

    body += '<div class="card tight" style="margin-top:14px"><div class="panel-title">' + QA.icon('trophy', 16) + 'Leaderboard</div>' + board(players, me.pid) + '</div>';
    shell(top + body);
  };

  function board(players, meId) {
    if (!players.length) return '<div class="board-row empty-row">Nobody yet.</div>';
    var max = Math.max.apply(null, players.map(function (p) { return p.score || 0; }).concat([1]));
    /* six rows fit a phone or a Chromebook; if the player is further down, their own row still rides along */
    var shown = players.slice(0, 5);
    var meRow = meId ? players.filter(function (p) { return p.pid === meId; })[0] : null;
    if (meRow && shown.indexOf(meRow) < 0) shown.push(meRow);
    return '<div class="board">' + shown.map(function (p) {
      var badge = p.rank <= 3 ? ' r' + p.rank : '';
      return '<div class="board-row' + badge + (p.pid === meId ? ' me' : '') + '">' +
        '<div class="bar" style="width:' + Math.round(((p.score || 0) / max) * 100) + '%"></div>' +
        '<div class="board-rank">' + p.rank + '</div>' +
        '<div class="board-name">' + QA.teamDot(p.team) + esc(p.name) + (p.streak > 1 ? '<span class="streak">' + QA.icon('flame', 12) + '</span>' : '') + '</div>' +
        '<div class="board-score">' + QA.fmt(p.score) + '</div></div>';
    }).join('') + '</div>';
  }

  /* ==================== ANSWERING ==================== */
  function applyAnswer(r) {
    var S = QA.S;
    if (!r || !r.me) return;
    S.playerData = { exists: true, room: r.room, players: r.players, serverNow: r.serverNow, me: r.me };
    S.sig = '';
    QA.paintPlayer();
  }

  A['answer'] = async function (el) {
    var S = QA.S;
    var d = S.playerData;
    if (!d || !d.me || !S.seat) return;
    var choice = Number(el.dataset.choice);
    if (d.me.deciding || d.me.finishMs) return;
    if (!d.me.question) return;
    el.disabled = true;
    el.parentNode.querySelectorAll('.answer').forEach(function (b) { b.disabled = true; });
    try {
      var r = await QA.api({ action: 'answer', code: S.seat.code, pid: S.seat.pid, token: S.seat.token, choice: choice });
      if (r.error) { QA.toast(r.error); QA.paintPlayer(); return; }
      var res = r.result || {};
      S.flash = { correct: !!res.correct, pts: res.pts || 0, tag: res.tag || '', explain: res.correct ? '' : (res.explain || '') };
      if (res.correct) {
        QA.beep('correct');
        QA.boom(26);
        QA.floatPoints('+' + QA.fmt(res.pts || 0));
        if (res.tag && /Crown/i.test(res.tag)) QA.beep('steal');
      } else {
        QA.beep('wrong');
        var card = document.getElementById('q-card');
        if (card) { card.classList.add('shake'); setTimeout(function () { card.classList.remove('shake'); }, 400); }
      }
      applyAnswer(r);
      clearTimeout(S.flashT);
      S.flashT = setTimeout(function () { QA.S.flash = null; }, 5000);
    } catch (e) {
      QA.toast(e.message);
      QA.paintPlayer();
    }
  };

  A['bank'] = async function () {
    var S = QA.S;
    if (!S.seat) return;
    try {
      var r = await QA.api({ action: 'bank', code: S.seat.code, pid: S.seat.pid, token: S.seat.token });
      if (r.error) return QA.toast(r.error);
      QA.beep('bank');
      QA.boom(30, ['#ffc531', '#ffe9a8', '#b8ff3c']);
      QA.floatPoints('BANKED', window.innerWidth / 2, window.innerHeight * 0.3, '#ffc531');
      S.flash = null;
      applyAnswer(r);
    } catch (e) { QA.toast(e.message); }
  };

  A['push'] = async function () {
    var S = QA.S;
    if (!S.seat) return;
    try {
      var r = await QA.api({ action: 'push', code: S.seat.code, pid: S.seat.pid, token: S.seat.token });
      if (r.error) return QA.toast(r.error);
      QA.beep('click');
      S.flash = null;
      applyAnswer(r);
    } catch (e) { QA.toast(e.message); }
  };

  /* ==================== SOLO ROUTE ==================== */
  function soloDecks() {
    var list = window.QA_CONTENT.DECKS.map(function (d) {
      return { key: d.id, title: d.title, emoji: d.emoji, blurb: d.blurb, questions: d.questions };
    });
    var S = QA.S;
    if (S.deck && S.deck.questions && S.deck.questions.length) {
      list.unshift({ key: S.deck.id || 'builder', title: S.deck.title || 'My deck', emoji: '🧩', blurb: 'The ' + S.deck.questions.length + ' questions from the builder', questions: S.deck.questions });
    }
    return list;
  }

  function progressFor(key) {
    var p = store.get('solo.' + key, null);
    return p && p.stars ? p : { stars: [], best: [] };
  }

  QA.renderSoloPick = function () {
    QA.setMode('solo');
    var decks = soloDecks();
    document.getElementById('app').innerHTML = '<div class="wrap">' +
      '<button class="btn sm ghost" data-act="home" style="padding-left:0">← Back</button>' +
      '<h1 style="font-size:30px;margin-top:8px">Solo Run</h1>' +
      '<p class="small muted">Pick a deck and work through the route at your own pace. Three hearts, three stars per stage.</p>' +
      '<div class="mode-grid" style="margin-top:20px">' + decks.map(function (d) {
        var p = progressFor(d.key);
        var stars = p.stars.reduce(function (a, b) { return a + (b || 0); }, 0);
        return '<button class="mode-card" data-act="solo-go" data-key="' + esc(d.key) + '">' +
          '<div class="row between"><span class="emoji">' + d.emoji + '</span><span class="tag solo">' + QA.icon('star', 13) + stars + '</span></div>' +
          '<h3>' + esc(d.title) + '</h3><p>' + esc(d.blurb) + '</p></button>';
      }).join('') + '</div>' +
      '<div class="card" style="margin-top:20px"><div class="row between wrap">' +
        '<div><b>Want your own questions?</b><div class="help">Build a deck as a host, then it shows up here.</div></div>' +
        '<button class="btn sm" data-act="host-open">Build a deck</button></div></div>' +
      '</div>';
  };

  function routeFor(deck) {
    var qs = deck.questions || [];
    var stageCount = Math.max(1, Math.min(5, Math.ceil(qs.length / 4)));
    var per = Math.ceil(qs.length / stageCount);
    var out = [];
    for (var i = 0; i < stageCount; i++) {
      var chunk = qs.slice(i * per, i * per + per);
      if (!chunk.length) break;
      out.push({ name: chunk[0].topic && chunk[0].topic !== 'General' ? chunk[0].topic : 'Stage ' + (i + 1), questions: chunk });
    }
    return out;
  }

  QA.renderSoloMap = function () {
    QA.setMode('solo');
    var S = QA.S;
    var solo = S.solo;
    var route = solo.route;
    var prog = progressFor(solo.deckKey);
    var totalStars = prog.stars.reduce(function (a, b) { return a + (b || 0); }, 0);
    var next = 0;
    for (var i = 0; i < route.length; i++) { if (!prog.stars[i]) { next = i; break; } next = Math.min(i + 1, route.length - 1); }
    document.getElementById('app').innerHTML = '<div class="wrap">' +
      '<button class="btn sm ghost" data-act="solo-open" style="padding-left:0">← All decks</button>' +
      '<div class="row between wrap" style="margin-top:8px"><div><h1 style="font-size:30px">' + esc(solo.deck.title) + '</h1>' +
      '<p class="small muted">' + route.length + ' stages · ' + solo.deck.questions.length + ' questions</p></div>' +
      '<span class="tag solo">' + QA.icon('star', 13) + totalStars + ' of ' + (route.length * 3) + '</span></div>' +
      '<div class="route">' + route.map(function (st, i) {
        var stars = prog.stars[i] || 0;
        var prevDone = i === 0 || (prog.stars[i - 1] || 0) > 0;
        var locked = !prevDone;
        return '<div class="stage-wrap">' + (i ? '<div class="path' + ((prog.stars[i - 1] || 0) > 0 ? ' done' : '') + '"></div>' : '') +
          '<div class="stage ' + (locked ? 'locked' : '') + (stars ? ' done' : '') + (i === next && !locked ? ' next' : '') + '" data-act="solo-stage" data-i="' + i + '">' +
          '<div class="n">STAGE ' + (i + 1) + '</div><div class="icon">' + (locked ? QA.icon('lock', 26) : stars === 3 ? QA.icon('trophy', 26) : stars ? QA.icon('star', 26) : QA.icon('target', 26)) + '</div>' +
          '<div class="name">' + esc(st.name) + '</div>' +
          '<div class="stars">' + [0, 1, 2].map(function (k) { return k < stars ? '★' : '☆'; }).join('') + '</div></div></div>';
      }).join('') + '</div>' +
      '<div class="card"><div class="row between wrap">' +
        '<div><b>How it works</b><div class="help">Answer 5-ish questions per stage. Three hearts. A miss costs a heart but still moves you on. Three stars means a perfect stage.</div></div>' +
        '<button class="btn primary" data-act="solo-stage" data-i="' + next + '">' + (prog.stars[next] ? 'Play stage ' + (next + 1) + ' again' : 'Start stage ' + (next + 1)) + ' →</button>' +
      '</div></div>' +
      '</div>';
  };

  A['solo-open'] = function () { QA.stopPoll(); QA.go('soloPick'); };

  A['solo-go'] = function (el) {
    var key = el.dataset.key;
    var deck = soloDecks().find(function (d) { return d.key === key; });
    if (!deck) return;
    QA.S.solo = { deckKey: key, deck: deck, route: routeFor(deck) };
    QA.go('soloMap');
  };

  function prepQuestion(q) {
    var items = q.choices.map(function (c, i) { return { c: c, right: i === q.answer }; });
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = items[i]; items[i] = items[j]; items[j] = t;
    }
    return { prompt: q.prompt, choices: items.map(function (x) { return x.c; }), answer: items.findIndex(function (x) { return x.right; }), explain: q.explain || '' };
  }

  A['solo-stage'] = function (el) {
    var S = QA.S;
    var i = Number(el.dataset.i);
    var route = S.solo.route;
    if (!route || !route[i]) return;
    var prevStars = progressFor(S.solo.deckKey).stars[i - 1] || 0;
    if (i > 0 && !prevStars) return QA.toast('Clear stage ' + i + ' first.');
    S.run = {
      stage: i,
      qs: route[i].questions.map(prepQuestion),
      i: 0,
      hearts: 3,
      score: 0,
      wrong: 0,
      streak: 0,
      chosen: null,
      answered: false,
      started: Date.now(),
      flash: null
    };
    QA.go('soloPlay');
  };

  QA.paintSolo = function () {
    QA.setMode('solo');
    var S = QA.S, run = S.run;
    if (!run) return QA.go('soloPick');
    if (run.done) return;
    var q = run.qs[run.i];
    if (!q) return soloFinish();
    var prog = progressFor(S.solo.deckKey);
    var stageStars = prog.stars[run.stage] || 0;
    var hearts = '';
    for (var i = 0; i < 3; i++) hearts += '<span class="pip' + (i < run.hearts ? ' on' : '') + '">' + QA.icon('heart', 15) + '</span>';
    var body = '<div class="wrap narrow">' +
      '<div class="row between wrap" style="margin-bottom:12px">' +
        '<div class="row"><button class="btn sm ghost" data-act="solo-map" style="padding-left:0">←</button>' +
        '<div><div style="font-weight:700">' + esc(S.solo.deck.title) + '</div>' +
        '<div class="help">Stage ' + (run.stage + 1) + ' · question ' + (run.i + 1) + ' / ' + run.qs.length + '</div></div></div>' +
        '<div class="row"><span class="chip"><span class="hearts">' + hearts + '</span></span>' +
        '<span class="score-chip">' + QA.icon('star', 16) + '<span class="v">' + QA.fmt(run.score) + '</span></span>' +
        (run.streak > 1 ? '<span class="chip gold">' + QA.icon('flame', 13) + run.streak + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="timer-track" style="margin:0 0 14px"><div class="timer-fill" style="width:' + Math.round((run.i / run.qs.length) * 100) + '%"></div></div>' +
      (run.flash ? '<div class="feedback ' + (run.flash.correct ? 'good' : 'bad') + '" style="margin-bottom:12px">' +
        '<div class="row between"><h4>' + (run.flash.correct ? QA.icon('check', 16) + 'Correct' : QA.icon('x', 16) + 'Missed it') + '</h4>' +
        '<span class="pts-pop">' + (run.flash.pts ? '+' + QA.fmt(run.flash.pts) : '') + '</span></div>' +
        (q.explain ? '<p>' + esc(q.explain) + '</p>' : '') + '</div>' : '') +
      '<div class="card" id="q-card">' +
        '<div class="prompt">' + esc(q.prompt) + '</div>' +
        '<div class="answer-grid">' + q.choices.map(function (c, idx) {
          var cls = '';
          if (run.answered) {
            if (idx === q.answer) cls = ' correct';
            else if (idx === run.chosen) cls = ' wrong';
            else cls = ' dim';
          }
          return '<button class="answer c' + idx + cls + '" data-act="solo-answer" data-choice="' + idx + '"' + (run.answered ? ' disabled' : '') + '>' +
            '<span class="key">' + 'ABCDEF'[idx] + '</span><span>' + esc(c) + '</span></button>';
        }).join('') + '</div>' +
        (run.answered
          ? '<div class="feedback ' + (run.chosen === q.answer ? 'good' : 'bad') + '" style="margin-top:14px">' +
              '<div class="row between"><h4>' + (run.chosen === q.answer ? QA.icon('check', 16) + 'Nice' : QA.icon('x', 16) + 'Answer: ' + esc(q.choices[q.answer])) + '</h4>' +
              '<span class="pts-pop">' + (run.chosen === q.answer ? '+' + QA.fmt(run.lastPts || 0) : 'no points') + '</span></div>' +
              (q.explain ? '<p>' + esc(q.explain) + '</p>' : '') + '</div>' +
            '<button class="btn primary wide" data-act="solo-next" style="margin-top:12px">' +
              (run.i + 1 >= run.qs.length ? 'Finish stage →' : 'Next question →') + '</button>'
          : '') +
      '</div>' +
      '<p class="help center" style="margin-top:12px">Best stars for this stage: ' + '★'.repeat(stageStars) + '☆'.repeat(3 - stageStars) + '</p>' +
    '</div>';
    document.getElementById('app').innerHTML = body;
  };

  A['solo-answer'] = function (el) {
    var run = QA.S.run;
    if (!run || run.answered) return;
    var q = run.qs[run.i];
    var pick = Number(el.dataset.choice);
    run.chosen = pick;
    run.answered = true;
    var correct = pick === q.answer;
    if (correct) {
      var speed = Math.max(0, Math.round(60 * (1 - Math.min(1, (Date.now() - run.started) / 15000))));
      run.streak += 1;
      run.lastPts = 100 + speed + Math.min(120, (run.streak - 1) * 20);
      run.score += run.lastPts;
      run.flash = { correct: true, pts: run.lastPts };
      QA.beep('correct');
      QA.boom(20);
    } else {
      run.streak = 0;
      run.wrong += 1;
      run.hearts -= 1;
      run.lastPts = 0;
      run.flash = { correct: false, pts: 0 };
      QA.beep('wrong');
      var c = document.getElementById('q-card');
      if (c) { c.classList.add('shake'); setTimeout(function () { c.classList.remove('shake'); }, 380); }
    }
    QA.paintSolo();
    if (run.hearts <= 0) setTimeout(function () { soloFinish(true); }, 900);
  };

  A['solo-next'] = function () {
    var run = QA.S.run;
    if (!run) return;
    run.i += 1;
    run.chosen = null;
    run.answered = false;
    run.flash = null;
    run.started = Date.now();
    if (run.i >= run.qs.length) return soloFinish();
    QA.paintSolo();
  };

  A['solo-map'] = function () {
    QA.S.run = null;
    QA.go('soloMap');
  };

  function soloFinish(failed) {
    var S = QA.S, run = S.run;
    if (!run || run.done) return;
    run.done = true;
    var outOfHearts = failed || run.hearts <= 0;
    var stars = outOfHearts ? 0 : run.wrong === 0 ? 3 : run.wrong === 1 ? 2 : 1;
    var prog = progressFor(S.solo.deckKey);
    prog.stars[run.stage] = Math.max(prog.stars[run.stage] || 0, stars);
    prog.best[run.stage] = Math.max(prog.best[run.stage] || 0, run.score);
    store.set('solo.' + S.solo.deckKey, prog);
    if (stars >= 2) QA.boom(80);
    QA.beep(stars ? 'win' : 'wrong');
    var next = run.stage + 1 < S.solo.route.length ? run.stage + 1 : -1;
    document.getElementById('app').innerHTML = '<div class="wrap narrow">' +
      '<div class="card center" style="padding:32px;border-color:' + (stars ? 'rgba(184,255,60,.45)' : 'rgba(255,84,112,.45)') + '">' +
        '<div style="display:grid;place-items:center;color:' + (stars ? 'var(--gold)' : 'var(--bad)') + '">' + QA.icon(stars === 3 ? 'trophy' : stars ? 'star' : 'heart', 44) + '</div>' +
        '<h1 style="font-size:30px;margin-top:8px">' + (outOfHearts ? 'Out of hearts' : stars === 3 ? 'Perfect stage' : 'Stage cleared') + '</h1>' +
        '<div style="font-size:30px;color:var(--gold);letter-spacing:6px;margin:8px 0">' + [0, 1, 2].map(function (k) { return k < stars ? '★' : '☆'; }).join('') + '</div>' +
        '<p class="muted">' + QA.fmt(run.score) + ' points · ' + run.wrong + ' missed</p>' +
        '<div class="row" style="justify-content:center;margin-top:18px;flex-wrap:wrap">' +
          '<button class="btn" data-act="solo-map">Route map</button>' +
          '<button class="btn" data-act="solo-retry" data-i="' + run.stage + '">Try again</button>' +
          (next >= 0 && stars ? '<button class="btn primary" data-act="solo-stage" data-i="' + next + '">Next stage →</button>' : '') +
        '</div>' +
      '</div></div>';
  }

  A['solo-retry'] = function (el) { A['solo-stage'](el); };
})();
