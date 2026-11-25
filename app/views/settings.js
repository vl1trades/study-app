/* Settings (backup, restore, reset) and Help. */
(function () {
  "use strict";
  const SA = window.SA;
  const { esc, icon, fmtDate, plural } = SA.util;

  // ---------- Backup ----------
  SA.actions.export = function (app) {
    const states = {};
    SA.packs.list().forEach(e => { states[e.pack.id] = app.state(e.pack.id); });
    const data = SA.store.exportAll(states);
    const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    const a = document.createElement("a");
    const d = new Date(), pad = n => String(n).padStart(2, "0");
    a.href = URL.createObjectURL(blob);
    a.download = `study-app-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    app.settings.lastExport = Date.now(); app.saveSettings();
    app.ui.flash = { text: `Backup saved as ${a.download}. Keep it somewhere safe (OneDrive is fine).` };
    app.rerender();
  };
  SA.actions["import-pick"] = function () { const f = document.getElementById("import-file"); if (f) f.click(); };
  SA.actions["import-file"] = function (app, el) {
    const file = el.files && el.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = SA.store.parseBackup(String(reader.result));
        app.ui.pendingImport = { data, name: file.name };
      } catch (e) { app.ui.flash = { text: e.message, kind: "error" }; }
      app.rerender();
    };
    reader.onerror = () => { app.ui.flash = { text: "Couldn't read that file.", kind: "error" }; app.rerender(); };
    reader.readAsText(file);
  };

  function packTitle(id) { const e = SA.packs.get(id); return e ? e.pack.title : id + " (not installed)"; }

  SA.views.settings = {
    render(app) {
      const last = app.settings.lastExport;
      const pend = app.ui.pendingImport;
      const packs = SA.packs.list();
      const resetRows = packs.map(e => {
        const id = e.pack.id, st = app.state(id), asking = app.ui.confirm === "reset:" + id;
        return `<div class="row-link" style="cursor:default">
          <div class="row-main"><div class="row-title">${esc(e.pack.title)}</div>
            <div class="row-meta">${SA.store.hasProgress(st) ? `${plural(st.ev.length, "answer")} recorded · ${plural(st.hist.length, "round")} finished` : "No progress yet"}</div></div>
          <div class="row-side">${asking
            ? `<span class="confirm"><span>Erase all progress for this pack?</span><button class="link danger" data-act="reset-yes" data-v="${esc(id)}">Yes, erase</button><button class="link" data-act="reset-no">Cancel</button></span>`
            : `<button class="link danger" data-act="reset" data-v="${esc(id)}" ${SA.store.hasProgress(st) ? "" : "disabled style=\"opacity:.4\""}>Reset progress</button>`}</div>
        </div>`;
      }).join("");
      return {
        title: "Settings",
        main: `<div class="page narrow">
          ${SA.flash(app)}${SA.systemNotices()}
          <h1 class="page-title">Settings</h1>
          <section class="section">
            <div class="section-head"><h2>Backup</h2></div>
            <div class="panel">
              <p>Your progress (answers, mastery, rounds) is stored only in this browser. Clearing browser data erases it. A backup file lets you restore it, or move it to another browser.</p>
              <p class="small muted" style="margin-top:8px">${last ? `Last backup: ${fmtDate(last)}` : "No backup yet."}</p>
              ${pend
                ? `<div class="notice" style="border-style:solid"><div>Restore <b>${esc(pend.name)}</b>${fmtDate(pend.data.exportedAt) ? ` (from ${fmtDate(pend.data.exportedAt)})` : ""}? This replaces current progress for: ${Object.keys(pend.data.packs).map(id => esc(packTitle(id))).join(", ")}.
                    <div class="btn-row" style="margin-top:10px"><button class="btn primary" data-act="import-yes">Restore</button><button class="btn ghost" data-act="import-no">Cancel</button></div></div></div>`
                : `<div class="btn-row"><button class="btn primary" data-act="export">${icon("download")}Back up progress</button>
                    <button class="btn ghost" data-act="import-pick">${icon("upload")}Restore from backup…</button>
                    <input type="file" id="import-file" accept=".json,application/json" data-change="import-file" hidden></div>`}
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h2>Progress by pack</h2></div>
            <div class="list">${resetRows || `<div class="row-link">No packs installed.</div>`}</div>
          </section>
        </div>`
      };
    },
    onAction(app, act, el) {
      if (act === "reset") { app.ui.confirm = "reset:" + el.dataset.v; app.rerender(); }
      else if (act === "reset-no") { app.ui.confirm = null; app.rerender(); }
      else if (act === "reset-yes") {
        const id = el.dataset.v; SA.store.reset(id); delete app.states[id]; app.ui.confirm = null;
        app.ui.flash = { text: `Progress for ${packTitle(id)} was erased.` }; app.rerender();
      } else if (act === "import-no") { app.ui.pendingImport = null; app.rerender(); }
      else if (act === "import-yes") {
        const pend = app.ui.pendingImport; app.ui.pendingImport = null;
        if (!pend) return;
        const ids = Object.keys(pend.data.packs);
        ids.forEach(id => { app.states[id] = SA.store.importPack(id, pend.data.packs[id]); });
        app.ui.flash = { text: `Restored progress for ${plural(ids.length, "pack")}.` };
        app.rerender();
      }
    }
  };

  SA.views.help = {
    render() {
      return {
        title: "Help",
        main: `<div class="page narrow">
          <h1 class="page-title">Help</h1>
          <section class="section" id="add">
            <div class="section-head"><h2>Adding a study pack</h2></div>
            <div class="panel">
              <p>Packs are built in a Claude session from your own materials. The app itself has no AI and costs nothing to run.</p>
              <ol class="steps">
                <li>Put your notes, slides, study guide, handouts or photos of handwritten notes in <code>materials/&lt;pack-name&gt;/</code> inside this folder.</li>
                <li>Open a Claude Code session in this folder and ask it to build a study pack from them. Mention the course, the exam date and the test format if you know them.</li>
                <li>Claude drafts the topic outline first. Check it, fix anything it got wrong, and approve it.</li>
                <li>Claude writes the concepts, questions and flashcards, runs the pack checker, and re-checks the answer keys.</li>
                <li>The new pack is added to <code>packs/manifest.js</code>. Refresh this page and it appears on Home.</li>
              </ol>
              <p class="small muted" style="margin-top:12px">To add more questions to an existing pack later, ask for them in a new session. Your progress on existing questions is kept.</p>
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h2>How mastery works</h2></div>
            <div class="panel">
              <ul class="steps">
                <li><b>Answer from memory first.</b> The answer stays hidden until you commit.</li>
                <li><b>Rate yourself honestly.</b> GOT IT only if you could explain it to a friend.</li>
                <li><b>Mastered</b> means two correct answers in a row that you rated GOT IT. One correct answer is <b>Getting there</b>.</li>
                <li>A wrong answer or I NEED MORE PRACTICE marks the concept <b>Needs practice</b>. It comes back later in the round with a different question, and moves to the front of your next quiz.</li>
                <li>Written answers count per concept: a concept only gets credit if you hit its checklist points. Skipping straight to the answer counts as a miss.</li>
                <li>Opening a page or reading an explanation never counts as progress.</li>
              </ul>
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h2>Keyboard shortcuts</h2></div>
            <div class="panel">
              <ul class="steps">
                <li><kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> pick an option · <kbd>Enter</kbd> check your answer</li>
                <li><kbd>G</kbd> GOT IT · <kbd>P</kbd> I NEED MORE PRACTICE</li>
              </ul>
            </div>
          </section>
        </div>`
      };
    }
  };
})();
