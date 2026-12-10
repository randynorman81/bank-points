/* Quiz Arena: state, routing, polling and input wiring. */
(function () {
  'use strict';
  var QA = window.QA;
  var store = QA.store;

  var S = (QA.S = {
    view: 'home',
    pin: store.get('pin', ''),
    sound: store.get('sound', true),
    name: store.get('name', ''),
    hostCode: store.get('hostCode', '') || '',
    deck: null,
    tab: 'starter',
    draft: '',
    mode: 'gauntlet',
    cfg: { qsec: 25, minutes: 6, per: 12, teams: 0, hearts: 3, bossHp: 3000, bossHeal: 0, title: '' },
    hostData: null,
    seat: null,
    playerData: null,
    pendingCode: '',
    savedDecks: null,
    solo: null,
    run: null,
    sig: '',
    lastStatus: '',
    pollId: 0,
    hostQ: null,
    hostQKey: '',
    hostChoices: [],
    hostAnswer: 0,
    flash: null
  });

  QA.stopPoll = function () {
    if (S.pollId) { clearInterval(S.pollId); S.pollId = 0; }
  };

  QA.go = function (view) {
    QA.stopPoll();
    S.view = view;
    S.sig = '';
    render();
  };

  function render() {
    var v = S.view;
    if (v === 'home') return QA.renderHome();
    if (v === 'setup') return QA.renderSetup();
    if (v === 'banks') return QA.renderBanks();
    if (v === 'join') return QA.renderJoin();
    if (v === 'live') { if (S.hostData) return QA.paintHost(); return QA.renderHome(); }
    if (v === 'play') { if (S.playerData) return QA.paintPlayer(); return QA.renderJoin(); }
    if (v === 'soloPick') return QA.renderSoloPick();
    if (v === 'soloMap') return QA.renderSoloMap();
    if (v === 'soloPlay') return QA.paintSolo();
    return QA.renderHome();
  }
  QA.render = render;

  /* ---------------- polling ---------------- */

  function hostSignature(d) {
    var room = d.room, players = d.players || [];
    var scores = players.map(function (p) { return p.pid + ':' + p.score + ':' + p.streak; }).join(',');
    var answered = players.filter(function (p) { return p.answered; }).length;
    return [room.status, room.phase, room.qIndex, room.crownUid, players.length, answered, scores,
      (room.boss || {}).hp, (room.team || {}).hearts, (room.team || {}).combo,
      (room.results || {}).players ? 1 : 0].join('|');
  }

  QA.startHostPoll = function () {
    QA.stopPoll();
    S.lastStatus = '';
    var tick = async function () {
      try {
        var st = await QA.api({ action: 'state', code: S.hostCode, pin: S.pin });
        if (!st.exists) {
          QA.stopPoll();
          S.hostCode = '';
          store.del('hostCode');
          QA.toast('That room has closed.');
          return QA.go('home');
        }
        S.hostData = st;
        var sig = hostSignature(st);
        if (st.room.status === 'results' && S.lastStatus !== 'results') QA.beep('win');
        S.lastStatus = st.room.status;
        if (sig !== S.sig) { S.sig = sig; QA.paintHost(); }
        QA.loadHostQuestion();
      } catch (e) { /* keep polling through a blip */ }
    };
    tick();
    S.pollId = setInterval(tick, 1200);
  };

  function playerSignature(d) {
    var me = d.me, room = d.room;
    var scores = (d.players || []).map(function (p) { return p.pid + ':' + p.score; }).join(',');
    return [room.status, room.phase, room.qIndex, room.crownUid, room.team && room.team.hearts, room.boss && room.boss.hp,
      me ? [me.score, me.rank, me.answered, me.deciding, me.finishMs, me.bag, me.banked,
        me.question && me.question.id, me.lastAnswer && me.lastAnswer.qIndex].join(':') : 'none', scores].join('|');
  }

  QA.startPlayerPoll = function () {
    QA.stopPoll();
    if (!S.seat) return;
    var tick = async function () {
      try {
        var st = await QA.api({ action: 'state', code: S.seat.code, pid: S.seat.pid, token: S.seat.token });
        if (!st.exists) {
          QA.stopPoll();
          store.del('seat.' + S.seat.code);
          S.seat = null;
          S.playerData = null;
          QA.toast('The host closed the room.');
          return QA.go('home');
        }
        if (st.error) {
          QA.stopPoll();
          QA.toast(st.error);
          store.del('seat.' + S.seat.code);
          S.seat = null;
          return QA.go('join');
        }
        S.playerData = st;
        if (st.room.status === 'results' && S.lastStatus !== 'results') QA.beep('win');
        S.lastStatus = st.room.status;
        var sig = playerSignature(st);
        if (sig !== S.sig) { S.sig = sig; QA.paintPlayer(); }
      } catch (e) { /* offline blip */ }
    };
    tick();
    S.pollId = setInterval(tick, 1000);
  };

  /* ---------------- input wiring ---------------- */

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t && (t.id === 'home-code' || t.id === 'code-input')) {
      var at = t.selectionStart;
      t.value = t.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      try { t.setSelectionRange(at, at); } catch (err) {}
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target.closest ? e.target.closest('[data-bind]') : null;
    if (!el) return;
    var path = el.dataset.bind.split('.');
    var val = el.type === 'number' ? Number(el.value) : el.value;
    if (path.length === 2 && S[path[0]]) S[path[0]][path[1]] = val;
  });

  document.addEventListener('click', async function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.dataset.act;
    if (act === 'modal-close') { QA.closeModal(); return; }
    var fn = QA.actions[act];
    if (!fn) return;
    e.preventDefault();
    try { await fn(el, e); } catch (err) { QA.toast(err.message || 'Something went wrong.'); }
  });

  document.getElementById('modal').addEventListener('click', function (e) {
    if (e.target.id === 'modal') QA.closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') QA.closeModal();
    if (e.key === 'Enter' && (e.target.id === 'home-code' || e.target.id === 'code-input' || e.target.id === 'name-input' || e.target.id === 'pin-input')) {
      var btn = e.target.id === 'pin-input' ? document.querySelector('[data-act="pin-save"]')
        : e.target.id === 'name-input' ? document.querySelector('[data-act="join"]')
        : document.querySelector('[data-act="join-inline"]');
      if (btn) btn.click();
    }
  });

  /* ---------------- extra actions ---------------- */

  QA.actions['join-open'] = function () { QA.stopPoll(); QA.go('join'); };

  QA.actions['sound-toggle'] = function () {
    S.sound = !S.sound;
    store.set('sound', S.sound);
    var b = document.getElementById('sound-btn');
    if (b) b.innerHTML = QA.icon(S.sound ? 'sound' : 'mute', 18);
    if (S.sound) QA.beep('click');
  };

  QA.actions['help'] = function () {
    var M = QA.MODES;
    var rows = ['gauntlet', 'crown', 'goldrush', 'heist', 'relay'].map(function (k) {
      return '<div style="padding:11px 0;border-bottom:2px solid var(--line)">' +
        '<b style="display:flex;align-items:center;gap:7px">' + QA.icon(M[k].icon, 17) + M[k].name + '</b>' +
        '<div class="help" style="margin-top:3px">' + M[k].blurb + '</div></div>';
    }).join('');
    QA.modal({
      title: 'How to play',
      body: '<p>Your teacher picks the questions. You join with the code and a nickname. Answers are graded on the server, so the fastest correct answer wins the most points.</p>' +
        rows +
        '<p class="help" style="margin-top:12px">Solo Run is the single-player route: five stages, three hearts, three stars per stage.</p>',
      actions: '<button class="btn primary" data-act="modal-close">Got it</button>'
    });
  };

  /* ---------------- boot ---------------- */
  async function boot() {
    var params = new URLSearchParams(location.search);
    /* the /quiz/CODE short link redirects here with ?code=CODE */
    var code = (params.get('code') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    var soundBtn = document.getElementById('sound-btn');
    if (soundBtn) soundBtn.innerHTML = QA.icon(S.sound ? 'sound' : 'mute', 18);

    if (code) {
      S.pendingCode = code;
      var seat = store.get('seat.' + code, null);
      if (seat && seat.pid && seat.token) {
        try {
          var st = await QA.api({ action: 'state', code: code, pid: seat.pid, token: seat.token });
          if (st.exists && st.me) {
            S.seat = seat;
            S.playerData = st;
            S.pendingCode = '';
            QA.go('play');
            QA.startPlayerPoll();
            return;
          }
        } catch (e) { /* fall through to the join form */ }
        store.del('seat.' + code);
      }
      QA.go('join');
      return;
    }

    if (params.get('host')) {
      QA.actions['host-open']();
      return;
    }
    QA.go('home');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
