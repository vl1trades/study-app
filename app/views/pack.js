/* Pack overview: next step, the three practice tools, mastery, topics. */
(function () {
  "use strict";
  const SA = window.SA;
  const E = SA.engine;
  const { esc, icon, examLabel, daysUntil, plural, fmtDate } = SA.util;

  function topicRows(app, entry) {
    const { idx, pack } = entry, st = app.state(pack.id);
    const roots = E.rootTopics(idx);
    return roots.map(tid => {
      const t = idx.topic[tid], ids = E.conceptsIn(idx, [tid]), k = E.counts(st, ids);
      const key = pack.id + ":" + tid, open = !!app.ui.open[key];
      return `<div class="topic${open ? " open" : ""}">
        <button class="topic-head" data-act="toggle-topic" data-v="${esc(key)}" aria-expanded="${open}">
          <span class="topic-code">${esc(t.code || "")}</span>
          <span class="topic-name">${esc(t.title)}</span>
          <span class="topic-count"><b>${k.mastered}</b>/${ids.length} mastered</span>
          ${icon("right", "caret")}
        </button>
        ${SA.bar(k, ids.length || 1, "thin")}
        ${open ? `<div class="topic-body">
          <div class="terms">${ids.map(cid => `<span class="term t-${E.stateOf(st, cid)}" title="${esc(E.ST_LABEL[E.stateOf(st, cid)])}">${esc(idx.concept[cid].term)}</span>`).join("")}</div>
          <button class="btn" data-act="quiz-topic" data-v="${esc(tid)}">${icon("quiz")}Quiz this topic</button>
        </div>` : ""}
      </div>`;
    }).join("");
  }

  SA.views.pack = {
    render(app, r) {
      const entry = SA.packs.get(r.id), p = entry.pack, st = app.state(p.id);
      const s = SA.packStats(app, p.id);
      const exam = p.examDate ? examLabel(p.examDate) : null;
      const na = { e: entry, na: E.nextAction(entry.idx, st, Date.now()), st };
      const nq = p.questions.filter(q => E.QUIZ_TYPES.includes(q.type)).length;
      const nw = p.questions.filter(q => E.WRITTEN_TYPES.includes(q.type)).length;
      const nc = (p.flashcards || []).length;
      const notesOpen = !!app.ui.open["notes:" + p.id];
      return {
        title: p.title,
        main: `<div class="page">
          ${SA.flash(app)}
          <div class="eyebrow">${esc([p.course, exam && daysUntil(p.examDate) >= 0 ? exam : null].filter(Boolean).join(" · "))}</div>
          <h1 class="page-title" style="margin-top:8px">${esc(p.title)}</h1>
          ${p.assessment ? `<p class="page-sub">${esc(p.assessment)}</p>` : ""}
          <p class="small muted" style="margin-top:10px">Built ${p.builtAt ? fmtDate(p.builtAt) : ""}${p.builtWith ? " · " + esc(p.builtWith) : ""}${p.notes && p.notes.length ? ` · <button class="link" data-act="toggle-notes" aria-expanded="${notesOpen}">${notesOpen ? "Hide" : "About this pack"}</button>` : ""}</p>
          ${notesOpen ? `<div class="panel small" style="margin-top:12px"><ul class="steps" style="margin:0">${p.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}

          ${SA.nextCard(app, na, true)}

          <section class="section" aria-label="Practice">
            <div class="section-head"><h2>Practice</h2></div>
            <div class="tools">
              <a class="tool" href="#/p/${esc(p.id)}/quiz">
                <span class="ico">${icon("quiz")}</span>
                <div class="txt"><h3>Quizzes</h3><p>Quick, topic, weak-area or mixed rounds with full explanations.</p></div>
                <span class="foot">${plural(nq, "question")}${nw ? ` · ${nw} written` : ""}</span>
              </a>
              <div class="tool soon" aria-disabled="true">
                <span class="ico">${icon("test")}</span>
                <div class="txt"><h3>Practice tests</h3><p>Timed exam simulations with flagging, review and a full results report.</p></div>
                <span class="foot">Coming soon</span>
              </div>
              <div class="tool soon" aria-disabled="true">
                <span class="ico">${icon("cards")}</span>
                <div class="txt"><h3>Flashcards</h3><p>Recall first, then flip. Cards you miss come back sooner.</p></div>
                <span class="foot">${nc ? plural(nc, "card") + " · " : ""}Coming soon</span>
              </div>
            </div>
          </section>

          <section class="section" aria-label="Mastery">
            <div class="section-head"><h2>Mastery</h2>${s.weak ? `<button class="link" data-act="quick-start" data-pack="${esc(p.id)}" data-kind="weak">Practise ${s.weak} weak ${s.weak === 1 ? "concept" : "concepts"}</button>` : ""}</div>
            <div class="panel mastery">
              <div class="pct">${s.pct}%<small>mastered</small></div>
              <div>
                ${SA.bar(s.k, s.total || 1)}
                <div class="legend">
                  <span class="mastered"><b>${s.k.mastered}</b> Mastered</span>
                  <span class="learning"><b>${s.k.learning}</b> Getting there</span>
                  <span class="practice"><b>${s.k.practice}</b> Needs practice</span>
                  <span class="new"><b>${s.k.new}</b> Not attempted</span>
                </div>
                <p class="small muted" style="margin-top:10px">A concept is mastered after two correct answers in a row that you rated GOT IT.</p>
              </div>
            </div>
          </section>

          <section class="section" aria-label="Topics">
            <div class="section-head"><h2>Topics</h2><span class="small muted">${plural(s.total, "concept")}</span></div>
            <div class="list">${topicRows(app, entry)}</div>
          </section>
        </div>`
      };
    },
    onAction(app, act, el) {
      const id = app.route.id;
      if (act === "toggle-topic") { app.ui.open[el.dataset.v] = !app.ui.open[el.dataset.v]; app.rerender(); }
      else if (act === "toggle-notes") { app.ui.open["notes:" + id] = !app.ui.open["notes:" + id]; app.rerender(); }
      else if (act === "quiz-topic") {
        const t = SA.packs.get(id).idx.topic[el.dataset.v];
        SA.quiz.start(app, id, Object.assign(SA.quiz.presetOpts(app, id, "topic"), { topics: [t.id], label: t.title }));
      }
    }
  };
})();
