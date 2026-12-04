/* Lava Dash physics. No drawing here, so the same rules run the game and the level checker.
   Units are blocks. x = left edge of the player, y = its bottom, measured up from the floor. */
(function (root) {
  "use strict";
  const DT = 1 / 240, CEIL = 10, G = 95, JUMP = 20, PAD_JUMP = 28, BASE = 9.6;
  const SIZE = { cube: [1, 1], ship: [1, 0.8], ball: [1, 1], wave: [0.55, 0.55] };

  /* sort objects into one-block-wide columns so each step only looks at its neighbours */
  function prepare(level) {
    if (level.cols) return level;
    const cols = [];
    level.objects.forEach((o, id) => {
      o.id = id;
      const left = o.t === "saw" ? o.x - o.r : o.x - 0.5, right = o.t === "saw" ? o.x + o.r : o.x + (o.w || 1) + 0.5;
      for (let c = Math.max(0, Math.floor(left)); c <= Math.floor(right); c++) (cols[c] || (cols[c] = [])).push(o);
    });
    level.cols = cols;
    return level;
  }
  function near(level, x, w) {
    const found = [];
    for (let c = Math.max(0, Math.floor(x) - 1); c <= Math.floor(x + w) + 1; c++) {
      const list = level.cols[c];
      if (list) for (const o of list) if (!found.includes(o)) found.push(o);
    }
    return found;
  }

  function create(level) {
    return { x: 0, y: 0, vy: 0, mode: "cube", gdir: 1, speed: level.speed || 1, ground: true, hold: false, buffer: false, used: new Set(), coins: new Set(), dead: false, won: false, why: "", tick: 0 };
  }
  function copy(s) { return Object.assign({}, s, { used: new Set(s.used), coins: new Set(s.coins) }); }
  function die(s, why) { s.dead = true; s.why = why; }

  function setHold(s, down) {
    if (down && !s.hold) s.buffer = true;
    if (!down) s.buffer = false;
    s.hold = down;
  }

  function step(level, s, events) {
    if (s.dead || s.won) return;
    s.tick++;
    const speed = BASE * s.speed;
    s.x += speed * DT;
    if (s.mode === "cube") {
      if (s.ground && s.hold) { s.vy = JUMP * s.gdir; s.ground = false; s.buffer = false; if (events) events.push("jump"); }
      s.vy -= G * s.gdir * DT;
    } else if (s.mode === "ball") {
      if (s.ground && s.buffer) { s.gdir = -s.gdir; s.vy = -7 * s.gdir; s.ground = false; s.buffer = false; if (events) events.push("flip"); }
      s.vy -= G * 0.7 * s.gdir * DT;
    } else if (s.mode === "ship") {
      s.vy += (s.hold ? 42 : -36) * s.gdir * DT;
      s.vy = Math.max(-10.5, Math.min(10.5, s.vy));
    } else {
      s.vy = (s.hold ? 1 : -1) * s.gdir * speed;
    }
    s.vy = Math.max(-26, Math.min(28, s.vy));
    s.y += s.vy * DT;
    s.ground = false;

    const w = SIZE[s.mode][0], h = SIZE[s.mode][1];
    const around = near(level, s.x, w);
    const overLava = top => around.some(o => o.t === "lava" && !!o.top === top && s.x + w * 0.62 > o.x && s.x + w * 0.38 < o.x + o.w);

    if (s.y <= 0) {
      if (overLava(false)) return die(s, "lava");
      s.y = 0; if (s.vy < 0) s.vy = 0; if (s.gdir === 1 || s.mode === "ship") s.ground = s.gdir === 1;
    }
    if (s.y + h >= CEIL) {
      if (overLava(true)) return die(s, "lava");
      s.y = CEIL - h; if (s.vy > 0) s.vy = 0; if (s.gdir === -1) s.ground = true;
    }

    for (const o of around) {
      if (o.t !== "block") continue;
      if (!(s.x + w > o.x + 0.04 && s.x < o.x + o.w - 0.04 && s.y + h > o.y + 0.001 && s.y < o.y + o.h - 0.001)) continue;
      if (s.mode === "wave") return die(s, "block");
      const fromTop = o.y + o.h - s.y, fromBottom = s.y + h - o.y;
      const both = s.mode === "ship";
      if (s.vy <= 0.01 && fromTop <= 0.4 && (s.gdir === 1 || both)) { s.y = o.y + o.h; s.vy = 0; if (s.gdir === 1) s.ground = true; }
      else if (s.vy >= -0.01 && fromBottom <= 0.4 && (s.gdir === -1 || both)) { s.y = o.y - h; s.vy = 0; if (s.gdir === -1) s.ground = true; }
      else return die(s, "block");
    }

    for (const o of around) {
      if (o.t === "spike") {
        const lo = o.flip ? o.y + 0.45 : o.y + 0.05, hi = o.flip ? o.y + 0.95 : o.y + 0.55;
        if (s.x + w - 0.12 > o.x + 0.4 && s.x + 0.12 < o.x + 0.6 && s.y + h - 0.06 > lo && s.y + 0.06 < hi) return die(s, "spike");
      } else if (o.t === "saw") {
        const dx = Math.max(s.x - o.x, 0, o.x - (s.x + w)), dy = Math.max(s.y - o.y, 0, o.y - (s.y + h));
        if (dx * dx + dy * dy < o.r * o.r * 0.62) return die(s, "saw");
      } else if (o.t === "pad") {
        if (!s.used.has(o.id) && s.x + w > o.x + 0.1 && s.x < o.x + 0.9 && s.y < o.y + 0.35 && s.y + h > o.y) {
          s.used.add(o.id); s.vy = PAD_JUMP * s.gdir; s.ground = false; if (events) events.push("pad");
        }
      } else if (o.t === "orb") {
        if (s.buffer && !s.used.has(o.id) && s.x + w > o.x - 0.35 && s.x < o.x + 1.35 && s.y + h > o.y - 0.35 && s.y < o.y + 1.35) {
          s.used.add(o.id); s.buffer = false; s.vy = JUMP * s.gdir; s.ground = false; if (events) events.push("orb");
        }
      } else if (o.t === "coin") {
        if (!s.coins.has(o.id) && s.x + w > o.x + 0.1 && s.x < o.x + 0.9 && s.y + h > o.y + 0.1 && s.y < o.y + 0.9) { s.coins.add(o.id); if (events) events.push("coin"); }
      } else if (o.t === "portal") {
        if (!s.used.has(o.id) && s.x + w >= o.x + 0.5) {
          s.used.add(o.id);
          if (o.mode && o.mode !== s.mode) { s.mode = o.mode; s.vy *= 0.4; s.ground = false; s.buffer = false; s.y = Math.min(s.y, CEIL - SIZE[o.mode][1]); }
          if (o.gravity && o.gravity !== s.gdir) { s.gdir = o.gravity; s.vy *= 0.4; s.ground = false; }
          if (o.speed) s.speed = o.speed;
          if (events) events.push("portal");
        }
      }
    }
    if (s.x >= level.length) s.won = true;
  }

  root.LAVA = { DT, CEIL, BASE, SIZE, prepare, near, create, copy, setHold, step };
})(typeof window !== "undefined" ? window : globalThis);
