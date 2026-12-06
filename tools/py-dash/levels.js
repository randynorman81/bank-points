/* Py Dash levels, written left to right: drop a piece at the cursor, then the cursor moves on.

   Every answer gate gets 14 clear blocks of runway before it and 12 clear blocks after it,
   so reading the question never mixes with dodging.

   Piece limits were measured with tools/py-dash/check.mjs (the search that must finish each level):
     3 spikes in a row is the most a normal jump clears; a 4th needs an orb
     4 spikes is the most a jump pad clears (pad, then spikes starting 1.4 blocks later)
     7 spikes is the most a centered orb clears
   Pieces end with their own landing gap, so an extra gap(3) or gap(4) is plenty between them. */
(function (root) {
  "use strict";

  const Q = root.PY_QUESTIONS;

  function builder() {
    const objects = [];
    const gates = [];
    let x = 0;

    const add = function (o) { objects.push(o); return o; };

    const b = {
      get x() { return x; },
      gap: function (n) { x += n; return b; },

      spike: function (dx, y, flip) { add({ t: "spike", x: x + (dx || 0), y: y || 0, flip: !!flip }); return b; },
      spikes: function (n, y) { for (let i = 0; i < n; i++) b.spike(i, y); x += n; return b; },
      block: function (dx, y, w, h) { add({ t: "block", x: x + (dx || 0), y: y || 0, w: w || 1, h: h || 1 }); return b; },
      platform: function (w, h) { add({ t: "block", x: x, y: 0, w: w, h: h || 1 }); x += w; return b; },
      pad: function (dx, y) { add({ t: "pad", x: x + (dx || 0), y: y || 0 }); return b; },
      orb: function (dx, y) { add({ t: "orb", x: x + dx, y: y }); return b; },
      saw: function (dx, y, r) { add({ t: "saw", x: x + (dx || 0), y: y, r: r || 0.6 }); return b; },
      gem: function (dx, y) { add({ t: "gem", x: x + (dx || 0), y: y }); return b; },

      gate: function (topic, idx) {
        x += 14;
        gates.push({ x: x + 0.4, q: Q[topic][idx] });
        x += 1 + 12;
        return b;
      },

      /* ---- ready-made pieces ---- */
      one: function () { b.spike(); return b.gap(7); },
      two: function () { b.spikes(2); return b.gap(7); },
      three: function () { b.spikes(3); return b.gap(7); },
      wall: function (w, h) { b.platform(w || 3, h || 1); return b.gap(7); },
      sawLow: function () { b.saw(0.5, 1.15, 0.6); x += 1; return b.gap(8); },
      padLeap: function (n) { b.pad(0); x += 1.4; b.spikes(n <= 4 ? n : 4); return b.gap(8); },
      orbPit: function (n) {
        const start = x;
        b.spikes(n);
        b.orb(-n / 2 - 0.5, 2.0);          /* centred over the pit, measured from where the cursor is now */
        return b.gap(8);
      },

      done: function (name, info) {
        return Object.assign({ name: name, objects: objects, gates: gates, length: x + 12 }, info);
      }
    };
    return b;
  }

  function first() {
    const b = builder();
    b.gap(16).one().gap(3).two().gap(5);
    b.gem(1, 2.1);
    b.gate("vars", 0).gap(4).one().gap(3).two().gap(5);
    b.gate("vars", 1).gap(4).wall(3, 1).gap(3).one().gap(5);
    b.gate("vars", 2).gap(4).padLeap(3).gap(4);
    b.gem(1.5, 2.3);
    b.gate("vars", 3).gap(4).sawLow().gap(3).one().gap(5);
    b.gate("vars", 4).gap(4).wall(3, 1).gap(3).two().gap(5);
    b.gate("vars", 5).gap(4).one().gap(3).two().gap(2);
    b.gem(2, 2.1);
    return b.done("First Print", { stars: 1, hue: 205, speed: 1, tempo: 124, root: 110, topic: "print, variables and math" });
  }

  function second() {
    const b = builder();
    b.gap(16).two().gap(4).one().gap(4);
    b.gate("strings", 0).gap(4).sawLow().gap(3).two().gap(4);
    b.gem(1, 2.1);
    b.gate("strings", 1).gap(4).padLeap(4).gap(4);
    b.gate("strings", 2).gap(4).wall(3, 1).gap(3).two().gap(4);
    b.gem(1.5, 2.2);
    b.gate("strings", 3).gap(4).orbPit(5).gap(4);
    b.gate("strings", 4).gap(4).one().gap(3).two().gap(3).one().gap(4);
    b.gate("strings", 5).gap(4).three().gap(3).wall(3, 1).gap(2);
    b.gem(2, 2.1);
    return b.done("String Theory", { stars: 2, hue: 275, speed: 1, tempo: 132, root: 116.5, topic: "strings, input and output" });
  }

  function third() {
    const b = builder();
    b.gap(16).two().gap(4).sawLow().gap(3).one().gap(4);
    b.gate("cond", 0).gap(4).padLeap(4).gap(3).two().gap(4);
    b.gate("cond", 1).gap(4).wall(2, 1).gap(3).sawLow().gap(4);
    b.gem(1, 2.1);
    b.gate("cond", 2).gap(4).three().gap(3).one().gap(3).two().gap(4);
    b.gate("cond", 3).gap(4).orbPit(6).gap(3).two().gap(4);
    b.gate("cond", 4).gap(4).sawLow().gap(3).three().gap(4);
    b.gem(1.5, 2.2);
    b.gate("cond", 5).gap(4).wall(3, 1).gap(3).padLeap(4).gap(4);
    b.gate("cond", 6).gap(4).two().gap(3).one().gap(2);
    b.gem(2, 2.1);
    return b.done("Branch Canyon", { stars: 3, hue: 25, speed: 1, tempo: 140, root: 103.8, topic: "if, elif, else and booleans" });
  }

  function fourth() {
    const b = builder();
    b.gap(16).three().gap(4).sawLow().gap(3).two().gap(3).one().gap(4);
    b.gate("loops", 0).gap(4).padLeap(4).gap(4).sawLow().gap(4);
    b.gate("loops", 1).gap(4).orbPit(6).gap(3).two().gap(4);
    b.gem(1, 2.1);
    b.gate("loops", 2).gap(4).three().gap(3).one().gap(3).two().gap(4);
    b.gate("loops", 3).gap(4).wall(3, 1).gap(3).three().gap(4);
    b.gem(1.5, 2.2);
    b.gate("loops", 4).gap(4).sawLow().gap(3).orbPit(5).gap(4);
    b.gate("loops", 5).gap(4).padLeap(4).gap(3).two().gap(4);
    b.gate("loops", 6).gap(4).three().gap(3).one().gap(2);
    b.gem(2, 2.1);
    return b.done("Loop Labyrinth", { stars: 3, hue: 145, speed: 1, tempo: 146, root: 98, topic: "for loops, while loops and range" });
  }

  function fifth() {
    const b = builder();
    b.gap(16).three().gap(3).sawLow().gap(3).two().gap(3).one().gap(4);
    b.gate("lists", 0).gap(4).orbPit(6).gap(4).sawLow().gap(4);
    b.gate("lists", 1).gap(4).three().gap(3).one().gap(3).two().gap(4);
    b.gem(1, 2.1);
    b.gate("lists", 2).gap(4).padLeap(4).gap(3).sawLow().gap(4);
    b.gate("lists", 3).gap(4).orbPit(6).gap(3).three().gap(4);
    b.gem(1.5, 2.2);
    b.gate("lists", 4).gap(4).two().gap(3).one().gap(3).three().gap(4);
    b.gate("lists", 5).gap(4).wall(2, 1).gap(3).padLeap(4).gap(4);
    b.gate("lists", 6).gap(4).sawLow().gap(3).three().gap(3).one().gap(2);
    b.gem(2, 2.1);
    return b.done("List Rush", { stars: 4, hue: 190, speed: 1, tempo: 150, root: 92.5, topic: "lists, indexing and loops over lists" });
  }

  function sixth() {
    const b = builder();
    b.gap(16).three().gap(3).sawLow().gap(3).orbPit(6).gap(3).two().gap(4);
    b.gate("funcs", 0).gap(4).padLeap(4).gap(4).sawLow().gap(4);
    b.gate("funcs", 1).gap(4).orbPit(7).gap(3).wall(2, 1).gap(3).two().gap(4);
    b.gem(1, 2.1);
    b.gate("funcs", 2).gap(4).three().gap(3).one().gap(3).two().gap(3).sawLow().gap(4);
    b.gate("funcs", 3).gap(4).orbPit(7).gap(3).three().gap(4);
    b.gem(1.5, 2.2);
    b.gate("funcs", 4).gap(4).padLeap(4).gap(4).sawLow().gap(3).two().gap(4);
    b.gate("funcs", 5).gap(4).three().gap(3).one().gap(3).three().gap(4);
    b.gate("funcs", 6).gap(4).orbPit(6).gap(3).wall(2, 1).gap(3).two().gap(4);
    b.gate("funcs", 7).gap(4).three().gap(3).sawLow().gap(3).one().gap(2);
    b.gem(2, 2.1);
    return b.done("Function Finale", { stars: 5, hue: 330, speed: 1, tempo: 158, root: 87.3, topic: "functions, parameters and return" });
  }

  root.PY_LEVELS = [first(), second(), third(), fourth(), fifth(), sixth()];
})(typeof window !== "undefined" ? window : globalThis);
