/* Rubric Scanner: combines two copies of a teacher's data (this device + the saved account)
   without losing work. Used by the page (index.html) and by the server (netlify/functions/rubric.js).
     - a rubric: the most recently edited version wins
     - a score: the most recently saved version of each student's score wins
     - deletions are remembered (with the time), so a deleted item doesn't come back from another device
     - roster and settings: the most recently changed list wins */
(function () {
  'use strict';
  const defStamp = (a) => +a.updated || +a.created || 0;
  const resStamp = (r) => +r.mod || +r.at || 0;
  const maxMap = (x, y) => { const o = Object.assign({}, x); for (const k in y || {}) o[k] = Math.max(+o[k] || 0, +y[k] || 0); return o; };

  function assignment(x, y) {
    if (!x || !y) { x = x || y; y = null; }
    const base = y && defStamp(y) > defStamp(x) ? y : x;
    const gone = maxMap(x.gone, y && y.gone);
    const all = {};
    for (const src of [x, y]) for (const sid in (src && src.results) || {}) {
      const r = src.results[sid];
      if (!all[sid] || resStamp(r) > resStamp(all[sid])) all[sid] = r;
    }
    for (const sid in all) if ((gone[sid] || 0) >= resStamp(all[sid])) delete all[sid];
    const out = Object.assign({}, base, { results: all, gone });
    const printed = Math.max(+(x && x.rosterPrintedAt) || 0, +(y && y.rosterPrintedAt) || 0);
    if (printed) out.rosterPrintedAt = printed;
    return out;
  }

  /* a rubric deleted on one device stays deleted, unless it was edited or scored again afterwards */
  function isDeleted(a, deleted) {
    const t = deleted && deleted[a.id];
    if (!t) return false;
    let last = defStamp(a);
    for (const k in a.results || {}) last = Math.max(last, resStamp(a.results[k]));
    return t >= last;
  }

  /* Roster, merged one student at a time. Each student has a `mod` time (when that student was last
     added, edited, moved or removed). A student removed on one device is recorded in rosterGone[id]
     with the time, and stays removed unless they were changed again after that. Two devices that
     each change different students keep both changes. */
  function roster(x, y) {
    const gone = maxMap(x.rosterGone, y.rosterGone);
    /* a student is identified by period + number, so each period has its own numbers */
    const keyOf = (s) => String(s.period || '') + '|' + String(s.id);
    const best = new Map();
    for (const src of [x, y]) {
      const listAt = +src.rosterAt || 0;
      for (const s of src.roster || []) {
        const k = keyOf(s), mod = +s.mod || listAt;
        const cur = best.get(k);
        if (!cur || mod > cur.mod) best.set(k, { s, mod });
      }
    }
    const out = [];
    for (const [k, b] of best) {
      if ((gone[k] || 0) > b.mod) continue;
      out.push(Object.assign({}, b.s, { id: String(b.s.id), mod: b.mod }));
    }
    /* keep the removal record short: the 500 most recent */
    const kept = Object.entries(gone).sort((p, q) => q[1] - p[1]).slice(0, 500);
    return { roster: out, rosterAt: Math.max(+x.rosterAt || 0, +y.rosterAt || 0), rosterGone: Object.fromEntries(kept) };
  }

  /* the history of roster renumbering, from both copies, oldest first */
  function renumbers(x, y) {
    const m = new Map();
    for (const e of (x || []).concat(y || [])) if (e && e.at && e.map) m.set(e.at, e);
    return [...m.values()].sort((p, q) => p.at - q.at).slice(-100);
  }

  function core(x, y) {
    const tx = +x.settingsAt || 0, ty = +y.settingsAt || 0;
    const settings = ty > tx ? Object.assign({}, x.settings, y.settings) : Object.assign({}, y.settings, x.settings);
    return Object.assign({ settings, settingsAt: Math.max(tx, ty), deleted: maxMap(x.deleted, y.deleted), renumbers: renumbers(x.renumbers, y.renumbers) }, roster(x, y));
  }

  function doc(x, y) {
    const c = core(x, y);
    const m = new Map();
    for (const a of x.assignments || []) m.set(a.id, [a, null]);
    for (const a of y.assignments || []) { const p = m.get(a.id); if (p) p[1] = a; else m.set(a.id, [null, a]); }
    const assignments = [...m.values()].map((p) => assignment(p[0], p[1])).filter((a) => !isDeleted(a, c.deleted));
    return Object.assign(c, { assignments });
  }

  globalThis.RSMerge = { assignment, isDeleted, core, doc };
})();
