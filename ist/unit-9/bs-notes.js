/* Unit 6 (Bootstrap) notes: runs a real Bootstrap page inside a lab frame.
   bsLab.open(frame, headHtml, bodyHtml, done) writes the page, waits for it to load,
   then calls done(doc, loaded). loaded is true only when Bootstrap's CSS really applied. */
(function () {
  var CDN = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css";
  window.bsLab = {
    CDN: CDN,
    LINK: '<link rel="stylesheet" href="' + CDN + '">',
    open: function (frame, headHtml, bodyHtml, done) {
      frame.onload = function () {
        frame.onload = null;
        var d = frame.contentDocument;
        var probe = d ? d.querySelector("[data-probe]") : null;
        /* .d-none is a Bootstrap class: it hides the probe only when Bootstrap's CSS has loaded */
        var loaded = !!probe && getComputedStyle(probe).display === "none";
        if (done) done(d, loaded);
      };
      frame.srcdoc = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        (headHtml || "") + '<style>body{margin:0}</style></head><body>' +
        '<span data-probe class="d-none"></span>' + (bodyHtml || "") + '</body></html>';
    }
  };
})();
