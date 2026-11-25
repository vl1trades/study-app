/* App shell, router and event wiring. */
(function () {
  "use strict";
  const SA = window.SA;
  const { esc, icon, logo, examLabel, dayGroup, plural } = SA.util;
  const E = SA.engine;

  const app = {
    states: {},
    settings: SA.store.settings(),
    ui: { open: {}, confirm: null, flash: null },
    route: null,
    state(id) { return this.states[id] || (this.states[id] = SA.store.load(id)); },
    save(id) { SA.store.save(id, this.state(id)); },
    saveSettings() { SA.store.saveSettings(this.settings); },
    go(hash) { if (location.hash === hash) render(); else location.hash = hash; },
    rerender: () => render(false)
  };
  SA.app = app;

  // ---------- Router ----------
  function parse() {
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { view: "home" };
    if (parts[0] === "packs") return { view: "packs" };
    if (parts[0] === "settings") return { view: "settings" };
    if (parts[0] === "help") return { view: "help" };
    if (parts[0] === "p" && parts[1]) {
      const id = parts[1];
      if (!SA.packs.get(id)) return { view: "missing", id };
      if (!parts[2]) return { view: "pack", id, ctx: "overview" };
      if (parts[2] === "quiz" && parts[3] === "play") return { view: "quizPlay", id, ctx: "quiz" };
      if (parts[2] === "quiz") return { view: "quizSetup", id, ctx: "quiz" };
    }
    return { view: "missing" };
  }

  // ---------- Shell ----------
  function sidebar(r) {
    const item = (href, ic, label, on) => `<a class="nav-item${on ? " active" : ""}" href="${href}" title="${label}"${on ? ' aria-current="page"' : ""}>${icon(ic)}<span>${label}</span></a>`;
    const inPacks = r.view === "packs" || !!r.id;
    return `<nav class="sidebar" aria-label="Main">
      <div class="brand"><span class="mark">${logo}</span><span class="name">Study App</span>
        <button class="collapse" data-act="collapse" title="Collapse sidebar" aria-label="Collapse sidebar">${icon("left")}</button></div>
      <div class="nav">
        ${item("#/", "home", "Home", r.view === "home")}
        ${item("#/packs", "packs", "Study packs", inPacks)}
      </div>
      <div class="nav bottom">
        ${item("#/settings", "settings", "Settings", r.view === "settings")}
        ${item("#/help", "help", "Help", r.view === "help")}
      </div>
    </nav>`;
  }
  function tabbar(r) {
    const t = (href, ic, label, on) => `<a href="${href}" class="${on ? "active" : ""}">${icon(ic)}<span>${label}</span></a>`;
    return `<nav class="tabbar" aria-label="Main">
      ${t("#/", "home", "Home", r.view === "home")}
      ${t("#/packs", "packs", "Packs", r.view === "packs" || !!r.id)}
      ${t("#/settings", "settings", "Settings", r.view === "settings")}
      ${t("#/help", "help", "Help", r.view === "help")}
    </nav>`;
  }
  function ctxPanel(r) {
    const entry = SA.packs.get(r.id), p = entry.pack, st = app.state(r.id);
    const exam = p.examDate ? examLabel(p.examDate) : null;
    const link = (key, ic, label, href) => `<a class="ctx-item${r.ctx === key ? " active" : ""}" href="${href}"${r.ctx === key ? ' aria-current="page"' : ""}>${icon(ic)}${label}</a>`;
    const soon = (ic, label) => `<span class="ctx-item soon" aria-disabled="true">${icon(ic)}${label}<span class="soon-tag">Soon</span></span>`;
    const recent = st.hist.slice(-8).reverse();
    let groups = "", last = null;
    recent.forEach(h => {
      const g = dayGroup(h.t);
      if (g !== last) { groups += `<div class="ctx-label">${g}</div>`; last = g; }
      groups += `<div class="row"><span>${esc(h.label || SA.util.MODE[h.mode] || "Quiz")}${h.round > 1 ? ` · round ${h.round}` : ""}</span><b>${h.pct}%</b></div>`;
    });
    return `<aside class="ctx" aria-label="${esc(p.title)}">
      <a class="back" href="#/packs">${icon("left")}All packs</a>
      <div class="ctx-title">${esc(p.title)}</div>
      <div class="ctx-sub">${esc([p.course, exam].filter(Boolean).join(" · "))}</div>
      <div class="ctx-label">Pack</div>
      ${link("overview", "overview", "Overview", `#/p/${p.id}`)}
      <div class="ctx-label">Practice</div>
      ${link("quiz", "quiz", "Quizzes", `#/p/${p.id}/quiz`)}
      ${soon("test", "Practice tests")}
      ${soon("cards", "Flashcards")}
      <div class="ctx-label">Learn</div>
      ${soon("guide", "Study guide")}
      ${soon("progress", "Progress")}
      ${soon("materials", "Materials")}
      ${recent.length ? `<div class="ctx-recent">${groups}</div>` : ""}
    </aside>`;
  }

  // ---------- Render ----------
  const root = document.getElementById("app");
  let lastKey = null;
  function render(scrollTop) {
    const r = (app.route = parse());
    const view = SA.views[r.view] || SA.views.missing;
    let out;
    try { out = view.render(app, r); }
    catch (e) { console.error(e); out = { title: "Something went wrong", main: `<div class="page"><h1 class="page-title">Something went wrong</h1><p class="page-sub">${esc(e.message)}</p><p class="section"><a class="btn" href="#/">Go home</a></p></div>` }; }
    const hasCtx = !!r.id && SA.packs.get(r.id) && !out.noCtx;
    root.innerHTML = `<div class="shell${hasCtx ? " has-ctx" : ""}${app.settings.sbCollapsed ? " sb-collapsed" : ""}">
      ${sidebar(r)}
      ${hasCtx ? ctxPanel(r) : ""}
      <main class="main" id="main" tabindex="-1">${out.main}</main>
      ${tabbar(r)}
    </div>`;
    document.title = (out.title ? out.title + " · " : "") + "Study App";
    const key = location.hash;
    if (scrollTop !== false && key !== lastKey) { window.scrollTo(0, 0); }
    lastKey = key;
    if (view.after) view.after(app, r);
  }

  // ---------- Events ----------
  function viewFor() { return SA.views[(app.route || {}).view] || {}; }
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return;
    const act = el.dataset.act;
    if (act === "collapse") { app.settings.sbCollapsed = !app.settings.sbCollapsed; app.saveSettings(); render(false); return; }
    if (SA.actions[act]) { e.preventDefault(); SA.actions[act](app, el, e); return; }
    const v = viewFor();
    if (v.onAction) { e.preventDefault(); v.onAction(app, act, el, e); }
  });
  document.addEventListener("change", e => {
    const el = e.target.closest("[data-change]");
    if (!el) return;
    const act = el.dataset.change;
    if (SA.actions[act]) { SA.actions[act](app, el, e); return; }
    const v = viewFor();
    if (v.onChange) v.onChange(app, act, el, e);
  });
  document.addEventListener("input", e => {
    const v = viewFor();
    if (v.onInput && e.target.dataset.input) v.onInput(app, e.target.dataset.input, e.target, e);
  });
  document.addEventListener("keydown", e => {
    const v = viewFor();
    if (v.onKey) v.onKey(app, e);
  });
  window.addEventListener("hashchange", () => render());

  SA.actions = SA.actions || {};
  SA.views = SA.views || {};
  SA.views.missing = {
    render: (a, r) => ({
      title: "Not found", noCtx: true,
      main: `<div class="page narrow"><h1 class="page-title">${r.id ? "Pack not found" : "Page not found"}</h1>
        <p class="page-sub">${r.id ? `There's no study pack called <code>${esc(r.id)}</code>. It may have been removed from <code>packs/manifest.js</code>.` : "That link doesn't go anywhere."}</p>
        <p class="section"><a class="btn primary" href="#/">Go home</a></p></div>`
    })
  };

  // ---------- Start ----------
  SA.packs.loadAll(window.PACK_MANIFEST || [], () => render());
  SA.render = render;
  SA.plural = plural;
  SA.E = E;
})();
