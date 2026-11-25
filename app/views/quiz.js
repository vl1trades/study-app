/* Quizzes: setup, the question flow (multiple choice + written), and the end-of-round summary. */
(function () {
  "use strict";
  const SA = window.SA;
  const E = SA.engine;
  const { esc, nl, icon, qLabel, DIFF, PROV, plural } = SA.util;

  const SIZES = [10, 15, 25, 40];
  const MODES = [
    ["quick", "Quick", "10 questions, weakest first"],
    ["topic", "Topic", "Focus on one topic"],
    ["weak", "Weak areas", "Only concepts you've missed"],
    ["mixed", "Mixed", "Across the whole pack"]
  ];
  const LEVELS = [[null, "Any"], ["recall", "Memorize"], ["understand", "Understand"], ["apply", "Apply"]];

  // ---------- Starting quizzes ----------
  function presetOpts(app, id, kind) {
    const { idx } = SA.packs.get(id), P = app.state(id).prefs;
    const base = { difficulty: P.difficulty || null, level: P.level || null };
    if (kind === "quick") return { mode: "study", topics: "all", size: 10, types: ["mc"], label: "Quick practice" };
    if (kind === "weak") return Object.assign(base, { mode: "weak", topics: "all", size: P.size || 25, types: ["mc"], label: "Weak areas" });
    if (kind === "topic") {
      const tid = P.topicOne && idx.topic[P.topicOne] ? P.topicOne : E.rootTopics(idx)[0];
      return Object.assign(base, { mode: "study", topics: [tid], size: P.size || 25, types: P.types, includeMissed: true, label: idx.topic[tid].title });
    }
    return Object.assign(base, { mode: "study", topics: P.topics || "all", size: P.size || 25, types: P.types, includeMissed: P.includeMissed !== false, label: "Mixed practice" });
  }
  function start(app, id, opts) {
    const { idx } = SA.packs.get(id), st = app.state(id);
    const sess = E.buildSession(idx, st, opts, Math.random, Date.now());
    if (!sess) {
      app.ui.flash = { text: opts.mode === "weak" ? "No weak concepts right now. Nice work." : "No questions match those settings.", kind: "info" };
      app.go(`#/p/${id}/quiz`);
      return;
    }
    app.save(id);
    app.ui.scrollFb = false;
    app.go(`#/p/${id}/quiz/play`);
  }
  SA.quiz = { start, presetOpts };

  // ---------- Setup ----------
  function chips(name, values, isOn, disabledFn) {
    return `<div class="chips" role="group">${values.map(([v, l]) => {
      const on = isOn(v);
      return `<button class="chip${on ? " on" : ""}" data-act="pref" data-k="${name}" data-v="${esc(JSON.stringify(v))}" aria-pressed="${on}"${disabledFn && disabledFn(v) ? " disabled" : ""}>${esc(l)}</button>`;
    }).join("")}</div>`;
  }
  function setupView(app, r) {
    const entry = SA.packs.get(r.id), { idx, pack } = entry, st = app.state(r.id), P = st.prefs;
    const mode = P.mode || "mixed";
    const s = st.sess, resume = s && !s.finished;
    const roots = E.rootTopics(idx);
    const weakN = idx.conceptIds.filter(c => E.isWeak(st, c)).length;
    const hasWritten = idx.written.length > 0;
    const topicName = tid => (idx.topic[tid].code ? idx.topic[tid].code + ": " : "") + idx.topic[tid].title;
    const opts = presetOpts(app, r.id, mode);
    const pool = E.conceptsIn(idx, opts.topics).filter(c => (idx.byConcept[c] || []).length);
    const avail = mode === "weak" ? weakN : pool.length;

    const rows = [];
    if (mode === "quick") rows.push(`<p class="muted">Ten multiple-choice questions from across the pack, weakest concepts first. No settings needed.</p>`);
    if (mode === "topic") rows.push(`<div class="setting"><div class="label">Topic</div>${chips("topicOne", roots.map(t => [t, topicName(t)]), v => v === opts.topics[0])}</div>`);
    if (mode === "mixed") {
      const all = !P.topics || P.topics === "all";
      rows.push(`<div class="setting"><div class="label">Topics</div><div>${chips("topics", [["all", "All topics"]].concat(roots.map(t => [t, idx.topic[t].code || idx.topic[t].title])), v => (v === "all" ? all : !all && P.topics.includes(v)))}</div></div>`);
    }
    if (mode !== "quick") {
      rows.push(`<div class="setting"><div class="label">Length</div><div>${chips("size", SIZES.map(n => [n, n + " questions"]), v => v === (P.size || 25))}</div></div>`);
      if (mode !== "weak" && hasWritten) {
        const t = P.types || ["mc", "written"];
        rows.push(`<div class="setting"><div class="label">Question types</div><div>${chips("types", [["mc", "Multiple choice"], ["written", "Written"]], v => t.includes(v))}
          <p class="hint">${!t.includes("mc") ? "Written only: up to 5 questions, marked with a checklist." : t.includes("written") ? "Quizzes of 15+ include one written question for every 10." : "Multiple choice only."}</p></div></div>`);
      }
      rows.push(`<div class="setting"><div class="label">Difficulty</div><div>${chips("difficulty", [[null, "Any"], [1, DIFF[1]], [2, DIFF[2]], [3, DIFF[3]]], v => v === (P.difficulty || null))}</div></div>`);
      rows.push(`<div class="setting"><div class="label">Focus</div><div>${chips("level", LEVELS, v => v === (P.level || null))}<p class="hint">If a concept has no question at that level, another of its questions is used.</p></div></div>`);
      if (mode === "mixed") rows.push(`<div class="setting"><div class="label">Missed concepts</div><label class="toggle"><input type="checkbox" data-change="pref-missed" ${P.includeMissed !== false ? "checked" : ""}> Include concepts I've missed before</label></div>`);
    }

    const confirm = app.ui.confirm === "discard:" + r.id;
    return {
      title: "Quizzes · " + pack.title,
      main: `<div class="page">
        ${SA.flash(app)}
        <h1 class="page-title">Quizzes</h1>
        <p class="page-sub">Answer from memory before you see the options' verdict. Missed concepts come back later in the round with a different question.</p>
        ${resume ? `<section class="next"><div><div class="eyebrow">In progress</div><h3 style="margin-top:6px">${esc(s.label || SA.util.MODE[s.mode] || "Quiz")}</h3><p>Question ${s.i + 1} of ${s.items.length}</p></div>
          <div class="btn-row" style="margin:0">${confirm
            ? `<span class="confirm"><span class="muted small">Discard this round? Answers so far still count.</span><button class="btn ghost" data-act="discard-yes">Discard</button><button class="btn" data-act="discard-no">Keep it</button></span>`
            : `<button class="btn ghost" data-act="discard">Discard</button><a class="btn primary lg" href="#/p/${esc(r.id)}/quiz/play">${icon("play")}Resume</a>`}</div></section>` : ""}
        <section class="section">
          <div class="modes" role="radiogroup" aria-label="Quiz mode">
            ${MODES.map(([k, l, d]) => `<button class="mode${mode === k ? " on" : ""}" role="radio" aria-checked="${mode === k}" data-act="pref" data-k="mode" data-v='"${k}"'${k === "weak" && !weakN ? " disabled" : ""}><b>${l}</b><span>${k === "weak" ? (weakN ? plural(weakN, "concept") + " to revisit" : "Nothing missed yet") : d}</span></button>`).join("")}
          </div>
        </section>
        <section class="section panel" aria-label="Settings">${rows.join("")}</section>
        <div class="btn-row" style="align-items:center">
          <button class="btn primary lg" data-act="start" ${avail ? "" : "disabled"}>${icon("play")}${resume ? "Start a new quiz" : "Start quiz"}</button>
          <span class="small muted">${avail ? plural(avail, "concept") + " available" : "Nothing matches these settings"}</span>
        </div>
      </div>`
    };
  }

  // ---------- Play ----------
  function tagsFor(idx, it, q) {
    const cid = it.k === "mc" ? it.c : q.concepts[0];
    const topics = [...new Set((it.k === "mc" ? [cid] : q.concepts).map(c => idx.concept[c].topic))].map(t => idx.topic[t]);
    const topicTag = topics.map(t => (t.code ? t.code + " · " : "") + t.title).join(" & ");
    return `<div class="tags"><span class="tag">${esc(topicTag)}</span><span class="tag">${esc(qLabel(q))}</span>${q.difficulty ? `<span class="tag">${DIFF[q.difficulty]}</span>` : ""}${it.retry ? `<span class="tag again">Second chance</span>` : ""}</div>`;
  }
  function topbar(r, s) {
    const n = s.items.length;
    return `<div class="qtop"><a class="back" href="#/p/${esc(r.id)}/quiz">${icon("back")}Quizzes</a>
      <span class="qcount">${s.mode === "retry" ? `Retry round ${s.round} · ` : ""}${s.i + 1} / ${n}</span></div>
      <div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${s.i}"><i style="width:${s.i / n * 100}%"></i></div>`;
  }
  function sourceLine(pack, refs) {
    if (!refs || !refs.length) return "";
    const files = {}; (pack.sources || []).forEach(s => { files[s.id] = s.file; });
    const parts = refs.filter(x => x.page || x.quote).map(x => `${esc(files[x.s] || x.s)}${x.page ? ", p. " + x.page : ""}`);
    return parts.length ? `<p class="src">Source: ${parts.join("; ")}</p>` : "";
  }
  function rateBtns(good) {
    return `<div class="rate">
      <button class="btn got${good ? " rec" : ""}" data-act="got">GOT IT</button>
      <button class="btn more${good ? "" : " rec"}" data-act="more">I NEED MORE PRACTICE</button>
    </div>
    <p class="hint" style="margin-top:10px">${good ? "Only press GOT IT if you could explain it to a friend." : "This concept will come back later in this round."} Keys: <kbd>G</kbd> / <kbd>P</kbd></p>`;
  }
  function mcView(entry, r, s, it) {
    const { idx, pack } = entry, q = idx.q[it.q], c = idx.concept[it.c];
    const done = it.done;
    const opts = it.order.map((oi, pos) => {
      let cls = "opt";
      if (!done && it.sel === oi) cls += " sel";
      if (done) cls += oi === q.answer ? " right" : oi === it.sel ? " wrong" : " dim";
      return `<button class="${cls}" data-act="opt" data-v="${oi}" ${done ? "disabled" : ""} aria-pressed="${it.sel === oi}"><span class="let">${"ABCDEF"[pos]}</span><span>${esc(q.options[oi])}</span></button>`;
    }).join("");
    let fb = "";
    if (done) {
      const reasons = q.optionReasons || [];
      const wrongs = it.order.filter(oi => oi !== q.answer && reasons[oi]).map(oi => `<li><b>${esc(q.options[oi])}</b>${oi === it.sel ? " <em>(your pick)</em>" : ""}: ${esc(reasons[oi])}</li>`).join("");
      const prov = c.provenance && c.provenance !== "material" ? `<span class="prov" title="Not taken word for word from your materials">${PROV[c.provenance] || c.provenance}</span>` : "";
      fb = `<section class="fb ${it.correct ? "ok" : "no"}" id="fb" aria-live="polite">
        <div class="verdict">${it.correct ? "✓ You got it" : "✗ Not quite"}</div>
        <div class="lbl">Correct answer</div>
        <div class="answer-text">${esc(q.options[q.answer])}</div>
        ${q.why ? `<div class="sec"><h4>Why</h4><p>${nl(q.why)}</p></div>` : ""}
        <div class="sec concept-box"><h4>${esc(c.term)} ${prov}</h4><p>${nl(c.definition)}</p></div>
        ${c.example ? `<div class="sec"><h4>Example</h4><p>${nl(c.example)}</p></div>` : ""}
        ${wrongs ? `<div class="sec"><h4>Why the others are wrong</h4><ul>${wrongs}</ul></div>` : ""}
        ${c.tip ? `<div class="sec tip"><h4>Memory trick</h4><p>${nl(c.tip)}</p></div>` : ""}
        ${sourceLine(pack, q.src || c.src)}
        ${rateBtns(it.correct)}
      </section>`;
    }
    return `<div class="page narrow">${topbar(r, s)}${tagsFor(idx, it, q)}
      <div class="qcard"><p class="qtext">${nl(q.stem)}</p>
        <div class="opts" role="group" aria-label="Answer options">${opts}</div>
        ${done ? "" : `<div class="qactions"><button class="btn primary lg block" data-act="check" ${it.sel == null ? "disabled" : ""}>Check answer</button>
          <p class="hint">Think of the answer before reading the options. Keys: <kbd>1</kbd>–<kbd>4</kbd> to pick, <kbd>Enter</kbd> to check.</p></div>`}
      </div>${fb}</div>`;
  }
  function writtenView(entry, r, s, it) {
    const { idx, pack } = entry, q = idx.q[it.q];
    let fb = "";
    if (it.revealed) {
      const out = E.writtenOutcome(q, it.checks, it.skipped);
      const pts = q.points.map((p, i) => {
        const text = typeof p === "string" ? p : p.text, cid = typeof p === "object" ? p.concept : null;
        return `<label class="ck${it.checks[i] ? " on" : ""}"><input type="checkbox" data-change="chk" data-v="${i}" ${it.checks[i] ? "checked" : ""} ${it.skipped ? "disabled" : ""}><span>${esc(text)}${cid ? `<span class="ck-c">${esc(idx.concept[cid].term)}</span>` : ""}</span></label>`;
      }).join("");
      fb = `<section class="fb" id="fb" aria-live="polite">
        <div class="lbl" style="margin-top:0">Model answer</div>
        <div class="model">${esc(q.modelAnswer)}</div>
        ${it.skipped
          ? `<div class="sec"><h4>Key points</h4><div class="checks">${pts}</div></div>
             <p class="score-line muted">You skipped writing an answer, so this counts as a miss for ${plural(q.concepts.length, "concept")}. Try writing a rough answer next time, even a guess. That's what makes it stick.</p>
             <div class="rate"><button class="btn primary single" data-act="more">Continue</button></div>`
          : `<div class="sec"><h4>Mark yourself: tick each point your answer included</h4><div class="checks">${pts}</div>
             <p class="score-line">You hit <b>${out.hit} / ${out.total}</b> key points. ${out.pass ? "That would earn strong marks." : `Aim for at least ${out.need}.`}</p></div>
             ${rateBtns(out.pass)}`}
        <div class="sec concept-box"><h4>Concepts tested</h4><p>${q.concepts.map(c => esc(idx.concept[c].term)).join(" · ")}</p></div>
        ${sourceLine(pack, q.src)}
      </section>`;
    }
    return `<div class="page narrow">${topbar(r, s)}${tagsFor(idx, it, q)}
      <div class="qcard"><p class="qtext pre">${nl(q.stem)}</p>
        <label class="sr-only" for="ans">Your answer</label>
        <textarea id="ans" class="answer" data-input="ans" placeholder="Type your answer from memory. Use the key terms." ${it.revealed ? "readonly" : ""}>${esc(it.text || "")}</textarea>
        ${it.revealed ? "" : `<p class="field-msg" id="ans-msg" role="status" hidden>Write a bit more first, even a rough guess. Trying to recall is what makes it stick.</p>
          <div class="qactions"><button class="btn primary lg block" data-act="reveal">Reveal model answer</button>
          <button class="linkbtn" data-act="skip">I'm stuck, show me the answer</button></div>`}
      </div>${fb}</div>`;
  }
  function summaryView(entry, r, s) {
    const { idx } = entry, sc = s.score;
    const hist = s.chain.concat([sc.pct]);
    const improved = hist.length > 1 && sc.pct > hist[hist.length - 2];
    const trend = hist.length > 1 ? `<div class="trend">${hist.map((p, i) => `<span><small>Round ${i + 1}</small><b>${p}%</b></span>`).join("<em>→</em>")}</div>` : "";
    const missed = s.missed.filter(c => idx.concept[c]);
    return `<div class="page narrow">
      <div class="eyebrow">${esc(s.label || SA.util.MODE[s.mode] || "Quiz")}${s.mode === "retry" ? ` · retry round ${s.round}` : ""} · complete</div>
      <div class="summary-score">${sc.pct}%</div>
      <p class="page-sub">${sc.ok} of ${sc.n} right on the first try${improved ? ". You improved on your last round." : "."}</p>
      ${trend}
      ${missed.length
        ? `<section class="panel section"><h3 style="font-size:17px">Your weakest concepts this round</h3>
            <div class="terms" style="margin-top:12px">${missed.map(id => `<span class="term t-practice">${esc(idx.concept[id].term)}</span>`).join("")}</div>
            <div class="btn-row"><button class="btn primary lg" data-act="retry">${icon("play")}Retry weakest ${missed.length} now</button></div>
            <p class="small muted" style="margin-top:10px">A focused round with fresh questions on only these concepts. Keep going until this list is empty.</p></section>`
        : `<section class="panel section"><h3 style="font-size:17px">Clean round.</h3><p class="muted" style="margin-top:6px">No weak spots this time. Start another quiz to cover more concepts.</p></section>`}
      <div class="btn-row">
        <button class="btn${missed.length ? "" : " primary"}" data-act="again">${missed.length ? "New quiz, same settings" : "Next quiz"}</button>
        <a class="btn ghost" href="#/p/${esc(r.id)}/quiz">Change settings</a>
        <a class="btn ghost" href="#/p/${esc(r.id)}">Back to overview</a>
      </div>
    </div>`;
  }
  function playView(app, r) {
    const entry = SA.packs.get(r.id), st = app.state(r.id), s = st.sess;
    if (!s) { setTimeout(() => app.go(`#/p/${r.id}/quiz`), 0); return { title: "Quiz", main: "" }; }
    const title = (s.label || "Quiz") + " · " + entry.pack.title;
    if (s.finished) return { title, main: summaryView(entry, r, s) };
    const it = s.items[s.i];
    // A question removed from the pack since the round started: skip it safely.
    if (!entry.idx.q[it.q] || (it.k === "mc" && !entry.idx.concept[it.c])) {
      s.items.splice(s.i, 1);
      if (s.i >= s.items.length) E.finish(st, Date.now());
      app.save(r.id); return playView(app, r);
    }
    return { title, main: it.k === "mc" ? mcView(entry, r, s, it) : writtenView(entry, r, s, it) };
  }

  // ---------- Actions ----------
  let saveTimer = null;
  function nextQuestion(app, id) { app.save(id); app.ui.scrollFb = false; app.rerender(); window.scrollTo(0, 0); }

  SA.views.quizSetup = {
    render: setupView,
    onAction(app, act, el) {
      const id = app.route.id, st = app.state(id), P = st.prefs;
      if (act === "pref") {
        const k = el.dataset.k, v = JSON.parse(el.dataset.v);
        if (k === "topics") {
          if (v === "all") P.topics = "all";
          else {
            let cur = P.topics === "all" || !P.topics ? [] : P.topics.slice();
            cur = cur.includes(v) ? cur.filter(x => x !== v) : cur.concat([v]);
            P.topics = cur.length ? cur : "all";
          }
        } else if (k === "types") {
          let cur = (P.types || ["mc", "written"]).slice();
          cur = cur.includes(v) ? cur.filter(x => x !== v) : cur.concat([v]);
          if (cur.length) P.types = cur;
        } else P[k] = v;
        app.save(id); app.rerender();
      } else if (act === "start") {
        start(app, id, presetOpts(app, id, P.mode || "mixed"));
      } else if (act === "discard") { app.ui.confirm = "discard:" + id; app.rerender(); }
      else if (act === "discard-no") { app.ui.confirm = null; app.rerender(); }
      else if (act === "discard-yes") { app.ui.confirm = null; st.sess = null; app.save(id); app.rerender(); }
    },
    onChange(app, act, el) {
      if (act === "pref-missed") { const st = app.state(app.route.id); st.prefs.includeMissed = el.checked; app.save(app.route.id); app.rerender(); }
    }
  };

  SA.views.quizPlay = {
    render: playView,
    after(app) {
      if (app.ui.scrollFb) {
        app.ui.scrollFb = false;
        const fb = document.getElementById("fb");
        if (fb) fb.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
      const ta = document.getElementById("ans");
      if (ta && !ta.readOnly && !ta.value) ta.focus({ preventScroll: true });
    },
    onAction(app, act, el) {
      const id = app.route.id, entry = SA.packs.get(id), st = app.state(id), s = st.sess, it = E.current(st);
      if (act === "opt" && it) { E.selectOption(st, +el.dataset.v); app.save(id); app.rerender(); }
      else if (act === "check") { if (E.checkMC(entry.idx, st, Date.now())) { app.save(id); app.ui.scrollFb = true; app.rerender(); } }
      else if (act === "reveal" || act === "skip") {
        const ta = document.getElementById("ans");
        const text = ta ? ta.value : (it && it.text) || "";
        if (act === "reveal" && text.trim().length < 10) {
          ta.classList.remove("shake"); void ta.offsetWidth; ta.classList.add("shake");
          const msg = document.getElementById("ans-msg"); if (msg) msg.hidden = false;
          ta.focus(); return;
        }
        if (E.revealWritten(entry.idx, st, text, act === "skip")) { app.save(id); app.ui.scrollFb = true; app.rerender(); }
      }
      else if (act === "got" || act === "more") {
        if (E.rate(entry.idx, st, act === "got", Math.random, Date.now())) nextQuestion(app, id);
      }
      else if (act === "retry" && s && s.finished) start(app, id, E.retryOpts(st));
      else if (act === "again" && s && s.finished) start(app, id, Object.assign({}, s.opts, { chain: [] }));
    },
    onChange(app, act, el) {
      if (act !== "chk") return;
      const st = app.state(app.route.id), it = E.current(st);
      if (!it || !it.revealed || it.skipped) return;
      it.checks[+el.dataset.v] = el.checked;
      app.save(app.route.id); app.rerender();
    },
    onInput(app, key, el) {
      if (key !== "ans") return;
      const id = app.route.id, it = E.current(app.state(id));
      if (!it || it.revealed) return;
      it.text = el.value;
      clearTimeout(saveTimer); saveTimer = setTimeout(() => app.save(id), 400);
    },
    onKey(app, e) {
      if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
      const id = app.route.id, entry = SA.packs.get(id), st = app.state(id), it = E.current(st);
      if (!it) return;
      const k = e.key.toLowerCase();
      if (it.k === "mc" && !it.done) {
        const n = it.order.length;
        let pos = "123456".indexOf(k); if (pos < 0) pos = "abcdef".indexOf(k);
        if (pos >= 0 && pos < n) { e.preventDefault(); E.selectOption(st, it.order[pos]); app.save(id); app.rerender(); }
        else if (k === "enter" && it.sel != null) { e.preventDefault(); if (E.checkMC(entry.idx, st, Date.now())) { app.save(id); app.ui.scrollFb = true; app.rerender(); } }
      } else if ((it.k === "mc" && it.done) || (it.k === "w" && it.revealed)) {
        if (it.k === "w" && it.skipped) { if (k === "enter" || k === "p") { e.preventDefault(); if (E.rate(entry.idx, st, false, Math.random, Date.now())) nextQuestion(app, id); } return; }
        if (k === "g" || k === "p") { e.preventDefault(); if (E.rate(entry.idx, st, k === "g", Math.random, Date.now())) nextQuestion(app, id); }
      }
    }
  };
})();
