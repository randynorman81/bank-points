/* Color themes for the Arduino editor.
   Pick any of the 140 HTML color names, then a style (Dark, Light or Full color).
   Every color in the editor (background, panels, text, buttons, code colors, tips) is worked out from the one color you pick,
   and the text is always chosen so it stays easy to read. The choice is remembered on this computer. */
(function (root) {
  "use strict";
  var COLORS = ("AliceBlue F0F8FF,AntiqueWhite FAEBD7,Aqua 00FFFF,Aquamarine 7FFFD4,Azure F0FFFF,Beige F5F5DC,Bisque FFE4C4,Black 000000,BlanchedAlmond FFEBCD,Blue 0000FF,BlueViolet 8A2BE2,Brown A52A2A,BurlyWood DEB887,CadetBlue 5F9EA0,Chartreuse 7FFF00,Chocolate D2691E,Coral FF7F50,CornflowerBlue 6495ED,Cornsilk FFF8DC,Crimson DC143C,Cyan 00FFFF,DarkBlue 00008B,DarkCyan 008B8B,DarkGoldenRod B8860B,DarkGray A9A9A9,DarkGreen 006400,DarkKhaki BDB76B,DarkMagenta 8B008B,DarkOliveGreen 556B2F,DarkOrange FF8C00,DarkOrchid 9932CC,DarkRed 8B0000,DarkSalmon E9967A,DarkSeaGreen 8FBC8F,DarkSlateBlue 483D8B,DarkSlateGray 2F4F4F,DarkTurquoise 00CED1,DarkViolet 9400D3,DeepPink FF1493,DeepSkyBlue 00BFFF,DimGray 696969,DodgerBlue 1E90FF,FireBrick B22222,FloralWhite FFFAF0,ForestGreen 228B22,Fuchsia FF00FF,Gainsboro DCDCDC,GhostWhite F8F8FF,Gold FFD700,GoldenRod DAA520,Gray 808080,Green 008000,GreenYellow ADFF2F,HoneyDew F0FFF0,HotPink FF69B4,IndianRed CD5C5C,Indigo 4B0082,Ivory FFFFF0,Khaki F0E68C,Lavender E6E6FA,LavenderBlush FFF0F5,LawnGreen 7CFC00,LemonChiffon FFFACD,LightBlue ADD8E6,LightCoral F08080,LightCyan E0FFFF,LightGoldenRodYellow FAFAD2,LightGray D3D3D3,LightGreen 90EE90,LightPink FFB6C1,LightSalmon FFA07A,LightSeaGreen 20B2AA,LightSkyBlue 87CEFA,LightSlateGray 778899,LightSteelBlue B0C4DE,LightYellow FFFFE0,Lime 00FF00,LimeGreen 32CD32,Linen FAF0E6,Magenta FF00FF,Maroon 800000,MediumAquaMarine 66CDAA,MediumBlue 0000CD,MediumOrchid BA55D3,MediumPurple 9370DB,MediumSeaGreen 3CB371,MediumSlateBlue 7B68EE,MediumSpringGreen 00FA9A,MediumTurquoise 48D1CC,MediumVioletRed C71585,MidnightBlue 191970,MintCream F5FFFA,MistyRose FFE4E1,Moccasin FFE4B5,NavajoWhite FFDEAD,Navy 000080,OldLace FDF5E6,Olive 808000,OliveDrab 6B8E23,Orange FFA500,OrangeRed FF4500,Orchid DA70D6,PaleGoldenRod EEE8AA,PaleGreen 98FB98,PaleTurquoise AFEEEE,PaleVioletRed DB7093,PapayaWhip FFEFD5,PeachPuff FFDAB9,Peru CD853F,Pink FFC0CB,Plum DDA0DD,PowderBlue B0E0E6,Purple 800080,Red FF0000,RosyBrown BC8F8F,RoyalBlue 4169E1,SaddleBrown 8B4513,Salmon FA8072,SandyBrown F4A460,SeaGreen 2E8B57,SeaShell FFF5EE,Sienna A0522D,Silver C0C0C0,SkyBlue 87CEEB,SlateBlue 6A5ACD,SlateGray 708090,Snow FFFAFA,SpringGreen 00FF7F,SteelBlue 4682B4,Tan D2B48C,Teal 008080,Thistle D8BFD8,Tomato FF6347,Turquoise 40E0D0,Violet EE82EE,Wheat F5DEB3,White FFFFFF,WhiteSmoke F5F5F5,Yellow FFFF00,YellowGreen 9ACD32").split(",").map(function (x) { var p = x.split(" "); return { name: p[0], hex: "#" + p[1] }; });

  /* ---------------- color math */
  function hex2rgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function rgb2hex(c) { return "#" + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  function rgb2hsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s, l];
  }
  function hsl(h, s, l) {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return rgb2hex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
  }
  function lum(hx) { var c = hex2rgb(hx).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { var x = hex2rgb(a), y = hex2rgb(b); return rgb2hex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  /* nudge a color lighter or darker until it reads against every background in the list */
  function ensure(fg, bgs, min, preferLight) {
    bgs = [].concat(bgs); var h = rgb2hsl(hex2rgb(fg)), l = h[2], i, ok;
    for (i = 0; i < 60; i++) {
      var c = hsl(h[0], h[1], l); ok = bgs.every(function (b) { return contrast(c, b) >= min; }); if (ok) return c;
      l += preferLight ? 0.018 : -0.018; if (l > 1 || l < 0) break;
    }
    var w = bgs.every(function (b) { return contrast("#ffffff", b) >= min; }); return w ? "#ffffff" : "#000000";
  }
  function bestOn(bg) { return contrast("#ffffff", bg) >= contrast("#000000", bg) ? "#ffffff" : "#000000"; }

  /* ---------------- build the whole palette from one color */
  function build(hex, style) {
    var hs = rgb2hsl(hex2rgb(hex)), H = hs[0], S = hs[1], L = hs[2], gray = S < 0.12, bg, v = {};
    if (style === "light") bg = hsl(H, gray ? S : Math.min(S, 0.6) * 0.75, 0.95);
    else if (style === "rich") { bg = hex; var bh = rgb2hsl(hex2rgb(bg)), up = bh[2] >= 0.5, g = 0; while (Math.max(contrast("#ffffff", bg), contrast("#000000", bg)) < 11 && g++ < 60) { bh[2] += up ? 0.015 : -0.015; bg = hsl(bh[0], bh[1], bh[2]); } }
    else bg = hsl(H, gray ? S : Math.min(S, 0.55) * 0.7, 0.085);
    var dark = contrast("#ffffff", bg) >= contrast("#000000", bg), bl = rgb2hsl(hex2rgb(bg))[2], bs = rgb2hsl(hex2rgb(bg))[1];
    var sh = function (d, k) { return hsl(H, Math.min(1, bs * (k || 1)), bl + d); };
    var rr = style === "rich" ? 0.6 : 1, panel = dark ? sh(0.04 * rr) : sh(-0.04 * rr), card = dark ? sh(0.08 * rr) : sh(-0.02), rule = dark ? sh(0.17) : sh(-0.16), deep = dark ? sh(-0.05) : sh(0.05);
    if (style === "rich" && !dark) { card = sh(0.05); deep = sh(0.07); }
    var ink = ensure(dark ? hsl(H, gray ? 0.05 : 0.25, 0.94) : hsl(H, gray ? 0.05 : 0.35, 0.1), [bg, card, deep, panel], 7, dark);
    var hi = dark ? "#ffffff" : "#000000";
    if (contrast(hi, bg) < 7) hi = bestOn(bg);
    var base = [bg, panel, card, deep];
    var soft = ensure(mix(ink, bg, 0.42), base, 4.5, dark), ink2 = ensure(mix(ink, bg, 0.15), base, 6, dark), faint = ensure(mix(ink, bg, 0.55), [bg, deep], 3.2, dark);
    /* accent: the picked hue, or its opposite on a full-color theme (so buttons stand out); grays get a classic cyan */
    var aH = gray ? 190 : style === "rich" ? H + 180 : H, aS = gray ? 0.8 : 0.85;
    var acc = ensure(hsl(aH, aS, dark ? 0.62 : 0.36), [bg, panel, card], 4.5, dark);
    var onacc = bestOn(acc), accl = ensure(hsl(aH, 0.85, dark ? 0.78 : 0.28), [deep, bg, card, mix(bg, acc, 0.1), mix(card, acc, dark ? 0.16 : 0.14)], 5.5, dark);
    var acct = mix(card, acc, dark ? 0.16 : 0.14), acct2 = mix(bg, acc, 0.1), accb = mix(bg, acc, 0.5);
    function tone(hue, name) {
      var c = ensure(hsl(hue, 0.68, dark ? 0.55 : 0.3), [bg, panel, card], 4.5, dark), t = mix(bg, hsl(hue, 0.7, 0.5), dark ? 0.16 : 0.14), l2 = ensure(hsl(hue, 0.8, dark ? 0.82 : 0.2), [t, bg], 6, dark);
      v["--" + name] = c; v["--" + name + "t"] = t; v["--" + name + "l"] = l2; v["--" + name + "b"] = mix(bg, c, 0.55); return c;
    }
    var ok = tone(150, "ok"); tone(2, "bad"); var warn = tone(42, "warn");
    v["--onok"] = bestOn(ok);
    function syn(hue, l1) { return ensure(hsl(hue, 0.75, dark ? l1 : 0.3), [deep], 4.5, dark); }
    var vars = {
      "--bg": bg, "--panel": panel, "--card": card, "--rule": rule, "--ink": ink, "--soft": soft, "--acc": acc, "--acc2": syn(30, 0.65), "--deep": deep, "--deep2": mix(deep, bg, 0.5),
      "--bg2": mix(bg, deep, 0.5), "--panel2": mix(panel, bg, 0.5), "--panel3": mix(deep, bg, 0.6), "--canvas": deep, "--chip": card, "--line2": mix(rule, bg, 0.5),
      "--dots": mix(deep, ink, 0.1), "--pop": mix(card, bg, 0.3), "--acct": acct, "--acct2": acct2, "--accb": accb, "--accl": accl, "--onacc": onacc, "--hi": hi, "--ink2": ink2,
      "--gutx": ensure(mix(ink, deep, 0.6), [deep], 3, dark), "--faint": faint,
      "--sk": syn(280, 0.75), "--st": syn(200, 0.75), "--sf": syn(28, 0.72), "--sc": faint, "--ss": syn(140, 0.72), "--sn": syn(48, 0.72), "--sq": syn(330, 0.75)
    };
    /* Python editor: every highlight color keeps its own hue (the legend teaches them), made readable on this theme */
    var PYS = { "--py-com": "#64748B", "--py-str": "#86EFAC", "--py-int": "#FB923C", "--py-float": "#FDE047", "--py-bool": "#F472B6", "--py-none": "#94A3B8", "--py-kw": "#A78BFA", "--py-def": "#38BDF8", "--py-logic": "#22D3EE", "--py-builtin": "#60A5FA", "--py-func": "#BEF264", "--py-op": "#FB7185", "--py-list": "#2DD4BF", "--py-dict": "#E879F9" };
    Object.keys(PYS).forEach(function (k) { var h = rgb2hsl(hex2rgb(PYS[k])); vars[k] = k === "--py-com" || k === "--py-none" ? faint : ensure(hsl(h[0], Math.max(0.6, h[1]), dark ? 0.72 : 0.3), [deep, bg], 4.5, dark); });
    Object.keys(v).forEach(function (k) { vars[k] = v[k]; });
    vars["--warn"] = warn; vars._dark = dark;
    return vars;
  }

  /* ================= PARTS: every part of the editor can have its own color theme =================
     A part is a place on the page (a selector). Picking a theme for it sets the editor's color variables on that place only, so everything inside it
     (and nothing outside it) changes. The company-portal look on assignments has some colors written straight into its styles, so each part also
     switches on a few extra rules (SETS) that point those colors at the part's theme. */
  var PARTS = [
    { id: "base", label: "Whole editor", sub: "everything at once; the parts below can still be different", sel: "html", sets: ["top", "banner", "leftvars", "lefttext", "email", "cards", "tasks", "blocks", "quiz", "code", "tip", "term", "buttons", "run"] },
    { id: "top", label: "Top bar", sub: "the strip across the top", sel: ".top", sets: ["top"], extra: "--wpc:var(--t-acc)!important;--wph:var(--t-panel)!important;--wpi:var(--t-ink2)!important;" },
    { id: "banner", label: "Title and score bar", sub: "the line under the top bar", sel: "#topBanner", sets: ["banner"] },
    { id: "left", label: "Whole left panel", sub: "the walkthrough or assignment column", sel: "#paneAss", sets: ["leftvars", "lefttext", "email", "cards", "tasks", "blocks", "quiz"], extra: "--wpc:var(--t-acc)!important;" },
    { id: "email", label: "Email from your boss", sub: "the company card at the top of an assignment", sel: ".wp", sets: ["email"], extra: "--wpc:var(--t-acc)!important;--wph:var(--t-panel)!important;--wpi:var(--t-ink2)!important;" },
    { id: "cards", label: "Step cards", sub: "each numbered step", sel: ".stepcard", sets: ["cards", "tasks", "blocks"], extra: "--wpc:var(--t-acc)!important;" },
    { id: "tasks", label: "Task checkboxes", sub: "the checklist items", sel: "#assBody .cb label", sets: ["tasks"] },
    { id: "blocks", label: "Code samples, tables and expected output", sub: "the dark boxes and tables in the instructions", sel: "#assBody pre,#assBody .asee,table.atbl", sets: ["blocks"] },
    { id: "quiz", label: "Multiple choice", sub: "the question boxes", sel: "#assBody .mcq", sets: ["quiz"] },
    { id: "code", label: "Code window", sub: "where you type", sel: "#paneCode", sets: ["code"], keep: "color" },
    { id: "syntax", label: "Code text colors", sub: "the highlight colors and line numbers", sel: "#paneCode", only: "syntax" },
    { id: "tip", label: "Hint bar", sub: "the tips under your code", sel: ".tip", sets: ["tip"] },
    { id: "term", label: "Terminal (output)", sub: "where your program prints", sel: "#paneOut", sets: ["term"] },
    { id: "buttons", label: "Buttons and menus", sub: "every button and dropdown", sel: ".btn,select,input[type=number]", sets: ["buttons"], noInk: true },
    { id: "run", label: "Run and Submit buttons", sub: "the two big buttons", sel: ".btn.run,.btn.go", sets: ["run"], noInk: true },
    { id: "popups", label: "Pop-up windows", sub: "Cheat sheet, Lessons, history and hints", sel: ".modal .box,.csbox,.qfbox", sets: [], bg: true }
  ];
  /* extra rules for the portal skin. Each entry is [selector, declarations]; "html body.wpmode " is put in front of every selector so they beat the skin's own rules. */
  var SETS = {
    top: [[".top", "--wpc:var(--t-acc)!important;--wph:var(--t-panel)!important;--wpi:var(--t-ink2)!important"], [".top .pbrand,.top .pbrand *", "color:var(--t-hi)!important"], [".top .btn.run", "color:var(--t-onacc);box-shadow:none"]],
    banner: [["#assScore b", "color:var(--t-acc)"], ["#topBanner,#nameBar", "background:var(--t-panel);border-color:var(--t-rule)"], ["#nameBar h2", "color:var(--t-hi)"], ["#assScore", "color:var(--t-soft)"]],
    leftvars: [["#paneAss", "--ink:var(--t-ink);--hi:var(--t-hi);--soft:var(--t-soft);--rule:var(--t-rule);--panel:var(--t-panel);--card:var(--t-card);--deep:var(--t-deep);--deep2:var(--t-deep2);--chip:var(--t-chip);--pop:var(--t-pop);--acc2:var(--t-acc2);--okl:var(--t-okl);--okt:var(--t-okt);--ok:var(--t-ok);--warnl:var(--t-warnl);--warnt:var(--t-warnt);--warn:var(--t-warn);--badl:var(--t-badl);--badt:var(--t-badt);--bad:var(--t-bad);--gutx:var(--t-gutx);color:var(--t-ink)"]],
    lefttext: [["#assBody", "color:var(--t-ink)"], ["#assBody strong,#assBody b,#assBody h3", "color:var(--t-hi)"], ["#assBody code", "background:var(--t-chip);color:var(--t-hi);border-color:var(--t-rule)"], [".msg-lock", "background:var(--t-deep);color:var(--t-soft)"]],
    email: [[".wp", "--wpc:var(--t-acc)!important;--wph:var(--t-panel)!important;--wpi:var(--t-ink2)!important"], ["#mWork .wpmodhead", "--wpc:var(--t-acc)!important;--wph:var(--t-panel)!important;--wpi:var(--t-ink2)!important;background:var(--t-panel)!important;color:var(--t-ink2)!important"], [".wp", "background:var(--t-card);border-color:var(--t-rule);color:var(--t-ink);box-shadow:none"], [".wpsubj", "color:var(--t-hi)"], [".wpf", "background:var(--t-card);border-color:var(--t-rule);color:var(--t-acc2)"], [".wpmark,.wpmark *", "color:var(--t-hi)!important"], [".wpsend,.wpav", "color:var(--t-onacc);text-shadow:none"]],
    cards: [[".stepcard,.wpstretch", "--wpc:var(--t-acc)!important"], [".stepcard,.loadcard", "background:var(--t-card);border-color:var(--t-rule);color:var(--t-ink);box-shadow:none"], [".schead", "background:linear-gradient(90deg,color-mix(in srgb,var(--t-acc) 14%,var(--t-card)),var(--t-card) 75%);border-bottom-color:var(--t-rule)"], [".schead h3,.loadcard b,.bossnote,.goal", "color:var(--t-hi)"], [".snum", "color:var(--t-onacc)"], [".stepcard.isdone", "border-color:var(--t-ok)"], [".stepcard.stretch", "border-color:color-mix(in srgb,var(--t-acc) 55%,var(--t-card))"], [".stepcard.plain .snum", "background:color-mix(in srgb,var(--t-acc) 18%,var(--t-card));color:var(--t-acc)"], [".spill", "background:var(--t-deep);color:var(--t-soft)"], [".spill.part", "background:var(--t-warnt);color:var(--t-warnl)"], [".spill.done", "background:var(--t-okt);color:var(--t-okl)"], [".sopt,.helpstep", "background:var(--t-card);border-color:var(--t-rule);color:var(--t-acc2)"], [".bossnote", "background:color-mix(in srgb,var(--t-acc) 10%,var(--t-card));border-color:color-mix(in srgb,var(--t-acc) 30%,var(--t-card))"], [".goal", "background:color-mix(in srgb,var(--t-acc) 12%,var(--t-card));border-color:color-mix(in srgb,var(--t-acc) 32%,var(--t-card))"], [".howto", "background:var(--t-acct);border-color:var(--t-accb);color:var(--t-accl)"], [".howto>span", "color:var(--t-acc)"], [".wpstretch", "background:color-mix(in srgb,var(--t-acc) 8%,var(--t-card));color:var(--t-ink);border-color:var(--t-acc)"], [".ldspin", "border-color:var(--t-rule);border-top-color:var(--t-acc)"]],
    tasks: [[".cb label", "background:var(--t-deep);border-color:var(--t-rule);color:var(--t-ink)"], [".cb label:hover", "border-color:var(--t-acc);background:color-mix(in srgb,var(--t-acc) 8%,var(--t-deep))"], [".cb label.done", "background:var(--t-okt);border-color:var(--t-ok)"]],
    blocks: [["#assBody pre", "background:var(--t-deep);color:var(--t-ink);border:1px solid var(--t-rule)"], ["#assBody .asee", "background:var(--t-deep);border:1px solid var(--t-rule)"], [".asee .aseeh", "background:var(--t-panel)"], [".asee .aseeh span", "color:var(--t-soft)"], ["#assBody .asee pre,.asee pre", "background:transparent;border:0;color:var(--t-okl)"], [".asee pre u", "color:var(--t-accl)"], ["table.atbl", "border-color:var(--t-rule)"], ["table.atbl th", "background:color-mix(in srgb,var(--t-acc) 14%,var(--t-card));border-bottom-color:var(--t-rule);color:var(--t-hi)"], ["table.atbl td", "background:var(--t-card);border-bottom-color:var(--t-rule);color:var(--t-ink)"], ["table.atbl tr:nth-child(even) td", "background:var(--t-deep)"]],
    quiz: [["#assBody .mcq,#assBody .playbox", "background:var(--t-card);border-color:var(--t-rule);color:var(--t-ink)"]],
    code: [["#paneCode .ftab", "border-bottom-color:var(--t-acc)"], ["#paneCode", "background:var(--t-panel);border-color:var(--t-rule);box-shadow:none"], ["#paneCode h2", "background:var(--t-card);color:var(--t-ink2);border-bottom-color:var(--t-rule)"], ["#paneCode .ftab", "background:var(--t-panel);color:var(--t-hi)"], ["#paneCode .whost", "color:var(--t-soft)"]],
    tip: [[".tip", "background:var(--t-card);color:var(--t-soft);border-top-color:var(--t-rule)"]],
    term: [["#paneOut .ftab", "border-bottom-color:var(--t-acc)"], ["#paneOut", "background:var(--t-panel);border-color:var(--t-rule);box-shadow:none"], ["#paneOut h2", "background:var(--t-card);color:var(--t-ink2);border-bottom-color:var(--t-rule)"], ["#paneOut .ftab", "background:var(--t-panel);color:var(--t-hi)"], ["#paneOut .whost", "color:var(--t-soft)"], ["#out", "background:var(--t-deep);color:var(--t-ink)"]],
    buttons: [[".top .btn,.top select", "background:var(--t-card);color:var(--t-ink);border:1px solid var(--t-rule)"], [".top .btn:hover,.top select:hover", "background:var(--t-pop);border-color:var(--t-acc)"], [".top .btn.on", "background:var(--t-acct);border-color:var(--t-acc);color:var(--t-hi)"]],
    run: [[".btn.run,.top .btn.run", "background:var(--t-acc)!important;border-color:var(--t-acc)!important;color:var(--t-onacc)!important"], [".btn.go,.top .btn.go", "background:var(--t-ok)!important;border-color:var(--t-ok)!important;color:var(--t-onok)!important"]]
  };

  /* ---------------- code color sets (like CodeHS): a background plus a color for every kind of code word */
  /* [id, name, bg, text, lineNumbers, comment, string, number, keyword, def, builtin, operator, boolean, none, logic, call, list, dict] */
  var CODESETS = [
    ["monokai", "Monokai", "#272822", "#F8F8F2", "#75715E", "#75715E", "#E6DB74", "#AE81FF", "#F92672", "#A6E22E", "#66D9EF", "#F92672", "#AE81FF", "#AE81FF", "#F92672", "#A6E22E", "#66D9EF", "#FD971F"],
    ["dracula", "Dracula", "#282A36", "#F8F8F2", "#6272A4", "#6272A4", "#F1FA8C", "#BD93F9", "#FF79C6", "#50FA7B", "#8BE9FD", "#FF79C6", "#BD93F9", "#BD93F9", "#FF79C6", "#50FA7B", "#8BE9FD", "#FFB86C"],
    ["onedark", "One Dark", "#282C34", "#ABB2BF", "#4B5263", "#5C6370", "#98C379", "#D19A66", "#C678DD", "#61AFEF", "#E5C07B", "#56B6C2", "#D19A66", "#D19A66", "#C678DD", "#61AFEF", "#E06C75", "#56B6C2"],
    ["nord", "Nord", "#2E3440", "#D8DEE9", "#4C566A", "#616E88", "#A3BE8C", "#B48EAD", "#81A1C1", "#88C0D0", "#8FBCBB", "#81A1C1", "#B48EAD", "#B48EAD", "#81A1C1", "#88C0D0", "#EBCB8B", "#D08770"],
    ["tomorrow", "Tomorrow Night", "#1D1F21", "#C5C8C6", "#707880", "#969896", "#B5BD68", "#DE935F", "#B294BB", "#81A2BE", "#F0C674", "#8ABEB7", "#DE935F", "#DE935F", "#B294BB", "#81A2BE", "#CC6666", "#8ABEB7"],
    ["cobalt", "Cobalt", "#002240", "#FFFFFF", "#5B84A8", "#4DA6FF", "#3AD900", "#FF628C", "#FF9D00", "#FFEE80", "#80FFBB", "#FF9D00", "#FF628C", "#FF628C", "#FF9D00", "#FFEE80", "#80FFBB", "#9EFFFF"],
    ["solardark", "Solarized Dark", "#002B36", "#93A1A1", "#586E75", "#586E75", "#2AA198", "#D33682", "#859900", "#268BD2", "#B58900", "#859900", "#CB4B16", "#6C71C4", "#859900", "#268BD2", "#2AA198", "#6C71C4"],
    ["sunset", "Sunset", "#2B1B2E", "#FFE8D6", "#7D5A6E", "#A07A8F", "#FFD166", "#FF9F68", "#FF6B8B", "#F7A072", "#72DDF7", "#FF6B8B", "#FF9F68", "#A07A8F", "#FF6B8B", "#FFD166", "#8EE3C9", "#C9A0FF"],
    ["candy", "Candy", "#1E1B3A", "#F4F1FF", "#6B66A3", "#8F8BC2", "#7CFFB2", "#FFD166", "#FF70D1", "#6CE5FF", "#B69CFF", "#FF70D1", "#FFD166", "#8F8BC2", "#FF70D1", "#7CFFB2", "#6CE5FF", "#FFB86B"],
    ["ocean", "Ocean", "#0B2530", "#D6EEF2", "#3F6B7A", "#5C8794", "#9BE5B8", "#FFC27A", "#7CC4FF", "#5EEAD4", "#A5B4FC", "#7CC4FF", "#FFC27A", "#5C8794", "#7CC4FF", "#5EEAD4", "#F0ABFC", "#FDBA74"],
    ["retro", "Retro Terminal", "#0A0F0A", "#33FF33", "#1F7F1F", "#1F9E1F", "#A6FF00", "#66FFB3", "#00FF99", "#B3FF66", "#4DFFA6", "#33FF33", "#CCFF66", "#1F9E1F", "#00FF99", "#B3FF66", "#66FFB3", "#99FF33"],
    ["contrast", "High Contrast (dark)", "#000000", "#FFFFFF", "#BBBBBB", "#A8A8A8", "#FFFF00", "#00FFFF", "#FF66FF", "#66FF66", "#66CCFF", "#FFFFFF", "#FFA500", "#FFA500", "#FF66FF", "#66FF66", "#00FFCC", "#FFB86C"],
    ["colorblind", "Color-blind friendly", "#0F172A", "#E5E7EB", "#64748B", "#94A3B8", "#E69F00", "#56B4E9", "#CC79A7", "#F0E442", "#009E73", "#D55E00", "#56B4E9", "#94A3B8", "#CC79A7", "#F0E442", "#009E73", "#E69F00"],
    ["github", "GitHub Light", "#FFFFFF", "#24292F", "#8C959F", "#6E7781", "#0A3069", "#0550AE", "#CF222E", "#8250DF", "#0550AE", "#CF222E", "#0550AE", "#0550AE", "#CF222E", "#8250DF", "#116329", "#953800"],
    ["sollight", "Solarized Light", "#FDF6E3", "#586E75", "#93A1A1", "#93A1A1", "#2AA198", "#D33682", "#859900", "#268BD2", "#B58900", "#859900", "#CB4B16", "#6C71C4", "#859900", "#268BD2", "#2AA198", "#6C71C4"],
    ["pastel", "Pastel", "#FFF8F0", "#5B4B49", "#B8A9A3", "#9C8F8A", "#2E8B6F", "#C2547A", "#7A5CC4", "#2F7DBA", "#B26A00", "#C2547A", "#C2547A", "#8A7F7B", "#7A5CC4", "#2F7DBA", "#1F8A8A", "#B26A00"],
    ["contrastl", "High Contrast (light)", "#FFFFFF", "#000000", "#333333", "#4A4A4A", "#7A0000", "#004C99", "#6A00B8", "#005F00", "#004C99", "#000000", "#8A4500", "#8A4500", "#6A00B8", "#005F00", "#006666", "#8A4500"]
  ];
  var CSKEYS = ["--py-com", "--py-str", "--py-int", "--py-bool", "--py-kw", "--py-def", "--py-builtin", "--py-op", "--py-none", "--py-logic", "--py-func", "--py-list", "--py-dict"];
  function codeSet(id) { for (var i = 0; i < CODESETS.length; i++) if (CODESETS[i][0] === id) return CODESETS[i]; return null; }
  function codeCss(id) {
    var s = codeSet(id); if (!s) return "";
    var v = { "--py-com": s[5], "--py-str": s[6], "--py-int": s[7], "--py-float": s[7], "--py-kw": s[8], "--py-def": s[9], "--py-builtin": s[10], "--py-op": s[11], "--py-bool": s[12], "--py-none": s[13], "--py-logic": s[14], "--py-func": s[15], "--py-list": s[16], "--py-dict": s[17] }, d = "background:" + s[2] + ";--deep2:" + s[2] + ";--ink2:" + s[3] + ";--gutx:" + s[4] + ";", k;
    for (k in v) d += k + ":" + v[k] + ";";
    return ".edwrap,html body.wpmode .edwrap{" + d + "}\n.edwrap #code,html body.wpmode .edwrap #code{caret-color:" + s[3] + "}\n";
  }
  var DEF_P = { base: null }, KEY = "py:themes2", OLDKEY = "py:theme", state = { p: {} };
  function find(name) { for (var i = 0; i < COLORS.length; i++) if (COLORS[i].name === name) return COLORS[i]; return null; }
  function declOf(part, p) {
    var d = "", k;
    for (k in p) {
      if (k.charAt(0) !== "-") continue;
      if (part.only === "syntax" && !(k.indexOf("--py-") === 0 || k === "--gutx" || k === "--sk" || k === "--st" || k === "--sf" || k === "--sc" || k === "--ss" || k === "--sn" || k === "--sq")) continue;
      d += k + ":" + p[k] + ";"; if (!part.only) d += "--t-" + k.slice(2) + ":" + p[k] + ";";
    }
    if (!part.only) { d += "color-scheme:" + (p._dark ? "dark" : "light") + ";"; if (!part.noInk && part.id !== "base") d += "color:var(--ink);"; if (part.bg) d += "background:var(--panel);"; if (part.extra) d += part.extra; }
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { } }
  function clearBase() {
    var de = document.documentElement, st = de.style, rm = [], i; for (i = 0; i < st.length; i++) if (st[i].indexOf("--") === 0) rm.push(st[i]);
    rm.forEach(function (k) { st.removeProperty(k); }); st.colorScheme = ""; de.removeAttribute("data-theme");
  }
  /* put the saved choices on the page */
  function paint() {
    var de = document.documentElement, css = "", on = {}, i, id;
    clearBase();
    if (state.p.base) {
      var c0 = find(state.p.base[0]);
      if (c0) { var pb = build(c0.hex, state.p.base[1]); Object.keys(pb).forEach(function (k) { if (k.charAt(0) === "-") { de.style.setProperty(k, pb[k]); de.style.setProperty("--t-" + k.slice(2), pb[k]); } }); de.style.colorScheme = pb._dark ? "dark" : "light"; de.setAttribute("data-theme", state.p.base[0] + "-" + state.p.base[1]); }
      else delete state.p.base;
    }
    PARTS.forEach(function (part) {
      var ch = state.p[part.id]; if (!ch || part.id === "base") { if (part.id === "base" && state.p.base) part.sets.forEach(function (s) { on[s] = 1; }); return; }
      var c = find(ch[0]); if (!c) return; var pal = build(c.hex, ch[1]), sels = part.sel.split(",");
      css += sels.map(function (s) { return s + "," + "html body.wpmode " + s; }).join(",") + "{" + declOf(part, pal) + "}\n";
      (part.sets || []).forEach(function (s) { on[s] = 1; });
    });
    if (state.cs) css += codeCss(state.cs);
    Object.keys(on).forEach(function (s) { (SETS[s] || []).forEach(function (r) { css += r[0].split(",").map(function (x) { return "html body.wpmode " + x.trim(); }).join(",") + "{" + r[1] + "}\n"; }); });
    var el = document.getElementById("thParts"); if (!el) { el = document.createElement("style"); el.id = "thParts"; document.head.appendChild(el); }
    el.textContent = css;
    var any = Object.keys(state.p).length > 0 || !!state.cs; if (any) de.setAttribute("data-th", Object.keys(state.p).join(" ")); else de.removeAttribute("data-th");
  }
  function setPart(id, name, style) { if (!name || name === "default") delete state.p[id]; else state.p[id] = [name, style || "dark"]; save(); paint(); }
  function resetAll() { state = { p: {} }; save(); paint(); }
  function setCode(id) { if (!id || id === "default" || !codeSet(id)) delete state.cs; else state.cs = id; save(); paint(); }
  /* the old single-theme call still works (it is the whole-editor choice) */
  function apply(name, style) { setPart("base", name, style); }
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var o = JSON.parse(raw); if (o && o.p) state = o; }   /* state.cs = the chosen code color set */
    else { var old = localStorage.getItem(OLDKEY); if (old) { var sp = old.split("|"); state.p.base = [sp[0], sp[1] || "dark"]; } }
  } catch (e) { }
  paint();

  /* ---------------- the picker: a floating panel, so the editor changes while you pick */
  function ui() {
    var btn = document.getElementById("themeBtn"); if (!btn) return;
    var css = document.createElement("style");
    css.textContent = "#thPanel{position:fixed;right:14px;bottom:14px;z-index:900;width:min(390px,calc(100vw - 28px));max-height:min(82vh,720px);display:none;flex-direction:column;background:var(--panel);color:var(--ink);border:2px solid var(--acc);border-radius:12px;box-shadow:0 14px 44px rgba(0,0,0,.5);font:13px Manrope,system-ui,sans-serif}#thPanel.show{display:flex}#thPanel.left{right:auto;left:14px}" +
      "#thPanel .thh{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--rule)}#thPanel .thh b{font-size:14px;flex:1}#thPanel .thh button{background:var(--card);color:var(--ink);border:1px solid var(--rule);border-radius:7px;padding:4px 9px;font:700 12px Manrope,sans-serif;cursor:pointer}#thPanel .thh button:hover{border-color:var(--acc)}" +
      "#thPanel .thb{overflow:auto;padding:10px 12px}#thPanel .thsub{margin:0 0 8px;color:var(--soft);font-size:12px;line-height:1.4}#thPanel h4{margin:10px 0 5px;font:800 11px 'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}" +
      "#thParts2{display:flex;flex-wrap:wrap;gap:5px}#thParts2 button{display:inline-flex;align-items:center;gap:6px;background:var(--card);color:var(--ink);border:1px solid var(--rule);border-radius:99px;padding:4px 10px;font:700 11.5px Manrope,sans-serif;cursor:pointer}#thParts2 button i{width:11px;height:11px;border-radius:50%;border:1px solid rgba(128,128,128,.6);display:inline-block}#thParts2 button.on{background:var(--acc);color:var(--onacc);border-color:var(--acc)}#thParts2 button:hover{border-color:var(--acc)}" +
      "#thPanel .thstyle{display:inline-flex;border:1px solid var(--rule);border-radius:8px;overflow:hidden}#thPanel .thstyle button{background:var(--card);color:var(--ink);border:0;border-right:1px solid var(--rule);padding:5px 12px;font:700 12px Manrope,sans-serif;cursor:pointer}#thPanel .thstyle button:last-child{border-right:0}#thPanel .thstyle button.on{background:var(--acc);color:var(--onacc)}" +
      "#thPanel .throw{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}#thSearch{flex:1;min-width:110px;background:var(--deep);color:var(--ink);border:1px solid var(--rule);border-radius:8px;padding:6px 9px;font:12px Manrope,sans-serif}" +
      "#thGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:5px;min-height:150px;max-height:38vh;overflow:auto;padding:2px}#thGrid button{border:2px solid transparent;border-radius:8px;padding:0;cursor:pointer;text-align:left;overflow:hidden;font:700 10.5px Manrope,sans-serif}#thGrid button:hover{border-color:var(--acc)}#thGrid button.on{border-color:var(--hi)}#thGrid button span{display:block;padding:6px 7px 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#thGrid button i{display:block;height:6px;margin:2px 7px 7px;border-radius:3px}" +
      "#thTabs{display:flex;gap:6px;padding:8px 12px 0}#thTabs button{flex:1;background:var(--card);color:var(--ink);border:1px solid var(--rule);border-radius:8px 8px 0 0;padding:7px 8px;font:800 12px Manrope,sans-serif;cursor:pointer}#thTabs button.on{background:var(--acc);color:var(--onacc);border-color:var(--acc)}#thCodeGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:7px}#thCodeGrid button{border:2px solid transparent;border-radius:9px;padding:0;cursor:pointer;text-align:left;overflow:hidden}#thCodeGrid button:hover{border-color:var(--acc)}#thCodeGrid button.on{border-color:var(--hi)}#thCodeGrid .nm{display:block;padding:6px 9px 0;font:800 11px Manrope,sans-serif}#thCodeGrid pre{margin:0;padding:3px 9px 8px;font:11px/1.45 'JetBrains Mono',monospace;white-space:pre;overflow:hidden}#thPanel .thft{display:flex;gap:6px;flex-wrap:wrap;padding:9px 12px;border-top:1px solid var(--rule)}#thPanel .thft button{background:var(--card);color:var(--ink);border:1px solid var(--rule);border-radius:7px;padding:6px 11px;font:700 12px Manrope,sans-serif;cursor:pointer}#thPanel .thft button:hover{border-color:var(--acc)}";
    document.head.appendChild(css);
    var m = document.createElement("div"); m.id = "thPanel"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Color themes");
    m.innerHTML = '<div class="thh"><b>&#127912; Color themes</b><button id="thSide" title="Move this panel to the other side">&#8646;</button><button id="thClose">Done</button></div>' +
      '<div id="thTabs"><button data-t="parts" class="on">Parts of the editor</button><button data-t="code">Code color sets</button></div><div class="thb" id="thTabCode" style="display:none"><p class="thsub">Pick a set of colors for your code, the way many coding sites do. Each set gives the code window a background and a color for every kind of code word: <b>keywords</b>, <b>strings</b>, <b>numbers</b>, <b>comments</b>, and more. These sets win over "Code text colors" in the Parts tab.</p><div id="thCodeGrid"></div><div class="throw"><button id="thCodeNone" style="background:var(--card);color:var(--ink);border:1px solid var(--rule);border-radius:7px;padding:6px 11px;font:700 12px Manrope,sans-serif;cursor:pointer">Use the default code colors</button></div></div>' +
      '<div class="thb" id="thTabParts"><p class="thsub">Pick a <b>part</b> of the editor, then a color and a style. You can theme the <b>whole editor</b> and still give a part its own look. Your choices are remembered on this computer.</p>' +
      '<h4>1. Part of the editor</h4><div id="thParts2"></div><p class="thsub" id="thWhat" style="margin-top:6px"></p>' +
      '<h4>2. Style</h4><div class="throw"><div class="thstyle" id="thStyle"><button data-s="dark">Dark</button><button data-s="light">Light</button><button data-s="rich">Full color</button></div><input id="thSearch" type="search" placeholder="Search colors" aria-label="Search colors"></div>' +
      '<h4>3. Color</h4><div id="thGrid"></div></div>' +
      '<div class="thft"><button id="thNone">Use the default for this part</button><button id="thAll">Reset everything</button></div>';
    document.body.appendChild(m);
    var cur = "base", style = "dark", grid = document.getElementById("thGrid"), chips = document.getElementById("thParts2");
    function partOf(id) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].id === id) return PARTS[i]; }
    function drawChips() {
      chips.innerHTML = PARTS.map(function (p) { var ch = state.p[p.id], c = ch && find(ch[0]), sw = c ? build(c.hex, ch[1])["--bg"] : "transparent"; return '<button data-id="' + p.id + '" class="' + (p.id === cur ? "on" : "") + '" title="' + p.sub.replace(/"/g, "&quot;") + '"><i style="background:' + sw + '"></i>' + p.label + "</button>"; }).join("");
    }
    function draw() {
      var q = (document.getElementById("thSearch").value || "").toLowerCase().replace(/\s/g, ""), ch = state.p[cur], on = ch && ch[0];
      drawChips(); document.getElementById("thWhat").textContent = partOf(cur).label + ": " + partOf(cur).sub + (ch ? ". Now: " + ch[0] + ", " + ch[1] + "." : ". Now: default.");
      grid.innerHTML = COLORS.filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) > -1; }).map(function (c) {
        var p = build(c.hex, style), sel = ch && ch[0] === c.name && ch[1] === style;
        return '<button class="' + (sel ? "on" : "") + '" data-n="' + c.name + '" style="background:' + p["--bg"] + ";color:" + p["--ink"] + '" title="' + c.name + '"><span>' + c.name + '</span><i style="background:' + p["--acc"] + '"></i></button>';
      }).join("") || '<p class="thsub">No color has that name.</p>';
      Array.prototype.forEach.call(document.querySelectorAll("#thStyle button"), function (b) { b.className = b.getAttribute("data-s") === style ? "on" : ""; });
    }
    var cg = document.getElementById("thCodeGrid"), tabs = document.getElementById("thTabs");
    function drawCode() {
      cg.innerHTML = CODESETS.map(function (s) {
        var c = function (i, x) { return '<span style="color:' + s[i] + '">' + x + "</span>"; };
        return '<button data-id="' + s[0] + '" class="' + (state.cs === s[0] ? "on" : "") + '" style="background:' + s[2] + ";color:" + s[3] + '"><span class="nm">' + s[1] + "</span><pre>" + c(5, "# say hi") + "\n" + c(8, "def") + " " + c(9, "greet") + "(name):\n  " + c(10, "print") + "(" + c(6, '"Hi"') + ", name, " + c(7, "5") + ")\n  " + c(8, "if") + " " + c(12, "True") + " " + c(14, "and") + " x " + c(11, "==") + " " + c(7, "3") + ":</pre></button>";
      }).join("");
    }
    tabs.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; var which = b.getAttribute("data-t"); Array.prototype.forEach.call(tabs.querySelectorAll("button"), function (x) { x.className = x === b ? "on" : ""; }); document.getElementById("thTabParts").style.display = which === "parts" ? "" : "none"; document.getElementById("thTabCode").style.display = which === "code" ? "" : "none"; document.getElementById("thNone").style.display = which === "code" ? "none" : ""; if (which === "code") drawCode(); };
    cg.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; setCode(b.getAttribute("data-id")); drawCode(); };
    document.getElementById("thCodeNone").onclick = function () { setCode("default"); drawCode(); };
    function open() { m.className = (m.className.indexOf("left") > -1 ? "left " : "") + "show"; var ch = state.p[cur]; if (ch) style = ch[1]; draw(); }
    btn.onclick = function () { if (m.className.indexOf("show") > -1) m.className = m.className.replace("show", "").trim(); else open(); };
    document.getElementById("thClose").onclick = function () { m.className = m.className.replace("show", "").trim(); };
    document.getElementById("thSide").onclick = function () { m.className = m.className.indexOf("left") > -1 ? "show" : "left show"; };
    chips.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; cur = b.getAttribute("data-id"); var ch = state.p[cur]; if (ch) style = ch[1]; draw(); };
    document.getElementById("thStyle").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; style = b.getAttribute("data-s"); var ch = state.p[cur]; if (ch) setPart(cur, ch[0], style); draw(); };
    document.getElementById("thSearch").oninput = draw;
    grid.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; setPart(cur, b.getAttribute("data-n"), style); draw(); };
    document.getElementById("thNone").onclick = function () { setPart(cur, "default"); draw(); };
    document.getElementById("thAll").onclick = function () { resetAll(); draw(); drawCode(); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && m.className.indexOf("show") > -1) m.className = m.className.replace("show", "").trim(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ui); else ui();
  root.PyThemes = { COLORS: COLORS, build: build, apply: apply, setPart: setPart, setCode: setCode, codeSets: CODESETS, resetAll: resetAll, parts: PARTS, contrast: contrast };
})(typeof window !== "undefined" ? window : this);
