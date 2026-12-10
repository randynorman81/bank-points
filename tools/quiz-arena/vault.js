/* Quiz Arena: the Vault Heist vault. One animated scene, used on the player's screen and on the host's board.
   The door swings open as the player works through the questions, the dial turns on each answer, the bag and
   the banked pile grow, and a lamp shows how hard the next question is. Events (gain, push, bank, lost) play once. */
(function () {
  'use strict';
  var QA = (window.QA = window.QA || {});

  var TIER_NAMES = ['Green: standard questions', 'Amber: harder questions', 'Red: hardest questions'];

  /* Watches a player's vault between renders and works out what just happened. */
  function track(me) {
    var V = QA.S.vault || (QA.S.vault = { n: 0, shown: 0, kind: '', delta: 0 });
    var now = { pid: me.pid, bag: me.bag || 0, banked: me.banked || 0, pushes: me.pushes || 0 };
    var prev = V.snap;
    if (prev && prev.pid === now.pid) {
      var kind = '', delta = 0;
      if (now.banked > prev.banked) { kind = 'bank'; delta = now.banked - prev.banked; }
      else if (prev.bag > 0 && now.bag === 0) { kind = 'lost'; delta = prev.bag; }
      else if (now.pushes > prev.pushes) { kind = 'push'; delta = now.pushes; }
      else if (now.bag > prev.bag) { kind = 'gain'; delta = now.bag - prev.bag; }
      if (kind) { V.n += 1; V.kind = kind; V.delta = delta; }
    }
    V.snap = now;
    return V;
  }

  function pile(count, cls) {
    var out = '';
    for (var i = 0; i < count; i++) out += '<i class="coin" style="--i:' + i + '"></i>';
    return '<div class="vault-pile ' + cls + '">' + out + '</div>';
  }

  var STAMP = { bank: 'BANKED', lost: 'BAG LOST', push: 'PUSH', gain: '' };

  /* me: the player (or the host's pick of a player); room: the room view; opts.track: animate events */
  QA.vaultScene = function (me, room, opts) {
    opts = opts || {};
    me = me || {};
    var total = Math.max(1, (room && room.settings && room.settings.questionsPerPlayer) || 12);
    var qi = Math.min(total, me.qi || 0);
    var progress = qi / total;
    var pushes = me.pushes || 0;
    var tier = Math.min(2, Math.floor(pushes / 2));
    var bag = me.bag || 0, banked = me.banked || 0;

    var ev = opts.track ? track(me) : null;
    var fire = !!(ev && ev.n !== ev.shown && ev.kind);
    if (ev) ev.shown = ev.n;
    var kind = fire ? ev.kind : '';
    var stamp = fire ? (kind === 'gain' ? '+' + QA.fmt(ev.delta) : STAMP[kind]) : '';

    var bagCoins = bag ? Math.min(14, Math.max(1, Math.ceil(bag / 150))) : 0;
    var bankCoins = Math.min(12, Math.floor(banked / 500));

    return '<div class="vault-scene' + (kind ? ' ev-' + kind : '') + (opts.mini ? ' mini' : '') + '" ' +
      'style="--open:' + progress.toFixed(3) + ';--dial:' + Math.round(qi * 27) + 'deg">' +
      '<div class="vault-room">' +
        '<div class="vault-stack">' + pile(bankCoins, 'banked') + '</div>' +
        '<div class="vault-balance"><span class="k">In the vault</span><span class="v">' + QA.fmt(banked) + '</span></div>' +
      '</div>' +
      '<div class="vault-door">' +
        '<div class="vault-plate">' +
          '<div class="vault-dial"><i></i><i></i><i></i><i></i><b></b></div>' +
          '<span class="vault-bolt b1"></span><span class="vault-bolt b2"></span><span class="vault-bolt b3"></span><span class="vault-bolt b4"></span>' +
          '<div class="vault-lights">' + [0, 1, 2].map(function (i) {
            return '<i class="lamp l' + i + (i === tier ? ' on' : '') + '"></i>';
          }).join('') + '</div>' +
          '<div class="vault-brand">VAULT</div>' +
        '</div>' +
      '</div>' +
      '<div class="vault-bag">' + pile(bagCoins, 'bag') + '<div class="vault-balance bag-bal"><span class="k">Bag</span><span class="v">' + QA.fmt(bag) + '</span></div></div>' +
      (stamp ? '<div class="vault-stamp">' + QA.esc(stamp) + '</div>' : '') +
      '<div class="vault-track"><i style="width:' + Math.round(progress * 100) + '%"></i></div>' +
      (opts.mini ? '' : '<div class="help vault-caption">Question ' + Math.min(total, qi + 1) + ' of ' + total + ' · ' + TIER_NAMES[tier] + '</div>') +
      '</div>';
  };
})();
