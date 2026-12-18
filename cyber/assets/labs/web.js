/* Lab: Web Attacks. Everything here is simulated in the browser. Nothing is sent to a server, and no script from a payload is run. */
CYBER.register({
  render: function (el, api) {
    var USERS = [
      { username: "alice", password: "apple123", role: "student" },
      { username: "bob", password: "hunter2", role: "student" },
      { username: "admin", password: "Tr0ub4dor&3", role: "admin" }
    ];

    el.innerHTML =
      '<h2>Web Attacks</h2>' +
      '<p class="cy-lead">Many web apps build database commands by pasting user input into text. If the input contains SQL syntax, it can change the command. That is <strong>SQL injection</strong>. A related problem, <strong>cross-site scripting (XSS)</strong>, happens when a page shows user input as code instead of text.</p>' +

      '<h3>Lab 1: SQL injection on a simulated login</h3>' +
      '<p>This login page builds its query by joining your text into the SQL. The database in this lab has three users. You do not know the admin password. Try to log in as <strong>admin</strong> anyway.</p>' +
      '<div class="cy-panel">' +
        '<div class="cy-row" style="margin-bottom:10px"><button class="cy-btn" type="button" data-mode="vuln">Vulnerable code</button><button class="cy-btn" type="button" data-mode="safe">Parameterized code (the fix)</button><span class="cy-note" id="sq-mode"></span></div>' +
        '<div class="cy-row"><input class="cy-in" id="sq-u" placeholder="username" autocomplete="off" value="alice"><input class="cy-in" id="sq-p" placeholder="password" autocomplete="off" value="apple123"><button class="cy-btn go" type="button" id="sq-go">Log in</button></div>' +
        '<h4 style="margin:14px 0 6px;color:#9fb3c8;font:700 12px var(--mono);text-transform:uppercase">The SQL the app builds</h4>' +
        '<div class="cy-pre" id="sq-sql"></div>' +
        '<div id="sq-out" class="cy-note"></div>' +
      '</div>' +
      '<p class="cy-note">Users in this database: alice, bob, and admin. Try a normal login first (alice / apple123), then try to break in.</p>' +
      '<div class="cy-panel"><h4 style="margin:0 0 8px;color:#9fb3c8;font:700 12px var(--mono);text-transform:uppercase">Table: users</h4>' +
        '<table class="cy-table"><tr><th>username</th><th>password</th><th>role</th></tr>' +
        USERS.map(function (x) { return "<tr><td><code>" + x.username + "</code></td><td><code>" + api.esc(x.password) + "</code></td><td>" + x.role + "</td></tr>"; }).join("") +
        '</table></div>' +
      '<div class="cy-note"><strong>Hints:</strong> a single quote <code class="cy-code">\'</code> ends the text early. <code class="cy-code">--</code> starts a comment, which ignores the rest of the SQL. <code class="cy-code">OR \'1\'=\'1</code> is always true.</div>' +

      '<h3>Lab 2: Cross-site scripting (XSS)</h3>' +
      '<p>A comment board stores what people post. If it puts that text into the page as HTML, anyone can add markup that the browser treats as code. This lab does <em>not</em> run anything. It shows you the difference between raw HTML and encoded text.</p>' +
      '<div class="cy-panel"><div class="cy-row"><input class="cy-in" id="xs-in" autocomplete="off" value="Nice lab! <img src=x onerror=&quot;alert(1)&quot;>"><button class="cy-btn" type="button" id="xs-raw">Post as raw HTML</button><button class="cy-btn go" type="button" id="xs-enc">Post encoded (safe)</button></div>' +
      '<h4 style="margin:14px 0 6px;color:#9fb3c8;font:700 12px var(--mono);text-transform:uppercase">What the page shows</h4><div id="xs-out"></div></div>' +

      '<h3>How the fixes work</h3>' +
      '<ul><li><strong>Parameterized queries:</strong> the code sends the SQL with <code class="cy-code">?</code> placeholders and sends the user text separately. The database never treats the text as SQL. This is what the "Parameterized" button shows.</li>' +
      '<li><strong>Output encoding:</strong> turn <code class="cy-code">&lt;</code> into <code class="cy-code">&amp;lt;</code> before showing text, so the browser shows it as text. Frameworks do this for you, but raw <code class="cy-code">innerHTML</code> skips it.</li>' +
      '<li><strong>Input rules:</strong> limit what a field accepts. This helps, but it is not enough on its own.</li></ul>' +
      '<div class="cy-pre">// Vulnerable (text joined into the SQL):\nsql = "SELECT * FROM users WHERE username = \'" + user + "\'"\n\n// Fixed (the database receives the text as data only):\nsql = "SELECT * FROM users WHERE username = ?"\ndb.run(sql, [user])</div>';

    var mode = "vuln";
    var seen = { tauto: false, comment: false, safe: false, enc: false };

    function setMode(m) {
      mode = m;
      el.querySelectorAll("button[data-mode]").forEach(function (b) { b.classList.toggle("sel", b.getAttribute("data-mode") === m); b.style.borderColor = b.getAttribute("data-mode") === m ? "#5ee6a8" : ""; });
      document.getElementById("sq-mode").textContent = m === "vuln" ? "Mode: string concatenation (vulnerable)" : "Mode: parameterized (safe)";
      runLogin();
    }

    // Simulated login. The vulnerable path builds the SQL text the way a bad app would, then applies the three
    // patterns this lab teaches. The parameterized path treats the inputs as plain data.
    function runLogin() {
      var u = document.getElementById("sq-u").value;
      var p = document.getElementById("sq-p").value;
      var sqlEl = document.getElementById("sq-sql");
      var out = document.getElementById("sq-out");
      var row = null, why = "", pattern = "";
      if (mode === "safe") {
        sqlEl.textContent = "SELECT * FROM users WHERE username = ? AND password = ?\n-- values sent separately as data: " + JSON.stringify([u, p]);
        row = USERS.filter(function (x) { return x.username === u && x.password === p; })[0] || null;
        if (row) why = "Exact match. Logged in as " + row.username + ".";
        else {
          why = "No user has that username and password. The attack text was treated as plain data, so it cannot change the SQL.";
          if (/'|--|\bor\b/i.test(u + p)) { seen.safe = true; }
        }
      } else {
        var sql = "SELECT * FROM users WHERE username = '" + u + "' AND password = '" + p + "'";
        sqlEl.textContent = sql;
        var comment = /'\s*(--|#)/.test(u) || /'\s*(--|#)/.test(p);
        var tauto = /'\s*or\s*'?1'?\s*=\s*'?1/i.test(u + p);
        if (comment) {
          // The text after the comment marker is ignored, so the password check disappears.
          var name = u.split("'")[0];
          row = USERS.filter(function (x) { return x.username === name; })[0] || null;
          pattern = "comment";
          why = row ? "The comment (--) removed the password check. The database matched only the username, so you logged in as " + row.username + " without the password."
                    : "The comment removed the password check, but no user matched the username part.";
          if (row) seen.comment = true;
        } else if (tauto) {
          // WHERE ... OR '1'='1' is always true, so every row matches. The app takes the first row.
          row = USERS[0];
          pattern = "tautology";
          why = "The condition became always true (' OR '1'='1), so every row matched. The app logged in the first row returned: " + row.username + ".";
          seen.tauto = true;
        } else {
          row = USERS.filter(function (x) { return x.username === u && x.password === p; })[0] || null;
          why = row ? "Normal login as " + row.username + ". Try the attack patterns next." : "Login failed. The username or password is wrong.";
        }
      }
      if (row) out.innerHTML = '<span class="cy-ok">Logged in as ' + api.esc(row.username) + " (" + row.role + ").</span> " + api.esc(why);
      else out.innerHTML = '<span class="cy-bad">Login failed.</span> ' + api.esc(why);
      if (row && row.username === "admin" && mode === "vuln") out.innerHTML += ' <span class="cy-ok">You reached the admin account.</span>';
      if (pattern === "tautology") api.done("sqli-tautology");
      if (pattern === "comment") api.done("sqli-comment");
      if (mode === "safe" && seen.safe) api.done("sqli-fixed");
    }

    el.querySelectorAll("button[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); });
    });
    document.getElementById("sq-go").addEventListener("click", runLogin);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.target.id === "sq-u" || e.target.id === "sq-p")) runLogin(); });
    setMode("vuln");

    // XSS: show the text, never execute it.
    var xout = document.getElementById("xs-out");
    function showRaw() {
      var s = document.getElementById("xs-in").value;
      var parts = s.split(/(<[^>]*>)/).map(function (p) {
        return /^<[^>]*>$/.test(p) ? '<span class="cy-hit">' + api.esc(p) + "</span>" : api.esc(p);
      }).join("");
      xout.innerHTML = '<p class="cy-warn">Raw HTML (dangerous): the highlighted parts are markup the browser would run as code. This lab shows them and does not run them.</p>' +
        '<div class="cy-pre">' + parts + "</div>";
      seen.raw = true;
      if (seen.enc) api.done("xss-encode");
    }
    function showEnc() {
      var s = document.getElementById("xs-in").value;
      xout.innerHTML = '<p class="cy-ok">Encoded (safe): the browser shows the characters as text, and nothing runs.</p>' +
        '<div class="cy-pre">' + api.esc(s) + '</div>' +
        '<p class="cy-note">Encoding turned &lt; into &amp;lt; (shown as &lt; in the box above), so the browser displays the markup instead of acting on it.</p>';
      seen.enc = true;
      if (seen.raw) api.done("xss-encode");
    }
    document.getElementById("xs-raw").addEventListener("click", showRaw);
    document.getElementById("xs-enc").addEventListener("click", showEnc);
  }
});
