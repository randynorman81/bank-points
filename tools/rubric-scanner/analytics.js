/* Rubric Scanner: the popups on the Class analytics tab.
   Uses the helpers and data from index.html (DB, resultsList, pts, rowMax, showModal ...). */
'use strict';

/* ------------------------------ popups ------------------------------ */
/* a small history, so a popup opened from another popup has a Back button */
let AN = [];
const anOpenNow = () => $('#modal').classList.contains('on');
function anOpen(view) { if (!anOpenNow()) AN = []; AN.push(view); anDraw(); }
function anDraw(keepScroll) {
  const view = AN[AN.length - 1]; if (!view) return;
  const m = $('#modal'), y = m.scrollTop;
  let [title, body] = view.fn(view);
  const A = getA(view.aid);
  if (A && isTest(A)) body = body.replace(/ criterion/g, ' question').replace(/ criteria/g, ' questions').replace(/>Criteria /g, '>Questions ').replace(/moving up one level on one question/g, 'getting one more question right').replace(/Class average on this row/g, 'Class average on this question');
  showModal(`<div class="row" style="justify-content:space-between;margin-bottom:10px;flex-wrap:nowrap;align-items:flex-start"><div class="row">${AN.length > 1 ? '<button class="b sm" data-act="an-back">← Back</button>' : ''}<h2 style="margin:0">${title}</h2></div><button class="b sm" data-act="rvclose">Close</button></div>${body}`, 'lg');
  m.scrollTop = keepScroll ? y : 0;
}

