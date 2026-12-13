/* Helpers shared by the lesson clip files (3.1 to 3.8).
   Every clip is 20 seconds or less: record.mjs --check <set> refuses to pass a longer one. */
(function () {
  var V = window.VID = {};
  V.T = { intro: 900, lead: 280, pause: 220, hold: 650, tail: 1200, scale: 0.58, typos: 1 };
  V.SUF = '</body>\n</html>';
  /* the top of every page, ending at the opening body tag */
  V.page = function (title, opt) {
    opt = opt || {};
    var L = ['<!DOCTYPE html>', '<html>', '<head>', '  <title>' + title + '</title>'];
    (opt.head || []).forEach(function (x) { L.push('  ' + x); });
    L.push('</head>', opt.bodyStyle ? '<body style="' + opt.bodyStyle + '">' : '<body>');
    return L.join('\n');
  };
  V.set = function (key, def) {
    window.SETS = window.SETS || {};
    var clips = {}, n = 1;
    def.clips.forEach(function (c) {
      c.timing = Object.assign({}, V.T, c.timing || {});
      if (c.suffix === undefined) c.suffix = V.SUF;
      c.file = c.file || 'index.html';
      clips[String(n++)] = c;
    });
    def.clips = clips;
    def.max = def.max || 20000;
    window.SETS[key] = def;
  };
})();
