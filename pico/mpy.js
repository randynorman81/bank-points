/* MicroPython for the SCHS Pico editor: turns the Python that students type (the part of MicroPython a first embedded class uses)
   into JavaScript the browser can run, and supplies the language runtime (numbers, strings, lists, dicts, errors, print, ...).
   Hardware (machine.Pin, PWM, ADC, time) is added by picosim.js through rt.mkMod / rt.mkClass.

   MPY.compile(source) -> { ok, errors:[{line,msg}], make(rt) -> { run() } }
   MPY.createRuntime(hooks) -> rt      hooks: { out(text), tick(), sleepMs(ms), now(), input(prompt) }

   Supported: numbers, strings, f-strings, % and .format, lists, tuples, dicts, sets, slices, if/elif/else, while, for (+ else), break, continue,
   def (defaults, *args), lambda, return, global, nonlocal, try/except/else/finally, raise, assert, del, comprehensions, import/from import,
   and the common builtins and methods. Not supported yet: classes, generators (yield), with, decorators. */
(function (root) {
  "use strict";
  var STOP = { stopped: true };
  var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  var NODEF = { nodef: true };

  /* ============================================================ values */
  function F(v) { this.v = v; }                        /* a float whose value happens to be a whole number (2.0) */
  function isF(x) { return x instanceof F || (typeof x === "number" && !Number.isInteger(x)); }
  function isNumeric(x) { return typeof x === "number" || typeof x === "boolean" || x instanceof F; }
  function num(x) { return x instanceof F ? x.v : x === true ? 1 : x === false ? 0 : x; }
  function mkf(x) { return Number.isInteger(x) ? new F(x) : x; }
  function PyExc(type, msg) { this.type = type; this.msg = msg === undefined ? "" : msg; this.line = 0; this.stack = []; }
  function tupOf(a) { a.__t = true; return a; }
  function hashKey(k) {
    if (typeof k === "string") return "s" + k; if (k === null) return "N"; if (typeof k === "boolean") return "n" + (k ? 1 : 0);
    if (typeof k === "number") return "n" + k; if (k instanceof F) return "n" + k.v;
    if (Array.isArray(k)) { if (!k.__t) throw new PyExc("TypeError", "unhashable type: 'list'"); return "t(" + k.map(hashKey).join(",") + ")"; }
    if (k instanceof PyDict) throw new PyExc("TypeError", "unhashable type: 'dict'");
    if (!k.__id) k.__id = ++hashKey.n; return "o" + k.__id;
  }
  hashKey.n = 0;
  function PyDict() { this.m = new Map(); }
  PyDict.prototype = { get size() { return this.m.size; }, get: function (k) { var e = this.m.get(hashKey(k)); return e ? e[1] : undefined; }, has: function (k) { return this.m.has(hashKey(k)); },
    set: function (k, v) { var h = hashKey(k), e = this.m.get(h); if (e) e[1] = v; else this.m.set(h, [k, v]); }, del: function (k) { return this.m.delete(hashKey(k)); },
    keys: function () { return Array.from(this.m.values()).map(function (e) { return e[0]; }); }, values: function () { return Array.from(this.m.values()).map(function (e) { return e[1]; }); },
    items: function () { return Array.from(this.m.values()).map(function (e) { return tupOf([e[0], e[1]]); }); } };
  function PySet() { this.m = new Map(); }
  PySet.prototype = { get size() { return this.m.size; }, add: function (k) { this.m.set(hashKey(k), k); }, has: function (k) { return this.m.has(hashKey(k)); }, del: function (k) { return this.m.delete(hashKey(k)); }, items: function () { return Array.from(this.m.values()); } };
  function PyRange(a, b, c) { this.a = a; this.b = b; this.c = c; }
  PyRange.prototype = { len: function () { var n = this.c > 0 ? Math.ceil((this.b - this.a) / this.c) : Math.ceil((this.a - this.b) / -this.c); return n > 0 ? n : 0; },
    at: function (i) { return this.a + i * this.c; },
    [Symbol.iterator]: function () { var i = this.a, b = this.b, c = this.c; return { next: function () { if (c > 0 ? i < b : i > b) { var v = i; i += c; return { value: v, done: false }; } return { value: undefined, done: true }; } }; } };

  /* ============================================================ the language: tokens */
  var KEYWORDS = { False: 1, None: 1, True: 1, and: 1, as: 1, assert: 1, async: 1, await: 1, break: 1, class: 1, continue: 1, def: 1, del: 1, elif: 1, else: 1, except: 1, finally: 1, for: 1, from: 1, global: 1, if: 1, import: 1, in: 1, is: 1, lambda: 1, nonlocal: 1, not: 1, or: 1, pass: 1, raise: 1, return: 1, try: 1, while: 1, with: 1, yield: 1 };
  function SynErr(line, msg) { this.line = line; this.msg = msg; }
  function unesc(s, line) {
    return s.replace(/\\(\r?\n|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|[0-7]{1,3}|.)/gs, function (m, c) {
      if (c === "\n" || c === "\r\n") return ""; if (c[0] === "x" && c.length === 3) return String.fromCharCode(parseInt(c.slice(1), 16)); if (c[0] === "u" && c.length === 5) return String.fromCharCode(parseInt(c.slice(1), 16));
      if (/^[0-7]+$/.test(c)) return String.fromCharCode(parseInt(c, 8));
      return { n: "\n", t: "\t", r: "\r", "\\": "\\", "'": "'", '"': '"', a: "\x07", b: "\b", f: "\f", v: "\v" }[c] !== undefined ? { n: "\n", t: "\t", r: "\r", "\\": "\\", "'": "'", '"': '"', a: "\x07", b: "\b", f: "\f", v: "\v" }[c] : "\\" + c;
    });
  }
  function tokenize(src) {
    src = src.replace(/\r\n?/g, "\n"); var toks = [], i = 0, n = src.length, ln = 1, ind = [0], depth = 0, atStart = true, brackets = [];
    function push(t, v, extra) { var o = { t: t, v: v, line: ln }; if (extra) for (var k in extra) o[k] = extra[k]; toks.push(o); return o; }
    while (i < n) {
      if (atStart && depth === 0) {
        var col = 0, j = i; while (j < n && (src[j] === " " || src[j] === "\t")) { col += src[j] === "\t" ? 4 : 1; j++; }
        if (j >= n) { i = j; break; }
        if (src[j] === "\n") { i = j + 1; ln++; continue; }
        if (src[j] === "#") { while (j < n && src[j] !== "\n") j++; i = j; continue; }
        if (src[j] === "\\" && src[j + 1] === "\n") { i = j + 2; ln++; continue; }
        if (col > ind[ind.length - 1]) { ind.push(col); push("INDENT"); }
        else if (col < ind[ind.length - 1]) { while (col < ind[ind.length - 1]) { ind.pop(); push("DEDENT"); } if (col !== ind[ind.length - 1]) throw new SynErr(ln, "The indentation here does not line up with any earlier line. Use the same number of spaces for every line inside a block."); }
        i = j; atStart = false; continue;
      }
      var c = src[i];
      if (c === "\n") { i++; if (depth === 0) { var last = toks[toks.length - 1]; if (last && last.t !== "NEWLINE") push("NEWLINE"); atStart = true; } ln++; continue; }
      if (c === " " || c === "\t") { i++; continue; }
      if (c === "#") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === "\\" && src[i + 1] === "\n") { i += 2; ln++; continue; }
      /* strings (with optional prefix) */
      var sm = /^([rRbBfFuU]{0,2})("""|'''|"|')/.exec(src.slice(i, i + 5));
      if (sm && (sm[1] === "" || /^(r|b|f|u|rb|br|fr|rf)$/i.test(sm[1]))) {
        var pre = sm[1].toLowerCase(), q = sm[2], j2 = i + sm[0].length, body = "", startLn = ln, closed = false;
        while (j2 < n) {
          if (src.startsWith(q, j2)) { closed = true; j2 += q.length; break; }
          if (src[j2] === "\\" && j2 + 1 < n) { body += src[j2] + src[j2 + 1]; if (src[j2 + 1] === "\n") ln++; j2 += 2; continue; }
          if (src[j2] === "\n") { if (q.length === 1) break; ln++; }
          body += src[j2]; j2++;
        }
        if (!closed) throw new SynErr(startLn, "This string never ends. Add the closing " + (q.length === 3 ? "triple quote" : "quote mark") + " (" + q + ").");
        toks.push({ t: "STR", v: pre.indexOf("r") > -1 ? body : (pre.indexOf("f") > -1 ? body : unesc(body)), f: pre.indexOf("f") > -1, raw: pre.indexOf("r") > -1, line: startLn }); i = j2; continue;
      }
      var nm = /^(0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][-+]?\d+)?)/.exec(src.slice(i, i + 60));
      if (nm && (/\d/.test(c) || (c === "." && /\d/.test(src[i + 1] || "")))) {
        var txt = nm[0].replace(/_/g, ""), isFl = /^[^xXbBoO]*[.eE]/.test(txt) && !/^0[xXbBoO]/.test(txt);
        push("NUM", /^0[xX]/.test(txt) ? parseInt(txt, 16) : /^0[bB]/.test(txt) ? parseInt(txt.slice(2), 2) : /^0[oO]/.test(txt) ? parseInt(txt.slice(2), 8) : parseFloat(txt), { isf: isFl }); i += nm[0].length;
        if (/^[A-Za-z_]/.test(src[i] || "")) throw new SynErr(ln, "A number cannot run straight into letters. Check the number near '" + nm[0] + "'.");
        continue;
      }
      var im = /^[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/.exec(src.slice(i, i + 80));
      if (im) { push("NAME", im[0]); i += im[0].length; continue; }
      var op3 = src.substr(i, 3), op2 = src.substr(i, 2);
      if (op3 === "**=" || op3 === "//=" || op3 === ">>=" || op3 === "<<=" || op3 === "...") { push("OP", op3); i += 3; continue; }
      if (["**", "//", "==", "!=", "<=", ">=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<", ">>", "->", ":="].indexOf(op2) > -1) { push("OP", op2); i += 2; continue; }
      if ("+-*/%<>=()[]{},:.;@~&|^".indexOf(c) > -1) {
        if (c === "(" || c === "[" || c === "{") { depth++; brackets.push({ c: c, line: ln }); }
        if (c === ")" || c === "]" || c === "}") {
          if (!brackets.length) throw new SynErr(ln, "There is a stray '" + c + "' here with nothing to close.");
          var ob = brackets.pop(), want = { "(": ")", "[": "]", "{": "}" }[ob.c]; if (want !== c) throw new SynErr(ln, "The '" + ob.c + "' on line " + ob.line + " needs to be closed with '" + want + "', not '" + c + "'."); depth--;
        }
        push("OP", c); i++; continue;
      }
      if (c === "!" ) throw new SynErr(ln, "'!' is not used by itself in Python. Use 'not' or '!='.");
      if (c === "$" || c === "?" || c === "`") throw new SynErr(ln, "The character '" + c + "' is not allowed in Python code.");
      throw new SynErr(ln, "Unexpected character '" + c + "'.");
    }
    if (brackets.length) { var ub = brackets[brackets.length - 1]; throw new SynErr(ub.line, "The '" + ub.c + "' on this line was never closed. Add the matching '" + { "(": ")", "[": "]", "{": "}" }[ub.c] + "'."); }
    var lastT = toks[toks.length - 1]; if (lastT && lastT.t !== "NEWLINE" && lastT.t !== "DEDENT") push("NEWLINE");
    while (ind.length > 1) { ind.pop(); push("DEDENT"); }
    push("EOF"); return toks;
  }

  /* ============================================================ the language: parser */
  var AUG = { "+=": "+", "-=": "-", "*=": "*", "/=": "/", "//=": "//", "%=": "%", "**=": "**", "&=": "&", "|=": "|", "^=": "^", "<<=": "<<", ">>=": ">>" };
  var UNSUP = { yield: "yield (generators)", class: "class definitions", with: "the with statement", async: "async", await: "await", "@": "decorators" };
  function Parser(toks, fline) { this.toks = toks; this.p = 0; this.fline = fline || 0; }
  var P = Parser.prototype;
  P.peek = function (k) { return this.toks[this.p + (k || 0)] || this.toks[this.toks.length - 1]; };
  P.next = function () { return this.toks[this.p++]; };
  P.isOp = function (v) { var t = this.peek(); return t.t === "OP" && t.v === v; };
  P.isKw = function (v) { var t = this.peek(); return t.t === "NAME" && t.v === v; };
  P.eatOp = function (v) { if (this.isOp(v)) { this.p++; return true; } return false; };
  P.eatKw = function (v) { if (this.isKw(v)) { this.p++; return true; } return false; };
  P.err = function (msg, line) { throw new SynErr(line || this.peek().line || 1, msg); };
  P.expectOp = function (v, why) {
    if (this.isOp(v)) return this.next();
    var t = this.peek(), line = t.line;
    if (v === ":" ) { if (t.t === "NEWLINE" || t.t === "EOF") { var prev = this.toks[this.p - 1]; line = prev ? prev.line : line; this.err("Missing ':' at the end of this line. " + (why || "Lines that start a block (if, while, for, def, else...) must end with a colon."), line); } if (t.t === "OP" && t.v === "=") this.err("A single '=' stores a value. To compare two values use '=='.", line); }
    if (v === ")" || v === "]" || v === "}") this.err("Expected '" + v + "' here. Check that every '(' or '[' has a matching closer.", line);
    this.err("Expected '" + v + "' here" + (t.t === "NAME" || t.t === "NUM" || t.t === "STR" ? " but found '" + (t.t === "STR" ? "a string" : t.v) + "'" : "") + ". " + (why || ""), line);
  };
  P.name = function () { var t = this.peek(); if (t.t !== "NAME" || KEYWORDS[t.v]) this.err("Expected a name here" + (t.t === "NAME" ? " but '" + t.v + "' is a reserved Python word." : "."), t.line); this.p++; return t.v; };
  P.endStmt = function () {
    var t = this.peek();
    if (t.t === "NEWLINE") { this.p++; return; } if (t.t === "EOF" || t.t === "DEDENT") return;
    if (t.t === "NAME" && !KEYWORDS[t.v] || t.t === "NUM" || t.t === "STR") this.err("Something is out of place near '" + (t.t === "STR" ? "the string" : t.v) + "'. Check for a missing operator, comma, or parenthesis before it.", t.line);
    this.err("This line has something extra or misplaced near '" + t.v + "'.", t.line);
  };
  P.file = function () { var body = []; while (this.peek().t !== "EOF") { if (this.peek().t === "NEWLINE") { this.p++; continue; } if (this.peek().t === "INDENT") this.err("This line is indented but nothing above it starts a block. Remove the extra spaces.", this.peek().line); body.push(this.stmt()); } return body; };
  P.block = function (what, line) {
    if (this.peek().t === "NEWLINE") {
      this.p++; if (this.peek().t !== "INDENT") this.err("Expected an indented block after " + what + " on line " + line + ". Indent the lines that belong inside it.", this.peek().line === line ? line + 1 : this.peek().line);
      this.p++; var body = [];
      while (this.peek().t !== "DEDENT" && this.peek().t !== "EOF") { if (this.peek().t === "NEWLINE") { this.p++; continue; } if (this.peek().t === "INDENT") this.err("This line is indented more than the lines around it. Remove the extra spaces.", this.peek().line); body.push(this.stmt()); }
      if (this.peek().t === "DEDENT") this.p++; return body;
    }
    return this.simpleLine();
  };
  P.simpleLine = function () { var out = [this.small()]; while (this.eatOp(";")) { if (this.peek().t === "NEWLINE") break; out.push(this.small()); } this.endStmt(); return out; };
  P.stmt = function () {
    var t = this.peek(), line = t.line;
    if (t.t === "NAME") {
      var v = t.v;
      if (v === "if") return this.ifStmt();
      if (v === "while") { this.p++; var c = this.test(); this.expectOp(":", "A while line ends with a colon."); var b = this.block("'while'", line), el = null; if (this.isKw("else")) { var l2 = this.next().line; this.expectOp(":"); el = this.block("'else'", l2); } return { k: "While", line: line, test: c, body: b, orelse: el }; }
      if (v === "for") {
        this.p++; var tg = this.targetList(); if (!this.eatKw("in")) this.err("A for loop needs the word 'in', like:  for i in range(5):", line);
        var it = this.testlist(); this.expectOp(":", "A for line ends with a colon."); var b2 = this.block("'for'", line), el2 = null; if (this.isKw("else")) { var l3 = this.next().line; this.expectOp(":"); el2 = this.block("'else'", l3); }
        return { k: "For", line: line, target: tg, iter: it, body: b2, orelse: el2 };
      }
      if (v === "def") return this.defStmt();
      if (v === "try") return this.tryStmt();
      if (v === "elif" || v === "else") this.err("'" + v + "' has no matching 'if' above it. Make sure it lines up exactly with its 'if'.", line);
      if (v === "except" || v === "finally") this.err("'" + v + "' has no matching 'try' above it.", line);
      if (UNSUP[v]) this.err("Sorry, " + UNSUP[v] + " are not supported in this editor yet.", line);
    }
    if (t.t === "OP" && t.v === "@") this.err("Sorry, decorators are not supported in this editor yet.", line);
    var arr = this.simpleLine();
    return arr.length === 1 ? arr[0] : { k: "Seq", line: arr[0].line, body: arr };
  };
  P.ifStmt = function () {
    var line = this.next().line, c = this.test(); this.expectOp(":", "An if line ends with a colon."); var b = this.block("'if'", line), el = null;
    if (this.isKw("elif")) { el = [this.ifStmt2()]; } else if (this.isKw("else")) { var l2 = this.next().line; this.expectOp(":"); el = this.block("'else'", l2); }
    return { k: "If", line: line, test: c, body: b, orelse: el };
  };
  P.ifStmt2 = function () { return this.ifStmt(); };
  P.defStmt = function () {
    var line = this.next().line, name = this.name(), params = [], defaults = [], star = null; this.expectOp("(", "Write the parameters in parentheses, even if there are none: def " + name + "():");
    while (!this.isOp(")")) {
      if (this.eatOp("*")) { star = this.name(); } else if (this.isOp("**")) this.err("Sorry, **kwargs parameters are not supported in this editor yet.");
      else { var pn = this.name(); params.push(pn); if (this.eatOp(":")) this.test(); defaults.push(this.eatOp("=") ? this.test() : null); }
      if (!this.eatOp(",")) break;
    }
    this.expectOp(")"); if (this.eatOp("->")) this.test(); this.expectOp(":", "A def line ends with a colon.");
    var body = this.block("the function '" + name + "'", line); return { k: "Def", line: line, name: name, params: params, defaults: defaults, star: star, body: body };
  };
  P.tryStmt = function () {
    var line = this.next().line; this.expectOp(":"); var body = this.block("'try'", line), handlers = [], orelse = null, fin = null;
    while (this.isKw("except")) {
      var hl = this.next().line, types = null, nm = null; if (!this.isOp(":")) { types = this.test(); if (this.eatKw("as")) nm = this.name(); } this.expectOp(":"); handlers.push({ line: hl, types: types, name: nm, body: this.block("'except'", hl) });
    }
    if (this.isKw("else")) { var el = this.next().line; this.expectOp(":"); orelse = this.block("'else'", el); }
    if (this.isKw("finally")) { var fl = this.next().line; this.expectOp(":"); fin = this.block("'finally'", fl); }
    if (!handlers.length && !fin) this.err("A try block needs an 'except' (or 'finally') after it.", line);
    return { k: "Try", line: line, body: body, handlers: handlers, orelse: orelse, fin: fin };
  };
  P.targetList = function () { var first = this.target(), line = first.line; if (this.isOp(",")) { var items = [first]; while (this.eatOp(",")) { if (this.isKw("in")) break; items.push(this.target()); } return { k: "Tuple", line: line, items: items }; } return first; };
  P.target = function () { if (this.isOp("(")) { var line = this.next().line, t = this.targetList(); this.expectOp(")"); return t.k === "Tuple" ? t : { k: "Tuple", line: line, items: [t] }; } return this.postfix(); };
  P.small = function () {
    var t = this.peek(), line = t.line;
    if (t.t === "NAME") {
      switch (t.v) {
        case "pass": this.p++; return { k: "Pass", line: line };
        case "break": this.p++; return { k: "Break", line: line };
        case "continue": this.p++; return { k: "Continue", line: line };
        case "return": this.p++; var rv = null; if (this.peek().t !== "NEWLINE" && !this.isOp(";") && this.peek().t !== "EOF") rv = this.testlist(); return { k: "Return", line: line, value: rv };
        case "global": case "nonlocal": { this.p++; var ns = [this.name()]; while (this.eatOp(",")) ns.push(this.name()); return { k: t.v === "global" ? "Global" : "Nonlocal", line: line, names: ns }; }
        case "import": { this.p++; var items = []; do { var mn = this.name(); while (this.eatOp(".")) mn += "." + this.name(); var as = null; if (this.eatKw("as")) as = this.name(); items.push({ mod: mn, as: as }); } while (this.eatOp(",")); return { k: "Import", line: line, items: items }; }
        case "from": { this.p++; var fm = this.name(); while (this.eatOp(".")) fm += "." + this.name(); if (!this.eatKw("import")) this.err("After 'from " + fm + "' you need the word 'import', like:  from " + fm + " import something", line); var its = [];
          if (this.eatOp("*")) its = "*"; else { var par = this.eatOp("("); do { if (par && this.isOp(")")) break; var nn = this.name(), as2 = null; if (this.eatKw("as")) as2 = this.name(); its.push({ name: nn, as: as2 }); } while (this.eatOp(",")); if (par) this.expectOp(")"); }
          return { k: "From", line: line, mod: fm, items: its }; }
        case "raise": { this.p++; var ex = null; if (this.peek().t !== "NEWLINE" && this.peek().t !== "EOF") { ex = this.test(); if (this.eatKw("from")) this.test(); } return { k: "Raise", line: line, exc: ex }; }
        case "assert": { this.p++; var cd = this.test(), msg = null; if (this.eatOp(",")) msg = this.test(); return { k: "Assert", line: line, test: cd, msg: msg }; }
        case "del": { this.p++; var tg = [this.postfix()]; while (this.eatOp(",")) tg.push(this.postfix()); return { k: "Del", line: line, targets: tg }; }
        case "print": { var n1 = this.peek(1); if (n1.t === "STR" || n1.t === "NUM" || (n1.t === "NAME" && !KEYWORDS[n1.v] ) ) this.err("In Python 3, print needs parentheses:  print(...)", line); break; }
      }
    }
    var e = this.testlist();
    if (this.isOp("=")) {
      var targets = [e]; var val = null;
      while (this.eatOp("=")) { val = this.testlist(); if (this.isOp("=")) targets.push(val); }
      targets.forEach(function (tg) { checkTarget(tg, line); });
      return { k: "Assign", line: line, targets: targets, value: val };
    }
    var ao = this.peek();
    if (ao.t === "OP" && AUG[ao.v]) { this.p++; checkTarget(e, line, true); var v2 = this.testlist(); return { k: "Aug", line: line, op: AUG[ao.v], target: e, value: v2 }; }
    if (this.isOp(":") && e.k === "Name") this.err("Type hints like  name: type  are not supported in this editor. Just write  name = value.", line);
    return { k: "Expr", line: line, value: e };
  };
  function checkTarget(t, line, aug) {
    if (t.k === "Name" || t.k === "Sub") return; if (t.k === "Attr") throw new SynErr(line, "Sorry, setting an attribute (like  thing.name = value ) is not supported in this editor yet.");
    if ((t.k === "Tuple" || t.k === "List") && !aug) { t.items.forEach(function (x) { checkTarget(x, line); }); return; }
    var what = { Num: "a number", Str: "a string", Call: "a function call", Compare: "a comparison", BinOp: "an expression", Const: "a constant" }[t.k] || "this";
    throw new SynErr(line, "You cannot assign a value to " + what + ". The left side of '=' must be a variable name.");
  }
  P.testlist = function () {
    var first = this.test(), line = first.line; if (!this.isOp(",")) return first;
    var items = [first]; while (this.eatOp(",")) { var t = this.peek(); if (t.t === "NEWLINE" || t.t === "EOF" || (t.t === "OP" && (t.v === "=" || t.v === ")" || AUG[t.v] || t.v === ":" || t.v === ";"))) break; items.push(this.test()); }
    return { k: "Tuple", line: line, items: items };
  };
  P.test = function () {
    var line = this.peek().line;
    if (this.isKw("lambda")) { this.p++; var ps = [], ds = []; while (!this.isOp(":")) { ps.push(this.name()); ds.push(this.eatOp("=") ? this.test() : null); if (!this.eatOp(",")) break; } this.expectOp(":"); return { k: "Lambda", line: line, params: ps, defaults: ds, body: this.test() }; }
    var e = this.orTest();
    if (this.isKw("if")) { this.p++; var c = this.orTest(); if (!this.eatKw("else")) this.err("A one-line if needs an else part:  a if condition else b", line); var o = this.test(); return { k: "IfExp", line: line, test: c, a: e, b: o }; }
    return e;
  };
  P.orTest = function () { var e = this.andTest(); while (this.isKw("or")) { var l = this.next().line; e = { k: "Bool", op: "or", a: e, b: this.andTest(), line: l }; } return e; };
  P.andTest = function () { var e = this.notTest(); while (this.isKw("and")) { var l = this.next().line; e = { k: "Bool", op: "and", a: e, b: this.notTest(), line: l }; } return e; };
  P.notTest = function () { if (this.isKw("not")) { var l = this.next().line; return { k: "Not", line: l, e: this.notTest() }; } return this.comparison(); };
  P.comparison = function () {
    var left = this.bitor(), ops = [], rights = [], line = left.line;
    for (;;) {
      var t = this.peek(), op = null;
      if (t.t === "OP" && (t.v === "<" || t.v === ">" || t.v === "==" || t.v === "!=" || t.v === "<=" || t.v === ">=")) { op = t.v; this.p++; }
      else if (t.t === "NAME" && t.v === "in") { op = "in"; this.p++; }
      else if (t.t === "NAME" && t.v === "not" && this.peek(1).t === "NAME" && this.peek(1).v === "in") { op = "not in"; this.p += 2; }
      else if (t.t === "NAME" && t.v === "is") { this.p++; if (this.eatKw("not")) op = "is not"; else op = "is"; }
      else break;
      ops.push(op); rights.push(this.bitor());
    }
    if (this.isOp("=") && !ops.length && this.inCond) { }
    return ops.length ? { k: "Cmp", line: line, left: left, ops: ops, rights: rights } : left;
  };
  function binLevel(name, next, ops) { P[name] = function () { var e = this[next](); for (;;) { var t = this.peek(); if (t.t === "OP" && ops.indexOf(t.v) > -1) { this.p++; e = { k: "Bin", op: t.v, a: e, b: this[next](), line: t.line }; } else return e; } }; }
  binLevel("bitor", "bitxor", ["|"]); binLevel("bitxor", "bitand", ["^"]); binLevel("bitand", "shift", ["&"]); binLevel("shift", "arith", ["<<", ">>"]); binLevel("arith", "term", ["+", "-"]); binLevel("term", "factor", ["*", "/", "//", "%"]);
  P.factor = function () { var t = this.peek(); if (t.t === "OP" && (t.v === "-" || t.v === "+" || t.v === "~")) { this.p++; return { k: "Un", op: t.v, e: this.factor(), line: t.line }; } return this.power(); };
  P.power = function () { var b = this.postfix(); if (this.isOp("**")) { var l = this.next().line; return { k: "Bin", op: "**", a: b, b: this.factor(), line: l }; } return b; };
  P.postfix = function () {
    var e = this.atom();
    for (;;) {
      var t = this.peek();
      if (t.t === "OP" && t.v === "(") { this.p++; var cl = this.callArgs(); e = { k: "Call", line: t.line, f: e, args: cl.args, kw: cl.kw }; }
      else if (t.t === "OP" && t.v === "[") { this.p++; var ix = this.subscript(); this.expectOp("]"); e = { k: "Sub", line: t.line, o: e, i: ix }; }
      else if (t.t === "OP" && t.v === ".") { this.p++; var nt = this.peek(); if (nt.t !== "NAME") this.err("Expected a name after the '.' here.", nt.line); this.p++; e = { k: "Attr", line: t.line, o: e, name: nt.v }; }
      else return e;
    }
  };
  P.callArgs = function () {
    var args = [], kw = []; 
    while (!this.isOp(")")) {
      var t = this.peek();
      if (this.isOp("*")) { this.p++; args.push({ k: "Star", e: this.test(), line: t.line }); }
      else if (this.isOp("**")) this.err("Sorry, **kwargs in a call are not supported in this editor yet.", t.line);
      else if (t.t === "NAME" && !KEYWORDS[t.v] && this.peek(1).t === "OP" && this.peek(1).v === "=") { this.p += 2; kw.push({ name: t.v, e: this.test() }); }
      else { var a = this.test(); if (this.isKw("for")) { a = this.comp("ListComp", a, null); } args.push(a); }
      if (!this.eatOp(",")) break;
    }
    if (!this.isOp(")")) { var bad = this.peek(); if (bad.t === "NEWLINE" || bad.t === "EOF") this.err("This function call is missing its closing ')'.", bad.line); this.err("Expected ',' or ')' here. Check for a missing comma between the values.", bad.line); }
    this.p++; return { args: args, kw: kw };
  };
  P.subscript = function () {
    var line = this.peek().line, parts = [];
    for (;;) {
      var a = null, b = null, c = null, sl = false;
      if (!this.isOp(":") && !this.isOp(",") && !this.isOp("]")) a = this.test();
      if (this.isOp(":")) { sl = true; this.p++; if (!this.isOp(":") && !this.isOp("]") && !this.isOp(",")) b = this.test(); if (this.eatOp(":")) { if (!this.isOp("]") && !this.isOp(",")) c = this.test(); } }
      parts.push(sl ? { k: "Slice", a: a, b: b, c: c, line: line } : a);
      if (!this.eatOp(",")) break; if (this.isOp("]")) break;
    }
    return parts.length === 1 ? parts[0] : { k: "Tuple", line: line, items: parts };
  };
  P.comp = function (kind, elem, elem2) {
    var line = elem.line, clauses = [];
    while (this.isKw("for")) { this.p++; var tg = this.targetList(); if (!this.eatKw("in")) this.err("A comprehension needs 'in':  [x for x in something]", line); var it = this.orTest(), conds = []; while (this.isKw("if")) { this.p++; conds.push(this.orTest()); } clauses.push({ target: tg, iter: it, conds: conds }); }
    return { k: kind, line: line, e: elem, e2: elem2, clauses: clauses };
  };
  P.atom = function () {
    var t = this.peek(), line = t.line;
    if (t.t === "NUM") { this.p++; return { k: "Num", v: t.v, isf: t.isf, line: line }; }
    if (t.t === "STR") {
      var parts = [], anyF = false;
      while (this.peek().t === "STR") { var s = this.next(); if (s.f) { anyF = true; parts = parts.concat(this.fstring(s)); } else parts.push({ lit: s.v }); }
      if (!anyF) return { k: "Str", v: parts.map(function (x) { return x.lit; }).join(""), line: line };
      return { k: "FStr", parts: parts, line: line };
    }
    if (t.t === "NAME") {
      if (t.v === "True") { this.p++; return { k: "Const", v: true, line: line }; } if (t.v === "False") { this.p++; return { k: "Const", v: false, line: line }; } if (t.v === "None") { this.p++; return { k: "Const", v: null, line: line }; }
      if (UNSUP[t.v]) this.err("Sorry, " + UNSUP[t.v] + " are not supported in this editor yet.", line);
      if (KEYWORDS[t.v]) { var why = { else: "'else' must follow an 'if' (or 'for'/'while'), lined up with it.", in: "Unexpected 'in'.", and: "'and' needs a value on both sides.", or: "'or' needs a value on both sides.", is: "'is' needs a value on both sides.", not: "'not' needs something after it.", return: "'return' can only be used inside a function.", def: "Unexpected 'def'.", if: "Unexpected 'if'." }[t.v]; this.err(why || "'" + t.v + "' cannot be used here.", line); }
      this.p++; return { k: "Name", name: t.v, line: line };
    }
    if (t.t === "OP") {
      if (t.v === "(") {
        this.p++; if (this.eatOp(")")) return { k: "Tuple", items: [], line: line };
        var first = this.test(); if (this.isKw("for")) { var g = this.comp("ListComp", first, null); this.expectOp(")"); return g; }
        if (this.isOp(",")) { var items = [first]; while (this.eatOp(",")) { if (this.isOp(")")) break; items.push(this.test()); } this.expectOp(")"); return { k: "Tuple", items: items, line: line }; }
        this.expectOp(")"); first.paren = true; return first;
      }
      if (t.v === "[") {
        this.p++; if (this.eatOp("]")) return { k: "List", items: [], line: line };
        var f1 = this.test(); if (this.isKw("for")) { var lc = this.comp("ListComp", f1, null); this.expectOp("]"); return lc; }
        var its = [f1]; while (this.eatOp(",")) { if (this.isOp("]")) break; its.push(this.test()); } this.expectOp("]"); return { k: "List", items: its, line: line };
      }
      if (t.v === "{") {
        this.p++; if (this.eatOp("}")) return { k: "Dict", keys: [], vals: [], line: line };
        var k1 = this.test();
        if (this.eatOp(":")) { var v1 = this.test(); if (this.isKw("for")) { var dc = this.comp("DictComp", k1, v1); this.expectOp("}"); return dc; } var ks = [k1], vs = [v1]; while (this.eatOp(",")) { if (this.isOp("}")) break; ks.push(this.test()); this.expectOp(":"); vs.push(this.test()); } this.expectOp("}"); return { k: "Dict", keys: ks, vals: vs, line: line }; }
        if (this.isKw("for")) { var sc = this.comp("SetComp", k1, null); this.expectOp("}"); return sc; }
        var si = [k1]; while (this.eatOp(",")) { if (this.isOp("}")) break; si.push(this.test()); } this.expectOp("}"); return { k: "SetLit", items: si, line: line };
      }
      if (t.v === "...") { this.p++; return { k: "Const", v: null, line: line }; }
    }
    if (t.t === "NEWLINE" || t.t === "EOF") this.err("This line ends too soon: Python expected a value here.", t.line);
    this.err("Python did not expect '" + (t.v !== undefined ? t.v : t.t) + "' here.", line);
  };
  /* f-string: split the text into literal pieces and {expression!r:spec} fields */
  P.fstring = function (tok) {
    var s = tok.v, i = 0, out = [], lit = "", line = tok.line, raw = tok.raw;
    function flush() { if (lit) { out.push({ lit: raw ? lit : unesc(lit) }); lit = ""; } }
    while (i < s.length) {
      var c = s[i];
      if (c === "{") {
        if (s[i + 1] === "{") { lit += "{"; i += 2; continue; }
        flush(); var j = i + 1, d = 0, q = null, split = -1, conv = null, end = -1;
        for (; j < s.length; j++) {
          var ch = s[j];
          if (q) { if (ch === "\\") j++; else if (ch === q) q = null; continue; }
          if (ch === "'" || ch === '"') { q = ch; continue; }
          if (ch === "(" || ch === "[" || ch === "{") d++;
          else if (ch === ")" || ch === "]") d--;
          else if (ch === "}") { if (d === 0) { end = j; break; } d--; }
          else if (d === 0 && ch === "!" && s[j + 1] !== "=" && split < 0) { conv = s[j + 1]; split = -2; var k2 = j; j += 1; continue; }
          else if (d === 0 && ch === ":" && split !== -3) { split = j; break; }
        }
        if (split >= 0) { var e2 = j, dd = 0; for (var m = split + 1; m < s.length; m++) { if (s[m] === "{") dd++; else if (s[m] === "}") { if (dd === 0) { e2 = m; break; } dd--; } } end = e2; }
        if (end < 0) throw new SynErr(line, "This f-string has a '{' with no matching '}'.");
        var exprEnd = split >= 0 ? split : end, exprTxt = s.slice(i + 1, exprEnd), spec = split >= 0 ? s.slice(split + 1, end) : "";
        var bi = exprTxt.search(/![rsa]\s*$/); if (bi > -1) { conv = exprTxt[bi + 1]; exprTxt = exprTxt.slice(0, bi); }
        if (!exprTxt.trim()) throw new SynErr(line, "This f-string has an empty { } with no value inside.");
        var sub = tokenize(exprTxt.trim()), sp = new Parser(sub); var ex = sp.test(); if (sp.peek().t !== "NEWLINE" && sp.peek().t !== "EOF") throw new SynErr(line, "Something in this f-string field is not valid: {" + exprTxt + "}");
        setLines(ex, line); out.push({ expr: ex, spec: spec, conv: conv }); i = end + 1; continue;
      }
      if (c === "}") { if (s[i + 1] === "}") { lit += "}"; i += 2; continue; } throw new SynErr(line, "This f-string has a single '}'. Use '}}' for a literal brace."); }
      lit += c; i++;
    }
    flush(); return out;
  };
  function setLines(n, line) { if (!n || typeof n !== "object") return; if (Array.isArray(n)) { n.forEach(function (x) { setLines(x, line); }); return; } if (n.line !== undefined) n.line = line; for (var k in n) if (k !== "line" && n[k] && typeof n[k] === "object") setLines(n[k], line); }

  /* ============================================================ the language: code generation */
  function Scope(kind, parent) { this.kind = kind; this.parent = parent; this.names = {}; this.glob = {}; this.nonl = {}; this.temps = []; this.tn = 0; }
  Scope.prototype.has = function (n) { for (var s = this; s; s = s.parent) { if (s.names[n]) return true; } return false; };
  Scope.prototype.temp = function () { var t = "_t" + (++this.tn); this.temps.push(t); return t; };
  function assignedNames(body, out) {
    function target(t) { if (!t) return; if (t.k === "Name") out[t.name] = 1; else if (t.k === "Tuple" || t.k === "List") t.items.forEach(target); }
    function walk(list) {
      (list || []).forEach(function (s) {
        switch (s.k) {
          case "Assign": s.targets.forEach(target); break; case "Aug": target(s.target); break;
          case "For": target(s.target); walk(s.body); walk(s.orelse); break; case "While": walk(s.body); walk(s.orelse); break;
          case "If": walk(s.body); walk(s.orelse); break; case "Seq": walk(s.body); break;
          case "Def": out[s.name] = 1; break;
          case "Try": walk(s.body); s.handlers.forEach(function (h) { if (h.name) out[h.name] = 1; walk(h.body); }); walk(s.orelse); walk(s.fin); break;
          case "Import": s.items.forEach(function (it) { out[it.as || it.mod.split(".")[0]] = 1; }); break;
          case "From": if (s.items !== "*") s.items.forEach(function (it) { out[it.as || it.name] = 1; }); break;
        }
      });
    }
    walk(body); return out;
  }
  function globalsDeclared(body, out) {
    (body || []).forEach(function (s) {
      if (s.k === "Global") s.names.forEach(function (n) { out[n] = 1; });
      if (s.k === "Def") globalsDeclared(s.body, out); if (s.body && s.k !== "Def") globalsDeclared(s.body, out); if (s.orelse) globalsDeclared(s.orelse, out); if (s.fin) globalsDeclared(s.fin, out);
      if (s.handlers) s.handlers.forEach(function (h) { globalsDeclared(h.body, out); });
    });
    return out;
  }
  function declsOf(sc, skip) { var l = Object.keys(sc.names).filter(function (n) { return !(skip && skip[n]); }).map(function (n) { return "v_" + n; }).concat(sc.temps); return l.length ? "let " + l.join(",") + ";" : ""; }

  function generate(ast) {
    var uid = 0, loopStack = [];
    function js(s) { return JSON.stringify(s); }
    function nameRead(n, sc) { return sc.has(n) ? "(v_" + n + "===undefined?rt.nameErr(" + js(n) + "):v_" + n + ")" : "rt.bn(" + js(n) + ")"; }
    function expr(e, sc) {
      switch (e.k) {
        case "Num": return e.isf ? (Number.isInteger(e.v) ? "new rt.F(" + e.v + ")" : String(e.v)) : String(e.v);
        case "Str": return js(e.v);
        case "Const": return e.v === null ? "null" : String(e.v);
        case "FStr": return "(" + e.parts.map(function (p) { return p.lit !== undefined ? js(p.lit) : "rt.fmt(" + expr(p.expr, sc) + "," + js(p.spec) + "," + js(p.conv || "") + ")"; }).join("+") + ")";
        case "Name": return nameRead(e.name, sc);
        case "List": return "[" + e.items.map(function (x) { return expr(x, sc); }).join(",") + "]";
        case "Tuple": return "rt.tup([" + e.items.map(function (x) { return expr(x, sc); }).join(",") + "])";
        case "SetLit": return "rt.mkset([" + e.items.map(function (x) { return expr(x, sc); }).join(",") + "])";
        case "Dict": return "rt.mkdict([" + e.keys.map(function (k, i) { return "[" + expr(k, sc) + "," + expr(e.vals[i], sc) + "]"; }).join(",") + "])";
        case "Bin": { var fn = { "+": "add", "-": "sub", "*": "mul", "/": "div", "//": "fdiv", "%": "mod", "**": "pow", "&": "band", "|": "bor", "^": "bxor", "<<": "shl", ">>": "shr" }[e.op]; return "rt." + fn + "(" + expr(e.a, sc) + "," + expr(e.b, sc) + ")"; }
        case "Un": return e.op === "-" ? "rt.neg(" + expr(e.e, sc) + ")" : e.op === "+" ? "rt.pos(" + expr(e.e, sc) + ")" : "rt.inv(" + expr(e.e, sc) + ")";
        case "Not": return "(!rt.truth(" + expr(e.e, sc) + "))";
        case "Bool": { var t = sc.temp(); return e.op === "and" ? "(rt.truth(" + t + "=" + expr(e.a, sc) + ")?" + expr(e.b, sc) + ":" + t + ")" : "(rt.truth(" + t + "=" + expr(e.a, sc) + ")?" + t + ":" + expr(e.b, sc) + ")"; }
        case "IfExp": return "(rt.truth(" + expr(e.test, sc) + ")?" + expr(e.a, sc) + ":" + expr(e.b, sc) + ")";
        case "Cmp": {
          function one(op, a, b) { switch (op) { case "==": return "rt.eq(" + a + "," + b + ")"; case "!=": return "(!rt.eq(" + a + "," + b + "))"; case "<": return "rt.lt(" + a + "," + b + ")"; case "<=": return "rt.le(" + a + "," + b + ")"; case ">": return "rt.gt(" + a + "," + b + ")"; case ">=": return "rt.ge(" + a + "," + b + ")";
            case "in": return "rt.contains(" + b + "," + a + ")"; case "not in": return "(!rt.contains(" + b + "," + a + "))"; case "is": return "(" + a + "===" + b + ")"; case "is not": return "(" + a + "!==" + b + ")"; } }
          if (e.ops.length === 1) return one(e.ops[0], expr(e.left, sc), expr(e.rights[0], sc));
          var temps = [], parts = [];
          e.ops.forEach(function (op, i) {
            var tv = sc.temp(), rexp = expr(e.rights[i], sc), lhs = i === 0 ? expr(e.left, sc) : temps[i - 1];
            parts.push("(" + tv + "=" + rexp + "," + one(op, lhs, tv) + ")"); temps.push(tv);
          });
          return "(" + parts.join("&&") + ")";
        }
        case "Call": {
          var args = e.args.some(function (a) { return a.k === "Star"; }) ? "[" + e.args.map(function (a) { return a.k === "Star" ? "...rt.iter(" + expr(a.e, sc) + ")" : expr(a, sc); }).join(",") + "]" : "[" + e.args.map(function (a) { return expr(a, sc); }).join(",") + "]";
          var kw = e.kw.length ? "{" + e.kw.map(function (k) { return js(k.name) + ":" + expr(k.e, sc); }).join(",") + "}" : "null";
          return "(await rt.call(" + expr(e.f, sc) + "," + args + "," + kw + "))";
        }
        case "Attr": return "rt.attr(" + expr(e.o, sc) + "," + js(e.name) + ")";
        case "Sub": return e.i.k === "Slice" ? "rt.slice(" + expr(e.o, sc) + "," + (e.i.a ? expr(e.i.a, sc) : "null") + "," + (e.i.b ? expr(e.i.b, sc) : "null") + "," + (e.i.c ? expr(e.i.c, sc) : "null") + ")" : "rt.idx(" + expr(e.o, sc) + "," + expr(e.i, sc) + ")";
        case "Lambda": return funcExpr("<lambda>", e.params, e.defaults, null, null, e.body, sc);
        case "ListComp": case "SetComp": case "DictComp": {
          var inner = new Scope("func", sc), res = "_r", lines = [];
          e.clauses.forEach(function (c) { var t = c.target; (function nm(x) { if (x.k === "Name") inner.names[x.name] = 1; else x.items.forEach(nm); })(t); });
          var core = e.k === "DictComp" ? res + ".set(" + expr(e.e, inner) + "," + expr(e.e2, inner) + ");" : e.k === "SetComp" ? res + ".add(" + expr(e.e, inner) + ");" : res + ".push(" + expr(e.e, inner) + ");";
          for (var ci = e.clauses.length - 1; ci >= 0; ci--) {
            var cl = e.clauses[ci], iv = "_i" + (++uid), cond = cl.conds.map(function (c) { return "rt.truth(" + expr(c, inner) + ")"; }).join("&&");
            core = "for(const " + iv + " of rt.iter(" + expr(cl.iter, inner) + ")){" + assign(cl.target, iv, inner) + (cond ? "if(" + cond + "){" + core + "}" : core) + "await rt.tick();}";
          }
          var init = e.k === "DictComp" ? "new rt.PyDict()" : e.k === "SetComp" ? "new rt.PySet()" : "[]";
          return "(await (async()=>{" + declsOf(inner) + "const _r=" + init + ";" + core + "return _r;})())";
        }
      }
      throw new SynErr(e.line || 1, "This kind of expression is not supported yet (" + e.k + ").");
    }
    function assign(t, val, sc) {
      if (t.k === "Name") { return (sc.glob[t.name] || sc.has(t.name) || true) ? "v_" + t.name + "=" + val + ";" : ""; }
      if (t.k === "Sub") return "rt.setidx(" + expr(t.o, sc) + "," + expr(t.i, sc) + "," + val + ");";
      if (t.k === "Tuple" || t.k === "List") { var u = "_u" + (++uid); return "{const " + u + "=rt.unpack(" + val + "," + t.items.length + ");" + t.items.map(function (x, i) { return assign(x, u + "[" + i + "]", sc); }).join("") + "}"; }
      throw new SynErr(t.line || 1, "You cannot assign to this.");
    }
    function funcExpr(name, params, defaults, star, body, lambdaBody, sc) {
      var fs = new Scope("func", sc); params.forEach(function (p) { fs.names[p] = 1; }); if (star) fs.names[star] = 1;
      var inner = "";
      if (lambdaBody) { var re = expr(lambdaBody, fs); inner = "return " + re + ";"; }
      else { var gl = {}; globalsDeclaredInFunc(body, gl, fs); assignedNames(body, fs.names); Object.keys(fs.glob).forEach(function (g) { delete fs.names[g]; }); Object.keys(fs.nonl).forEach(function (g) { delete fs.names[g]; params.forEach(function () { }); }); params.forEach(function (p) { fs.names[p] = 1; }); if (star) fs.names[star] = 1; inner = stmts(body, fs) + "return null;"; }
      var skip = {}; params.forEach(function (p) { skip[p] = 1; }); if (star) skip[star] = 1; Object.keys(fs.glob).forEach(function (g) { skip[g] = 1; }); Object.keys(fs.nonl).forEach(function (g) { skip[g] = 1; });
      var dflt = "[" + defaults.map(function (d) { return d ? expr(d, sc) : "rt.NODEF"; }).join(",") + "]";
      var ps = params.map(function (p) { return "v_" + p; }).concat(star ? ["v_" + star] : []);
      return "rt.fn(" + js(name) + "," + js(params) + "," + dflt + "," + (star ? js(star) : "null") + ",async function(" + ps.join(",") + "){" + declsOf(fs, skip) + inner + "})";
    }
    function globalsDeclaredInFunc(body, out, fs) {
      (function w(list) { (list || []).forEach(function (s) { if (s.k === "Global") s.names.forEach(function (n) { fs.glob[n] = 1; }); if (s.k === "Nonlocal") s.names.forEach(function (n) { fs.nonl[n] = 1; });
        if (s.k !== "Def") { w(s.body); w(s.orelse); w(s.fin); if (s.handlers) s.handlers.forEach(function (h) { w(h.body); }); } }); })(body);
    }
    function stmts(list, sc) { return list.map(function (s) { return stmt(s, sc); }).join(""); }
    function lineMark(s) { return "rt.L=" + s.line + ";"; }
    function stmt(s, sc) {
      var L = lineMark(s);
      switch (s.k) {
        case "Seq": return stmts(s.body, sc);
        case "Pass": return L;
        case "Expr": return L + expr(s.value, sc) + ";";
        case "Assign": {
          if (s.targets.length === 1) return L + assign(s.targets[0], expr(s.value, sc), sc);
          var t = "_a" + (++uid); return L + "{const " + t + "=" + expr(s.value, sc) + ";" + s.targets.map(function (x) { return assign(x, t, sc); }).join("") + "}";
        }
        case "Aug": {
          var fn = { "+": "add", "-": "sub", "*": "mul", "/": "div", "//": "fdiv", "%": "mod", "**": "pow", "&": "band", "|": "bor", "^": "bxor", "<<": "shl", ">>": "shr" }[s.op];
          if (s.target.k === "Name") return L + "v_" + s.target.name + "=rt." + fn + "(" + nameRead(s.target.name, sc) + "," + expr(s.value, sc) + ");";
          var o = "_o" + (++uid), ix = "_x" + (++uid); return L + "{const " + o + "=" + expr(s.target.o, sc) + "," + ix + "=" + expr(s.target.i, sc) + ";rt.setidx(" + o + "," + ix + ",rt." + fn + "(rt.idx(" + o + "," + ix + ")," + expr(s.value, sc) + "));}";
        }
        case "Return": if (sc.kind === "module") throw new SynErr(s.line, "'return' can only be used inside a function (a def)."); return L + "return " + (s.value ? expr(s.value, sc) : "null") + ";";
        case "Break": { var lp = loopStack[loopStack.length - 1]; if (!lp) throw new SynErr(s.line, "'break' can only be used inside a for or while loop."); return lp.flag ? lp.flag + "=true;break;" : "break;"; }
        case "Continue": if (!loopStack.length) throw new SynErr(s.line, "'continue' can only be used inside a for or while loop."); return "continue;";
        case "Global": case "Nonlocal": return "";
        case "If": return L + "if(rt.truth(" + expr(s.test, sc) + ")){" + stmts(s.body, sc) + "}" + (s.orelse ? "else{" + stmts(s.orelse, sc) + "}" : "");
        case "While": {
          var flag = s.orelse ? "_f" + (++uid) : null; loopStack.push({ flag: flag }); var body = stmts(s.body, sc); loopStack.pop();
          var code = "while(rt.truth(" + expr(s.test, sc) + ")){rt.L=" + s.line + ";await rt.tick();" + body + "}";
          return L + (flag ? "let " + flag + "=false;" + code + "if(!" + flag + "){" + stmts(s.orelse, sc) + "}" : code);
        }
        case "For": {
          var flag2 = s.orelse ? "_f" + (++uid) : null, iv = "_i" + (++uid); loopStack.push({ flag: flag2 }); var body2 = stmts(s.body, sc); loopStack.pop();
          var code2 = "for(const " + iv + " of rt.iter(" + expr(s.iter, sc) + ")){" + assign(s.target, iv, sc) + "rt.L=" + s.line + ";await rt.tick();" + body2 + "}";
          return L + (flag2 ? "let " + flag2 + "=false;" + code2 + "if(!" + flag2 + "){" + stmts(s.orelse, sc) + "}" : code2);
        }
        case "Def": return L + "v_" + s.name + "=" + funcExpr(s.name, s.params, s.defaults, s.star, s.body, null, sc) + ";";
        case "Try": {
          var ev = "_e" + (++uid), done = "_d" + (++uid), out = L + (s.orelse ? "let " + done + "=false;" : "") + "try{" + stmts(s.body, sc) + (s.orelse ? done + "=true;" : "") + "}";
          if (s.handlers.length) {
            out += "catch(" + ev + "){" + ev + "=rt.wrapErr(" + ev + ");";
            s.handlers.forEach(function (h, i) {
              var cond = h.types ? "rt.excMatch(" + ev + "," + expr(h.types, sc) + ")" : "true";
              out += (i ? "else " : "") + "if(" + cond + "){" + (h.name ? "v_" + h.name + "=" + ev + ";" : "") + stmts(h.body, sc) + "}";
            });
            out += "else{throw " + ev + ";}}";
          }
          if (s.orelse) out += "if(" + done + "){" + stmts(s.orelse, sc) + "}";
          if (s.fin) out += "finally{" + stmts(s.fin, sc) + "}";
          if (!s.handlers.length && s.fin) { } return out;
        }
        case "Raise": return L + (s.exc ? "throw rt.mkraise(" + expr(s.exc, sc) + ");" : "throw rt.reraise();");
        case "Assert": return L + "if(!rt.truth(" + expr(s.test, sc) + ")){throw rt.err('AssertionError'," + (s.msg ? "rt.str(" + expr(s.msg, sc) + ")" : "''") + ");}";
        case "Del": return L + s.targets.map(function (t) { if (t.k === "Sub") return "rt.delidx(" + expr(t.o, sc) + "," + expr(t.i, sc) + ");"; if (t.k === "Name") return "v_" + t.name + "=undefined;"; throw new SynErr(s.line, "You can only delete a variable or an item of a list or dictionary."); }).join("");
        case "Import": return L + s.items.map(function (it) { var base = it.mod.split(".")[0]; return "v_" + (it.as || base) + "=rt.importMod(" + js(it.as ? it.mod : base) + ");"; }).join("");
        case "From": { if (s.items === "*") { throw new SynErr(s.line, "'from " + s.mod + " import *' is not supported. Import the names you need, like:  from " + s.mod + " import Pin"); }
          var m = "_m" + (++uid); return L + "{const " + m + "=rt.importMod(" + js(s.mod) + ");" + s.items.map(function (it) { return "v_" + (it.as || it.name) + "=rt.fromMod(" + m + "," + js(it.name) + "," + js(s.mod) + ");"; }).join("") + "}"; }
      }
      throw new SynErr(s.line || 1, "Unsupported statement: " + s.k);
    }
    var root = new Scope("module", null);
    assignedNames(ast, root.names); globalsDeclared(ast, root.names);
    var gl2 = {}; globalsDeclared(ast, gl2); Object.keys(gl2).forEach(function (g) { root.names[g] = 1; });
    var body = stmts(ast, root);
    return '"use strict";' + declsOf(root) + body;
  }

  function compile(source) {
    var errors = [], code = null;
    try { var toks = tokenize(String(source || "")); var ast = new Parser(toks).file(); code = generate(ast); }
    catch (e) { if (e instanceof SynErr) { errors.push({ line: e.line, msg: e.msg }); } else throw e; }
    if (errors.length) return { ok: false, errors: errors, warnings: [] };
    var fn; try { fn = new AsyncFunction("rt", "STOP", code); } catch (e) { return { ok: false, errors: [{ line: 1, msg: "Internal error building your program: " + e.message }], warnings: [] }; }
    return { ok: true, errors: [], warnings: [], js: code, make: function (rt) { return { run: function () { return fn(rt, STOP); } }; } };
  }

  /* ============================================================ the runtime */
  var EXC_PARENT = { BaseException: null, Exception: "BaseException", SystemExit: "BaseException", KeyboardInterrupt: "BaseException", ArithmeticError: "Exception", ZeroDivisionError: "ArithmeticError", OverflowError: "ArithmeticError", AssertionError: "Exception", AttributeError: "Exception", EOFError: "Exception", ImportError: "Exception", LookupError: "Exception", IndexError: "LookupError", KeyError: "LookupError", MemoryError: "Exception", NameError: "Exception", NotImplementedError: "Exception", OSError: "Exception", RuntimeError: "Exception", StopIteration: "Exception", SyntaxError: "Exception", TypeError: "Exception", ValueError: "Exception", UnicodeError: "ValueError" };

  function createRuntime(hooks) {
    hooks = hooks || {};
    var rt = { L: 0, stack: [], depth: 0, F: F, PyDict: PyDict, PySet: PySet, NODEF: NODEF, STOP: STOP, PyExc: PyExc, hooks: hooks };
    var curExc = null;
    function typeName(x) {
      if (x === null) return "NoneType"; if (typeof x === "boolean") return "bool"; if (typeof x === "string") return "str"; if (x instanceof F) return "float"; if (typeof x === "number") return Number.isInteger(x) ? "int" : "float";
      if (Array.isArray(x)) return x.__t ? "tuple" : "list"; if (x instanceof PyDict) return "dict"; if (x instanceof PySet) return "set"; if (x instanceof PyRange) return "range"; if (typeof x === "function") return x.native ? (x.isClass ? "type" : "builtin_function_or_method") : "function"; if (x instanceof PyExc) return x.type; if (x && x.__mod) return "module"; if (x && x.cls) return x.cls; return "object";
    }
    rt.typeName = typeName;
    var err = rt.err = function (type, msg) { var e = new PyExc(type, msg); e.line = rt.L; e.stack = rt.stack.map(function (f) { return { name: f.name, line: f.line }; }); return e; };
    var typeErr = function (m) { return err("TypeError", m); };
    rt.nameErr = function (n) { throw err("NameError", "name '" + n + "' isn't defined"); };
    rt.truth = function (x) { if (x === null || x === false || x === 0 || x === "") return false; if (x === true) return true; if (x instanceof F) return x.v !== 0; if (Array.isArray(x)) return x.length > 0; if (x instanceof PyDict || x instanceof PySet) return x.size > 0; if (x instanceof PyRange) return x.len() > 0; return true; };
    var truth = rt.truth;
    rt.tup = tupOf; rt.mkset = function (a) { var s = new PySet(); a.forEach(function (x) { s.add(x); }); return s; };
    rt.mkdict = function (pairs) { var d = new PyDict(); pairs.forEach(function (p) { d.set(p[0], p[1]); }); return d; };
    rt.tick = function () { return hooks.tick ? hooks.tick() : Promise.resolve(); };

    /* ---- numbers and operators */
    function opName(a) { return "'" + typeName(a) + "'"; }
    function bad(sym, a, b) { return typeErr("unsupported types for " + sym + ": " + opName(a) + ", " + opName(b)); }
    rt.add = function (a, b) {
      if (typeof a === "number" && typeof b === "number" && Number.isInteger(a) && Number.isInteger(b)) return a + b;
      if (typeof a === "string" && typeof b === "string") return a + b;
      if (isNumeric(a) && isNumeric(b)) { var r = num(a) + num(b); return isF(a) || isF(b) ? mkf(r) : r; }
      if (Array.isArray(a) && Array.isArray(b)) { var c = a.concat(b); if (a.__t && b.__t) c.__t = true; return c; }
      throw bad("+", a, b);
    };
    function arith(sym, f, intOnlyInt) {
      return function (a, b) {
        if (isNumeric(a) && isNumeric(b)) { var r = f(num(a), num(b)); return isF(a) || isF(b) ? mkf(r) : r; }
        throw bad(sym, a, b);
      };
    }
    rt.sub = arith("-", function (a, b) { return a - b; });
    rt.mul = function (a, b) {
      if (isNumeric(a) && isNumeric(b)) { var r = num(a) * num(b); return isF(a) || isF(b) ? mkf(r) : r; }
      if (typeof a === "string" && isNumeric(b) && !isF(b)) return num(b) > 0 ? a.repeat(num(b)) : "";
      if (typeof b === "string" && isNumeric(a) && !isF(a)) return num(a) > 0 ? b.repeat(num(a)) : "";
      if (Array.isArray(a) && isNumeric(b)) { var out = []; for (var i = 0; i < num(b); i++) out = out.concat(a); if (a.__t) out.__t = true; return out; }
      if (Array.isArray(b) && isNumeric(a)) return rt.mul(b, a);
      throw bad("*", a, b);
    };
    rt.div = function (a, b) { if (!isNumeric(a) || !isNumeric(b)) throw bad("/", a, b); if (num(b) === 0) throw err("ZeroDivisionError", "divide by zero"); return mkf(num(a) / num(b)); };
    rt.fdiv = function (a, b) { if (!isNumeric(a) || !isNumeric(b)) throw bad("//", a, b); if (num(b) === 0) throw err("ZeroDivisionError", "divide by zero"); var r = Math.floor(num(a) / num(b)); return isF(a) || isF(b) ? mkf(r) : r; };
    rt.mod = function (a, b) {
      if (typeof a === "string") return pctFormat(a, b);
      if (!isNumeric(a) || !isNumeric(b)) throw bad("%", a, b); var x = num(a), y = num(b); if (y === 0) throw err("ZeroDivisionError", "divide by zero");
      var r = x - Math.floor(x / y) * y; if (Number.isInteger(x) && Number.isInteger(y)) r = ((x % y) + y) % y; return isF(a) || isF(b) ? mkf(r) : r;
    };
    rt.pow = function (a, b) { if (!isNumeric(a) || !isNumeric(b)) throw bad("**", a, b); var x = num(a), y = num(b); if (x === 0 && y < 0) throw err("ZeroDivisionError", "divide by zero"); var r = Math.pow(x, y); return (isF(a) || isF(b) || y < 0) ? mkf(r) : r; };
    function bitop(sym, f) { return function (a, b) { if (isNumeric(a) && isNumeric(b) && !isF(a) && !isF(b)) return f(num(a), num(b)); throw bad(sym, a, b); }; }
    rt.band = bitop("&", function (a, b) { return Number(BigInt(a) & BigInt(b)); }); rt.bor = bitop("|", function (a, b) { return Number(BigInt(a) | BigInt(b)); }); rt.bxor = bitop("^", function (a, b) { return Number(BigInt(a) ^ BigInt(b)); });
    rt.shl = bitop("<<", function (a, b) { return a * Math.pow(2, b); }); rt.shr = bitop(">>", function (a, b) { return Math.floor(a / Math.pow(2, b)); });
    rt.neg = function (a) { if (!isNumeric(a)) throw typeErr("unsupported type for __neg__: " + opName(a)); var r = -num(a); return a instanceof F || (typeof a === "number" && !Number.isInteger(a)) ? mkf(r) : (r === 0 ? 0 : r); };
    rt.pos = function (a) { if (!isNumeric(a)) throw typeErr("unsupported type for __pos__: " + opName(a)); return typeof a === "boolean" ? num(a) : a; };
    rt.inv = function (a) { if (!isNumeric(a) || isF(a)) throw typeErr("unsupported type for __invert__: " + opName(a)); return -num(a) - 1; };

    /* ---- comparison */
    var eq = rt.eq = function (a, b) {
      if (a === b) return true; if (a === null || b === null || a === undefined || b === undefined) return false;
      if (isNumeric(a) && isNumeric(b)) return num(a) === num(b);
      if (typeof a === "string" || typeof b === "string") return false;
      if (Array.isArray(a) && Array.isArray(b)) { if (a.length !== b.length || !!a.__t !== !!b.__t) return false; for (var i = 0; i < a.length; i++) if (!eq(a[i], b[i])) return false; return true; }
      if (a instanceof PyDict && b instanceof PyDict) { if (a.size !== b.size) return false; var ks = a.keys(); for (var j = 0; j < ks.length; j++) { if (!b.has(ks[j]) || !eq(a.get(ks[j]), b.get(ks[j]))) return false; } return true; }
      if (a instanceof PySet && b instanceof PySet) { if (a.size !== b.size) return false; return a.items().every(function (x) { return b.has(x); }); }
      return false;
    };
    function cmp(a, b, sym) {
      if (isNumeric(a) && isNumeric(b)) { var x = num(a), y = num(b); return x < y ? -1 : x > y ? 1 : 0; }
      if (typeof a === "string" && typeof b === "string") return a < b ? -1 : a > b ? 1 : 0;
      if (Array.isArray(a) && Array.isArray(b)) { for (var i = 0; i < Math.min(a.length, b.length); i++) { var c = cmp(a[i], b[i], sym); if (c) return c; } return a.length - b.length < 0 ? -1 : a.length > b.length ? 1 : 0; }
      throw typeErr("unsupported types for " + sym + ": " + opName(a) + ", " + opName(b));
    }
    rt.lt = function (a, b) { return cmp(a, b, "__lt__") < 0; }; rt.le = function (a, b) { return cmp(a, b, "__le__") <= 0; }; rt.gt = function (a, b) { return cmp(a, b, "__gt__") > 0; }; rt.ge = function (a, b) { return cmp(a, b, "__ge__") >= 0; };
    rt.cmp = cmp;
    rt.contains = function (c, x) {
      if (typeof c === "string") { if (typeof x !== "string") throw typeErr("'in <string>' requires string as left operand, not " + typeName(x)); return c.indexOf(x) > -1; }
      if (Array.isArray(c)) return c.some(function (y) { return eq(y, x); });
      if (c instanceof PyDict || c instanceof PySet) return c.has(x);
      if (c instanceof PyRange) { var v = num(x); return Number.isInteger(v) && (c.c > 0 ? v >= c.a && v < c.b : v <= c.a && v > c.b) && (v - c.a) % c.c === 0; }
      throw typeErr("argument of type '" + typeName(c) + "' isn't iterable");
    };

    /* ---- iteration, indexing */
    rt.iter = function (o) {
      if (Array.isArray(o)) return o; if (typeof o === "string") return Array.from(o); if (o instanceof PyDict) return o.keys(); if (o instanceof PySet) return o.items(); if (o instanceof PyRange) return o;
      throw typeErr("'" + typeName(o) + "' object isn't iterable");
    };
    function toIdx(i, what) { if (typeof i === "boolean") i = i ? 1 : 0; if (typeof i !== "number" || !Number.isInteger(i)) throw typeErr(what + " indices must be integers, not " + typeName(i)); return i; }
    rt.idx = function (o, i) {
      if (Array.isArray(o)) { i = toIdx(i, o.__t ? "tuple" : "list"); var k = i < 0 ? o.length + i : i; if (k < 0 || k >= o.length) throw err("IndexError", (o.__t ? "tuple" : "list") + " index out of range"); return o[k]; }
      if (typeof o === "string") { i = toIdx(i, "string"); var k2 = i < 0 ? o.length + i : i; if (k2 < 0 || k2 >= o.length) throw err("IndexError", "string index out of range"); return o[k2]; }
      if (o instanceof PyDict) { var v = o.get(i); if (v === undefined) throw err("KeyError", rt.repr(i)); return v; }
      if (o instanceof PyRange) { i = toIdx(i, "range"); var k3 = i < 0 ? o.len() + i : i; if (k3 < 0 || k3 >= o.len()) throw err("IndexError", "range object index out of range"); return o.at(k3); }
      throw typeErr("'" + typeName(o) + "' object isn't subscriptable");
    };
    rt.setidx = function (o, i, v) {
      if (Array.isArray(o) && !o.__t) { i = toIdx(i, "list"); var k = i < 0 ? o.length + i : i; if (k < 0 || k >= o.length) throw err("IndexError", "list assignment index out of range"); o[k] = v; return; }
      if (o instanceof PyDict) { o.set(i, v); return; }
      throw typeErr("'" + typeName(o) + "' object doesn't support item assignment");
    };
    rt.delidx = function (o, i) {
      if (Array.isArray(o) && !o.__t) { i = toIdx(i, "list"); var k = i < 0 ? o.length + i : i; if (k < 0 || k >= o.length) throw err("IndexError", "list index out of range"); o.splice(k, 1); return; }
      if (o instanceof PyDict) { if (!o.del(i)) throw err("KeyError", rt.repr(i)); return; }
      throw typeErr("'" + typeName(o) + "' object doesn't support item deletion");
    };
    rt.slice = function (o, a, b, c) {
      var n, get; if (typeof o === "string") { n = o.length; } else if (Array.isArray(o)) { n = o.length; } else if (o instanceof PyRange) { o = Array.from(o); n = o.length; } else throw typeErr("'" + typeName(o) + "' object isn't subscriptable");
      c = c === null ? 1 : num(c); if (c === 0) throw err("ValueError", "slice step cannot be zero");
      function norm(v, def, lo, hi) { if (v === null) return def; v = num(v); if (v < 0) v += n; return Math.max(lo, Math.min(hi, v)); }
      var out = [], s, e;
      if (c > 0) { s = norm(a, 0, 0, n); e = norm(b, n, 0, n); for (var i = s; i < e; i += c) out.push(o[i]); } else { s = norm(a, n - 1, -1, n - 1); e = norm(b, -1, -1, n - 1); for (var j = s; j > e; j += c) out.push(o[j]); }
      if (typeof o === "string") return out.join(""); if (o.__t) out.__t = true; return out;
    };
    rt.unpack = function (v, n) {
      var a = rt.iter(v); a = Array.isArray(a) ? a : Array.from(a);
      if (a.length < n) throw err("ValueError", "need more than " + a.length + " values to unpack"); if (a.length > n) throw err("ValueError", "too many values to unpack (expected " + n + ")"); return a;
    };

    /* ---- text */
    function fmtFloat(x) {
      if (isNaN(x)) return "nan"; if (!isFinite(x)) return x < 0 ? "-inf" : "inf"; if (x === 0) return 1 / x < 0 ? "-0.0" : "0.0";
      var a = Math.abs(x);
      if (a >= 1e16 || a < 1e-4) { var m = x.toExponential(6).split("e"), mant = m[0].replace(/0+$/, "").replace(/\.$/, ""), ex = parseInt(m[1], 10); return mant + "e" + (ex < 0 ? "-" : "+") + (Math.abs(ex) < 10 ? "0" : "") + Math.abs(ex); }
      var s = String(Number(x.toPrecision(7))); if (s.indexOf("e") > -1) s = x.toFixed(10).replace(/0+$/, ""); if (s.indexOf(".") < 0) s += ".0"; return s;
    }
    rt.fmtFloat = fmtFloat;
    var str = rt.str = function (x) {
      if (typeof x === "string") return x; if (x === null) return "None"; if (x === true) return "True"; if (x === false) return "False";
      if (typeof x === "number") return Number.isInteger(x) ? String(x) : fmtFloat(x); if (x instanceof F) return fmtFloat(x.v);
      if (x instanceof PyExc) return x.msg; 
      return rt.repr(x);
    };
    var repr = rt.repr = function (x) {
      if (typeof x === "string") { var q = x.indexOf("'") > -1 && x.indexOf('"') < 0 ? '"' : "'"; return q + x.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r").replace(q === "'" ? /'/g : /"/g, "\\" + q) + q; }
      if (Array.isArray(x)) { var parts = x.map(repr); return x.__t ? "(" + parts.join(", ") + (x.length === 1 ? "," : "") + ")" : "[" + parts.join(", ") + "]"; }
      if (x instanceof PyDict) return "{" + x.items().map(function (p) { return repr(p[0]) + ": " + repr(p[1]); }).join(", ") + "}";
      if (x instanceof PySet) return x.size ? "{" + x.items().map(repr).join(", ") + "}" : "set()";
      if (x instanceof PyRange) return "range(" + x.a + ", " + x.b + (x.c !== 1 ? ", " + x.c : "") + ")";
      if (typeof x === "function") return x.isClass ? "<class '" + x.fname + "'>" : x.native ? "<built-in function " + x.fname + ">" : "<function " + x.fname + ">";
      if (x instanceof PyExc) return x.type + "(" + (x.msg !== "" ? repr(x.msg) : "") + ")";
      if (x && x.__mod) return "<module '" + x.__mod + "'>"; if (x && x.cls) return x.reprText ? x.reprText() : "<" + x.cls + ">";
      return str(x);
    };
    rt.fmt = function (v, spec, conv) {
      if (conv === "r") v = repr(v); else if (conv === "s") v = str(v);
      if (!spec) return str(v);
      var m = /^(?:(.)?([<>=^]))?([-+ ])?(#)?(0)?(\d+)?(,)?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/s.exec(spec);
      if (!m) throw err("ValueError", "invalid format specifier");
      var fill = m[1], align = m[2], sign = m[3] || "", alt = m[4], zero = m[5], width = m[6] ? +m[6] : 0, comma = m[7], prec = m[8] !== undefined ? +m[8] : null, type = m[9], body, isN = isNumeric(v);
      if (zero && !align) { fill = "0"; align = "="; } fill = fill || " ";
      if (type && "bcdoxXeEfFgGn%".indexOf(type) > -1 && !isN) throw err("ValueError", "unknown format code '" + type + "' for object of type '" + typeName(v) + "'");
      if (isN) {
        var x = num(v), neg = x < 0 || (x === 0 && 1 / x < 0); var ax = Math.abs(x);
        if (type === "d" || type === "n") { if (isF(v)) throw err("ValueError", "unknown format code 'd' for object of type 'float'"); body = String(ax); }
        else if (type === "x") body = (alt ? "0x" : "") + ax.toString(16); else if (type === "X") body = (alt ? "0X" : "") + ax.toString(16).toUpperCase(); else if (type === "b") body = (alt ? "0b" : "") + ax.toString(2); else if (type === "o") body = (alt ? "0o" : "") + ax.toString(8);
        else if (type === "c") body = String.fromCharCode(x);
        else if (type === "f" || type === "F") body = ax.toFixed(prec === null ? 6 : prec);
        else if (type === "e" || type === "E") { body = ax.toExponential(prec === null ? 6 : prec).replace(/e([-+])(\d)$/, "e$10$2"); if (type === "E") body = body.toUpperCase(); }
        else if (type === "%") body = (ax * 100).toFixed(prec === null ? 6 : prec) + "%";
        else if (type === "g" || type === "G") { body = String(Number(ax.toPrecision(prec === null ? 6 : Math.max(1, prec)))); }
        else if (prec !== null) body = String(Number(ax.toPrecision(Math.max(1, prec)))); else body = typeof v === "boolean" ? str(v) : str(ax);
        if (comma) { var pr = body.split("."); pr[0] = pr[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); body = pr.join("."); }
        var sg = neg ? "-" : sign === "+" ? "+" : sign === " " ? " " : "";
        if (width && (align === "=" )) { while ((sg + body).length < width) body = fill + body; return sg + body; }
        body = sg + body; if (!align) align = ">";
      } else { body = str(v); if (prec !== null) body = body.slice(0, prec); if (!align) align = "<"; }
      if (body.length >= width) return body; var padN = width - body.length;
      if (align === "<") return body + fill.repeat(padN); if (align === ">") return fill.repeat(padN) + body;
      var left = Math.floor(padN / 2); return fill.repeat(left) + body + fill.repeat(padN - left);
    };
    function pctFormat(f, args) {
      var list = Array.isArray(args) && args.__t ? args : [args], k = 0;
      var out = f.replace(/%(?:\(([^)]*)\))?([-+ 0#]*)(\d+|\*)?(?:\.(\d+))?([diouxXeEfFgGcrs%])/g, function (m, key, flags, w, p, t) {
        if (t === "%") return "%"; var v;
        if (key !== undefined) v = rt.idx(args, key); else { if (k >= list.length) throw typeErr("not enough arguments for format string"); v = list[k++]; }
        var spec = (flags.indexOf("-") > -1 ? "<" : flags.indexOf("0") > -1 && "sc".indexOf(t) < 0 ? "0" : "") + (flags.indexOf("+") > -1 ? "+" : "") + (w || "") + (p !== undefined ? "." + p : "");
        var tt = t === "i" || t === "u" ? "d" : t;
        if (tt === "s") return rt.fmt(str(v), flags.indexOf("-") > -1 ? "<" + (w || "") + (p !== undefined ? "." + p : "") : (w ? ">" + w : "") + (p !== undefined ? "." + p : ""));
        if (tt === "r") return rt.fmt(repr(v), w ? (flags.indexOf("-") > -1 ? "<" : ">") + w : "");
        if (tt === "c") return typeof v === "string" ? v : String.fromCharCode(num(v));
        if (tt === "d" && isF(v)) v = Math.trunc(num(v));
        if (!isNumeric(v)) throw typeErr("%" + t + " requires a number, not " + typeName(v));
        var sp2 = spec.replace(/^(<?)(0?)(\+?)/, function (mm, a, z, s) { return (a ? "<" : "") + s + z; });
        return rt.fmt(v, (flags.indexOf("-") > -1 ? "<" : "") + (flags.indexOf("+") > -1 ? "+" : "") + (flags.indexOf("0") > -1 && flags.indexOf("-") < 0 ? "0" : "") + (w || "") + (p !== undefined ? "." + p : "") + tt);
      });
      if (k < list.length && key0(f)) throw typeErr("not all arguments converted during string formatting");
      function key0(s) { return !/%\(/.test(s); }
      return out;
    }
    function strFormat(f, args, kw) {
      var auto = 0;
      return f.replace(/\{\{|\}\}|\{([^{}!:]*)(?:!([rsa]))?(?::([^{}]*))?\}/g, function (m, field, conv, spec) {
        if (m === "{{") return "{"; if (m === "}}") return "}"; var v;
        var parts = field.split(/\.|\[/)[0], rest = field.slice(parts.length);
        if (parts === "") v = args[auto++]; else if (/^\d+$/.test(parts)) v = args[+parts]; else { v = kw && kw[parts]; if (v === undefined) throw err("KeyError", repr(parts)); }
        if (v === undefined) throw err("IndexError", "tuple index out of range");
        var rm; while ((rm = /^\[([^\]]+)\]|^\.(\w+)/.exec(rest))) { v = rm[1] !== undefined ? rt.idx(v, /^\d+$/.test(rm[1]) ? +rm[1] : rm[1]) : rt.attr(v, rm[2]); rest = rest.slice(rm[0].length); }
        return rt.fmt(v, spec || "", conv || "");
      });
    }

    /* ---- calls and attributes */
    function mkNative(fn, name, isClass) { fn.native = true; fn.fname = name || fn.name || "function"; if (isClass) fn.isClass = true; return fn; }
    rt.mkNative = mkNative;
    rt.fn = function (name, params, defaults, star, impl) { impl.fname = name; impl.params = params; impl.defaults = defaults; impl.star = star; impl.native = false; return impl; };
    rt.call = async function (f, args, kw) {
      if (typeof f !== "function") throw typeErr("'" + typeName(f) + "' object isn't callable");
      if (f.native) { var r = f(args, kw || {}); if (r && typeof r.then === "function") r = await r; return r === undefined ? null : r; }
      var params = f.params, n = params.length, pos = new Array(n), given = args.length, extra = null;
      if (given > n) { if (f.star) extra = args.slice(n); else throw typeErr("function takes " + n + " positional arguments but " + given + " were given"); }
      for (var i = 0; i < n; i++) {
        if (i < given) pos[i] = args[i];
        else if (kw && Object.prototype.hasOwnProperty.call(kw, params[i])) pos[i] = kw[params[i]];
        else if (f.defaults[i] !== NODEF) pos[i] = f.defaults[i];
        else throw typeErr("function missing " + (n - Math.min(given, n)) + " required positional argument" + (n - given > 1 ? "s" : ""));
      }
      if (kw) for (var k in kw) { if (params.indexOf(k) < 0) throw typeErr("function doesn't take keyword argument '" + k + "'"); else if (params.indexOf(k) < given) throw typeErr("function got multiple values for argument '" + k + "'"); }
      if (f.star) pos.push(tupOf(extra || []));
      if (rt.depth > 350) throw err("RuntimeError", "maximum recursion depth exceeded");
      var frame = { name: f.fname, line: rt.L }; rt.stack.push(frame); rt.depth++;
      try { var res = await f.apply(null, pos); return res === undefined ? null : res; }
      finally { rt.stack.pop(); rt.depth--; rt.L = frame.line; }
    };
    rt.bound = function (name, fn) { return mkNative(fn, name); };
    rt.attr = function (o, name) {
      if (o === null || o === undefined) throw err("AttributeError", "'NoneType' object has no attribute '" + name + "'");
      var m;
      if (typeof o === "string") { m = STRM[name]; if (m) return mkNative(function (a, kw) { return m(o, a, kw); }, name); }
      else if (Array.isArray(o)) { m = o.__t ? TUPM[name] : LISTM[name]; if (m) return mkNative(function (a, kw) { return m(o, a, kw); }, name); }
      else if (o instanceof PyDict) { m = DICTM[name]; if (m) return mkNative(function (a, kw) { return m(o, a, kw); }, name); }
      else if (o instanceof PySet) { m = SETM[name]; if (m) return mkNative(function (a, kw) { return m(o, a, kw); }, name); }
      else if (o.__mod) { if (o.attrs[name] !== undefined) return o.attrs[name]; throw err("AttributeError", "'module' object has no attribute '" + name + "'"); }
      else if (o instanceof PyExc) { if (name === "args") return tupOf(o.msg !== "" ? [o.msg] : []); }
      else if (typeof o === "function" && o.statics) { if (o.statics[name] !== undefined) return o.statics[name]; if (name === "__name__") return o.fname; }
      else if (typeof o === "function" && name === "__name__") return o.fname;
      else if (o.cls) { if (o.a && o.a[name] !== undefined) return o.a[name]; if (o.m && o.m[name]) return o.m[name]; }
      else if (typeof o === "number" && Number.isInteger(o) === false && name === "is_integer") { return mkNative(function () { return false; }, name); }
      throw err("AttributeError", "'" + typeName(o) + "' object has no attribute '" + name + "'");
    };

    /* ---- exceptions */
    rt.wrapErr = function (e) {
      if (e === STOP) throw e; if (e instanceof PyExc) { curExc = e; return e; }
      var pe; if (e instanceof RangeError) pe = err("RuntimeError", "maximum recursion depth exceeded"); else pe = err("RuntimeError", "internal error: " + (e && e.message ? e.message : String(e))); curExc = pe; return pe;
    };
    function isSub(t, base) { while (t) { if (t === base) return true; t = EXC_PARENT[t]; } return false; }
    rt.excMatch = function (e, types) {
      var list = Array.isArray(types) ? types : [types];
      return list.some(function (t) { if (typeof t !== "function" || !t.excName) throw typeErr("except needs an exception type like ValueError"); return isSub(e.type, t.excName); });
    };
    rt.mkraise = function (x) { if (x instanceof PyExc) { var e = x; e.line = rt.L; e.stack = rt.stack.map(function (f) { return { name: f.name, line: f.line }; }); return e; } if (typeof x === "function" && x.excName) return err(x.excName, ""); throw typeErr("exceptions must derive from BaseException"); };
    rt.reraise = function () { if (curExc) return curExc; return err("RuntimeError", "No active exception to reraise"); };
    rt.traceback = function (e) {
      var out = "Traceback (most recent call last):\n", st = e.stack || [];
      for (var i = 0; i <= st.length; i++) out += '  File "main.py", line ' + (i < st.length ? st[i].line : e.line) + ", in " + (i === 0 ? "<module>" : st[i - 1].name) + "\n";
      return out + e.type + (e.msg !== "" ? ": " + e.msg : "") + "\n";
    };
    function excClass(name) { var f = mkNative(function (a) { return err(name, a.length ? (a.length === 1 ? str(a[0]) : repr(tupOf(a.slice()))) : ""); }, name, true); f.excName = name; return f; }

    /* ---- builtins */
    var B = rt.builtins = Object.create(null);
    rt.bn = function (n) { var v = B[n]; if (v === undefined) throw err("NameError", "name '" + n + "' isn't defined"); return v; };
    Object.keys(EXC_PARENT).forEach(function (n) { B[n] = excClass(n); });
    function reg(name, fn) { B[name] = mkNative(fn, name); return B[name]; }
    function cls(name, fn, pytype) { var f = mkNative(fn, name, true); f.pytype = pytype || name; B[name] = f; return f; }
    function wantInt(x, what) { if (isF(x) || !isNumeric(x)) throw typeErr("'" + typeName(x) + "' object cannot be interpreted as an integer"); return num(x); }
    reg("print", function (a, kw) { var sep = kw.sep !== undefined && kw.sep !== null ? kw.sep : " ", end = kw.end !== undefined && kw.end !== null ? kw.end : "\n"; if (hooks.out) hooks.out(a.map(str).join(sep) + end); return null; });
    reg("len", function (a) { var x = a[0]; if (typeof x === "string" || Array.isArray(x)) return x.length; if (x instanceof PyDict || x instanceof PySet) return x.size; if (x instanceof PyRange) return x.len(); throw typeErr("object of type '" + typeName(x) + "' has no len()"); });
    cls("range", function (a) { var s = 0, e, st = 1; a = a.map(function (v) { return wantInt(v); }); if (a.length === 1) e = a[0]; else if (a.length >= 2) { s = a[0]; e = a[1]; if (a.length > 2) st = a[2]; } else throw typeErr("range expected at least 1 argument, got 0"); if (st === 0) throw err("ValueError", "zero step"); return new PyRange(s, e, st); });
    cls("int", function (a, kw) {
      if (!a.length) return 0; var x = a[0], base = a.length > 1 ? a[1] : kw.base;
      if (typeof x === "string") { var t = x.trim(), b = base === undefined ? 10 : base; var ok = b === 10 ? /^[-+]?\d+$/.test(t) : b === 16 ? /^[-+]?(0[xX])?[0-9a-fA-F]+$/.test(t) : b === 2 ? /^[-+]?(0[bB])?[01]+$/.test(t) : /^[-+]?[0-9a-zA-Z]+$/.test(t); if (!ok) throw err("ValueError", "invalid syntax for integer with base " + b + ": " + repr(x)); var r = parseInt(t.replace(/^([-+]?)0[xXbB]/, "$1"), b); if (isNaN(r)) throw err("ValueError", "invalid syntax for integer with base " + b + ": " + repr(x)); return r; }
      if (isNumeric(x)) { var v = num(x); if (!isFinite(v)) throw err(isNaN(v) ? "ValueError" : "OverflowError", "cannot convert float " + fmtFloat(v) + " to integer"); return Math.trunc(v); }
      throw typeErr("can't convert " + typeName(x) + " to int");
    }, "int");
    cls("float", function (a) {
      if (!a.length) return new F(0); var x = a[0];
      if (typeof x === "string") { var t = x.trim().toLowerCase(); if (t === "nan") return NaN; if (t === "inf" || t === "+inf" || t === "infinity") return Infinity; if (t === "-inf" || t === "-infinity") return -Infinity; if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/.test(t)) throw err("ValueError", "invalid syntax for number"); return mkf(parseFloat(t)); }
      if (isNumeric(x)) return mkf(num(x)); throw typeErr("can't convert " + typeName(x) + " to float");
    }, "float");
    cls("str", function (a) { return a.length ? str(a[0]) : ""; }, "str");
    cls("bool", function (a) { return a.length ? truth(a[0]) : false; }, "bool");
    cls("list", function (a) { return a.length ? Array.from(rt.iter(a[0])) : []; }, "list");
    cls("tuple", function (a) { return tupOf(a.length ? Array.from(rt.iter(a[0])) : []); }, "tuple");
    cls("set", function (a) { return rt.mkset(a.length ? Array.from(rt.iter(a[0])) : []); }, "set");
    cls("dict", function (a, kw) { var d = new PyDict(); if (a.length) { var src = a[0]; if (src instanceof PyDict) src.items().forEach(function (p) { d.set(p[0], p[1]); }); else Array.from(rt.iter(src)).forEach(function (p) { var q = Array.from(rt.iter(p)); d.set(q[0], q[1]); }); } Object.keys(kw).forEach(function (k) { d.set(k, kw[k]); }); return d; }, "dict");
    reg("abs", function (a) { var x = a[0]; if (!isNumeric(x)) throw typeErr("bad operand type for abs(): '" + typeName(x) + "'"); var r = Math.abs(num(x)); return isF(x) ? mkf(r) : r; });
    function extreme(name, better) {
      reg(name, async function (a, kw) {
        var items = a.length === 1 ? Array.from(rt.iter(a[0])) : a, key = kw.key;
        if (!items.length) { if (kw.default !== undefined) return kw.default; throw err("ValueError", name + "() arg is an empty sequence"); }
        var best = items[0], bk = key ? await rt.call(key, [best], null) : best;
        for (var i = 1; i < items.length; i++) { var k = key ? await rt.call(key, [items[i]], null) : items[i]; if (better(k, bk)) { best = items[i]; bk = k; } }
        return best;
      });
    }
    extreme("min", function (a, b) { return cmp(a, b, "__lt__") < 0; }); extreme("max", function (a, b) { return cmp(a, b, "__gt__") > 0; });
    reg("sum", function (a) { var t = a.length > 1 ? a[1] : 0; Array.from(rt.iter(a[0])).forEach(function (x) { t = rt.add(t, x); }); return t; });
    reg("round", function (a) {
      var x = a[0]; if (!isNumeric(x)) throw typeErr("type " + typeName(x) + " doesn't define __round__ method"); var v = num(x);
      function half(y) { var f = Math.floor(y), d = y - f; if (d < 0.5) return f; if (d > 0.5) return f + 1; return f % 2 === 0 ? f : f + 1; }
      if (a.length < 2 || a[1] === null) return half(v);
      var n = num(a[1]), p = Math.pow(10, n), r = half(Math.round(v * p * 1e6) / 1e6 === v * p ? v * p : Number((v * p).toPrecision(12))) / p; return isF(x) ? mkf(r) : r;
    });
    reg("divmod", function (a) { return tupOf([rt.fdiv(a[0], a[1]), rt.mod(a[0], a[1])]); });
    reg("pow", function (a) { if (a.length === 3) { var r = 1n, b = BigInt(num(a[0])) % BigInt(num(a[2])), e = BigInt(num(a[1])), m = BigInt(num(a[2])); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return Number(r); } return rt.pow(a[0], a[1]); });
    reg("chr", function (a) { return String.fromCharCode(wantInt(a[0])); });
    reg("ord", function (a) { if (typeof a[0] !== "string" || a[0].length !== 1) throw typeErr("ord() expected a character, but string of length " + (typeof a[0] === "string" ? a[0].length : 0) + " found"); return a[0].charCodeAt(0); });
    reg("hex", function (a) { var v = wantInt(a[0]); return (v < 0 ? "-" : "") + "0x" + Math.abs(v).toString(16); }); reg("bin", function (a) { var v = wantInt(a[0]); return (v < 0 ? "-" : "") + "0b" + Math.abs(v).toString(2); }); reg("oct", function (a) { var v = wantInt(a[0]); return (v < 0 ? "-" : "") + "0o" + Math.abs(v).toString(8); });
    reg("repr", function (a) { return repr(a[0]); });
    reg("input", function (a) { if (a.length && hooks.out) hooks.out(str(a[0])); return hooks.input ? hooks.input(a.length ? str(a[0]) : "") : Promise.resolve(""); });
    reg("sorted", async function (a, kw) { var items = Array.from(rt.iter(a[0])); await sortList(items, kw.key, kw.reverse); return items; });
    async function sortList(items, key, reverse) {
      var keys = key ? await Promise.all(items.map(function (x) { return rt.call(key, [x], null); })) : items.slice(), idx = items.map(function (_, i) { return i; });
      idx.sort(function (i, j) { var c = cmp(keys[i], keys[j], "__lt__"); return reverse ? -c : c; }); var copy = items.slice(); idx.forEach(function (ix, p) { items[p] = copy[ix]; });
    }
    rt.sortList = sortList;
    reg("reversed", function (a) { return Array.from(rt.iter(a[0])).reverse(); });
    reg("enumerate", function (a, kw) { var s = a.length > 1 ? a[1] : kw.start || 0, i = s; return Array.from(rt.iter(a[0])).map(function (x) { return tupOf([i++, x]); }); });
    reg("zip", function (a) { var ls = a.map(function (x) { return Array.from(rt.iter(x)); }), n = ls.length ? Math.min.apply(null, ls.map(function (l) { return l.length; })) : 0, out = []; for (var i = 0; i < n; i++) out.push(tupOf(ls.map(function (l) { return l[i]; }))); return out; });
    reg("map", async function (a) { var out = []; for (var x of rt.iter(a[1])) out.push(await rt.call(a[0], [x], null)); return out; });
    reg("filter", async function (a) { var out = []; for (var x of rt.iter(a[1])) { if (truth(a[0] === null ? x : await rt.call(a[0], [x], null))) out.push(x); } return out; });
    reg("any", function (a) { return Array.from(rt.iter(a[0])).some(truth); }); reg("all", function (a) { return Array.from(rt.iter(a[0])).every(truth); });
    reg("isinstance", function (a) {
      var x = a[0], ts = Array.isArray(a[1]) ? a[1] : [a[1]];
      return ts.some(function (t) { if (t && t.excName) return x instanceof PyExc && isSub(x.type, t.excName); if (!t || !t.pytype) return false; var tn = typeName(x); return tn === t.pytype || (t.pytype === "int" && tn === "bool") || (t.pytype === "float" && false); });
    });
    reg("type", function (a) { var tn = typeName(a[0]), c = B[tn]; return c || mkNative(function () { return null; }, tn, true); });
    reg("callable", function (a) { return typeof a[0] === "function"; });
    reg("id", function (a) { return a[0] && typeof a[0] === "object" ? (a[0].__id || (a[0].__id = ++hashKey.n)) : 0; });
    reg("hasattr", function (a) { try { rt.attr(a[0], a[1]); return true; } catch (e) { if (e instanceof PyExc) return false; throw e; } });
    reg("getattr", function (a) { try { return rt.attr(a[0], a[1]); } catch (e) { if (e instanceof PyExc && a.length > 2) return a[2]; throw e; } });
    reg("iter", function (a) { return Array.from(rt.iter(a[0])); });
    B.__name__ = "__main__"; B.__import__ = undefined; delete B.__import__;

    /* ---- methods of str, list, dict, set */
    var STRM = {
      upper: function (s) { return s.toUpperCase(); }, lower: function (s) { return s.toLowerCase(); }, title: function (s) { return s.toLowerCase().replace(/(^|[^a-z])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }, capitalize: function (s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); },
      strip: function (s, a) { return a.length && a[0] !== null ? stripChars(s, a[0], 3) : s.trim(); }, lstrip: function (s, a) { return a.length ? stripChars(s, a[0], 1) : s.replace(/^\s+/, ""); }, rstrip: function (s, a) { return a.length ? stripChars(s, a[0], 2) : s.replace(/\s+$/, ""); },
      split: function (s, a, kw) { var sep = a.length ? a[0] : kw.sep, mx = a.length > 1 ? a[1] : kw.maxsplit; var r; if (sep === undefined || sep === null) { r = s.trim().split(/\s+/); if (r.length === 1 && r[0] === "") r = []; if (mx !== undefined && mx >= 0 && r.length > mx + 1) { var parts = s.trim().split(/\s+/); r = parts.slice(0, mx).concat([parts.slice(mx).join(" ")]); } return r; } if (sep === "") throw err("ValueError", "empty separator"); r = s.split(sep); if (mx !== undefined && mx >= 0 && r.length > mx + 1) r = r.slice(0, mx).concat([r.slice(mx).join(sep)]); return r; },
      join: function (s, a) { var items = Array.from(rt.iter(a[0])); items.forEach(function (x) { if (typeof x !== "string") throw typeErr("can't convert '" + typeName(x) + "' object to str implicitly"); }); return items.join(s); },
      replace: function (s, a) { return s.split(a[0]).join(a[1]); },
      find: function (s, a) { return s.indexOf(a[0], a[1] || 0); }, rfind: function (s, a) { return s.lastIndexOf(a[0]); },
      index: function (s, a) { var i = s.indexOf(a[0]); if (i < 0) throw err("ValueError", "substring not found"); return i; },
      count: function (s, a) { return a[0] === "" ? s.length + 1 : s.split(a[0]).length - 1; },
      startswith: function (s, a) { var p = Array.isArray(a[0]) ? a[0] : [a[0]]; return p.some(function (x) { return s.startsWith(x); }); }, endswith: function (s, a) { var p = Array.isArray(a[0]) ? a[0] : [a[0]]; return p.some(function (x) { return s.endsWith(x); }); },
      isdigit: function (s) { return /^\d+$/.test(s); }, isalpha: function (s) { return /^[A-Za-z]+$/.test(s); }, isalnum: function (s) { return /^[A-Za-z0-9]+$/.test(s); }, isspace: function (s) { return /^\s+$/.test(s); }, isupper: function (s) { return /[A-Z]/.test(s) && s === s.toUpperCase(); }, islower: function (s) { return /[a-z]/.test(s) && s === s.toLowerCase(); },
      format: function (s, a, kw) { return strFormat(s, a, kw); }, zfill: function (s, a) { var neg = s[0] === "-" || s[0] === "+"; var body = neg ? s.slice(1) : s; while (body.length + (neg ? 1 : 0) < a[0]) body = "0" + body; return (neg ? s[0] : "") + body; },
      center: function (s, a) { return rt.fmt(s, (a[1] || " ") + "^" + a[0]); }, ljust: function (s, a) { return rt.fmt(s, (a[1] || " ") + "<" + a[0]); }, rjust: function (s, a) { return rt.fmt(s, (a[1] || " ") + ">" + a[0]); },
      encode: function (s) { return Array.from(s).map(function (c) { return c.charCodeAt(0); }); }, splitlines: function (s) { return s.split(/\r?\n/).filter(function (x, i, l) { return !(i === l.length - 1 && x === ""); }); }
    };
    function stripChars(s, chars, mode) { var a = 0, b = s.length; if (mode & 1) while (a < b && chars.indexOf(s[a]) > -1) a++; if (mode & 2) while (b > a && chars.indexOf(s[b - 1]) > -1) b--; return s.slice(a, b); }
    var TUPM = { count: function (l, a) { return l.filter(function (x) { return eq(x, a[0]); }).length; }, index: function (l, a) { for (var i = 0; i < l.length; i++) if (eq(l[i], a[0])) return i; throw err("ValueError", "object not in sequence"); } };
    var LISTM = {
      append: function (l, a) { l.push(a[0]); return null; }, extend: function (l, a) { Array.from(rt.iter(a[0])).forEach(function (x) { l.push(x); }); return null; },
      insert: function (l, a) { var i = num(a[0]); if (i < 0) i = Math.max(0, l.length + i); l.splice(Math.min(i, l.length), 0, a[1]); return null; },
      pop: function (l, a) { if (!l.length) throw err("IndexError", "pop from empty list"); var i = a.length ? num(a[0]) : l.length - 1; if (i < 0) i += l.length; if (i < 0 || i >= l.length) throw err("IndexError", "list index out of range"); return l.splice(i, 1)[0]; },
      remove: function (l, a) { for (var i = 0; i < l.length; i++) if (eq(l[i], a[0])) { l.splice(i, 1); return null; } throw err("ValueError", "list.remove(x): x not in list"); },
      index: function (l, a) { for (var i = 0; i < l.length; i++) if (eq(l[i], a[0])) return i; throw err("ValueError", "object not in sequence"); },
      count: TUPM.count, reverse: function (l) { l.reverse(); return null; }, clear: function (l) { l.length = 0; return null; }, copy: function (l) { return l.slice(); },
      sort: async function (l, a, kw) { await sortList(l, kw.key, kw.reverse); return null; }
    };
    var DICTM = {
      keys: function (d) { return d.keys(); }, values: function (d) { return d.values(); }, items: function (d) { return d.items(); },
      get: function (d, a) { var v = d.get(a[0]); return v === undefined ? (a.length > 1 ? a[1] : null) : v; },
      pop: function (d, a) { var v = d.get(a[0]); if (v === undefined) { if (a.length > 1) return a[1]; throw err("KeyError", repr(a[0])); } d.del(a[0]); return v; },
      update: function (d, a, kw) { if (a.length) { var s = a[0]; if (s instanceof PyDict) s.items().forEach(function (p) { d.set(p[0], p[1]); }); } Object.keys(kw).forEach(function (k) { d.set(k, kw[k]); }); return null; },
      setdefault: function (d, a) { var v = d.get(a[0]); if (v === undefined) { v = a.length > 1 ? a[1] : null; d.set(a[0], v); } return v; },
      clear: function (d) { d.m.clear(); return null; }, copy: function (d) { var n = new PyDict(); d.items().forEach(function (p) { n.set(p[0], p[1]); }); return n; }
    };
    var SETM = { add: function (s, a) { s.add(a[0]); return null; }, remove: function (s, a) { if (!s.del(a[0])) throw err("KeyError", repr(a[0])); return null; }, discard: function (s, a) { s.del(a[0]); return null; }, clear: function (s) { s.m.clear(); return null; },
      union: function (s, a) { var r = rt.mkset(s.items()); Array.from(rt.iter(a[0])).forEach(function (x) { r.add(x); }); return r; }, intersection: function (s, a) { var o = rt.mkset(Array.from(rt.iter(a[0]))); return rt.mkset(s.items().filter(function (x) { return o.has(x); })); },
      difference: function (s, a) { var o = rt.mkset(Array.from(rt.iter(a[0]))); return rt.mkset(s.items().filter(function (x) { return !o.has(x); })); }, copy: function (s) { return rt.mkset(s.items()); } };

    /* ---- modules */
    var MODS = Object.create(null);
    rt.mkMod = function (name, attrs) { var m = { __mod: name, attrs: attrs }; MODS[name] = m; return m; };
    rt.importMod = function (name) { var m = MODS[name]; if (!m) throw err("ImportError", "no module named '" + name + "'"); return m; };
    rt.fromMod = function (m, name, modName) { var v = m.attrs[name]; if (v === undefined) throw err("ImportError", "can't import name " + name + (modName ? " from " + modName : "")); return v; };
    rt.mkObj = function (cls, methods, attrs, reprText) { var o = { cls: cls, m: {}, a: attrs || {}, reprText: reprText }; Object.keys(methods).forEach(function (k) { o.m[k] = mkNative(methods[k], k); }); return o; };
    rt.mkClass = function (name, ctor, statics) { var f = mkNative(ctor, name, true); f.statics = statics || {}; f.pytype = name; return f; };
    rt.wantInt = wantInt; rt.isF = isF; rt.num = num; rt.mkf = mkf; rt.isNumeric = isNumeric; rt.truthy = truth; rt.tupOf = tupOf; rt.PyRange = PyRange;
    var rand = 12345; rt.seed = function (s) { rand = (Math.abs(Math.trunc(s)) % 2147483647) || 1; };
    rt.rnd = function () { rand = (rand * 48271) % 2147483647; return (rand - 1) / 2147483646; };

    /* time, math, random, sys, gc: no hardware needed */
    var T0 = 0;
    function ms() { return hooks.now ? hooks.now() : 0; }
    var timeMod = {
      sleep: mkNative(function (a) { var s = num(a[0]); if (!(s >= 0)) throw err("ValueError", "sleep length must be non-negative"); return hooks.sleepMs ? hooks.sleepMs(s * 1000) : null; }, "sleep"),
      sleep_ms: mkNative(function (a) { return hooks.sleepMs ? hooks.sleepMs(Math.max(0, wantInt(a[0]))) : null; }, "sleep_ms"),
      sleep_us: mkNative(function (a) { return hooks.sleepUs ? hooks.sleepUs(Math.max(0, wantInt(a[0]))) : null; }, "sleep_us"),
      ticks_ms: mkNative(function () { return Math.floor(ms()) % 1073741824; }, "ticks_ms"), ticks_us: mkNative(function () { return Math.floor(ms() * 1000) % 1073741824; }, "ticks_us"), ticks_cpu: mkNative(function () { return Math.floor(ms() * 1000) % 1073741824; }, "ticks_cpu"),
      ticks_diff: mkNative(function (a) { var d = (num(a[0]) - num(a[1])) % 1073741824; if (d >= 536870912) d -= 1073741824; if (d < -536870912) d += 1073741824; return d; }, "ticks_diff"), ticks_add: mkNative(function (a) { return (num(a[0]) + num(a[1])) % 1073741824; }, "ticks_add"),
      time: mkNative(function () { return Math.floor(ms() / 1000) + 0; }, "time"), time_ns: mkNative(function () { return Math.floor(ms() * 1e6); }, "time_ns")
    };
    rt.mkMod("time", timeMod); rt.mkMod("utime", timeMod);
    function m1(f) { return mkNative(function (a) { if (!isNumeric(a[0])) throw typeErr("can't convert " + typeName(a[0]) + " to float"); return mkf(f(num(a[0]))); }); }
    rt.mkMod("math", {
      pi: Math.PI, e: Math.E, sqrt: mkNative(function (a) { var x = num(a[0]); if (x < 0) throw err("ValueError", "math domain error"); return mkf(Math.sqrt(x)); }, "sqrt"), sin: m1(Math.sin), cos: m1(Math.cos), tan: m1(Math.tan), asin: m1(Math.asin), acos: m1(Math.acos), atan: m1(Math.atan), exp: m1(Math.exp), fabs: m1(Math.abs),
      atan2: mkNative(function (a) { return mkf(Math.atan2(num(a[0]), num(a[1]))); }, "atan2"), pow: mkNative(function (a) { return mkf(Math.pow(num(a[0]), num(a[1]))); }, "pow"), degrees: m1(function (x) { return x * 180 / Math.PI; }), radians: m1(function (x) { return x * Math.PI / 180; }),
      log: mkNative(function (a) { var x = num(a[0]); if (x <= 0) throw err("ValueError", "math domain error"); return mkf(a.length > 1 ? Math.log(x) / Math.log(num(a[1])) : Math.log(x)); }, "log"), log10: mkNative(function (a) { var x = num(a[0]); if (x <= 0) throw err("ValueError", "math domain error"); return mkf(Math.log10(x)); }, "log10"), log2: mkNative(function (a) { return mkf(Math.log2(num(a[0]))); }, "log2"),
      floor: mkNative(function (a) { return Math.floor(num(a[0])); }, "floor"), ceil: mkNative(function (a) { return Math.ceil(num(a[0])); }, "ceil"), trunc: mkNative(function (a) { return Math.trunc(num(a[0])); }, "trunc"), fmod: mkNative(function (a) { return mkf(num(a[0]) % num(a[1])); }, "fmod"),
      isnan: mkNative(function (a) { return isNaN(num(a[0])); }, "isnan"), isinf: mkNative(function (a) { var x = num(a[0]); return x === Infinity || x === -Infinity; }, "isinf"), copysign: mkNative(function (a) { var x = Math.abs(num(a[0])); return mkf(num(a[1]) < 0 || Object.is(num(a[1]), -0) ? -x : x); }, "copysign"), hypot: mkNative(function (a) { return mkf(Math.hypot(num(a[0]), num(a[1]))); }, "hypot")
    });
    rt.mkMod("random", {
      random: mkNative(function () { return mkf(rt.rnd()); }, "random"), randint: mkNative(function (a) { var lo = wantInt(a[0]), hi = wantInt(a[1]); if (hi < lo) throw err("ValueError", "empty range for randrange()"); return lo + Math.floor(rt.rnd() * (hi - lo + 1)); }, "randint"),
      randrange: mkNative(function (a) { var lo = 0, hi, st = 1; if (a.length === 1) hi = wantInt(a[0]); else { lo = wantInt(a[0]); hi = wantInt(a[1]); if (a.length > 2) st = wantInt(a[2]); } var n = Math.ceil((hi - lo) / st); if (n <= 0) throw err("ValueError", "empty range for randrange()"); return lo + st * Math.floor(rt.rnd() * n); }, "randrange"),
      choice: mkNative(function (a) { var l = Array.from(rt.iter(a[0])); if (!l.length) throw err("IndexError", "empty sequence"); return l[Math.floor(rt.rnd() * l.length)]; }, "choice"), uniform: mkNative(function (a) { return mkf(num(a[0]) + (num(a[1]) - num(a[0])) * rt.rnd()); }, "uniform"),
      seed: mkNative(function (a) { rt.seed(a.length ? num(a[0]) : 1); return null; }, "seed"), getrandbits: mkNative(function (a) { var k = wantInt(a[0]), r = 0; for (var i = 0; i < k; i++) r = r * 2 + (rt.rnd() < 0.5 ? 0 : 1); return r; }, "getrandbits"),
      shuffle: mkNative(function (a) { var l = a[0]; for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(rt.rnd() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return null; }, "shuffle")
    });
    rt.mkMod("sys", { exit: mkNative(function () { throw err("SystemExit", ""); }, "exit"), version: "3.4.0; MicroPython v1.22 (SCHS simulator)", platform: "rp2", maxsize: 2147483647, implementation: "micropython" });
    rt.mkMod("gc", { collect: mkNative(function () { return null; }, "collect"), mem_free: mkNative(function () { return 190000; }, "mem_free"), mem_alloc: mkNative(function () { return 70000; }, "mem_alloc") });
    return rt;
  }

  root.MPY = { compile: compile, createRuntime: createRuntime, STOP: STOP, PyExc: PyExc, F: F, tokenize: tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = root.MPY;
})(typeof window !== "undefined" ? window : globalThis);
