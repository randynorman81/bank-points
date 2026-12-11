/* Circuit model and solver for the SCHS Raspberry Pi Pico editor (3.3 V logic, MicroPython).
   Adapted from the Arduino editor's circuit.js: the board is a Pico, GPIO pins drive 3.3 V, VBUS gives 5 V and 3V3 gives 3.3 V.
   - PARTS describes every part: where its legs/holes are, and how it behaves electrically.
   - analyze() works out which holes and pins are wired together (nets), then solves the voltages
     (a small nodal analysis with resistors, LEDs as diodes, buttons as switches) so the editor can
     light the LEDs, answer digitalRead/analogRead, and warn about the classic mistakes. */
(function (root) {
  "use strict";
  var P = 12;                                   /* hole pitch in pixels */
  var ROWS_U = ["a", "b", "c", "d", "e"], ROWS_L = ["f", "g", "h", "i", "j"];
  var LED_VF = { red: 1.9, yellow: 2.1, green: 2.2, orange: 2.0, blue: 3.0, white: 3.1 };
  var LED_FULL = 8;                              /* mA that makes an LED look fully bright (a Pico pin only gives a few mA) */
  var RESISTOR_VALUES = [100, 220, 330, 470, 1000, 2200, 4700, 10000, 47000, 100000, 1000000];

  /* ------------------------------------------------------------------ geometry of each part (local coordinates) */
  function breadboardInfo(size) {
    var cols = size === "mini" ? 17 : 30, rails = size === "mini" ? 10 : 25;
    var x0 = 30, yRail1 = 12, yRail2 = 24, yTop = 60;               /* rows a..e start at yTop, 12 apart */
    var yLow = yTop + 4 * P + 3 * P;                              /* row f is 3 pitches below row e (the center gap) */
    var yBot1 = yLow + 4 * P + 3 * P, yBot2 = yBot1 + P;
    return { cols: cols, rails: rails, x0: x0, yRail1: yRail1, yRail2: yRail2, yTop: yTop, yLow: yLow, yBot1: yBot1, yBot2: yBot2,
      w: x0 * 2 + (cols - 1) * P, h: yBot2 + 14 };
  }
  function railX(info, k) { return info.x0 + (k + Math.floor(k / 5)) * P; }   /* groups of 5 holes with one missing hole between, lined up with the columns */
  function breadboardTerms(size) {
    var b = breadboardInfo(size), t = [], c, r, k;
    for (c = 1; c <= b.cols; c++) {
      ROWS_U.forEach(function (row, i) { t.push({ id: "c" + c + row, x: b.x0 + (c - 1) * P, y: b.yTop + i * P, strip: "col" + c + "u" }); });
      ROWS_L.forEach(function (row, i) { t.push({ id: "c" + c + row, x: b.x0 + (c - 1) * P, y: b.yLow + i * P, strip: "col" + c + "l" }); });
    }
    for (k = 0; k < b.rails; k++) {
      t.push({ id: "tp" + k, x: railX(b, k), y: b.yRail1, strip: "railTP" });
      t.push({ id: "tn" + k, x: railX(b, k), y: b.yRail2, strip: "railTN" });
      t.push({ id: "bp" + k, x: railX(b, k), y: b.yBot1, strip: "railBP" });
      t.push({ id: "bn" + k, x: railX(b, k), y: b.yBot2, strip: "railBN" });
    }
    return t;
  }
  /* the Pico: USB at the left, the 40 pins in two rows. Top row = pins 40..21, bottom row = pins 1..20 (the board turned on its side, like the real one with the USB cable to the left). */
  var PICO_W = 296, PICO_H = 132;
  var PICO_PINS = [["GP0", "GP0"], ["GP1", "GP1"], ["GND", "GND3"], ["GP2", "GP2"], ["GP3", "GP3"], ["GP4", "GP4"], ["GP5", "GP5"], ["GND", "GND8"], ["GP6", "GP6"], ["GP7", "GP7"], ["GP8", "GP8"], ["GP9", "GP9"], ["GND", "GND13"], ["GP10", "GP10"], ["GP11", "GP11"], ["GP12", "GP12"], ["GP13", "GP13"], ["GND", "GND18"], ["GP14", "GP14"], ["GP15", "GP15"],
    ["GP16", "GP16"], ["GP17", "GP17"], ["GND", "GND23"], ["GP18", "GP18"], ["GP19", "GP19"], ["GP20", "GP20"], ["GP21", "GP21"], ["GND", "GND28"], ["GP22", "GP22"], ["RUN", "RUN"], ["GP26", "GP26"], ["GP27", "GP27"], ["AGND", "AGND"], ["GP28", "GP28"], ["ADC_VREF", "ADC_VREF"], ["3V3", "3V3"], ["3V3_EN", "3V3_EN"], ["GND", "GND38"], ["VSYS", "VSYS"], ["VBUS", "VBUS"]];
  function picoTerms() {
    var t = [], x0 = 42, i;
    for (i = 0; i < 20; i++) t.push({ id: PICO_PINS[i][1], x: x0 + i * P, y: PICO_H - 14, pin: i + 1, label: PICO_PINS[i][0] });
    for (i = 0; i < 20; i++) t.push({ id: PICO_PINS[39 - i][1], x: x0 + i * P, y: 14, pin: 40 - i, label: PICO_PINS[39 - i][0] });
    return t;
  }
  function pinNumber(id) { var m = /^GP(\d+)$/.exec(id); return m ? +m[1] : null; }
  function pinLabel(n) { return "GP" + n; }

  var PARTS = {
    pico: { label: "Raspberry Pi Pico", w: PICO_W, h: PICO_H, terms: function () { return picoTerms(); }, board: true },
    breadboard: { label: "Breadboard", terms: function (p) { return breadboardTerms(p.props && p.props.size); }, board: true,
      dims: function (p) { var b = breadboardInfo(p.props && p.props.size); return { w: b.w, h: b.h }; } },
    led: { label: "LED", w: 24, h: 40, terms: function () { return [{ id: "A", x: 0, y: 0, name: "anode (+, long leg)" }, { id: "K", x: P, y: 0, name: "cathode (-, short leg)" }]; } },
    resistor: { label: "Resistor", w: 4 * P, h: 14, terms: function (p) { var sp = Math.max(3, Math.min(12, Math.round(+(p && p.props && p.props.span) || 4))); return [{ id: "1", x: 0, y: 0 }, { id: "2", x: sp * P, y: 0 }]; } },
    button: { label: "Pushbutton", w: 2 * P, h: 3 * P, terms: function () { return [{ id: "TL", x: 0, y: 0 }, { id: "TR", x: 2 * P, y: 0 }, { id: "BL", x: 0, y: 3 * P }, { id: "BR", x: 2 * P, y: 3 * P }]; } },
    buzzer: { label: "Piezo buzzer", w: 2 * P, h: 30, terms: function () { return [{ id: "P", x: 0, y: 0, name: "+" }, { id: "N", x: 2 * P, y: 0, name: "-" }]; } },
    /* ---- Unit 3 parts */
    rgb: { label: "RGB LED", box: [-14, -64, 62, 70], terms: function () { return [{ id: "R", x: 0, y: 0, name: "red anode (+)" }, { id: "K", x: P, y: 0, name: "common cathode (-)" }, { id: "G", x: 2 * P, y: 0, name: "green anode (+)" }, { id: "B", x: 3 * P, y: 0, name: "blue anode (+)" }]; } },
    servo: { label: "Servo", box: [-14, -86, 64, 92], terms: function () { return [{ id: "G", x: 0, y: 0, name: "ground wire (brown, -)" }, { id: "V", x: P, y: 0, name: "power wire (red, +5V from VBUS)" }, { id: "S", x: 2 * P, y: 0, name: "signal wire (orange)" }]; } },
    pot: { label: "Potentiometer", box: [-14, -52, 52, 58], terms: function () { return [{ id: "1", x: 0, y: 0, name: "outer leg" }, { id: "W", x: P, y: 0, name: "wiper (middle)" }, { id: "2", x: 2 * P, y: 0, name: "outer leg" }]; } },
    npn: { label: "NPN transistor", box: [-14, -46, 52, 52], terms: function () { return [{ id: "C", x: 0, y: 0, name: "collector" }, { id: "B", x: P, y: 0, name: "base" }, { id: "E", x: 2 * P, y: 0, name: "emitter" }]; } },
    motor: { label: "DC motor", box: [-14, -56, 64, 62], terms: function () { return [{ id: "1", x: 0, y: 0, name: "motor wire" }, { id: "2", x: 3 * P, y: 0, name: "motor wire" }]; } },
    diode: { label: "Diode", box: [-8, -14, 3 * P + 16, 24], terms: function () { return [{ id: "A", x: 0, y: 0, name: "anode (+)" }, { id: "K", x: 3 * P, y: 0, name: "cathode (-, the stripe)" }]; } },
    seg7: { label: "4-digit 7-segment display", box: [-16, -74, 4 * P + 32, 80], terms: function () { return [{ id: "+", x: 0, y: 0, name: "+ (power)" }, { id: "-", x: P, y: 0, name: "- (GND)" }, { id: "D", x: 2 * P, y: 0, name: "D (data, SDA = GP4)" }, { id: "C", x: 3 * P, y: 0, name: "C (clock, SCL)" }]; } }
  };
  function rot(x, y, r) { switch (((r % 4) + 4) % 4) { case 1: return [-y, x]; case 2: return [-x, -y]; case 3: return [y, -x]; default: return [x, y]; } }
  /* world position of every terminal of a part */
  function worldTerms(part) {
    var def = PARTS[part.type]; if (!def) return [];
    return def.terms(part).map(function (t) { var r = rot(t.x, t.y, part.rot || 0); return { key: part.id + ":" + t.id, id: t.id, part: part.id, x: part.x + r[0], y: part.y + r[1], strip: t.strip, name: t.name }; });
  }
  function allTerms(project) { var out = []; project.parts.forEach(function (p) { worldTerms(p).forEach(function (t) { out.push(t); }); }); return out; }
  /* where is the nearest board terminal (hole or Pico pin) to a point? */
  function nearestBoardTerm(project, x, y, maxD, skipPart) {
    var best = null, bd = maxD * maxD;
    project.parts.forEach(function (p) {
      if (!PARTS[p.type].board || p.id === skipPart) return;
      worldTerms(p).forEach(function (t) { var d = (t.x - x) * (t.x - x) + (t.y - y) * (t.y - y); if (d <= bd) { bd = d; best = t; } });
    });
    return best;
  }

  /* ------------------------------------------------------------------ nets */
  function UF() { var par = {}; function f(a) { if (par[a] === undefined) par[a] = a; while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; } return { find: f, union: function (a, b) { a = f(a); b = f(b); if (a !== b) par[a] = b; } }; }

  function ohmsText(o) { return o >= 1e6 ? (o / 1e6) + "M" : o >= 1000 ? (o / 1000) + "k" : String(o); }

  /* prepare(project): works out the wiring (which holes and pins are joined). It is the slow part, so the result is remembered until the circuit changes. */
  var prepCache = { key: null, prep: null };
  function prepare(project, fixed) {
    if (fixed && prepCache.proj === project) return prepCache.prep;                 /* a test run never changes its circuit, so it is the same object every time */
    var key = JSON.stringify([project.parts, project.wires]);
    if (prepCache.key === key) { if (fixed) prepCache.proj = project; return prepCache.prep; }
    var uf = UF(), terms = allTerms(project), byKey = {}, legs = {};
    terms.forEach(function (t) { byKey[t.key] = t; uf.find(t.key); });
    /* breadboard strips and the Arduino's GND pins */
    var stripFirst = {};
    terms.forEach(function (t) { if (t.strip) { var k = t.part + "|" + t.strip; if (stripFirst[k]) uf.union(stripFirst[k], t.key); else stripFirst[k] = t.key; } });
    var gnds = terms.filter(function (t) { return /^A?GND/.test(t.id) && project.parts.some(function (p) { return p.id === t.part && p.type === "pico"; }); });
    for (var gi = 1; gi < gnds.length; gi++) uf.union(gnds[0].key, gnds[gi].key);
    /* wires */
    project.wires.forEach(function (w) { var a = w.a && w.a.term, b = w.b && w.b.term; if (a && b && byKey[a] && byKey[b]) uf.union(a, b); });
    /* part legs plugged into a board hole or Arduino pin */
    project.parts.forEach(function (p) {
      if (PARTS[p.type].board) return;
      worldTerms(p).forEach(function (t) { var h = nearestBoardTerm(project, t.x, t.y, 4, p.id); legs[t.key] = !!h; if (h) uf.union(t.key, h.key); });
    });
    /* buttons: the two legs on the same side are always joined */
    project.parts.forEach(function (p) { if (p.type !== "button") return; uf.union(p.id + ":TL", p.id + ":TR"); uf.union(p.id + ":BL", p.id + ":BR"); });
    var netIdx = {}, nets = 0, keyNet = {};
    terms.forEach(function (t) { var r = uf.find(t.key); if (netIdx[r] === undefined) netIdx[r] = nets++; keyNet[t.key] = netIdx[r]; });
    var net = function (k) { return keyNet[k] === undefined ? -1 : keyNet[k]; };
    var pico = project.parts.filter(function (p) { return p.type === "pico"; })[0], picoNet = function (id) { return pico ? net(pico.id + ":" + id) : -1; };
    var elems = [], servos = [], segs = [];
    project.parts.forEach(function (p) {
      var n = function (id) { return net(p.id + ":" + id); };
      if (p.type === "resistor") elems.push({ type: "R", a: n("1"), b: n("2"), r: Math.max(1, +(p.props && p.props.ohms) || 220), part: p.id });
      else if (p.type === "led") elems.push({ type: "LED", a: n("A"), b: n("K"), vf: LED_VF[(p.props && p.props.color) || "red"] || 2, part: p.id });
      else if (p.type === "buzzer") elems.push({ type: "R", a: n("P"), b: n("N"), r: 1000, part: p.id, buzzer: true });
      else if (p.type === "button") elems.push({ type: "BTN", a: n("TL"), b: n("BL"), part: p.id });
      else if (p.type === "rgb") { [["R", 1.9], ["G", 2.2], ["B", 3.0]].forEach(function (c) { elems.push({ type: "LED", a: n(c[0]), b: n("K"), vf: c[1], part: p.id, ch: c[0] }); }); }
      else if (p.type === "diode") elems.push({ type: "LED", a: n("A"), b: n("K"), vf: 0.7, part: p.id, plain: true, key: p.id });
      else if (p.type === "motor") elems.push({ type: "R", a: n("1"), b: n("2"), r: 15, part: p.id, motor: true, nocarry: true });
      else if (p.type === "servo") { elems.push({ type: "R", a: n("V"), b: n("G"), r: 100, part: p.id, servo: true, nocarry: true }); servos.push({ part: p.id, s: n("S"), v: n("V"), g: n("G") }); }
      else if (p.type === "seg7") { elems.push({ type: "R", a: n("+"), b: n("-"), r: 1000, part: p.id, seg: true, nocarry: true }); segs.push({ part: p.id, v: n("+"), g: n("-"), d: n("D"), c: n("C") }); }
      else if (p.type === "pot") { var pos = Math.max(0, Math.min(1, p.props && p.props.pos !== undefined ? +p.props.pos : 0.5)); elems.push({ type: "R", a: n("1"), b: n("W"), r: 10000, part: p.id, pot: 1, pos: pos, nocarry: true }); elems.push({ type: "R", a: n("W"), b: n("2"), r: 10000, part: p.id, pot: 2, pos: pos, nocarry: true }); }
      else if (p.type === "npn") { elems.push({ type: "LED", a: n("B"), b: n("E"), vf: 0.7, part: p.id, plain: true, be: true, key: p.id + ":be" }); elems.push({ type: "SW", a: n("C"), b: n("E"), part: p.id, ctrl: p.id + ":be" }); }
    });
    var pinNets = {}; for (var pn = 0; pn < 29; pn++) pinNets[pn] = picoNet("GP" + pn);
    /* only the nets that something is connected to take part in the math (the other 600 holes would just slow it down), so renumber those */
    var power = { gndNet: picoNet("GND3"), v5Net: picoNet("VBUS"), v33Net: picoNet("3V3"), vinNet: picoNet("VSYS") }, cmap = {}, count = 0;
    function use(n) { if (n >= 0 && cmap[n] === undefined) cmap[n] = count++; }
    elems.forEach(function (e) { use(e.a); use(e.b); }); servos.forEach(function (s) { use(s.s); use(s.v); use(s.g); }); segs.forEach(function (s) { use(s.v); use(s.g); use(s.d); use(s.c); }); Object.keys(pinNets).forEach(function (k) { use(pinNets[k]); }); Object.keys(power).forEach(function (k) { use(power[k]); });
    var cm = function (n) { return n >= 0 ? cmap[n] : -1; };
    elems.forEach(function (e) { e.a = cm(e.a); e.b = cm(e.b); }); servos.forEach(function (s) { s.s = cm(s.s); s.v = cm(s.v); s.g = cm(s.g); }); segs.forEach(function (s) { s.v = cm(s.v); s.g = cm(s.g); s.d = cm(s.d); s.c = cm(s.c); }); Object.keys(pinNets).forEach(function (k) { pinNets[k] = cm(pinNets[k]); });
    var prep = { N: count, keyNet: keyNet, legs: legs, elems: elems, servos: servos, segs: segs, pinNets: pinNets, gndNet: cm(power.gndNet), v5Net: cm(power.v5Net), v33Net: cm(power.v33Net), vinNet: cm(power.vinNet) };
    prepCache = { key: key, prep: prep, proj: fixed ? project : null };
    return prep;
  }

  /* analyze(project, io) -> everything the editor needs to draw and to answer the code.
     io = { pins: {n: {mode, value, pwm, tone}}, pressed: {partId: true}, blown: {partId: true} } (blown is updated) */
  function analyze(project, io, fixed) {
    io = io || {}; io.pins = io.pins || {}; io.pressed = io.pressed || {}; io.blown = io.blown || {};
    var P = prepare(project, fixed), N = P.N, warnings = [], res = { warnings: warnings, leds: {}, rgb: {}, diodes: {}, motors: {}, servos: {}, seg: {}, transistors: {}, buzzers: {}, legs: P.legs, netOf: function (key) { var v = P.keyNet[key]; return v === undefined ? -1 : v; }, volt: null };
    var gndNet = P.gndNet;
    var elems = [];
    P.elems.forEach(function (e) {
      if (e.type === "BTN") { if (io.pressed[e.part]) elems.push({ type: "R", a: e.a, b: e.b, r: 0.1, part: e.part }); }
      else {
        var rr = e.r; if (e.pot) { var pv = io.pots && io.pots[e.part] !== undefined ? io.pots[e.part] : e.pos; rr = Math.max(1, 10000 * (e.pot === 1 ? pv : 1 - pv)); }
        elems.push({ type: e.type, a: e.a, b: e.b, r: rr, vf: e.vf, part: e.part, buzzer: e.buzzer, nocarry: e.nocarry, motor: e.motor, servo: e.servo, seg: e.seg, ch: e.ch, plain: e.plain, be: e.be, key: e.key, ctrl: e.ctrl, on: false });
      }
    });
    elems.forEach(function (e) { if (e.type === "SW") e.ctrlEl = elems.filter(function (x) { return x.key === e.ctrl; })[0]; });
    if (!N || gndNet < 0) return finish(res, N);

    /* ---- fixed-voltage nets and driven pins */
    var fixed = {}, drives = [];
    fixed[gndNet] = 0;
    function fix(net, v, name) { if (net < 0) return; if (fixed[net] !== undefined && Math.abs(fixed[net] - v) > 0.01) { warnings.push({ msg: "Short circuit! " + name + " is wired straight to another power pin or to GND. Unplug that wire before something gets hot." }); res.short = true; return; } fixed[net] = v; }
    fix(P.v5Net, 5, "VBUS (5V)"); fix(P.v33Net, 3.3, "3V3"); fix(P.vinNet, 5, "VSYS");
    for (var pn = 0; pn < 29; pn++) {
      var net = P.pinNets[pn]; if (net === undefined || net < 0) continue;
      var st = io.pins[pn];
      if (!st || st.mode === undefined || st.mode === null) continue;
      if (st.mode === 1) {                                              /* OUTPUT */
        var vs = st.tone ? 3.3 : (st.pwm !== null && st.pwm !== undefined ? 3.3 : (st.value ? 3.3 : 0));
        drives.push({ net: net, v: vs, r: 25, pin: pn, duty: st.tone ? 1 : (st.pwm !== null && st.pwm !== undefined ? st.pwm / 255 : 1) });
      } else if (st.mode === 2) drives.push({ net: net, v: 3.3, r: 50000, pin: pn, pullup: true, duty: 1 });
      else if (st.mode === 3) drives.push({ net: net, v: 0, r: 50000, pin: pn, pullup: true, duty: 1 });
    }

    /* ---- solve (nodal analysis, iterating the LED on/off states) */
    function solveOnce() {
      var G = [], I = [], i, j;
      for (i = 0; i < N; i++) { G.push(new Array(N).fill(0)); I.push(0); G[i][i] += 1e-9; }
      function stampG(a, b, g) { if (a < 0 || b < 0) return; G[a][a] += g; G[b][b] += g; G[a][b] -= g; G[b][a] -= g; }
      elems.forEach(function (e) {
        if (e.type === "R") stampG(e.a, e.b, 1 / e.r);
        else if (e.type === "LED") { if (e.on) { var g = 1 / 4; stampG(e.a, e.b, g); I[e.a] += e.vf * g; I[e.b] -= e.vf * g; } }
        else if (e.type === "SW") { if (e.on) stampG(e.a, e.b, 0.5); }
      });
      drives.forEach(function (d) { G[d.net][d.net] += 1 / d.r; I[d.net] += d.v / d.r; });
      Object.keys(fixed).forEach(function (k) { k = +k; for (j = 0; j < N; j++) G[k][j] = 0; G[k][k] = 1; I[k] = fixed[k]; });
      return gauss(G, I);
    }
    var iter = 0, volts;
    for (; iter < 30; iter++) {
      volts = solveOnce();
      var changed = false;
      elems.forEach(function (e) {
        if (e.type === "SW") { var want = !!(e.ctrlEl && e.ctrlEl.on && !io.blown[e.part]); if (want !== e.on) { e.on = want; changed = true; } return; }
        if (e.type !== "LED") return;
        var vd = volts[e.a] - volts[e.b];
        if (!e.on && vd > e.vf + 1e-6) { e.on = true; changed = true; }
        else if (e.on) { var cur = (vd - e.vf) / 4; if (cur < -1e-9) { e.on = false; changed = true; } }
      });
      if (!changed) break;
    }
    res.volt = function (n) { return n >= 0 && volts ? volts[n] : 0; };

    /* ---- read-outs */
    var duties = {}; drives.forEach(function (d) { if (d.net >= 0) duties[d.net] = Math.max(duties[d.net] || 0, d.duty); });
    /* a PWM duty carries through resistors (and a pressed button), so an LED behind its resistor still dims */
    for (var di = 0; di < 6; di++) { var dch = false; elems.forEach(function (e) { if (e.type !== "R" || e.buzzer || e.nocarry) return; var da = duties[e.a], db = duties[e.b]; if (da !== undefined && db === undefined) { duties[e.b] = da; dch = true; } else if (db !== undefined && da === undefined) { duties[e.a] = db; dch = true; } }); if (!dch) break; }
    /* a transistor that is ON passes the base's PWM duty on to whatever is on its collector */
    elems.forEach(function (e) { if (e.type === "SW" && e.on && e.ctrlEl) { var bd = duties[e.ctrlEl.a]; if (bd !== undefined) { duties[e.a] = bd; duties[e.b] = bd; } } });
    elems.forEach(function (e) {
      if (e.type === "LED" && e.plain) {
        var pcur = e.on ? Math.max(0, (volts[e.a] - volts[e.b] - e.vf) / 4) * 1000 : 0;
        if (e.be) res.transistors[e.part] = { baseCurrent: pcur, on: !!e.on };
        else { res.diodes[e.part] = { current: pcur, conducting: !!e.on }; if (pcur > 300) warnings.push({ part: e.part, msg: "A diode is wired the wrong way around, so it is a short circuit (" + Math.round(pcur) + " mA). The stripe end (cathode) must point toward the + side." }); }
        return;
      }
      if (e.type === "LED" && e.ch) {
        var rc = e.on ? Math.max(0, (volts[e.a] - volts[e.b] - e.vf) / 4) : 0, rd = duties[e.a] !== undefined && duties[e.a] < 1 ? duties[e.a] : 1, rmA = rc * 1000 * rd, rb = !!io.blown[e.part];
        if (rc * 1000 > 40 && !rb) { io.blown[e.part] = true; rb = true; }
        var ro = res.rgb[e.part] = res.rgb[e.part] || { R: 0, G: 0, B: 0, blown: false, current: 0 };
        ro[e.ch] = rb ? 0 : Math.min(1, rmA / LED_FULL); ro.blown = rb; ro.current += rmA;
        if (rb) warnings.push({ part: e.part, msg: "An RGB LED burned out because too much current went through it. Every color leg needs its own 220 ohm resistor." });
        return;
      }
      if (e.type === "R" && e.motor) {
        var mv = Math.abs(volts[e.a] - volts[e.b]), md = duties[e.a] !== undefined ? duties[e.a] : duties[e.b] !== undefined ? duties[e.b] : 1;
        res.motors[e.part] = { volts: mv, current: mv / e.r * 1000 * md, speed: mv < 1.5 ? 0 : Math.min(1, mv / 4.5) * md };
        return;
      }
      if (e.type === "R" && e.servo) { return; }
      if (e.type === "LED") {
        var vd = volts[e.a] - volts[e.b], cur = e.on ? Math.max(0, (vd - e.vf) / 4) : 0;
        var duty = 1, anodeDuty = duties[e.a]; if (anodeDuty !== undefined && anodeDuty < 1) duty = anodeDuty;
        var mA = cur * 1000 * duty, blown = !!io.blown[e.part];
        if (cur * 1000 > 40 && !blown) { io.blown[e.part] = true; blown = true; }
        var r = { current: mA, brightness: blown ? 0 : Math.min(1, mA / LED_FULL), blown: blown, reversed: !e.on && (volts[e.b] - volts[e.a]) > 1.5 };
        res.leds[e.part] = r;
        if (blown) warnings.push({ part: e.part, msg: "An LED burned out because too much current went through it (" + Math.round(cur * 1000) + " mA). Put a resistor (like 220 ohms) in series with every LED." });
        else if (r.reversed) warnings.push({ part: e.part, msg: "An LED is backwards. The long leg (anode) must go toward the + side and the short leg (cathode) toward GND." });
      } else if (e.buzzer) {
        var dv = Math.abs(volts[e.a] - volts[e.b]), toneFreq = 0;
        [e.a, e.b].forEach(function (nn) { drives.forEach(function (d) { var s = io.pins[d.pin]; if (d.net !== nn || !s) return; if (s.tone) toneFreq = s.tone; else if (s.pwmFreq && s.pwm !== null && s.pwm !== undefined && !toneFreq && s.pwm > 0 && s.pwm < 255) toneFreq = s.pwmFreq; }); });
        res.buzzers[e.part] = { sounding: dv > 1.5 && toneFreq > 0, freq: toneFreq, volts: dv };
      }
    });
    P.servos.forEach(function (sv) {
      var vv = sv.v >= 0 && sv.g >= 0 ? volts[sv.v] - volts[sv.g] : 0, pinNo = -1;
      for (var qp = 0; qp < 29; qp++) if (sv.s >= 0 && P.pinNets[qp] === sv.s) { pinNo = qp; break; }
      res.servos[sv.part] = { powered: vv > 3.5, reversed: vv < -3.5, pin: pinNo };
      if (vv > 1 && vv <= 3.5) warnings.push({ part: sv.part, msg: "The servo is getting only " + vv.toFixed(1) + " V. A servo needs about 5 V, so connect its red wire to VBUS (5 V), not 3V3." });
      if (vv < -3.5) warnings.push({ part: sv.part, msg: "The servo's power wires are backwards. Brown is GND (-) and red is VBUS (5V, +)." });
    });
    P.segs.forEach(function (sg) {
      var sv2 = sg.v >= 0 && sg.g >= 0 ? volts[sg.v] - volts[sg.g] : 0, sda = sg.d >= 0 && sg.d === P.pinNets[4], scl = sg.c >= 0 && sg.c === P.pinNets[5];
      res.seg[sg.part] = { powered: sv2 > 4, sda: sda, scl: scl, swapped: sg.d >= 0 && sg.d === P.pinNets[5] && sg.c === P.pinNets[4], wired: sv2 > 4 && sda && scl };
    });
    /* pins that supply too much current */
    drives.forEach(function (d) {
      if (d.pullup) return;
      var cur = Math.abs((d.v - volts[d.net]) / d.r) * 1000;
      if (cur > 16) warnings.push({ msg: "GP" + d.pin + " is supplying " + Math.round(cur) + " mA. A Pico pin should give no more than about 12 mA (16 mA at most). Check for a missing resistor or a short circuit." });
    });
    /* which nets are connected to a source (so a pin on them is not "floating") */
    var linked = new Array(N).fill(false), adj = [];
    for (var q = 0; q < N; q++) adj.push([]);
    elems.forEach(function (e) { if (e.type === "R" || ((e.type === "LED" || e.type === "SW") && e.on)) { adj[e.a].push(e.b); adj[e.b].push(e.a); } });
    var stack = Object.keys(fixed).map(Number).concat(drives.map(function (d) { return d.net; }));
    while (stack.length) { var s = stack.pop(); if (s < 0 || linked[s]) continue; linked[s] = true; adj[s].forEach(function (x) { if (!linked[x]) stack.push(x); }); }
    res.floating = function (n) { return n >= 0 ? !linked[n] : true; };
    res.pinNet = function (pin) { return P.pinNets[pin] === undefined ? -1 : P.pinNets[pin]; };
    res.pinVolt = function (pin) { var n = P.pinNets[pin]; return n >= 0 ? volts[n] : 0; };
    res.pinFloating = function (pin) { var n = P.pinNets[pin]; return n === undefined || n < 0 ? true : !linked[n]; };
    return finish(res, N);
  }
  function finish(res, N) {
    if (!res.volt) res.volt = function () { return 0; };
    if (!res.floating) res.floating = function () { return true; };
    if (!res.pinVolt) { res.pinVolt = function () { return 0; }; res.pinFloating = function () { return true; }; res.pinNet = function () { return -1; }; }
    return res;
  }
  /* Gaussian elimination with partial pivoting */
  function gauss(A, b) {
    var n = b.length, i, j, k, M = A.map(function (r, idx) { return r.concat([b[idx]]); });
    for (i = 0; i < n; i++) {
      var piv = i; for (k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[piv][i])) piv = k;
      if (Math.abs(M[piv][i]) < 1e-18) continue;
      var tmp = M[i]; M[i] = M[piv]; M[piv] = tmp;
      for (k = i + 1; k < n; k++) { var f = M[k][i] / M[i][i]; if (f === 0) continue; for (j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
    }
    var x = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = Math.abs(M[i][i]) < 1e-18 ? 0 : s / M[i][i]; }
    return x;
  }

  /* resistor color bands for the picture */
  function bands(ohms) {
    var C = ["#000", "#7b3f00", "#e11d1d", "#f97316", "#facc15", "#16a34a", "#2563eb", "#7c3aed", "#6b7280", "#f8fafc"];
    var e = 0, v = ohms; while (v >= 100) { v /= 10; e++; } if (ohms < 10) { return [C[Math.floor(ohms)], C[0], "#d4a017"]; }
    var d1 = Math.floor(v / 10), d2 = Math.floor(v % 10); if (ohms < 100) { d1 = Math.floor(ohms / 10); d2 = ohms % 10; e = 0; return [C[d1], C[d2], C[0]]; }
    return [C[d1], C[d2], C[e]];
  }

  root.PicoCircuit = { PARTS: PARTS, P: P, PICO_W: PICO_W, PICO_H: PICO_H, PICO_PINS: PICO_PINS, worldTerms: worldTerms, allTerms: allTerms, nearestBoardTerm: nearestBoardTerm, analyze: analyze,
    breadboardInfo: breadboardInfo, railX: railX, pinNumber: pinNumber, pinLabel: pinLabel, LED_VF: LED_VF, RESISTOR_VALUES: RESISTOR_VALUES, ohmsText: ohmsText, bands: bands, rot: rot,
    ROWS_U: ROWS_U, ROWS_L: ROWS_L };
  if (typeof module !== "undefined" && module.exports) module.exports = root.PicoCircuit;
})(typeof window !== "undefined" ? window : globalThis);
