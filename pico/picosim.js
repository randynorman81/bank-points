/* Simulation runtime for the SCHS Raspberry Pi Pico editor (MicroPython).
   Connects the compiled program to the circuit: machine.Pin, machine.PWM, machine.ADC, machine.Timer, pin interrupts and time.
   - Real-time mode (the editor): sleep() really waits (speed 1x, 2x, 5x, 10x); the program runs until Stop (or until it ends).
   - Virtual mode (auto-checks): time is simulated, so a 10 second blink is tested instantly.
   PicoSim.virtual(project, code, opts) -> {ok, errors, serial, samples, ...} */
(function (root) {
  "use strict";
  var MPY = root.MPY, STOP = MPY.STOP, NPINS = 29, MAXPIN = 28;
  var VOK = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 25: 1, 26: 1, 27: 1, 28: 1 };

  function Sim(env) {
    this.env = env || {}; this.running = false; this.stopFlag = false; this.speed = 1; this.virtualMode = !!(env && env.virtual);
    this.io = { pins: {}, pressed: {}, blown: {}, pots: {} }; this.dev = { servo: {} }; this.io.dev = this.dev; this.res = null; this.dirty = true; this.serialOut = ""; this.inLines = []; this.inWait = null;
    this.t0 = 0; this.vt = 0; this.events = []; this.status = ""; this.timers = []; this.irqs = {}; this.soft = []; this.softSeen = {};
    this.history = newHistory(); this.resetPins();
  }
  function newHistory() { return { ledOn: {}, ledOff: {}, maxLed: {}, pinHigh: {}, pinLow: {}, toneSeen: {}, serialBytes: 0 }; }
  Sim.prototype.resetPins = function () { var pins = {}; for (var i = 0; i < NPINS; i++) pins[i] = { mode: undefined, pullup: false, value: 0, pwm: null, tone: 0, pwmFreq: 0 }; this.io.pins = pins; this.io.dev.servo = {}; };
  Sim.prototype.markDirty = function () { this.dirty = true; this.schedule(); };
  Sim.prototype.schedule = function () {
    var self = this; if (this.virtualMode || this.pending) return; this.pending = true;
    var fired = false, go = function () { if (fired) return; fired = true; self.pending = false; if (self.env.onUpdate) self.env.onUpdate(self.analysis(), self.io); };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(go); setTimeout(go, 40);
  };
  /* a hint that is not an electrical problem (for example: writing to a pin that was never set to OUT) */
  Sim.prototype.warn = function (key, msg) { if (this.softSeen[key]) return; this.softSeen[key] = 1; this.soft.push({ msg: msg }); this.dirty = true; };
  Sim.prototype.analysis = function () {
    if (this.dirty || !this.res) {
      var io = { pins: {}, pressed: this.io.pressed, blown: this.io.blown, pots: this.io.pots || {} }, self = this;
      Object.keys(this.io.pins).forEach(function (k) { var s = self.io.pins[k]; io.pins[k] = { mode: s.mode === 0 && s.pullup === true ? 2 : s.mode === 0 && s.pullup === "down" ? 3 : s.mode, value: s.value, pwm: s.pwm, tone: s.tone, pwmFreq: s.pwmFreq }; });
      this.res = root.PicoCircuit.analyze(this.env.getProject(), io, this.virtualMode); this.dirty = false;
      this.res.warnings = (this.res.warnings || []).concat(this.soft);
      var h = this.history, res = this.res;
      Object.keys(res.leds).forEach(function (id) { var b = res.leds[id].brightness; if (b > 0.05) h.ledOn[id] = (h.ledOn[id] || 0) + 1; else if (h.ledSeenOn && h.ledSeenOn[id]) h.ledOff[id] = (h.ledOff[id] || 0) + 1; h.ledSeenOn = h.ledSeenOn || {}; if (b > 0.05) h.ledSeenOn[id] = true; h.maxLed[id] = Math.max(h.maxLed[id] || 0, b); });
      Object.keys(res.buzzers).forEach(function (id) { if (res.buzzers[id].sounding) h.toneSeen[id] = true; });
    }
    return this.res;
  };
  Sim.prototype.setPot = function (partId, v) { this.io.pots = this.io.pots || {}; this.io.pots[partId] = Math.max(0, Math.min(1, +v)); this.markDirty(); };
  Sim.prototype.press = function (partId, down) { if (this.io.pressed[partId] === !!down) return; this.io.pressed[partId] = !!down; this.markDirty(); };

  /* ---------- clock */
  Sim.prototype.now = function () { return this.virtualMode ? this.vt : (performance.now() - this.t0) * this.speed; };
  Sim.prototype.sleep = function (ms, tok) {
    var self = this;
    if (this.virtualMode) {
      var end = this.vt + ms;
      return (async function () {      /* step through, so timers and interrupts fire at the right moment */
        while (self.vt < end) { self.vt = Math.min(end, self.vt + 5); self.runEvents(); await self.pump(); if (self.limit !== undefined && self.vt > self.limit) throw STOP; }
      })();
    }
    return new Promise(function (resolve, reject) {
      var wait = ms / self.speed, end = performance.now() + wait;
      (function step() {
        if (self.stopFlag || (tok && tok.stop)) { reject(STOP); return; }
        var left = end - performance.now();
        self.pump().then(function () { if (left <= 0) { resolve(); return; } setTimeout(step, Math.min(left, self.timers.length || Object.keys(self.irqs).length ? 10 : 40)); }, reject);
      })();
    });
  };
  Sim.prototype.runEvents = function () {
    while (this.events.length && this.events[0].t <= this.vt) { var e = this.events.shift(); e.fn(this); }
    if (this.samples) { while (this.nextSample < this.samples.length && this.samples[this.nextSample] <= this.vt) { this.takeSample(this.samples[this.nextSample]); this.nextSample++; } }
  };
  Sim.prototype.takeSample = function (t) {
    var r = this.analysis(), leds = {}, buz = {}, pins = {}, lvl = {}, tones = {};
    Object.keys(r.leds).forEach(function (id) { leds[id] = r.leds[id].brightness; });
    Object.keys(r.buzzers).forEach(function (id) { buz[id] = r.buzzers[id].sounding; });
    for (var i = 0; i < NPINS; i++) { var ps = this.io.pins[i]; pins[i] = ps.value; if (ps.mode === 1) lvl[i] = ps.pwm !== null && ps.pwm !== undefined ? ps.pwm : (ps.value ? 255 : 0); if (ps.pwmFreq && ps.pwm) tones[i] = ps.pwmFreq; }
    this.out.samples.push({ t: t, leds: leds, buzzers: buz, pins: pins, lvl: lvl, tones: tones, rgb: JSON.parse(JSON.stringify(r.rgb || {})), motors: JSON.parse(JSON.stringify(r.motors || {})), servo: JSON.parse(JSON.stringify(this.dev.servo || {})) });
  };
  var chan = null;
  function yieldNow() {
    if (typeof MessageChannel === "function") {
      return new Promise(function (resolve) { if (!chan) { chan = new MessageChannel(); chan.port1.onmessage = function () { var f = chan.q.shift(); if (f) f(); }; chan.q = []; } chan.q.push(resolve); chan.port2.postMessage(0); });
    }
    return new Promise(function (r) { setTimeout(r, 0); });
  }

  /* ---------- reading a pin the way the chip would */
  Sim.prototype.readLevel = function (p) {
    var s = this.io.pins[p];
    if (s.mode === 1) return s.value ? 1 : 0;
    var r = this.analysis();
    if (r.pinFloating(p) && !s.pullup) { this.history.floatRead = true; this.warn("float" + p, "GP" + p + " is an input that is not connected to anything solid, so it picks up electrical noise and flickers between 0 and 1. Use a pull-up or pull-down: Pin(" + p + ", Pin.IN, Pin.PULL_UP)."); return Math.random() < 0.5 ? 1 : 0; }
    return r.pinVolt(p) > 1.65 ? 1 : 0;
  };

  /* ---------- interrupts and timers run between statements and while the program sleeps */
  Sim.prototype.pump = function () {
    var self = this; if (this.inCb || this.stopFlag) return Promise.resolve();
    var jobs = [], now = this.now(), rt = this.rt;
    if (!rt) return Promise.resolve();
    Object.keys(this.irqs).forEach(function (k) {
      var q = self.irqs[k], cur = self.readLevel(+k);
      if (q.last === undefined) { q.last = cur; return; }
      if (cur !== q.last) { var edge = cur ? 8 : 4; q.last = cur; if (q.trigger & edge) jobs.push([q.handler, [q.pinObj]]); }
    });
    this.timers.forEach(function (t) { if (t.active && now >= t.next) { jobs.push([t.cb, [t.obj]]); if (t.periodic) { t.next += t.period; if (t.next < now - t.period * 3) t.next = now + t.period; } else t.active = false; } });
    if (!jobs.length) return Promise.resolve();
    this.inCb = true;
    return (async function () { try { for (var i = 0; i < jobs.length; i++) await rt.call(jobs[i][0], jobs[i][1], null); } finally { self.inCb = false; } })();
  };

  /* ---------- the machine module */
  function pinId(rt, id) {
    if (typeof id === "string") { if (id === "LED") return 25; var m = /^GP(\d+)$/.exec(id); if (m) id = +m[1]; else throw rt.err("ValueError", "unknown pin '" + id + "'"); }
    if (id && id.cls === "Pin") return id.a.__n;
    if (typeof id !== "number" || !Number.isInteger(id)) throw rt.err("TypeError", "pin must be an integer or a Pin");
    if (!VOK[id]) throw rt.err("ValueError", (id >= 0 && id <= 29 ? "GP" + id + " is not available on the Pico (GP23, GP24 and GP29 are used inside the board)" : "invalid pin " + id));
    return id;
  }
  Sim.prototype.buildMachine = function (rt) {
    var sim = this, pins = function () { return sim.io.pins; }, h = function () { return sim.history; }, num = rt.num;
    var PIN_IN = 0, PIN_OUT = 1, PIN_OD = 2, PUP = 1, PDOWN = 2;
    function setMode(n, mode, pull) {
      var s = pins()[n];
      if (mode === PIN_OUT) { if (s.mode !== 1) { s.value = 0; } s.mode = 1; s.pwm = null; s.pwmFreq = 0; s.tone = 0; delete sim.dev.servo[n]; }
      else if (mode === PIN_IN) { s.mode = 0; s.pwm = null; s.pwmFreq = 0; s.pullup = pull === PUP ? true : pull === PDOWN ? "down" : false; }
      else if (mode === PIN_OD) { s.mode = 1; }
      if (mode === PIN_OUT && pull === PUP) { /* ignored on an output */ }
      sim.history.userMode = sim.history.userMode || {}; sim.history.userMode[n] = mode; sim.markDirty();
    }
    function mkPin(n) {
      var o;
      function value(a) {
        var s = pins()[n];
        if (!a.length || a[0] === null) return sim.readLevel(n);
        var v = rt.truthy(a[0]) ? 1 : 0;
        if (s.mode === 1) { s.value = v; s.pwm = null; s.pwmFreq = 0; s.tone = 0; if (v) h().pinHigh[n] = (h().pinHigh[n] || 0) + 1; else h().pinLow[n] = (h().pinLow[n] || 0) + 1; sim.markDirty(); }
        else { h().writeInput = true; sim.warn("wr" + n, "GP" + n + " was never set to OUT, so  value(" + v + ")  does nothing. Create it like this:  Pin(" + n + ", Pin.OUT)"); }
        return null;
      }
      function onoff(v) { return function () { return value([v]); }; }
      o = rt.mkObj("Pin", {
        value: function (a) { return value(a); }, on: onoff(1), off: onoff(0), high: onoff(1), low: onoff(0),
        toggle: function () { var s = pins()[n]; return value([s.mode === 1 ? (s.value ? 0 : 1) : 1]); },
        init: function (a, kw) { var m = a.length > 0 ? a[0] : kw.mode, p = a.length > 1 ? a[1] : kw.pull; if (m !== undefined && m !== null && m !== -1) setMode(n, m, p); else if (p !== undefined && p !== null && p !== -1) setMode(n, PIN_IN, p); if (kw.value !== undefined && kw.value !== null) value([kw.value]); return null; },
        mode: function () { var s = pins()[n]; return s.mode === 1 ? PIN_OUT : PIN_IN; },
        irq: function (a, kw) {
          var handler = a.length ? a[0] : kw.handler, trig = a.length > 1 ? a[1] : kw.trigger; if (trig === undefined) trig = 12;
          if (handler === undefined) handler = null; var s = pins()[n];
          if (s.mode === 1) { /* an output pin can also raise an interrupt on a real Pico, but it is almost always a mistake */ }
          if (handler === null) { delete sim.irqs[n]; return null; }
          if (typeof handler !== "function") throw rt.err("TypeError", "irq handler must be a function");
          sim.irqs[n] = { handler: handler, trigger: trig, pinObj: o, last: sim.readLevel(n) }; h().irqUsed = true; return null;
        }
      }, { __n: n }, function () { return "Pin(GP" + n + ", mode=" + (pins()[n].mode === 1 ? "OUT" : "IN") + ")"; });
      return o;
    }
    var Pin = rt.mkClass("Pin", function (a, kw) {
      if (!a.length) throw rt.err("TypeError", "function missing 1 required positional argument");
      var n = pinId(rt, a[0]); var o = mkPin(n), m = a.length > 1 ? a[1] : kw.mode, p = a.length > 2 ? a[2] : kw.pull, v = a.length > 3 ? a[3] : kw.value;
      if (m !== undefined && m !== null && m !== -1) setMode(n, m, p); else if (p !== undefined && p !== null && p !== -1) setMode(n, PIN_IN, p);
      else if (pins()[n].mode === undefined) { pins()[n].mode = 0; pins()[n].pullup = false; sim.markDirty(); }
      if (v !== undefined && v !== null) o.m.value.call(null, [v], {});
      return o;
    }, { IN: PIN_IN, OUT: PIN_OUT, OPEN_DRAIN: PIN_OD, PULL_UP: PUP, PULL_DOWN: PDOWN, IRQ_FALLING: 4, IRQ_RISING: 8 });

    function freqCheck(f) { if (!(f >= 8)) throw rt.err("ValueError", "freq must be at least 8 Hz"); if (f > 62500000) throw rt.err("ValueError", "freq too large"); }
    function applyPwm(n, st) {
      var s = pins()[n], duty = st.duty / 65535; s.mode = 1; s.tone = 0; s.pwmFreq = st.freq;
      if (st.duty <= 0) { s.pwm = null; s.value = 0; } else if (st.duty >= 65535) { s.pwm = null; s.value = 1; } else { s.pwm = Math.max(1, Math.min(254, Math.round(duty * 255))); s.value = duty >= 0.5 ? 1 : 0; }
      h().pwmUsed = h().pwmUsed || {}; h().pwmUsed[n] = true;
      /* a servo signal: 50 Hz with a pulse of about 0.5 to 2.5 ms */
      if (st.freq >= 40 && st.freq <= 60) { var ms = duty * 1000 / st.freq, ang = Math.max(0, Math.min(180, Math.round((ms - 0.5) / 2 * 180))); sim.dev.servo[n] = ang; h().servoLog = h().servoLog || []; if (h().servoLog.length < 4000) h().servoLog.push(ang); h().servoWrites = (h().servoWrites || 0) + 1; h().servoAngles = h().servoAngles || {}; h().servoAngles[ang] = true; if (ms < 0.4 || ms > 2.6) h().servoClamped = true; }
      else delete sim.dev.servo[n];
      if (s.pwmFreq && s.pwm && s.pwmFreq > 20 && s.pwmFreq < 20000) h().toneLog = h().toneLog || [], h().toneLog.length < 400 && h().toneLog.push(Math.round(s.pwmFreq));
      sim.markDirty();
    }
    var PWM = rt.mkClass("PWM", function (a, kw) {
      if (!a.length) throw rt.err("TypeError", "function missing 1 required positional argument"); var n = pinId(rt, a[0]), st = { freq: 1907, duty: 0 };
      if (kw.freq !== undefined) { freqCheck(num(kw.freq)); st.freq = num(kw.freq); } if (kw.duty_u16 !== undefined) st.duty = num(kw.duty_u16);
      var o = rt.mkObj("PWM", {
        freq: function (b) { if (!b.length) return Math.round(st.freq); var f = num(b[0]); freqCheck(f); st.freq = f; applyPwm(n, st); return null; },
        duty_u16: function (b) { if (!b.length) return Math.round(st.duty); var d = num(b[0]); if (!(d >= 0 && d <= 65535)) throw rt.err("ValueError", "duty_u16 must be from 0 to 65535"); st.duty = d; applyPwm(n, st); return null; },
        duty_ns: function (b) { if (!b.length) return Math.round(st.duty / 65535 * 1e9 / st.freq); var ns = num(b[0]); st.duty = Math.max(0, Math.min(65535, ns * st.freq / 1e9 * 65535)); applyPwm(n, st); return null; },
        deinit: function () { var s = pins()[n]; s.pwm = null; s.pwmFreq = 0; s.value = 0; delete sim.dev.servo[n]; sim.markDirty(); return null; }
      }, {}, function () { return "PWM(GP" + n + ", freq=" + Math.round(st.freq) + ", duty_u16=" + Math.round(st.duty) + ")"; });
      applyPwm(n, st); return o;
    });
    var ADC = rt.mkClass("ADC", function (a) {
      if (!a.length) throw rt.err("TypeError", "function missing 1 required positional argument");
      var id = a[0], n; if (id && id.cls === "Pin") n = id.a.__n; else if (typeof id === "number") n = id === 4 ? 4 : id >= 0 && id <= 3 ? 26 + id : id; else if (typeof id === "string") n = pinId(rt, id); else throw rt.err("TypeError", "ADC needs a pin number or a Pin");
      if (n !== 4 && !(n >= 26 && n <= 28)) throw rt.err("ValueError", "invalid Pin for ADC. Only GP26, GP27 and GP28 (ADC0, ADC1, ADC2) can read analog voltages.");
      if (n !== 4) { var s0 = pins()[n]; if (s0.mode === undefined || s0.mode === 1) { s0.mode = 0; s0.pullup = false; s0.pwm = null; } }
      return rt.mkObj("ADC", { read_u16: function () {
        if (n === 4) return (876 + Math.floor(Math.random() * 3) - 1) << 4;
        var s = pins()[n], r = sim.analysis(), raw;
        if (s.mode === 1) raw = s.value ? 4095 : 0;
        else if (r.pinFloating(n) && !s.pullup) { sim.history.floatRead = true; sim.warn("floatadc" + n, "ADC pin GP" + n + " is not connected to a sensor, so it reads random noise. Wire the middle leg of the potentiometer (or the sensor output) to GP" + n + "."); raw = Math.floor(Math.random() * 4096); }
        else raw = Math.max(0, Math.min(4095, Math.round(r.pinVolt(n) / 3.3 * 4095)));
        sim.history.adcReads = (sim.history.adcReads || 0) + 1; return raw << 4;
      } }, {}, function () { return "ADC(GP" + n + ")"; });
    });
    var Timer = rt.mkClass("Timer", function (a, kw) {
      var t = { active: false, next: 0, period: 0, periodic: true, cb: null, obj: null };
      function init(b, k) {
        var mode = k.mode !== undefined ? k.mode : 1, period = k.period !== undefined ? num(k.period) : (k.freq !== undefined ? 1000 / num(k.freq) : 0), cb = k.callback !== undefined ? k.callback : null;
        if (!(period > 0)) throw rt.err("ValueError", "a Timer needs period=milliseconds (or freq=Hz)"); if (typeof cb !== "function") throw rt.err("TypeError", "a Timer needs callback=your_function");
        t.periodic = mode === 1; t.period = period; t.cb = cb; t.next = sim.now() + period; t.active = true; if (sim.timers.indexOf(t) < 0) sim.timers.push(t); sim.history.timerUsed = true; return null;
      }
      t.obj = rt.mkObj("Timer", { init: init, deinit: function () { t.active = false; var i = sim.timers.indexOf(t); if (i > -1) sim.timers.splice(i, 1); return null; } }, {}, function () { return "Timer(" + (t.periodic ? "PERIODIC" : "ONE_SHOT") + ", period=" + t.period + ")"; });
      if (Object.keys(kw).length) init([], kw); return t.obj;
    }, { ONE_SHOT: 0, PERIODIC: 1 });
    function unsupported(name, why) { return rt.mkClass(name, function () { throw rt.err("NotImplementedError", name + " is not available in this simulator yet. " + (why || "")); }); }
    var machine = {
      Pin: Pin, PWM: PWM, ADC: ADC, Timer: Timer, I2C: unsupported("I2C"), SPI: unsupported("SPI"), UART: unsupported("UART"), WDT: unsupported("WDT"),
      freq: rt.mkNative(function () { return 125000000; }, "freq"), reset: rt.mkNative(function () { throw STOP; }, "reset"), soft_reset: rt.mkNative(function () { throw STOP; }, "soft_reset"),
      unique_id: rt.mkNative(function () { return [0xe6, 0x61, 0x64, 0x08, 0x43, 0x89, 0x2c, 0x1f]; }, "unique_id"),
      disable_irq: rt.mkNative(function () { return 0; }, "disable_irq"), enable_irq: rt.mkNative(function () { return null; }, "enable_irq"),
      lightsleep: rt.mkNative(function (a) { return a.length ? sim.sleep(num(a[0]), sim.token) : null; }, "lightsleep"), deepsleep: rt.mkNative(function (a) { return a.length ? sim.sleep(num(a[0]), sim.token) : null; }, "deepsleep")
    };
    rt.mkMod("machine", machine);
  };

  /* ---------- the runtime handed to the compiled program */
  Sim.prototype.makeRuntime = function (tok) {
    var self = this, hooks = {
      out: function (t) { self.say(t); },
      now: function () { return self.now(); },
      sleepMs: function (ms) { return self.sleep(ms, tok); },
      sleepUs: (function () { var acc = 0; return function (us) { acc += us; if (acc >= 1000) { var m = Math.floor(acc / 1000); acc -= m * 1000; return self.sleep(m, tok); } return self.pump(); }; })(),
      tick: function () {
        if (tok.stop) throw STOP;
        if (self.virtualMode) { self.guard = (self.guard || 0) + 1; if (self.guard > 3000000 || (self.deadline && Date.now() > self.deadline)) throw STOP; self.vt += 0.5; self.runEvents(); return self.pump(); }
        return yieldNow().then(function () { if (tok.stop) throw STOP; return self.pump(); });
      },
      input: function () {
        if (self.inLines.length) return Promise.resolve(self.inLines.shift());
        if (self.virtualMode) return Promise.resolve("");
        return new Promise(function (resolve, reject) { self.inWait = { resolve: resolve, reject: reject, tok: tok }; if (self.env.onInputWait) self.env.onInputWait(true); });
      }
    };
    var rt = MPY.createRuntime(hooks);
    if (self.env.trace && !self.virtualMode) {
      var curL = 0; self.trace = []; self.traceTok = tok;
      Object.defineProperty(rt, "L", { get: function () { return curL; }, set: function (v) { if (v !== curL) { curL = v; var q = self.trace; q.push(v); if (q.length > 60) q.splice(0, q.length - 20); } }, enumerable: true, configurable: true });
    }
    this.buildMachine(rt);
    return rt;
  };
  Sim.prototype.say = function (text) {
    if (!text) return; this.serialOut += text; this.history.serialBytes += text.length;
    if (this.env.onSerial) this.env.onSerial(text);
  };

  /* ---------- running */
  Sim.prototype.start = function (code) {
    var c = root.MPY.compile(code);
    if (!c.ok) return c;
    this.stop(true);
    var tok = this.token = { stop: false }; this.stopFlag = false; this.running = true; this.t0 = performance.now(); this.vt = 0; this.guard = 0; this.serialOut = ""; this.inLines = []; this.inWait = null;
    this.timers = []; this.irqs = {}; this.soft = []; this.softSeen = {}; this.inCb = false;
    this.io.blown = {}; this.io.pressed = this.io.pressed || {}; this.dev = { servo: {} }; this.io.dev = this.dev; this.resetPins(); this.res = null; this.dirty = true;
    this.history = newHistory();
    var rt = this.makeRuntime(tok), self = this, prog; this.rt = rt;
    try { prog = c.make(rt); } catch (e) { this.running = false; return { ok: false, errors: [{ line: 1, msg: "The program could not start: " + e.message }], warnings: [] }; }
    this.markDirty();
    var done = (async function () {
      try {
        await prog.run();
        /* the program reached its last line. On a real Pico the pins keep their state, and timers and interrupts keep working. */
        self.finished = true; if (self.env.onFinish) self.env.onFinish();
        while (self.timers.some(function (t) { return t.active; }) || Object.keys(self.irqs).length) { await self.sleep(20, tok); await rt.tick(); }
        self.finishedClean = true;
      } catch (e) {
        if (e === STOP) { /* stopped by the student */ }
        else if (e instanceof MPY.PyExc) {
          if (e.type === "SystemExit") { /* sys.exit() */ }
          else if (self.token === tok) { var tb = rt.traceback(e); self.say(tb); self.runtimeError = { line: e.line, msg: e.type + (e.msg !== "" ? ": " + e.msg : ""), friendly: friendly(e) }; if (self.env.onError) self.env.onError(self.runtimeError); }
        } else if (self.token === tok) { self.runtimeError = { line: rt.L, msg: "Internal error: " + (e && e.message ? e.message : String(e)) }; if (self.env.onError) self.env.onError(self.runtimeError); }
      } finally { if (self.token === tok) { self.running = false; self.markDirty(); if (self.env.onStop) self.env.onStop(); } }
    })();
    this.promise = done;
    return { ok: true, errors: [], warnings: c.warnings };
  };
  /* a plain-words explanation to show next to the Python error */
  function friendly(e) {
    var m = e.msg || "";
    if (e.type === "NameError") { var nm = /name '(.*)' isn't defined/.exec(m); return nm ? "Python does not know the name '" + nm[1] + "'. Check the spelling and capital letters, and make sure you created it (or imported it) earlier in the program." : ""; }
    if (e.type === "ImportError") return "Python could not import that. The modules in this simulator are machine, time, utime, random, math, sys and gc.";
    if (e.type === "ZeroDivisionError") return "You divided by zero. Make sure the number you divide by is never 0.";
    if (e.type === "IndexError") return "You asked for a position that is not in the list. A list with 3 items has positions 0, 1 and 2.";
    if (e.type === "TypeError") return "You used a value of the wrong type here, like adding a number to text. Convert with int(), float() or str().";
    if (e.type === "ValueError") return "The value is the right type but not an allowed value for this function.";
    if (e.type === "AttributeError") return "That object has no such method or property. Check the spelling.";
    if (e.type === "RuntimeError" && /recursion/.test(m)) return "A function kept calling itself without stopping. Make sure it has a base case that returns.";
    if (e.type === "KeyError") return "That key is not in the dictionary.";
    return "";
  }
  Sim.prototype.stop = function (quiet) {
    if (this.token) this.token.stop = true; this.stopFlag = true; this.running = false; this.timers = []; this.irqs = {};
    if (this.inWait) { var w = this.inWait; this.inWait = null; w.reject(STOP); }
    this.resetPins(); this.io.pressed = {}; this.finished = false; this.markDirty();
    if (!quiet && this.env.onStop) this.env.onStop();
  };
  /* a line typed into the shell: it answers input() if the program is waiting, otherwise it waits in line */
  Sim.prototype.sendSerial = function (text) {
    var lines = String(text).split(/\r?\n/); if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
    for (var i = 0; i < lines.length; i++) { if (this.inWait) { var w = this.inWait; this.inWait = null; if (this.env.onInputWait) this.env.onInputWait(false); this.say(lines[i] + "\n"); w.resolve(lines[i]); } else this.inLines.push(lines[i]); }
  };

  /* ---------- virtual-time test run (used by the auto-checks) */
  Sim.virtual = async function (project, code, opts) {
    opts = opts || {};
    var out = { ok: false, errors: [], samples: [], serial: "" }, sim = new Sim({ virtual: true, getProject: function () { return project; } });
    sim.limit = opts.until || 5000; sim.samples = (opts.samples || []).slice().sort(function (a, b) { return a - b; }); sim.nextSample = 0; sim.out = out; sim.deadline = Date.now() + Math.max(opts.maxMs || 0, 6000);
    sim.events = (opts.events || []).map(function (e) { return { t: e.t, fn: function (s) { if (e.press !== undefined) s.press(e.press, e.down !== false); if (e.pot !== undefined) s.setPot(e.pot, e.pos); if (e.serial) s.sendSerial(e.serial); } }; }).sort(function (a, b) { return a.t - b.t; });
    var c = root.MPY.compile(code);
    if (!c.ok) { out.errors = c.errors; return out; }
    sim.io.pressed = {}; sim.stopFlag = false; sim.running = true;
    var tok = { stop: false }; sim.token = tok; var rt = sim.makeRuntime(tok), prog; sim.rt = rt; prog = c.make(rt);
    try { await prog.run(); sim.vt = Math.max(sim.vt, 0); while (sim.vt < sim.limit && (sim.timers.some(function (t) { return t.active; }) || Object.keys(sim.irqs).length)) { await sim.sleep(10, tok); } }
    catch (e) { if (e !== STOP) { if (e instanceof MPY.PyExc) out.runtimeError = { line: e.line, msg: e.type + (e.msg !== "" ? ": " + e.msg : "") }; else out.runtimeError = { line: rt.L, msg: e && e.message ? e.message : String(e) }; } }
    sim.runEvents();
    out.ok = !out.runtimeError; out.serial = sim.serialOut; out.history = sim.history; out.io = sim.io; out.final = sim.analysis(); out.vt = sim.vt;
    return out;
  };

  root.PicoSim = Sim;
  if (typeof module !== "undefined" && module.exports) module.exports = Sim;
})(typeof window !== "undefined" ? window : globalThis);
