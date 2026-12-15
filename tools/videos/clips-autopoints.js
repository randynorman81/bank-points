/* Auto arrows for the Unit 3 clips (3.2 to 3.9). Any step that has no hand-written arrows gets:
   an outline + arrow on the code it just typed (labelled with the step's own chapter name),
   and, when it adds a new element to the page, an arrow on that element in the preview.
   Popups are moved to the left so they never cover the page preview. */
(function () {
  var SETS = window.SETS || {};
  Object.keys(SETS).forEach(function (key) {
    if (key === 'n31') return;
    var set = SETS[key];
    Object.keys(set.clips).forEach(function (n) {
      var clip = set.clips[n];
      (clip.steps || []).forEach(function (st) {
        if (st.pop) st.pop.side = 'left';
        if (st.points && st.points.length) return;
        var ins = st.insert || '';
        var frag = '';
        ins.split('\n').forEach(function (ln) { if (!frag && ln.trim()) frag = ln.trim(); });
        if (!frag) return;
        if (frag.length > 54) frag = frag.slice(0, 54);
        var label = st.concept || 'What you just typed';
        var pts = [{ at: frag, sub: frag, label: label, t: 400, d: 2800 }];
        if (st.preview !== false && !st.after && !st.erase && ins.charAt(0) === '\n' && frag.charAt(0) === '<' && !/^<(link|title|meta)/i.test(frag)) {
          pts.push({ target: 'view', sel: 'body > :last-child', label: 'New on the page', t: 3500, d: 2600 });
        }
        st.points = pts;
      });
    });
  });
})();
