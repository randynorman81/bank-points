/* shared by the gallery and the full-screen preview */
window.THEME_UI = {
  /* put a theme on a page shown in a same-site frame (again after every page change) */
  apply(frame, t) {
    const doc = frame.contentDocument;
    if (!doc || !doc.head || doc.URL === "about:blank") return;
    let link = doc.getElementById("theme-fonts"), style = doc.getElementById("theme-css");
    if (!style) {
      link = doc.createElement("link"); link.rel = "stylesheet"; link.id = "theme-fonts";
      style = doc.createElement("style"); style.id = "theme-css";
      doc.head.append(link, style);
    }
    link.href = SITE_THEMES.fontLink(t);
    style.textContent = SITE_THEMES.css(t);
  },
  download(t) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([SITE_THEMES.file(t)], { type: "text/css" }));
    a.download = "schs-theme-" + t.id + ".css";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
};
