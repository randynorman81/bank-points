/* Py Dash physics and rules. Nothing in here draws, so the game and tools/py-dash/check.mjs
   (which proves every level can be beaten) run exactly the same code.

   Units are blocks. s.x is the cube's left edge, s.y is its bottom, counted from the start
   line and the floor. The floor is y = 0 and there is CEIL blocks of open air above it. */
(function (root) {
  "use strict";

  const DT = 1 / 240;      // seconds per physics step
  const CEIL = 11.8;       // open air above the floor, in blocks
  const BASE = 10.5;       // running speed, blocks per second
  const G = 105;           // gravity, blocks per second squared
  const JUMP = 21.5;       // about 2.2 blocks high, 0.41 s in the air
  const PAD = 31;          // yellow jump pad: about 4.6 blocks high
  const ORB = 20;          // ring you tap while in the air
  const ANSWER_Y = 1.5;    // at the answer line, bottom above this takes the TOP answer

  /* Sort every object into one-block-wide columns, so a step only checks what is nearby.
     Runs once per level; the game and the checker both call it. */
  function prepare(level) {
    if (level.cols) return level;
    const cols = [];
    level.objects.forEach(function (o, id) {
      o.id = id;
      const half = o.t === "saw" ? o.r : 0;
      const left = o.x - 0.5 - half;
      const right = o.x + (o.w || 1) + 0.5 + half;
      for (let c = Math.max(0, Math.floor(left)); c <= Math.floor(right); c++) {
        (cols[c] || (cols[c] = [])).push(o);
      }
    });
    level.cols = cols;
    return level;
  }

  function near(level, x, w) {
    const out = [];
    for (let c = Math.max(0, Math.floor(x) - 1); c <= Math.floor(x + w) + 1; c++) {
      const list = level.cols[c];
      if (!list) continue;
      for (let i = 0; i < list.length; i++) if (out.indexOf(list[i]) < 0) out.push(list[i]);
    }
    return out;
  }

  function create(level) {
    return {
      x: 0, y: 0, vy: 0,
      speed: level.speed || 1,
      ground: true, hold: false, buffer: false,
      used: {}, gems: {}, gemCount: 0,
      dead: false, won: false, why: "", gate: null, pick: 0,
      gateAt: 0, correct: 0
    };
  }

  function copy(s) {
    return Object.assign({}, s, { used: Object.assign({}, s.used), gems: Object.assign({}, s.gems) });
  }

  /* Hold to keep jumping: a press is remembered once (buffer) and holding keeps it going. */
  function setHold(s, down) {
    if (down) {
      if (!s.hold) s.buffer = true;
      s.hold = true;
    } else {
      s.hold = false;
      s.buffer = false;
    }
  }

  function die(s, why) { s.dead = true; s.why = why; }

  function step(level, s, events) {
    if (s.dead || s.won) return;

    s.x += BASE * s.speed * DT;

    if (s.ground && (s.hold || s.buffer)) {
      s.vy = JUMP;
      s.ground = false;
      s.buffer = false;
      if (events) events.push("jump");
    } else if (s.ground) {
      s.vy = 0;
    }
    s.vy -= G * DT;
    s.y += s.vy * DT;
    s.ground = false;

    const around = near(level, s.x, 1);

    if (s.y <= 0) { s.y = 0; if (s.vy < 0) s.vy = 0; s.ground = true; }
    if (s.y + 1 >= CEIL) { s.y = CEIL - 1; if (s.vy > 0) s.vy = 0; }

    /* Blocks: land on top, die on the side. */
    for (let i = 0; i < around.length; i++) {
      const o = around[i];
      if (o.t !== "block") continue;
      if (!(s.x + 1 > o.x + 0.06 && s.x < o.x + o.w - 0.06 && s.y + 1 > o.y + 0.002 && s.y < o.y + o.h - 0.002)) continue;
      if (s.vy <= 0.01 && o.y + o.h - s.y <= 0.5) {
        s.y = o.y + o.h;
        s.vy = 0;
        s.ground = true;
      } else {
        return die(s, "block");
      }
    }

    for (let i = 0; i < around.length; i++) {
      const o = around[i];
      if (o.t === "spike") {
        const lo = o.flip ? o.y + 0.34 : o.y + 0.08;
        const hi = o.flip ? o.y + 0.92 : o.y + 0.66;
        if (s.x + 0.86 > o.x + 0.34 && s.x + 0.14 < o.x + 0.66 && s.y + 0.86 > lo && s.y + 0.14 < hi) return die(s, "spike");
      } else if (o.t === "saw") {
        const dx = Math.max(s.x + 0.2 - o.x, 0, o.x - (s.x + 0.8));
        const dy = Math.max(s.y + 0.2 - o.y, 0, o.y - (s.y + 0.8));
        const r = o.r * 0.74;
        if (dx * dx + dy * dy < r * r) return die(s, "saw");
      } else if (o.t === "pad") {
        if (!s.used[o.id] && s.x + 1 > o.x + 0.12 && s.x < o.x + 0.88 && s.y <= o.y + 0.3 && s.y + 1 > o.y) {
          s.used[o.id] = 1;
          s.vy = PAD;
          s.ground = false;
          s.buffer = false;
          if (events) events.push("pad");
        }
      } else if (o.t === "orb") {
        if ((s.hold || s.buffer) && !s.used[o.id] &&
            s.x + 1 > o.x - 0.45 && s.x < o.x + 1.45 && s.y + 1 > o.y - 0.45 && s.y < o.y + 1.45) {
          s.used[o.id] = 1;
          s.vy = ORB;
          s.ground = false;
          s.buffer = false;
          if (events) events.push("orb");
        }
      } else if (o.t === "gem") {
        if (!s.gems[o.id] && s.x + 1 > o.x + 0.15 && s.x < o.x + 0.85 && s.y + 1 > o.y + 0.15 && s.y < o.y + 0.85) {
          s.gems[o.id] = 1;
          s.gemCount++;
          if (events) events.push("gem");
        }
      }
    }

    /* Answer gates: jump for B, stay low for A. */
    while (s.gateAt < level.gates.length && s.x >= level.gates[s.gateAt].x) {
      const g = level.gates[s.gateAt];
      const q = g.q;
      const pick = s.y > ANSWER_Y ? 1 : 0;
      s.gateAt++;
      if (pick !== q.correct) {
        s.gate = q;
        s.pick = pick;
        return die(s, "answer");
      }
      s.correct++;
      if (events) events.push({ type: "gate", q: q, pick: pick });
    }

    if (s.x >= level.length) s.won = true;
  }

  function percent(level, s) {
    return Math.max(0, Math.min(100, Math.floor(100 * s.x / level.length)));
  }

  root.PY_ENGINE = {
    DT: DT, CEIL: CEIL, BASE: BASE, G: G, JUMP: JUMP, PAD: PAD, ORB: ORB, ANSWER_Y: ANSWER_Y,
    prepare: prepare, near: near, create: create, copy: copy, setHold: setHold, step: step, percent: percent
  };
})(typeof window !== "undefined" ? window : globalThis);
