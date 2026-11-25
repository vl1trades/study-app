/* Home (dashboard) and the study pack list. */
(function () {
  "use strict";
  const SA = window.SA;
  const E = SA.engine;
  const { esc, icon, examLabel, daysUntil, greeting, plural, fmtDate } = SA.util;

  // Mastery summary shared by several views.
  SA.packStats = function (app, id) {
    const { idx } = SA.packs.get(id), st = app.state(id);
    const ids = idx.conceptIds;
    const k = E.counts(st, ids);
    return { k, total: ids.length, pct: ids.length ? Math.round(k.mastered / ids.length * 100) : 0, weak: ids.filter(c => E.isWeak(st, c)).length };
  };
  SA.bar = function (k, total, cls) {
    const seg = (n, c) => (n ? `<i class="${c}" style="width:${n / total * 100}%"></i>` : "");
    return `<div class="bar${cls ? " " + cls : ""}" role="img" aria-label="${k.mastered} mastered, ${k.learning} getting there, ${k.practice} need practice, ${k.new} not attempted">${seg(k.mastered, "mastered")}${seg(k.learning, "learning")}${seg(k.practice, "practice")}</div>`;
  };
  SA.flash = function (app) {
    const f = app.ui.flash; app.ui.flash = null;
    return f ? `<div class="notice${f.kind === "error" ? " error" : ""}" role="status">${esc(f.text)}</div>` : "";
  };
  SA.systemNotices = function () {
    const errs = SA.packs.registry.errors;
    let out = "";
    if (!SA.store.available()) out += `<div class="notice error">This browser is blocking local storage, so progress can't be saved. Try Chrome or Edge, or check that site data isn't blocked for local files.</div>`;
    if (errs.length) out += `<div class="notice error"><div><b>Some study packs couldn't be loaded.</b><br>${errs.map(esc).join("<br>")}</div></div>`;
    return out;
  };

  function packRow(app, entry) {
    const p = entry.pack, s = SA.packStats(app, p.id);
    const exam = p.examDate && daysUntil(p.examDate) >= 0 ? `<span class="pill accent">${esc(examLabel(p.examDate))}</span>` : "";
    const nq = p.questions.length;
    return `<a class="row-link" href="#/p/${esc(p.id)}">
      <div class="row-main">
        <div class="row-title">${esc(p.title)}</div>
        <div class="row-meta">${esc([p.course, plural(s.total, "concept"), plural(nq, "question")].filter(Boolean).join(" · "))}</div>
      </div>
      <div class="row-side">${exam}<div class="mini-bar">${SA.bar(s.k, s.total, "thin")}</div><span>${s.pct}% mastered</span>${icon("right", "chev")}</div>
    </a>`;
  }
  SA.packRows = function (app) {
    const list = SA.packs.list();
    return `<div class="list">${list.map(e => packRow(app, e)).join("")}
      <a class="row-link row-add" href="#/help#add">${icon("plus")}<div class="row-main"><div class="row-title" style="font-weight:500">Add a study pack</div><div class="row-meta">Build one from your notes in a Claude session</div></div></a>
    </div>`;
  };

  // Pick the single most useful next step across all packs.
  function pickNext(app) {
    const now = Date.now(), list = SA.packs.list();
    if (!list.length) return null;
    const withNa = list.map(e => ({ e, na: E.nextAction(e.idx, app.state(e.pack.id), now), st: app.state(e.pack.id) }));
    const resume = withNa.find(x => x.na.kind === "resume");
    if (resume) return resume;
    const upcoming = withNa.filter(x => x.e.pack.examDate && daysUntil(x.e.pack.examDate) >= 0)
      .sort((a, b) => daysUntil(a.e.pack.examDate) - daysUntil(b.e.pack.examDate));
    if (upcoming.length) return upcoming[0];
    const recent = withNa.filter(x => x.st.hist.length).sort((a, b) => b.st.hist[b.st.hist.length - 1].t - a.st.hist[a.st.hist.length - 1].t);
    return recent[0] || withNa[0];
  }
  SA.nextCard = function (app, x, compact) {
    const p = x.e.pack, na = x.na, id = esc(p.id);
    let h, d, btn;
    if (na.kind === "resume") {
      h = compact ? "Pick up where you left off" : `Pick up where you left off in ${esc(p.title)}`;
      d = `${esc(na.label || "Quiz")} · question ${na.i + 1} of ${na.n}`;
      btn = `<a class="btn primary lg" href="#/p/${id}/quiz/play">${icon("play")}Resume</a>`;
    } else if (na.kind === "weak") {
      h = "Practise your weak spots";
      d = `${plural(na.weak, "concept")} ${na.weak === 1 ? "needs" : "need"} another look${compact ? "" : " in " + esc(p.title)}. You'll get fresh questions on each.`;
      btn = `<button class="btn primary lg" data-act="quick-start" data-pack="${id}" data-kind="weak">${icon("play")}Start weak-areas quiz</button>`;
    } else if (na.kind === "study") {
      const started = SA.packStats(app, p.id).k.new < SA.packStats(app, p.id).total;
      h = started ? (compact ? "Keep going" : `Keep going with ${esc(p.title)}`) : (compact ? "Start studying" : `Start studying ${esc(p.title)}`);
      d = `${plural(na.fresh, "concept")} you haven't tried yet${na.weak ? `, plus ${na.weak} to revisit` : ""}. Answer from memory first.`;
      btn = `<button class="btn primary lg" data-act="quick-start" data-pack="${id}" data-kind="mixed">${icon("play")}Start a quiz</button>`;
    } else if (na.kind === "due") {
      h = "Time for a refresh";
      d = `${plural(na.due, "mastered concept")} ${na.due === 1 ? "hasn't" : "haven't"} been seen in a while.`;
      btn = `<button class="btn primary lg" data-act="quick-start" data-pack="${id}" data-kind="mixed">${icon("play")}Start a review quiz</button>`;
    } else {
      h = "Everything here is mastered";
      d = "A mixed quiz now and then keeps it that way.";
      btn = `<button class="btn primary lg" data-act="quick-start" data-pack="${id}" data-kind="mixed">${icon("play")}Start a mixed quiz</button>`;
    }
    return `<section class="next" aria-label="Recommended next step"><div><div class="eyebrow">Next up</div><h3 style="margin-top:6px">${h}</h3><p>${d}</p></div>${btn}</section>`;
  };

  function backupReminder(app) {
    const any = SA.packs.list().some(e => SA.store.hasProgress(app.state(e.pack.id)));
    if (!any) return "";
    const last = app.settings.lastExport;
    if (last && Date.now() - last < 7 * SA.engine.DAY) return "";
    return `<div class="notice">${icon("download")}<span>Your progress is saved only in this browser. ${last ? `Last backup: ${fmtDate(last)}.` : "You haven't made a backup yet."} <button class="link" data-act="export">Back up now</button></span></div>`;
  }

  SA.views.home = {
    render(app) {
      const list = SA.packs.list(), x = pickNext(app);
      return {
        title: "Home",
        main: `<div class="page">
          ${SA.flash(app)}${SA.systemNotices()}
          <div class="eyebrow">${greeting()}</div>
          <h1 class="page-title" style="margin-top:8px">What are we studying today?</h1>
          ${x ? SA.nextCard(app, x) : ""}
          ${backupReminder(app)}
          <section class="section">
            <div class="section-head"><h2>Your study packs</h2></div>
            ${list.length ? SA.packRows(app) : `<div class="panel"><h3>No study packs yet</h3><p class="muted" style="margin-top:6px">A study pack holds the concepts, questions and flashcards for one course or exam. <a class="link" href="#/help#add">How to add one</a></p></div>`}
          </section>
        </div>`
      };
    }
  };

  SA.views.packs = {
    render(app) {
      return {
        title: "Study packs",
        main: `<div class="page">
          ${SA.flash(app)}${SA.systemNotices()}
          <h1 class="page-title">Study packs</h1>
          <p class="page-sub">One pack per course or exam. Each pack is built in a Claude session from your own materials.</p>
          <section class="section">${SA.packRows(app)}</section>
        </div>`
      };
    }
  };

  // Start a quiz straight from a "next up" card.
  SA.actions["quick-start"] = function (app, el) {
    const id = el.dataset.pack, kind = el.dataset.kind;
    SA.quiz.start(app, id, SA.quiz.presetOpts(app, id, kind));
  };
})();
