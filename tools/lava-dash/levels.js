/* Lava Dash levels. Each level is written left to right: place things at the cursor, then move it on. */
(function (root) {
  "use strict";
  function builder() {
    const objects = [];
    let x = 14;
    const add = o => (objects.push(o), o);
    const b = {
      get x() { return x; },
      gap(n) { x += n; return b; },
      spike(dx, y, flip) { add({ t: "spike", x: x + (dx || 0), y: y || 0, flip: !!flip }); return b; },
      spikes(n) { for (let i = 0; i < n; i++) b.spike(i); x += n; return b; },
      roofSpikes(n) { for (let i = 0; i < n; i++) b.spike(i, 9, true); x += n; return b; },
      block(dx, y, w, h) { add({ t: "block", x: x + dx, y, w: w || 1, h: h || 1 }); return b; },
      lava(w, dx) { add({ t: "lava", x: x + (dx || 0), w }); if (dx === undefined) x += w; return b; },
      roofLava(w, dx) { add({ t: "lava", x: x + (dx || 0), w, top: true }); if (dx === undefined) x += w; return b; },
      saw(dx, y, r) { add({ t: "saw", x: x + dx, y, r: r || 0.8 }); return b; },
      pad(dx, y) { add({ t: "pad", x: x + (dx || 0), y: y || 0 }); return b; },
      orb(dx, y) { add({ t: "orb", x: x + dx, y }); return b; },
      coin(dx, y) { add({ t: "coin", x: x + dx, y }); return b; },
      portal(kind) { add(Object.assign({ t: "portal", x }, kind)); x += 2; return b; },
      /* ---- ready-made pieces ---- */
      one() { return b.spikes(1).gap(6); },
      two() { return b.spikes(2).gap(6); },
      three() { return b.spikes(3).gap(7); },
      pit(w) { return b.gap(0).lava(w).gap(6); },
      step() { b.block(0, 0, 3, 1); x += 3; return b.gap(5); },
      stairs(n) { for (let i = 0; i < n; i++) b.block(i * 4, 0, 2, i + 1); b.lava((n - 1) * 4, 2); x += (n - 1) * 4 + 2; return b.gap(8); },
      hops(n, h) { const wide = n * 5 + 1; b.lava(wide, 0); for (let i = 0; i < n; i++) b.block(2.5 + i * 5, 0, 2, h || 1); x += wide; return b.gap(7); },
      float(n) { const wide = n * 5 + 2; b.lava(wide, 0); for (let i = 0; i < n; i++) b.block(2.5 + i * 5, 1 + (i % 2), 2.2, 0.5); x += wide; return b.gap(7); },
      padLeap(n) { b.pad(0); x += 1.6; b.spikes(n); return b.gap(7); },
      orbPit() { b.lava(6.5, 0).orb(3, 1.3); x += 6.5; return b.gap(6); },
      orbChain(n) { const wide = n * 3.8 + 2.7; b.lava(wide, 0); for (let i = 0; i < n; i++) b.orb(3 + i * 3.8, 1.4); x += wide; return b.gap(7); },
      bridge(len, spikeAt) { b.block(0, 0, len, 1); (spikeAt || []).forEach(d => b.spike(d, 1)); x += len; return b.gap(6); },
      /* flying through a corridor: each gate is [floor height, ceiling height] */
      gates(list, every, wide) { list.forEach(g => { if (g[0]) b.block(0, 0, wide, g[0]); if (g[1]) b.block(0, 10 - g[1], wide, g[1]); x += every; }); return b; }
    };
    b.done = (name, info) => Object.assign({ name, objects, length: x + 10 }, info);
    return b;
  }

  function first() {
    const b = builder();
    b.one().one().gap(2).two().step().one();
    b.pit(2.5).coin(-7.8, 2.4).step().two();
    b.block(0, 0, 4, 1).block(7, 0, 4, 2).lava(3, 4).gap(11).gap(7);
    b.one().padLeap(3);
    b.coin(2.6, 3.1).hops(3).one().two();
    b.stairs(3).one().pit(3).two();
    b.bridge(12, [7]).coin(-3, 3.6).one().two().one().gap(4);
    return b.done("First Spark", { stars: 1, hue: 215, speed: 1, tempo: 128, root: 110 });
  }
  function lavaRun() {
    const b = builder();
    b.two().pit(3).hops(4).two().gap(1);
    b.orbPit().coin(-9.5, 3.4).one().float(4);
    b.padLeap(4).two().stairs(3).pit(3.2);
    b.orbChain(2).coin(-8.5, 4).two().step().two();
    b.hops(3, 1).bridge(14, [5, 11]).two().float(3).coin(-9.6, 4.3);
    b.padLeap(4).orbPit().two().pit(3).gap(4);
    return b.done("Lava Run", { stars: 2, hue: 10, speed: 1, tempo: 136, root: 98 });
  }
  function skyShip() {
    const b = builder();
    b.one().two().hops(3).gap(2);
    b.portal({ mode: "ship" }).gap(8);
    b.gates([[2, 2], [4, 1], [1, 4], [3, 2]], 9, 2);
    b.coin(1, 8).saw(1.5, 5, 0.9).gap(9);
    b.gates([[4, 2], [2, 4], [5, 1], [1, 5], [3, 3]], 9, 2);
    b.saw(1, 3, 0.9).saw(8, 7, 0.9).coin(8.2, 2.2).gap(15);
    b.lava(18, 0).roofLava(18, 0).gates([[0, 3], [3, 0]], 9, 3).gap(4);
    b.portal({ mode: "cube" }).gap(10);
    b.two().padLeap(4).orbPit().two().gap(2);
    b.portal({ mode: "ship" }).gap(8);
    b.gates([[3, 3], [1, 5], [4, 2], [2, 4], [4, 2], [2, 3]], 8, 2).coin(-3.5, 8.6).gap(4);
    b.portal({ mode: "cube" }).gap(9);
    b.pit(3).two().gap(4);
    return b.done("Sky Ship", { stars: 3, hue: 265, speed: 1, tempo: 140, root: 123.5 });
  }
  function flipSide() {
    const b = builder();
    b.two().step().two();
    b.portal({ gravity: -1 }).gap(9);
    b.roofSpikes(1).gap(6).roofSpikes(2).gap(6).block(0, 9, 3, 1).gap(9).roofLava(3).gap(6).roofSpikes(2).coin(1.5, 6.3).gap(8);
    b.portal({ gravity: 1 }).gap(10);
    b.two().pit(3).gap(2);
    b.portal({ mode: "ball" }).gap(7);
    b.spikes(3).gap(7).roofSpikes(3).gap(7).spikes(3).gap(7).roofSpikes(4).gap(6);
    b.coin(0, 4.5).lava(5).gap(6).roofLava(5).gap(6).spikes(3).gap(7).roofSpikes(3).gap(6);
    b.block(0, 0, 2, 3).gap(10).block(0, 7, 2, 3).gap(10).saw(0, 1, 1).gap(8).saw(0, 9, 1).gap(6);
    b.portal({ mode: "cube", gravity: 1 }).gap(10);
    b.two().orbPit().padLeap(4);
    b.portal({ gravity: -1 }).gap(9);
    b.roofSpikes(2).gap(6).roofLava(3).gap(6).pad(0, 9.75).gap(1.6).roofSpikes(3).gap(8);
    b.portal({ gravity: 1 }).gap(10);
    b.coin(0.5, 2.6).two().hops(3).two().gap(4);
    return b.done("Flip Side", { stars: 4, hue: 160, speed: 1, tempo: 146, root: 103.8 });
  }
  function inferno() {
    const b = builder();
    b.two().three().hops(3).orbChain(2).padLeap(4);
    b.portal({ speed: 1.2 }).gap(6);
    b.two().float(3).three().pit(3.2).coin(-8, 2.7).stairs(3);
    b.portal({ mode: "wave", speed: 1 }).gap(7);
    b.gates([[3, 3], [5, 1], [2, 4], [1, 5], [4, 2], [5, 1], [3, 3]], 7, 1.5);
    b.coin(-3, 8.3).saw(2, 5, 0.8).gap(10).gates([[2, 4], [4, 2], [2, 4]], 7, 1.5).gap(3);
    b.portal({ mode: "ship" }).gap(7);
    b.lava(46, 0).roofLava(46, 0).gates([[3, 3], [5, 2], [2, 5], [4, 3], [2, 4]], 9, 2).gap(6);
    b.coin(-4, 1.2).portal({ mode: "ball" }).gap(7);
    b.spikes(4).gap(6).roofSpikes(4).gap(6).spikes(3).gap(6).roofSpikes(3).gap(6).lava(5).gap(5).roofLava(5).gap(7);
    b.portal({ mode: "cube", gravity: 1, speed: 1.2 }).gap(10);
    b.three().orbPit().two().padLeap(4).hops(4).three();
    b.portal({ speed: 1 }).gap(5);
    b.two().orbChain(3).two().three().gap(5);
    return b.done("Inferno", { stars: 5, hue: 345, speed: 1, tempo: 156, root: 92.5 });
  }

  root.LAVA_LEVELS = [first(), lavaRun(), skyShip(), flipSide(), inferno()];
})(typeof window !== "undefined" ? window : globalThis);
