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
    var colors = palette || ['#b8ff3c', '#38e8ff', '#ff4fd8', '#ffc531', '#9b7bff'];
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
    el.style.color = color || '#b8ff3c';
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
  QA.avatar = function (name) {
    var pool = ['🐙', '🦄', '🐸', '🦊', '🐼', '🐯', '🦉', '🐝', '🦋', '🐳', '🦖', '🐲', '🍕', '🚀', '⚡', '🎧'];
    var h = 0;
    var s = String(name || '?');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return pool[h % pool.length];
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
