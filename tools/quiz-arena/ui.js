/* Quiz Arena shared UI helpers: api, toasts, modals, sound, confetti, clocks. */
(function () {
  'use strict';
  var QA = (window.QA = window.QA || {});
  var store = window.QA_CONTENT.store;

  QA.$ = function (sel, root) { return (root || document).querySelector(sel); };
  QA.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  QA.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  QA.store = store;
  QA.actions = {};

  QA.api = async function (body) {
    var res = await fetch('/api/quizarena', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    var text = await res.text();
    var out;
    try { out = JSON.parse(text); } catch (e) { throw new Error('The server sent back something unexpected. Try again.'); }
    if (!res.ok) throw new Error(out.error || 'Server error (' + res.status + ')');
    return out;
  };

  /* ---------- toast ---------- */
  var toastEl = null, toastT = 0;
  QA.toast = function (msg, ms) {
    toastEl = toastEl || document.getElementById('toast');
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, ms || 2600);
  };

  /* ---------- modal ---------- */
  var backdrop = null;
  QA.modal = function (opts) {
    backdrop = backdrop || document.getElementById('modal');
    var card = document.getElementById('modal-card');
    card.innerHTML =
      '<h3>' + QA.esc(opts.title) + '</h3>' +
      (opts.body || '') +
      '<div class="actions">' + (opts.actions || '<button class="btn ghost" data-act="modal-close">Close</button>') + '</div>';
    backdrop.classList.remove('hidden');
    var first = card.querySelector('input,textarea,select,button');
    if (first) setTimeout(function () { first.focus(); }, 40);
  };
  QA.closeModal = function () {
    if (backdrop) backdrop.classList.add('hidden');
  };

  /* ---------- sound ---------- */
  var ctx = null;
  function audio() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  QA.beep = function (kind) {
    if (!QA.S || !QA.S.sound) return;
    var a = audio();
    if (!a) return;
    var t = a.currentTime;
    var seq = {
      click: [[520, 0.05, 'square', 0.05]],
      correct: [[660, 0.08, 'triangle', 0.08], [880, 0.1, 'triangle', 0.07]],
      wrong: [[200, 0.14, 'sawtooth', 0.06], [150, 0.16, 'sawtooth', 0.05]],
      tick: [[420, 0.04, 'sine', 0.03]],
      join: [[520, 0.06, 'sine', 0.05], [700, 0.08, 'sine', 0.04]],
      win: [[523, 0.1, 'triangle', 0.08], [659, 0.1, 'triangle', 0.08], [784, 0.16, 'triangle', 0.09], [1046, 0.22, 'triangle', 0.08]],
      bank: [[740, 0.07, 'square', 0.05], [990, 0.12, 'square', 0.05]],
      steal: [[880, 0.06, 'square', 0.05], [1200, 0.1, 'square', 0.05]]
    }[kind] || [];
    seq.forEach(function (n, i) {
      var o = a.createOscillator(), g = a.createGain();
      o.type = n[2];
      o.frequency.setValueAtTime(n[0], t + i * 0.07);
      g.gain.setValueAtTime(0.0001, t + i * 0.07);
      g.gain.exponentialRampToValueAtTime(n[3], t + i * 0.07 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.07 + n[1]);
      o.connect(g).connect(a.destination);
      o.start(t + i * 0.07);
      o.stop(t + i * 0.07 + n[1] + 0.02);
    });
  };

  /* ---------- confetti ---------- */
  var parts = [], raf = 0, canvas = null, g2 = null;
  function setupCanvas() {
    if (canvas) return;
    canvas = document.getElementById('fx');
    g2 = canvas.getContext('2d');
    window.addEventListener('resize', function () {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  QA.boom = function (n, palette) {
    setupCanvas();
    var colors = palette || ['#4438e6', '#f0b429', '#dd4a3f', '#12915b', '#2f6fd0', '#7b2d6b'];
    var cx = window.innerWidth / 2, cy = window.innerHeight * 0.32;
    for (var i = 0; i < (n || 46); i++) {
      var ang = Math.random() * Math.PI * 2;
      var sp = 2 + Math.random() * 7;
      parts.push({
        x: cx + (Math.random() - 0.5) * 180,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 2,
        size: 3 + Math.random() * 6,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!raf) raf = requestAnimationFrame(drawFx);
  };
  function drawFx() {
    g2.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(function (p) {
      p.vy += 0.16; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
      g2.save();
      g2.globalAlpha = Math.max(0, p.life);
      g2.translate(p.x, p.y);
      g2.rotate(p.rot);
      g2.fillStyle = p.color;
      g2.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      g2.restore();
    });
    parts = parts.filter(function (p) { return p.life > 0 && p.y < canvas.height + 40; });
    if (parts.length) { raf = requestAnimationFrame(drawFx); }
    else { raf = 0; g2.clearRect(0, 0, canvas.width, canvas.height); }
  }

  QA.floatPoints = function (text, x, y, color) {
    var el = document.createElement('div');
    el.className = 'floatup';
    el.textContent = text;
    el.style.left = Math.round((x || window.innerWidth / 2) - 24) + 'px';
    el.style.top = Math.round(y || window.innerHeight * 0.35) + 'px';
    el.style.color = color || '#4438e6';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1050);
  };

  /* ---------- clocks ---------- */
  QA.clock = { qEnd: 0, matchEnd: 0, qTotal: 0 };
  QA.syncClock = function (room, serverNow) {
    var drift = serverNow ? Date.now() - serverNow : 0;
    QA.clock.qTotal = (room.questionSec || 0) * 1000;
    QA.clock.qEnd = room.qStartMs ? room.qStartMs + QA.clock.qTotal + drift : 0;
    QA.clock.matchEnd = room.endsMs ? room.endsMs + drift : 0;
  };
  QA.tick = function () {
    var now = Date.now();
    var qFill = document.getElementById('timer-fill');
    if (qFill && QA.clock.qEnd) {
      var left = Math.max(0, QA.clock.qEnd - now);
      var pct = QA.clock.qTotal ? (left / QA.clock.qTotal) * 100 : 0;
      qFill.style.width = pct.toFixed(1) + '%';
      qFill.classList.toggle('warn', pct < 30);
      var sec = document.getElementById('timer-sec');
      if (sec) sec.textContent = Math.ceil(left / 1000) + 's';
    }
    var mClock = document.getElementById('match-clock');
    if (mClock) {
      if (!QA.clock.matchEnd) { mClock.textContent = '—'; }
      else {
        var l2 = Math.max(0, QA.clock.matchEnd - now);
        var m = Math.floor(l2 / 60000), s = Math.floor((l2 % 60000) / 1000);
        mClock.textContent = m + ':' + (s < 10 ? '0' : '') + s;
      }
    }
    var mFill = document.getElementById('match-fill');
    if (mFill && QA.clock.matchEnd && QA.clock.matchTotal) {
      var pct2 = Math.max(0, Math.min(1, (QA.clock.matchEnd - now) / QA.clock.matchTotal));
      mFill.style.width = (pct2 * 100).toFixed(1) + '%';
    }
  };
  setInterval(QA.tick, 120);

  /* ---------- misc ---------- */
  QA.fmt = function (n) { return (Number(n) || 0).toLocaleString('en-US'); };

  /* one stroke icon set for the whole product, so chrome never falls back to emoji */
  var ICONS = {
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',
    crown: '<path d="M3 8.5 8 11l4-6 4 6 5-2.5L19 20H5L3 8.5Z"/><path d="M5 20h14"/>',
    coins: '<circle cx="9" cy="9" r="5.6"/><path d="M14.6 5.2A5.6 5.6 0 1 1 10 19"/>',
    key: '<circle cx="8" cy="8" r="4.2"/><path d="m11 11 9 9M18 18l2-2M15.2 15.2l2-2"/>',
    flame: '<path d="M12 22c4.2 0 7-2.7 7-6.6 0-4-3-6.6-4.6-9.7-.4 2.3-1.6 3.5-3.1 4.5C10.3 8 11 5.3 9.3 2 7.7 6 4.5 8.4 4.5 13.4 4.5 19.3 7.8 22 12 22Z"/>',
    map: '<path d="M9 3 3 5.2v15.6L9 18.6l6 2.2 6-2.2V3l-6 2.2L9 3Z"/><path d="M9 3v15.6M15 5.2v15.6"/>',
    trophy: '<path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v2.2A3 3 0 0 0 8 10M16 5h3v2.2A3 3 0 0 1 16 10"/><path d="M12 12.5V17M9 20h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    star: '<path d="m12 3.2 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.7l6.1-.9L12 3.2Z"/>',
    check: '<path d="m4 12.5 5 5L20 6.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
    bag: '<path d="M5.5 8h13l1.5 12h-16L5.5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    gem: '<path d="M7 3h10l4 6-9 12L3 9l4-6Z"/><path d="M3 9h18M9.5 9 12 21M14.5 9 12 21"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    flag: '<path d="M6 21V4"/><path d="M6 4h11l-2.2 4.2L17 12.4H6"/>',
    link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
    play: '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>',
    arrow: '<path d="M4 12h14"/><path d="m12.5 6 6 6-6 6"/>',
    chevron: '<path d="m14 6-6 6 6 6"/>',
    sound: '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4v-5Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14.4A6.5 6.5 0 0 1 21.5 20"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 3.1C19.5 15.6 12 20 12 20Z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.2 6.2l2.8 2.8M15 15l2.8 2.8M17.8 6.2 15 9M9 15l-2.8 2.8"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m14.5 5.5 4 4"/>'
  };
  QA.icon = function (name, size) {
    var s = size || 20;
    return '<svg class="ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.spark) + '</svg>';
  };

  /* The raid boss is one creature drawn at five moods, so the class can watch it lose its
     temper as its health drops. Same head every time; brows, eyes and mouth carry the mood. */
  var BOSS_MOOD = ['Smug', 'Annoyed', 'Angry', 'Furious', 'Cornered'];
  QA.bossStage = function (pct) {
    var p = Number(pct) || 0;
    if (p > 72) return 1;
    if (p > 48) return 2;
    if (p > 26) return 3;
    if (p > 10) return 4;
    return 5;
  };
  QA.bossMood = function (pct) { return BOSS_MOOD[QA.bossStage(pct) - 1]; };

  QA.bossSvg = function (pct, size, ko) {
    var stage = ko ? 0 : QA.bossStage(pct);
    var s = size || 150;
    var brow = [0, -5, 3, 14, 21, 27][stage];

    var eye = function (cx) {
      var pupil;
      if (stage === 0) {
        pupil = '<path d="M' + (cx - 9) + ' 80 l18 15 M' + (cx + 9) + ' 80 l-18 15" stroke="#3b1409" stroke-width="5" stroke-linecap="round"/>';
      } else if (stage >= 4) {
        pupil = '<ellipse cx="' + cx + '" cy="88" rx="3.2" ry="8.4" fill="#3b1409"/>';
      } else {
        pupil = '<circle cx="' + cx + '" cy="88" r="' + (stage === 3 ? 5.8 : 7) + '" fill="#3b1409"/>';
      }
      return '<ellipse cx="' + cx + '" cy="88" rx="16" ry="14" fill="' + (stage >= 4 ? '#ffe3a6' : '#fff6ee') + '"/>' + pupil;
    };

    var lids = stage === 1
      ? '<path d="M58 76 q16 12 32 0 v-16 h-32 z" fill="#f4623a"/><path d="M110 76 q16 12 32 0 v-16 h-32 z" fill="#f4623a"/>'
      : '';

    var mouths = {
      0: '<path d="M70 126 Q100 168 130 126 Q100 150 70 126 Z" fill="#3b1409"/>' +
         '<path d="M92 150 q8 16 16 0 z" fill="#e0607a"/>' +
         '<path d="M82 128 l4 10 l4 -10 Z" fill="#fff6ef"/><path d="M108 128 l4 10 l4 -10 Z" fill="#fff6ef"/>',
      1: '<path d="M78 130 Q102 146 122 124" stroke="#5f1c0c" stroke-width="5.5" fill="none" stroke-linecap="round"/>' +
         '<path d="M106 130 l5 10 l4 -10 Z" fill="#fff6ef"/>',
      2: '<path d="M76 138 Q100 124 124 138" stroke="#5f1c0c" stroke-width="5.5" fill="none" stroke-linecap="round"/>',
      3: '<path d="M70 126 Q100 110 130 126 Q100 164 70 126 Z" fill="#3b1409"/>' +
         '<path d="M82 124 l6 14 l6 -14 Z" fill="#fff6ef"/><path d="M106 124 l6 14 l6 -14 Z" fill="#fff6ef"/>',
      4: '<path d="M62 122 Q100 98 138 122 Q100 176 62 122 Z" fill="#3b1409"/>' +
         '<path d="M74 122 l6 16 l6 -16 Z" fill="#fff6ef"/><path d="M94 118 l6 17 l6 -17 Z" fill="#fff6ef"/><path d="M114 122 l6 16 l6 -16 Z" fill="#fff6ef"/>' +
         '<path d="M88 145 l6 -13 l6 13 Z" fill="#fff6ef"/><path d="M104 147 l6 -13 l6 13 Z" fill="#fff6ef"/>',
      5: '<path d="M58 120 Q100 94 142 120 Q100 182 58 120 Z" fill="#3b1409"/>' +
         '<path d="M70 120 l6 17 l6 -17 Z" fill="#fff6ef"/><path d="M92 115 l6 18 l6 -18 Z" fill="#fff6ef"/><path d="M114 120 l6 17 l6 -17 Z" fill="#fff6ef"/>' +
         '<path d="M84 148 l6 -14 l6 14 Z" fill="#fff6ef"/><path d="M100 152 l6 -14 l6 14 Z" fill="#fff6ef"/><path d="M112 148 l6 -14 l6 14 Z" fill="#fff6ef"/>'
    };

    var steam = stage >= 4
      ? '<g class="boss-steam" fill="#ffd9c2" opacity="0.5">' +
        '<circle cx="58" cy="28" r="8"/><circle cx="72" cy="16" r="5"/>' +
        '<circle cx="142" cy="28" r="8"/><circle cx="128" cy="14" r="5"/></g>'
      : '';
    var sweat = stage === 5
      ? '<path d="M148 84 q7 11 0 16 q-7 -5 0 -16 z" fill="#9fe0ff" opacity="0.92"/>'
      : '';

    return '<svg class="boss-art" data-stage="' + stage + '" viewBox="0 0 200 200" width="' + s + '" height="' + s + '" ' +
      'role="img" aria-label="Boss: ' + (ko ? 'defeated' : BOSS_MOOD[stage - 1]) + '">' +
      '<g class="boss-body">' +
        '<path d="M56 50 C46 30 33 20 20 17 C25 35 30 52 37 68 Z" fill="#e8cfa6" stroke="#3b1409" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M144 50 C154 30 167 20 180 17 C175 35 170 52 163 68 Z" fill="#e8cfa6" stroke="#3b1409" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100 20 C137 20 161 45 162 83 C163 124 138 161 100 173 C62 161 37 124 38 83 C39 45 63 20 100 20 Z" fill="#f4623a" stroke="#3b1409" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M62 98 C70 132 86 154 100 162 C114 154 130 132 138 98 C120 110 80 110 62 98 Z" fill="#d94a24" opacity="0.5"/>' +
        steam +
        eye(74) + eye(126) + lids +
        '<g transform="rotate(' + brow + ' 74 68)"><path d="M56 69 L92 62" stroke="#7c2a13" stroke-width="' + (stage >= 4 ? 11 : 9) + '" stroke-linecap="round"/></g>' +
        '<g transform="rotate(' + (-brow) + ' 126 68)"><path d="M144 69 L108 62" stroke="#7c2a13" stroke-width="' + (stage >= 4 ? 11 : 9) + '" stroke-linecap="round"/></g>' +
        '<ellipse cx="92" cy="106" rx="3" ry="2.4" fill="#7c2a13"/><ellipse cx="108" cy="106" rx="3" ry="2.4" fill="#7c2a13"/>' +
        mouths[stage] + sweat +
      '</g>' +
    '</svg>';
  };

  /* a player's mark is a monogram in a fixed palette, so rosters read like a real class list */
  var AV_COLORS = ['#4438e6', '#c9531a', '#0e8f69', '#7b2d6b', '#2f6fd0', '#b8541a', '#1a7f8f', '#8a3ab0'];
  QA.avatar = function (name, extra) {
    var s = String(name || '?').trim();
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return '<span class="av' + (extra ? ' ' + extra : '') + '" style="--av:' + AV_COLORS[h % AV_COLORS.length] + '">' +
      QA.esc(s.slice(0, 1).toUpperCase()) + '</span>';
  };
  QA.teamDot = function (team) {
    return team ? '<span class="team-dot team-' + QA.esc(team) + '"></span>' : '';
  };
  /* each game mode gets its own palette, background and card geometry through body[data-mode] */
  QA.setMode = function (mode) { document.body.dataset.mode = mode || 'home'; };
  QA.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); QA.toast('Copied'); }
    catch (e) { window.prompt('Copy this:', text); }
  };
})();