/* ------------------------------ helpers ------------------------------ */
const anName = (sid) => { const s = rosterById().get(normId(sid)); return s ? s.name : 'ID ' + sid; };
const anStudent = (sid, label) => `<button class="lnk" data-act="an-student" data-sid="${esc(normId(sid))}">${esc(label || anName(sid))}</button>`;
/* the period filter belongs to the analytics tab; popups opened from the gradebook show everyone */
const anPer = () => (V.tab === 'stats' ? statPer : '');
const anList = (a) => resultsList(a).filter((x) => !anPer() || String(x.period) === String(anPer())).sort((x, y) => anName(x.sid).localeCompare(anName(y.sid)));
const anPerNote = () => (anPer() ? `<span class="pill info">Period ${esc(anPer())} only</span> ` : '');
const got = (a, r, i) => (r.choices[i] >= 0 ? pts(a, i, r.choices[i]) : 0);
const frac = (a, r, i) => (rowMax(a, i) ? got(a, r, i) / rowMax(a, i) : 0);
const isFull = (a, r, i) => got(a, r, i) >= rowMax(a, i);
const levelName = (a, j, i) => optName(a, i, j);
const avgOf = (arr) => (arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0);
const skillKey = (n) => String(n || '').trim().replace(/\s+/g, ' ').toLowerCase();
const signed = (v) => (v > 0 ? '+' : '') + r1(v);
const delta = (v) => `<span class="pill ${v > 0.05 ? 'ok' : v < -0.05 ? 'bad' : 'info'}">${v > 0.05 ? '▲ ' : v < -0.05 ? '▼ ' : ''}${signed(v)}</span>`;
function heat(f) {
  const stops = [[0, [217, 119, 6]], [0.5, [253, 224, 164]], [0.75, [190, 211, 249]], [1, [36, 86, 198]]];
  const v = Math.max(0, Math.min(1, f)); let k = 1; while (v > stops[k][0]) k++;
  const [p, c] = stops[k - 1], [q, d] = stops[k], t = (v - p) / (q - p);
  return `background:rgb(${c.map((x, n) => Math.round(x + (d[n] - x) * t)).join(',')});color:${v > 0.88 || v < 0.12 ? '#fff' : '#1c2333'}`;
}
const table = (head, rows) => `<div class="tw"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
const none = (msg) => `<p class="small mut">${msg}</p>`;
/* rubrics with scores, oldest first: this course's, or all of them */
function anRubrics(a, all) {
  return DB.assignments.filter((x) => Object.keys(x.results || {}).length && (all || (x.course || '') === (a.course || ''))).sort((x, y) => (x.created || 0) - (y.created || 0));
}
const scopePick = (view, a) => `<label class="small">Rubrics <select data-an="all"><option value="">${a.course ? 'In ' + esc(a.course) : 'With no course'}</option><option value="1" ${view.all ? 'selected' : ''}>All rubrics</option></select></label>`;
const rubricPick = (key, list, sel) => `<select data-an="${key}">${list.map((x) => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
function anCsv(name, rows) { saveFile(`${fileSafe(name)}.csv`, '﻿' + csvOf(rows), 'text/csv'); }

/* ------------------------- who got each score ------------------------- */
function critView(view) {
  const a = getA(view.aid), i = view.i, list = anList(a), c = a.criteria[i];
  const levels = a.levels.map((l, j) => j).filter((j) => hasLevel(a, i, j));
  const groups = levels.concat(-1).map((j) => ({ j, who: list.filter((x) => (j < 0 ? !(x.r.choices[i] >= 0) : x.r.choices[i] === j)) })).filter((g) => g.j >= 0 || g.who.length);
  const shown = view.j == null ? groups : groups.filter((g) => g.j === view.j);
  const chips = `<div class="row" style="margin-bottom:12px"><button class="b sm ${view.j == null ? 'p' : ''}" data-act="an-level" data-j="">All</button>${groups.map((g) => `<button class="b sm ${view.j === g.j ? 'p' : ''}" data-act="an-level" data-j="${g.j}">${esc(levelName(a, g.j, i))} (${g.who.length})</button>`).join('')}</div>`;
  const body = shown.map((g) => `<div class="rrow"><b>${esc(levelName(a, g.j, i))}</b> <span class="mut small">${g.j >= 0 ? pts(a, i, g.j) + ' of ' + rowMax(a, i) + ' pts · ' : ''}${g.who.length} student(s)</span>
    <div class="names">${g.who.map((x) => `<span>${anStudent(x.sid)}${x.period ? `<span class="mut tiny"> P${esc(x.period)}</span>` : ''}</span>`).join('') || '<span class="mut small">Nobody</span>'}</div></div>`).join('');
  return [`${i + 1}. ${esc(c.name)}`, `<p class="small">${anPerNote()}Class average on this row: <b>${r1(avgOf(list.map((x) => frac(a, x.r, i))) * 100)}%</b></p>${chips}${body}`];
}

/* --------------------------- reteach groups --------------------------- */
function reteachData(a) {
  const list = anList(a);
  return a.criteria.map((c, i) => ({ c, i, who: list.filter((x) => !isFull(a, x.r, i)).sort((x, y) => frac(a, x.r, i) - frac(a, y.r, i)) })).sort((x, y) => y.who.length - x.who.length);
}
function reteachView(view) {
  const a = getA(view.aid), total = anList(a).length, groups = reteachData(a), need = groups.filter((g) => g.who.length), fine = groups.filter((g) => !g.who.length);
  return ['Reteach groups', `<div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="small">${anPerNote()}Students who did not get full credit on each criterion, biggest group first.</span><button class="b sm" data-act="an-csv-reteach" ${need.length ? '' : 'disabled'}>Download CSV</button></div>
    ${need.map((g) => `<details class="rrow" ${g === need[0] ? 'open' : ''}><summary><b>${esc(g.c.name)}</b> <span class="pill warn">${g.who.length} of ${total}</span></summary>
    <div class="names">${g.who.map((x) => `<span>${anStudent(x.sid)} <span class="mut tiny">${esc(levelName(a, x.r.choices[g.i], g.i))}</span></span>`).join('')}</div></details>`).join('') || none('Everyone got full credit on every criterion. 🎉')}
    ${fine.length && need.length ? `<p class="small mut">Everyone got full credit on: ${fine.map((g) => esc(g.c.name)).join(', ')}.</p>` : ''}`];
}

/* ------------------------- one step from passing ------------------------- */
function stepsToPass(a, r, cut) {
  const have = scoreOf(a, r), need = cut / 100 * maxTotal(a), out = [];
  a.criteria.forEach((c, i) => {
    const now = got(a, r, i);
    const higher = a.levels.map((l, j) => j).filter((j) => hasLevel(a, i, j) && pts(a, i, j) > now).sort((x, y) => pts(a, i, x) - pts(a, i, y));
    if (higher.length && have - now + pts(a, i, higher[0]) >= need - 1e-9) out.push({ i, j: higher[0], pct: (have - now + pts(a, i, higher[0])) / maxTotal(a) * 100 });
  });
  return out;
}
function oneStepView(view) {
  const a = getA(view.aid), cut = DB.settings.cutoff;
  const below = anList(a).filter((x) => x.pct < cut).map((x) => ({ x, steps: stepsToPass(a, x.r, cut) })).sort((p, q) => q.x.pct - p.x.pct);
  const close = below.filter((b) => b.steps.length), far = below.filter((b) => !b.steps.length);
  return ['One step from passing', `<p class="small">${anPerNote()}Below your <b>${cut}%</b> line, but moving up <b>one level on one criterion</b> would pass.</p>
    ${close.length ? table('<th>Student</th><th class="n">Now</th><th>Any one of these would pass</th>', close.map((b) => `<tr><td>${anStudent(b.x.sid)}</td><td class="n"><b>${r1(b.x.pct)}%</b></td><td class="small">${b.steps.map((s) => `${esc(a.criteria[s.i].name)}: ${esc(levelName(a, b.x.r.choices[s.i], s.i))} → <b>${esc(levelName(a, s.j, s.i))}</b> <span class="mut">(${r1(s.pct)}%)</span>`).join('<br>')}</td></tr>`).join('')) : none('Nobody is one step away right now.')}
    ${far.length ? `<h3>Need more than one step (${far.length})</h3><div class="names">${far.map((b) => `<span>${anStudent(b.x.sid)} <span class="mut tiny">${r1(b.x.pct)}%</span></span>`).join('')}</div>` : ''}`];
}

/* ------------------------- safety-critical alerts ------------------------- */
function safetyMisses(a) {
  const must = a.criteria.map((c, i) => i).filter((i) => a.criteria[i].mustPass);
  return anList(a).map((x) => ({ x, missed: must.filter((i) => !isFull(a, x.r, i)) })).filter((m) => m.missed.length);
}
function safetyView(view) {
  const a = getA(view.aid), any = a.criteria.some((c) => c.mustPass), misses = safetyMisses(a);
  return ['Safety-critical alerts', `<p class="small">Tick the criteria every student <b>must get full credit on</b>. Anyone who missed one is listed, whatever their total score.</p>
    <div class="rrow">${a.criteria.map((c, i) => `<label class="small" style="display:flex;gap:8px;padding:3px 0;cursor:pointer"><input type="checkbox" data-an="must" data-i="${i}" ${c.mustPass ? 'checked' : ''} style="width:auto"> ${esc(c.name)}</label>`).join('')}</div>
    ${!any ? none('No criteria are marked yet.') : misses.length ? `<div class="banner bad small">${anPerNote()}<b>${misses.length} student(s)</b> missed a must-pass criterion.</div>${table('<th>Student</th><th>Per</th><th class="n">Total</th><th>Missed</th>', misses.map((m) => `<tr><td>${anStudent(m.x.sid)}</td><td>${esc(m.x.period)}</td><td class="n">${r1(m.x.pct)}%</td><td class="small">${m.missed.map((i) => `${esc(a.criteria[i].name)} <span class="mut">(${esc(levelName(a, m.x.r.choices[i], i))})</span>`).join('<br>')}</td></tr>`).join(''))}` : `<div class="banner" style="background:var(--okbg);color:var(--ok)">${anPerNote()}Everyone got full credit on every must-pass criterion.</div>`}`];
}

/* ------------------------------ heat map ------------------------------ */
function heatView(view) {
  const a = getA(view.aid), list = anList(a);
  if (view.sort === 'low') list.sort((x, y) => x.pct - y.pct); else if (view.sort === 'high') list.sort((x, y) => y.pct - x.pct); else if (view.sort === 'per') list.sort((x, y) => (+x.period || 0) - (+y.period || 0));
  const head = `<th>Student</th>${a.criteria.map((c, i) => `<th class="hc"><button class="lnk" data-act="an-crit" data-i="${i}" title="${esc(c.name)}">${i + 1}. ${esc(c.name.length > 16 ? c.name.slice(0, 15) + '…' : c.name)}</button></th>`).join('')}<th class="hc">Total</th>`;
  const rows = list.map((x) => `<tr><td>${anStudent(x.sid)}</td>${a.criteria.map((c, i) => `<td class="hc" style="${heat(frac(a, x.r, i))}" title="${esc(c.name)}: ${esc(levelName(a, x.r.choices[i], i))}">${got(a, x.r, i)}</td>`).join('')}<td class="hc" style="${heat(x.pct / 100)}"><b>${r1(x.pct)}%</b></td></tr>`).join('')
    + `<tr><td><b>Class average</b></td>${a.criteria.map((c, i) => { const f = avgOf(list.map((x) => frac(a, x.r, i))); return `<td class="hc" style="${heat(f)}"><b>${r1(f * 100)}%</b></td>`; }).join('')}<td class="hc" style="${heat(avgOf(list.map((x) => x.pct)) / 100)}"><b>${r1(avgOf(list.map((x) => x.pct)))}%</b></td></tr>`;
  return ['Heat map', `<div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="row small">${anPerNote()}<label>Sort <select data-an="sort">${[['name', 'By name'], ['low', 'Lowest first'], ['high', 'Highest first'], ['per', 'By period']].map(([k, l]) => `<option value="${k}" ${view.sort === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <span class="row" style="gap:4px">Low <span class="key" style="${heat(0)}"></span><span class="key" style="${heat(0.5)}"></span><span class="key" style="${heat(0.75)}"></span><span class="key" style="${heat(1)}"></span> Full credit</span></div><button class="b sm" data-act="csv">Download grades CSV</button></div>
    ${list.length ? table(head, rows) : none('No scores yet.')}`];
}

/* --------------------------- student profile --------------------------- */
function studentIds(rubrics) {
  const ids = new Set(); rubrics.forEach((x) => anList(x).forEach((r) => ids.add(normId(r.sid))));
  return [...ids].sort((x, y) => anName(x).localeCompare(anName(y)));
}
const resultFor = (a, id) => Object.values(a.results || {}).find((r) => normId(r.sid) === id);
function trendSvg(points) {
  const W = 640, H = 190, L = 36, R = 20, T = 14, B = 34, n = points.length;
  const X = (k) => (n === 1 ? (L + W - R) / 2 : L + k * (W - L - R) / (n - 1)), Y = (v) => T + (1 - v / 100) * (H - T - B);
  const line = (key, color, dash) => `<polyline fill="none" stroke="${color}" stroke-width="2.5" ${dash ? 'stroke-dasharray="5 4"' : ''} points="${points.map((p, k) => X(k) + ',' + Y(p[key])).join(' ')}"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Scores over time">${[0, 50, 100].map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e1e5eb"/><text x="${L - 6}" y="${Y(v) + 4}" font-size="11" text-anchor="end" fill="#5d6677">${v}</text>`).join('')}
    ${line('avg', '#9aa4b6', true)}${line('pct', '#2456c6')}${points.map((p, k) => `<circle cx="${X(k)}" cy="${Y(p.pct)}" r="4.5" fill="#2456c6"><title>${esc(p.name)}: ${r1(p.pct)}%</title></circle><text x="${X(k)}" y="${Y(p.pct) - 9}" font-size="12" font-weight="700" text-anchor="middle" fill="#1c2333">${r1(p.pct)}</text><text x="${X(k)}" y="${H - 12}" font-size="11" fill="#5d6677" text-anchor="${n > 1 && k === 0 ? 'start' : n > 1 && k === n - 1 ? 'end' : 'middle'}">${esc(p.name.length > 14 ? p.name.slice(0, 13) + '…' : p.name)}</text>`).join('')}</svg>
    <div class="tiny mut"><span style="color:#2456c6">━</span> This student &nbsp; <span style="color:#9aa4b6">┅</span> Class average</div>`;
}
function studentView(view) {
  const a = getA(view.aid), rubrics = anRubrics(a, view.all), ids = studentIds(rubrics);
  if (!view.sid) {
    return ['Student profile', `<div class="row" style="margin-bottom:10px">${anPerNote()}${scopePick(view, a)}</div><p class="small">Click a name.</p><div class="names">${ids.map((id) => `<span>${anStudent(id)}</span>`).join('') || '<span class="mut small">No scores yet.</span>'}</div>`];
  }
  const mine = rubrics.map((x) => ({ x, r: resultFor(x, view.sid) })).filter((m) => m.r);
  const points = mine.map((m) => ({ name: m.x.name, pct: pctOf(m.x, m.r), avg: avgOf(Object.values(m.x.results).map((r) => pctOf(m.x, r))) }));
  const skills = new Map();
  mine.forEach((m) => m.x.criteria.forEach((c, i) => { const k = skillKey(c.name); if (!skills.has(k)) skills.set(k, { name: c.name, tries: 0, missed: 0, f: [] }); const s = skills.get(k); s.tries++; if (!isFull(m.x, m.r, i)) s.missed++; s.f.push(frac(m.x, m.r, i)); }));
  const missing = [...skills.values()].filter((s) => s.missed).sort((p, q) => q.missed - p.missed || avgOf(p.f) - avgOf(q.f)).slice(0, 6);
  const st = rosterById().get(view.sid);
  return [esc(anName(view.sid)), `<div class="row small mut" style="justify-content:space-between;margin-bottom:8px"><span>ID ${esc(view.sid)}${st && st.period ? ' · Period ' + esc(st.period) : ''} · ${mine.length} rubric(s) scored</span>${scopePick(view, a)}</div>
    ${!mine.length ? none('No scores for this student in these rubrics.') : `<div class="kpis"><div class="kpi"><div class="v">${r1(avgOf(points.map((p) => p.pct)))}%</div><div class="l">Average</div></div><div class="kpi"><div class="v">${r1(points[points.length - 1].pct)}%</div><div class="l">Latest</div></div>${points.length > 1 ? `<div class="kpi"><div class="v">${signed(points[points.length - 1].pct - points[points.length - 2].pct)}</div><div class="l">Since the one before</div></div>` : ''}</div>
    ${trendSvg(points)}
    <h3>Skills they keep missing</h3>${missing.length ? table('<th>Skill</th><th class="n">Missed full credit</th><th class="n">Average</th>', missing.map((s) => `<tr><td>${esc(s.name)}</td><td class="n">${s.missed} of ${s.tries}</td><td class="n">${r1(avgOf(s.f) * 100)}%</td></tr>`).join('')) : none('Full credit on everything. 🎉')}
    <h3>Every rubric score</h3>${mine.slice().reverse().map((m) => `<details class="rrow"><summary><b>${esc(m.x.name)}</b> · ${scoreOf(m.x, m.r)}/${maxTotal(m.x)} (${r1(pctOf(m.x, m.r))}%)</summary><div class="small">${m.x.criteria.map((c, i) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:3px 0;flex-wrap:nowrap"><span>${esc(c.name)}</span><span class="pill" style="${heat(frac(m.x, m.r, i))}">${esc(levelName(m.x, m.r.choices[i], i))} · ${got(m.x, m.r, i)}/${rowMax(m.x, i)}</span></div>`).join('')}</div></details>`).join('')}`}`];
}

/* ------------------------------- movers ------------------------------- */
/* the rubric to compare with: the one this was copied from, else the one before it, else any other */
function earlierRubric(a, others) {
  const base = a.name.replace(/( \(copy\))+$/, '');
  const original = base !== a.name && others.find((x) => x.name === base);
  const before = others.filter((x) => (x.created || 0) < (a.created || 0)).pop();
  return original || before || others[0];
}
function pairs(from, to) {
  return anList(to).map((x) => { const r = resultFor(from, normId(x.sid)); return r ? { sid: x.sid, a: pctOf(from, r), b: x.pct, ra: r, rb: x.r } : null; }).filter(Boolean).map((p) => Object.assign(p, { d: p.b - p.a }));
}
function moversView(view) {
  const a = getA(view.aid), others = anRubrics(a, true).filter((x) => x.id !== a.id);
  if (!others.length) return ['Movers', none('Score a second rubric to compare students.')];
  const from = getA(view.from) || earlierRubric(a, anRubrics(a, false).filter((x) => x.id !== a.id)) || others[others.length - 1];
  const P = pairs(from, a), up = P.filter((p) => p.d > 0.05).sort((x, y) => y.d - x.d), down = P.filter((p) => p.d < -0.05).sort((x, y) => x.d - y.d);
  const tbl = (rows) => table('<th>Student</th><th class="n">Before</th><th class="n">Now</th><th class="n">Change</th>', rows.map((p) => `<tr><td>${anStudent(p.sid)}</td><td class="n">${r1(p.a)}%</td><td class="n">${r1(p.b)}%</td><td class="n">${delta(p.d)}</td></tr>`).join(''));
  return ['Movers', `<div class="row small" style="margin-bottom:10px">${anPerNote()}Compare <b>${esc(a.name)}</b> with ${rubricPick('from', others, from.id)}</div>
    ${!P.length ? none('No student has a score on both rubrics.') : `<div class="grid2"><div><h3>Most improved (${up.length})</h3>${up.length ? tbl(up.slice(0, 10)) : none('Nobody went up.')}</div><div><h3>Biggest drops (${down.length})</h3>${down.length ? tbl(down.slice(0, 10)) : none('Nobody went down.')}</div></div><p class="small mut">${P.length} student(s) have both scores. ${P.length - up.length - down.length} stayed the same.</p>`}`];
}

/* ---------------------------- skill tracker ---------------------------- */
function skillMap(rubrics) {
  const m = new Map();
  rubrics.forEach((x) => { const list = anList(x); x.criteria.forEach((c, i) => {
    const k = skillKey(c.name); if (!m.has(k)) m.set(k, { key: k, name: c.name, uses: [], students: new Map() });
    const s = m.get(k); if (!s.uses.includes(x)) s.uses.push(x);
    list.forEach((r) => { const id = normId(r.sid); if (!s.students.has(id)) s.students.set(id, new Map()); s.students.get(id).set(x.id, { f: frac(x, r.r, i), full: isFull(x, r.r, i) }); });
  }); });
  return [...m.values()].filter((s) => s.students.size);
}
/* mastered = full credit the most recent time the skill was scored */
const mastered = (s, id) => { const m = s.students.get(id); const last = s.uses.filter((x) => m.has(x.id)).pop(); return m.get(last.id).full; };
function skillsView(view) {
  const a = getA(view.aid), skills = skillMap(anRubrics(a, view.all)).map((s) => Object.assign(s, { done: [...s.students.keys()].filter((id) => mastered(s, id)).length }));
  skills.sort((x, y) => y.uses.length - x.uses.length || x.done / x.students.size - y.done / y.students.size);
  return ['Skill tracker', `<div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="small">${anPerNote()}Criteria with the same name are followed as one skill. <b>Mastered</b> means full credit the last time it was scored.</span>${scopePick(view, a)}</div>
    ${skills.length ? table('<th>Skill</th><th class="n">Rubrics</th><th style="width:35%">Mastered</th>', skills.map((s) => { const p = s.done / s.students.size * 100; return `<tr><td><button class="lnk" data-act="an-skill" data-k="${esc(s.key)}">${esc(s.name)}</button></td><td class="n">${s.uses.length}</td><td><div class="bar"><span style="width:${p}%"></span></div><span class="tiny">${s.done} of ${s.students.size} (${r1(p)}%)</span></td></tr>`; }).join('')) : none('No scores yet.')}`];
}
function skillView(view) {
  const a = getA(view.aid), s = skillMap(anRubrics(a, view.all)).find((x) => x.key === view.key);
  if (!s) return ['Skill', none('No scores for this skill.')];
  const ids = [...s.students.keys()].sort((x, y) => mastered(s, x) - mastered(s, y) || anName(x).localeCompare(anName(y)));
  return [esc(s.name), `<p class="small">${anPerNote()}Each column is a rubric, oldest first. Students who haven't mastered it are at the top.</p>
    ${table(`<th>Student</th>${s.uses.map((x) => `<th class="hc">${esc(x.name)}</th>`).join('')}<th>Status</th>`, ids.map((id) => `<tr><td>${anStudent(id)}</td>${s.uses.map((x) => { const v = s.students.get(id).get(x.id); return v ? `<td class="hc" style="${heat(v.f)}">${r1(v.f * 100)}%</td>` : '<td class="hc mut">-</td>'; }).join('')}<td>${mastered(s, id) ? '<span class="pill ok">Mastered</span>' : '<span class="pill warn">Not yet</span>'}</td></tr>`).join(''))}`];
}

/* --------------------------- before and after --------------------------- */
function baView(view) {
  const a = getA(view.aid), all = anRubrics(a, true);
  if (all.length < 2) return ['Before and after', none('You need scores on two rubrics. For a redo, click <b>Duplicate</b> on the Rubrics page and score the second attempt on the copy.')];
  const redo = getA(view.to) || a;
  const first = getA(view.from) || earlierRubric(redo, all.filter((x) => x.id !== redo.id));
  const pick = `<div class="row small" style="margin-bottom:10px">${anPerNote()}First attempt ${rubricPick('from', all, first.id)} Redo ${rubricPick('to', all, redo.id)}</div>`;
  if (first.id === redo.id) return ['Before and after', pick + none('Pick two different rubrics.')];
  const P = pairs(first, redo);
  if (!P.length) return ['Before and after', pick + none('No student has a score on both rubrics.')];
  const names = new Map(first.criteria.map((c, i) => [skillKey(c.name), i]));
  const match = redo.criteria.map((c, j) => ({ name: c.name, j, i: names.get(skillKey(c.name)) })).filter((m) => m.i != null);
  const A = avgOf(P.map((p) => p.a)), B = avgOf(P.map((p) => p.b));
  const kpi = (v, l) => `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`;
  const bar = (v, cls) => `<div class="bar ${cls}"><span style="width:${v}%"></span></div><span class="tiny">${r1(v)}%</span>`;
  return ['Before and after', `${pick}<div class="kpis">${kpi(r1(A) + '%', 'First attempt')}${kpi(r1(B) + '%', 'Redo')}${kpi(signed(B - A), 'Change')}${kpi(P.filter((p) => p.d > 0.05).length, 'Improved')}${kpi(P.filter((p) => Math.abs(p.d) <= 0.05).length, 'Same')}${kpi(P.filter((p) => p.d < -0.05).length, 'Dropped')}</div>
    <h3>By criterion</h3>${match.length ? table('<th>Criterion</th><th style="width:25%">First attempt</th><th style="width:25%">Redo</th><th class="n">Change</th>', match.map((m) => { const x = avgOf(P.map((p) => frac(first, p.ra, m.i))) * 100, y = avgOf(P.map((p) => frac(redo, p.rb, m.j))) * 100; return `<tr><td>${esc(m.name)}</td><td>${bar(x, 'old')}</td><td>${bar(y, '')}</td><td class="n">${delta(y - x)}</td></tr>`; }).join('')) : none('These rubrics have no criteria with matching names.')}
    <h3>By student (${P.length})</h3>${table('<th>Student</th><th class="n">First</th><th class="n">Redo</th><th class="n">Change</th>', P.slice().sort((x, y) => y.d - x.d).map((p) => `<tr><td>${anStudent(p.sid)}</td><td class="n">${r1(p.a)}%</td><td class="n">${r1(p.b)}%</td><td class="n">${delta(p.d)}</td></tr>`).join(''))}`];
}

/* ------------------------- the buttons on the tab ------------------------- */
const AN_VIEWS = { reteach: reteachView, onestep: oneStepView, safety: safetyView, heat: heatView, student: studentView, movers: moversView, skills: skillsView, beforeafter: baView };
function insightsHTML(a) {
  const card = (k, title, text, badge) => `<button class="ins" data-act="an-open" data-v="${k}"><b>${title}${badge ? ` <span class="pill ${badge[1]}">${badge[0]}</span>` : ''}</b><span>${text}</span></button>`;
  const cut = DB.settings.cutoff, list = anList(a);
  const close = list.filter((x) => x.pct < cut && stepsToPass(a, x.r, cut).length).length, unsafe = safetyMisses(a).length;
  return `<div class="card"><h2>Deciding what to do next</h2><div class="insg">
    ${card('reteach', 'Reteach groups', 'Who missed each criterion, so you can pull a small group.')}
    ${card('onestep', 'One step from passing', 'Students just under your cutoff, and what would get them over it.', close ? [close, 'warn'] : null)}
    ${card('safety', 'Safety-critical alerts', 'Mark must-pass criteria and see anyone who missed one.', unsafe ? [unsafe, 'bad'] : null)}
    ${card('heat', 'Heat map', 'Students by criteria, colored by score, so patterns stand out.')}</div></div>
  <div class="card"><h2>Tracking students over time</h2><div class="insg">
    ${card('student', 'Student profile', 'Every rubric score, a trend line and the skills they keep missing.')}
    ${card('movers', 'Movers', 'Who improved or dropped the most since the last rubric.')}
    ${card('skills', 'Skill tracker', 'Follow criteria with the same name across assignments.')}
    ${card('beforeafter', 'Before and after', 'Compare a first attempt with a redo.')}</div></div>`;
}

/* ------------------------------- events ------------------------------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act^="an-"]'); if (!t) return;
  const act = t.dataset.act, top = anOpenNow() ? AN[AN.length - 1] : null, aid = V.aid;
  if (act === 'an-open') anOpen({ fn: AN_VIEWS[t.dataset.v], aid, sort: 'name' });
  else if (act === 'an-crit') anOpen({ fn: critView, aid, i: +t.dataset.i, j: t.dataset.j == null || t.dataset.j === '' ? null : +t.dataset.j });
  else if (act === 'an-student') anOpen({ fn: studentView, aid, sid: t.dataset.sid, all: top ? top.all : false });
  else if (act === 'an-skill') anOpen({ fn: skillView, aid, key: t.dataset.k, all: top && top.all });
  else if (act === 'an-level') { top.j = t.dataset.j === '' ? null : +t.dataset.j; anDraw(true); }
  else if (act === 'an-back') { AN.pop(); anDraw(); }
  else if (act === 'an-csv-reteach') { const a = getA(top.aid); anCsv(a.name + ' reteach groups', [['Criterion', 'Student', 'ID', 'Period', 'Score level']].concat(...reteachData(a).map((g) => g.who.map((x) => [g.c.name, anName(x.sid), x.sid, x.period, levelName(a, x.r.choices[g.i], g.i)])))); }
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g[data-act]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
document.addEventListener('change', (e) => {
  const el = e.target, k = el.dataset && el.dataset.an; if (!k || !AN.length) return;
  const top = AN[AN.length - 1];
  if (k === 'must') {
    const a = getA(top.aid), c = a.criteria[+el.dataset.i];
    if (el.checked) c.mustPass = true; else delete c.mustPass;
    a.updated = Date.now(); saveDB(); render();
  } else if (k === 'all') top.all = el.value === '1';
  else top[k] = el.value;
  anDraw(true);
});
