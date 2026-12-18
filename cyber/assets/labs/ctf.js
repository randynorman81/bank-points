/* Lab: Capture the Flag. Each flag is checked by its SHA-256 hash, so the answers are not stored here in plain text. */
CYBER.register({
  render: function (el, api) {
    var CH = [
      { id: "c1", title: "Challenge 1: Base64", art: "U0NTe2Jhc2U2NF9pc19ub3RfYV9zZWNyZXR9", how: "Decode the Base64 text. The flag starts with SCS{.",
        h: "b1bf24d236d54e3d013f445c758889a848c3dae03c27d0a2209027f17a5951e2" },
      { id: "c2", title: "Challenge 2: Hex", art: "5343537b6865785f69735f6a7573745f62797465737d", how: "Each pair of hex digits is one character (for example 53 = S). Decode the pairs.",
        h: "b632299f61f833584fc6b3c4e9803bfb1a85f218a05890fba1b6f4f6c95243d7" },
      { id: "c3", title: "Challenge 3: URL encoding", art: "SCS%7Burl_encoding_is_reversible%7D", how: "Percent codes like %7B stand for one character. Decode the whole text.",
        h: "2ecf30fe24c88145d81a66693912b6eb48679e5bfca861113a0a5e444701d1dd" },
      { id: "c4", title: "Challenge 4: ROT13", art: "FPF{ebg13_vf_n_pvcure}", how: "ROT13 rotates each letter 13 places. Applying it twice gives back the original.",
        h: "793ee568451e7d85e4f40a69ca5273abf1375ef55e857810a5186edc824801da" },
      { id: "c5", title: "Challenge 5: Crack a hash", art: "a5055bbfef782d417823b27963363a96ccd48a9df697398805c6eaa8d30eddd7", how: "This is the SHA-256 hash of a single lowercase word. Find the word (the same method as the Passwords lab), then submit it wrapped as SCS{word}.",
        h: "fe5b072e86c9000ce60a9cc060152b8d785ea8724899a3e0e9906b4c8faeafff" }
    ];

    function rot13(s) {
      return s.replace(/[a-zA-Z]/g, function (c) {
        var b = c <= "Z" ? 65 : 97;
        return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b);
      });
    }
    function hexDecode(s) {
      var clean = s.replace(/\s+/g, "");
      var out = "";
      for (var i = 0; i < clean.length; i += 2) out += String.fromCharCode(parseInt(clean.substr(i, 2), 16));
      return out;
    }
    function b64Decode(s) {
      var bin = atob(s.trim());
      try { return decodeURIComponent(escape(bin)); } catch (e) { return bin; }
    }

    el.innerHTML =
      '<h2>Capture the Flag</h2>' +
      '<p class="cy-lead">Each challenge hides a flag in the format <code class="cy-code">SCS{...}</code>. Decode it, then type the whole flag in the box and check it. The toolbox below can help. Nothing you type leaves this page.</p>' +
      '<div class="cy-panel"><h3 style="margin-top:0;color:#e6edf5">Toolbox</h3>' +
        '<textarea id="ct-tin" class="cy-in" rows="2" style="width:100%;font-family:var(--mono)" placeholder="Paste any text to decode or transform"></textarea>' +
        '<div class="cy-row" style="margin-top:8px"><button class="cy-btn" type="button" data-tool="b64">Base64 decode</button><button class="cy-btn" type="button" data-tool="hex">Hex decode</button><button class="cy-btn" type="button" data-tool="url">URL decode</button><button class="cy-btn" type="button" data-tool="rot">ROT13</button></div>' +
        '<div class="cy-pre" id="ct-tout" style="min-height:40px">Output appears here.</div></div>' +
      '<div id="ct-list"></div>';

    var done = {};
    var list = document.getElementById("ct-list");
    list.innerHTML = CH.map(function (c) {
      return '<div class="cy-panel" data-c="' + c.id + '"><h3 style="margin:0 0 6px;color:#e6edf5">' + api.esc(c.title) + '</h3>' +
        '<p class="cy-note" style="margin:0 0 8px">' + api.esc(c.how) + '</p>' +
        '<div class="cy-pre">' + api.esc(c.art) + '</div>' +
        '<div class="cy-row"><input class="cy-in" data-flag="' + c.id + '" placeholder="SCS{...}" autocomplete="off"><button class="cy-btn go" type="button" data-submit="' + c.id + '">Submit flag</button><span class="cy-note" data-res="' + c.id + '"></span></div></div>';
    }).join("");

    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-submit]");
      if (!b) return;
      var id = b.getAttribute("data-submit");
      var c = CH.filter(function (x) { return x.id === id; })[0];
      var v = list.querySelector('input[data-flag="' + id + '"]').value;
      var res = list.querySelector('[data-res="' + id + '"]');
      if (done[id]) { res.innerHTML = '<span class="cy-ok">Already solved.</span>'; return; }
      api.sha256(v.trim()).then(function (h) {
        if (h === c.h) {
          done[id] = true;
          res.innerHTML = '<span class="cy-ok">Correct flag!</span>';
          list.querySelector('input[data-flag="' + id + '"]').disabled = true;
          api.done(id);
        } else res.innerHTML = '<span class="cy-bad">Not the flag.</span> Check the decoding and the exact spelling.';
      });
    });
    list.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.matches("input[data-flag]")) {
        var b = list.querySelector('button[data-submit="' + e.target.getAttribute("data-flag") + '"]');
        if (b) b.click();
      }
    });

    document.getElementById("ct-tin").closest(".cy-panel").addEventListener("click", function (e) {
      var t = e.target.closest("button[data-tool]");
      if (!t) return;
      var s = document.getElementById("ct-tin").value;
      var outBox = document.getElementById("ct-tout");
      var kind = t.getAttribute("data-tool");
      try {
        var r = kind === "b64" ? b64Decode(s) : kind === "hex" ? hexDecode(s) : kind === "url" ? decodeURIComponent(s) : rot13(s);
        outBox.textContent = r;
      } catch (err) { outBox.textContent = "That input does not decode with this method."; }
    });
  }
});
