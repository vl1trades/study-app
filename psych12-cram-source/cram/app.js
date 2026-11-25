// ===== ENGINE =====
QM.forEach((q, i) => { q.id = "q" + i; });
const QMI = {}; QM.forEach(q => QMI[q.id] = q);
const QWI = {}; QW.forEach(w => QWI[w.id] = w);
const CI = {}; C.forEach(c => CI[c.id] = c);
const BYC = {}; QM.forEach(q => (BYC[q.c] = BYC[q.c] || []).push(q.id));
const TYPE = { def: "Definition → Term", term: "Term → Definition", scn: "Scenario", app: "Application", cmp: "Tell them apart", w: "Short answer" };
const ST_LABEL = { mastered: "Mastered", learning: "Getting there", practice: "Needs practice", new: "Not attempted" };

const KEY = "psych12cram_v1";
function blank() { return { c: {}, q: {}, sess: null, prefs: { ch: "all", size: 25 } }; }
function load() {
  try { const r = localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); if (o && o.c) return Object.assign(blank(), o); } } catch (e) {}
  return blank();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
let S = load();
let ui = { resetAsk: false, open: {} };

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const stOf = id => (S.c[id] ? S.c[id].st : "new");
function cget(id) { return S.c[id] || (S.c[id] = { n: 0, ok: 0, bad: 0, streak: 0, st: "new", lw: false }); }
function prio(id) {
  const c = S.c[id];
  if (!c || c.st === "new") return 3;
  if (c.lw) return 1;
  if (c.st === "practice") return 2;
  if (c.st === "learning") return 3.5;
  return 5;
}
const isWeak = id => { const c = S.c[id]; return !!c && (c.lw || c.st === "practice"); };
function counts(ids) { const r = { mastered: 0, learning: 0, practice: 0, new: 0 }; ids.forEach(id => r[stOf(id)]++); return r; }

function pickQ(cid, avoid) {
  let list = (BYC[cid] || []).slice();
  if (avoid && list.length > 1) list = list.filter(q => q !== avoid);
  shuffle(list);
  list.sort((a, b) => { const A = S.q[a] || { n: 0, t: 0 }, B = S.q[b] || { n: 0, t: 0 }; return (A.n - B.n) || (A.t - B.t); });
  return list[0];
}
function pickWritten(ch, n, exclude) {
  let list = QW.filter(w => (ch === "all" || w.cs.some(c => c[0] === ch)) && !(exclude || []).includes(w.id));
  const score = w => w.cs.reduce((s, c) => s + prio(c), 0) / w.cs.length + ((S.q[w.id] || {}).n || 0) * 1.5 + Math.random();
  return list.map(w => [w, score(w)]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0].id);
}

function newSession(opts) {
  const { mode, ch = "all", size = 25, focus = null, chain = [] } = opts;
  let items = [];
  if (mode === "written") {
    items = pickWritten(ch, 5).map(w => ({ k: "w", q: w }));
  } else {
    let pool = focus ? focus.slice() : C.filter(c => ch === "all" || c.id[0] === ch).map(c => c.id);
    if (mode === "missed") pool = pool.filter(isWeak);
    shuffle(pool); pool.sort((a, b) => prio(a) - prio(b));
    const nW = mode === "study" && size >= 15 ? Math.floor(size / 10) : 0;
    const nMC = Math.min(size - nW, pool.length);
    const mastered = pool.filter(id => prio(id) === 5), rest = pool.filter(id => prio(id) < 5);
    const reserve = mode === "study" && mastered.length && rest.length ? Math.min(mastered.length, Math.max(1, Math.round(nMC * 0.1))) : 0;
    let picked = rest.slice(0, nMC - reserve);
    picked = picked.concat(shuffle(mastered.slice()).slice(0, nMC - picked.length));
    if (picked.length < nMC) picked = picked.concat(rest.slice(picked.length).slice(0, nMC - picked.length));
    items = shuffle(picked.map(id => ({ k: "mc", c: id, q: pickQ(id) })));
    if (nW) {
      const ws = pickWritten(ch, nW);
      ws.forEach((w, i) => { const pos = Math.min(items.length, Math.round((i + 1) * items.length / (ws.length + 1))); items.splice(pos, 0, { k: "w", q: w }); });
    }
  }
  if (!items.length) return false;
  S.sess = { mode, ch, size, items, i: 0, retried: {}, missed: [], chain, round: chain.length + 1, finished: false };
  save();
}

function applyResult(cid, correct, got) {
  const c = cget(cid);
  c.n++;
  if (!correct) { c.bad++; c.streak = 0; c.st = "practice"; c.lw = true; return; }
  c.ok++; c.lw = false;
  if (got) { c.streak++; c.st = c.streak >= 2 ? "mastered" : "learning"; }
  else { c.streak = 0; c.st = "practice"; }
}
function markQ(qid, ok) { const r = S.q[qid] || (S.q[qid] = { n: 0, ok: 0, t: 0 }); r.n++; if (ok) r.ok++; r.t = Date.now(); }

function rate(got) {
  const s = S.sess, it = s.items[s.i];
  it.got = got;
  if (it.k === "mc") {
    applyResult(it.c, it.correct, got);
    const weak = !it.correct || !got;
    if (weak) {
      if (!s.missed.includes(it.c)) s.missed.push(it.c);
      if (!s.retried[it.c]) {
        s.retried[it.c] = true;
        const pos = Math.min(s.items.length, s.i + 4);
        s.items.splice(pos, 0, { k: "mc", c: it.c, q: pickQ(it.c, it.q), retry: true });
      }
    }
  } else {
    const w = QWI[it.q];
    w.cs.forEach(cid => { applyResult(cid, true, got); if (!got && !s.missed.includes(cid)) s.missed.push(cid); });
    markQ(it.q, got);
  }
  s.i++;
  if (s.i >= s.items.length) finish();
  save();
  render();
}

function finish() {
  const s = S.sess;
  const first = s.items.filter(x => !x.retry);
  const ok = first.filter(x => x.k === "mc" ? x.correct && x.got : x.got).length;
  s.score = { ok, n: first.length, pct: first.length ? Math.round(ok / first.length * 100) : 0 };
  s.finished = true;
}

// ===== RENDER =====
const app = document.getElementById("app");
const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const nl = t => esc(t).replace(/\n/g, "<br>");
function bar(k, total) {
  const seg = (n, cls) => n ? `<i class="${cls}" style="width:${n / total * 100}%"></i>` : "";
  return `<div class="bar">${seg(k.mastered, "mastered")}${seg(k.learning, "learning")}${seg(k.practice, "practice")}</div>`;
}

function renderHome() {
  const all = C.map(c => c.id), k = counts(all), total = all.length;
  const pct = Math.round(k.mastered / total * 100);
  const missedN = all.filter(isWeak).length;
  const s = S.sess, resume = s && !s.finished;
  const P = S.prefs;
  const chips = (name, vals, cur) => vals.map(([v, l]) => `<button class="chip ${String(cur) === String(v) ? "on" : ""}" data-act="${name}" data-v="${v}">${l}</button>`).join("");
  const chRows = Object.keys(CH).map(ch => {
    const ids = all.filter(id => id[0] === ch), kk = counts(ids), open = ui.open[ch];
    return `<div class="chrow ${open ? "open" : ""}">
      <button class="chhead" data-act="toggle" data-v="${ch}">
        <span class="chn">CH ${CH[ch].n}</span>
        <span class="chname">${CH[ch].name}</span>
        <span class="chcount"><b>${kk.mastered}</b>/${ids.length}</span>
        <span class="caret">${open ? "−" : "+"}</span>
      </button>
      ${bar(kk, ids.length)}
      ${open ? `<div class="terms">${ids.map(id => `<span class="term t-${stOf(id)}">${esc(CI[id].t)}</span>`).join("")}</div>
      <div class="chacts"><button class="btn small" data-act="studych" data-v="${ch}">Study Chapter ${CH[ch].n}</button></div>` : ""}
    </div>`;
  }).join("");

  app.innerHTML = `
  <header class="hero">
    <div class="eyebrow">Ms. Moxon · Midterm Monday, Nov 16 · 65 MC + 10-mark analysis</div>
    <h1>Psychology 12 — <mark>MIDTERM CRAM</mark></h1>
    <p class="sub">Everything you need to know before tomorrow.</p>
  </header>

  <section class="overview">
    <div class="ring" style="--p:${pct}">
      <div><b>${pct}%</b><span>mastered</span></div>
    </div>
    <div class="stats">
      <div class="stat"><b>${total}</b><span>Total concepts</span></div>
      <div class="stat s-mastered"><b>${k.mastered}</b><span>Mastered</span></div>
      <div class="stat s-practice"><b>${k.practice}</b><span>Needs practice</span></div>
      <div class="stat s-new"><b>${k.new}</b><span>Not attempted</span></div>
      <div class="stat s-learning wide"><b>${k.learning}</b><span>Getting there (1 correct, needs 1 more to master)</span></div>
    </div>
  </section>

  <section class="actions">
    ${resume ? `<button class="btn primary" data-act="resume">RESUME SESSION <small>Question ${s.i + 1} of ${s.items.length}</small></button>` : ""}
    <button class="btn ${resume ? "ghost big" : "primary"}" data-act="start">START STUDY SESSION</button>
    <div class="row2">
      <button class="btn ghost" data-act="missed" ${missedN ? "" : "disabled"}>${missedN ? `Continue missed questions <span class="pill p-practice">${missedN}</span>` : "No missed questions yet"}</button>
      <button class="btn ghost" data-act="written">Short-answer drill <span class="pill">10 marks</span></button>
    </div>
    <div class="opts">
      <div class="optrow"><span>Chapters</span><div>${chips("ch", [["all", "All"], ["m", "Ch 1"], ["b", "Ch 2"], ["d", "Ch 3"], ["s", "Ch 12"]], P.ch)}</div></div>
      <div class="optrow"><span>Length</span><div>${chips("size", [[15, "15"], [25, "25"], [40, "40"]], P.size)}</div></div>
    </div>
  </section>

  <section class="chapters">
    <h2>Progress by chapter</h2>
    <div class="legend"><span class="lg mastered">Mastered</span><span class="lg learning">Getting there</span><span class="lg practice">Needs practice</span><span class="lg new">Not attempted</span></div>
    ${chRows}
  </section>

  <section class="how">
    <h2>How this works</h2>
    <ol>
      <li>Answer from memory first. The answer stays hidden until you commit.</li>
      <li>Read why it's right and why the others are wrong, then rate yourself honestly.</li>
      <li>Missed concepts come back a few questions later and jump to the front of your next session. A concept is mastered after 2 correct answers in a row.</li>
    </ol>
    <p class="sleep">Stop by midnight. Sleep locks in what you studied tonight, and an all-nighter costs you recall tomorrow.</p>
  </section>

  <footer>
    ${ui.resetAsk
      ? `<span>Erase all progress?</span> <button class="link danger" data-act="resetyes">Yes, reset</button> <button class="link" data-act="resetno">Cancel</button>`
      : `<span>Progress saves automatically in this browser.</span> <button class="link" data-act="reset">Reset progress</button>`}
  </footer>`;
}

function topbar(s, it) {
  const n = s.items.length, ch = it.k === "mc" ? it.c[0] : null;
  const w = it.k === "w" ? QWI[it.q] : null;
  const chTag = ch ? `Ch ${CH[ch].n} · ${CH[ch].name}` : `Ch ${[...new Set(w.cs.map(c => CH[c[0]].n))].join(" & ")}`;
  const ty = it.k === "mc" ? QMI[it.q].ty : "w";
  return `<div class="qtop">
    <button class="link" data-act="home">← Dashboard</button>
    <span class="qcount">${s.mode === "retry" ? `Retry round ${s.round} · ` : ""}${s.i + 1} / ${n}</span>
  </div>
  <div class="prog"><i style="width:${s.i / n * 100}%"></i></div>
  <div class="tags"><span class="tag">${chTag}</span><span class="tag ty">${TYPE[ty]}</span>${it.retry ? `<span class="tag again">Second chance</span>` : ""}</div>`;
}

function renderMC(s, it) {
  const q = QMI[it.q], c = CI[it.c];
  if (!it.order) { it.order = shuffle([0, 1, 2, 3]); save(); }
  const done = it.done;
  const opts = it.order.map((oi, pos) => {
    let cls = "opt";
    if (!done && it.sel === oi) cls += " sel";
    if (done) { if (oi === 0) cls += " right"; else if (oi === it.sel) cls += " wrong"; else cls += " dim"; }
    return `<button class="${cls}" data-act="opt" data-v="${oi}" ${done ? "disabled" : ""}><span class="let">${"ABCD"[pos]}</span><span>${esc(q.o[oi])}</span></button>`;
  }).join("");
  let fb = "";
  if (done) {
    const wrongs = it.order.filter(oi => oi !== 0 && q.w[oi - 1]).map(oi => `<li><b>${esc(q.o[oi])}</b>${oi === it.sel ? ` <em>(your pick)</em>` : ""}: ${esc(q.w[oi - 1])}</li>`).join("");
    fb = `<div class="fb ${it.correct ? "ok" : "no"}">
      <div class="verdict">${it.correct ? "✓ You got it" : "✗ Not quite"}</div>
      <div class="lbl">CORRECT ANSWER</div>
      <div class="answer">${esc(q.o[0])}</div>
      <div class="sec"><h4>Why</h4><p>${esc(q.why)}</p></div>
      <div class="sec concept"><h4>${esc(c.t)}</h4><p>${esc(c.d)}</p></div>
      <div class="sec"><h4>Example</h4><p>${esc(c.e)}</p></div>
      ${wrongs ? `<div class="sec"><h4>Why the others are wrong</h4><ul>${wrongs}</ul></div>` : ""}
      <div class="sec tip"><h4>Memory trick</h4><p>${esc(c.k)}</p></div>
      ${rateBtns(it.correct)}
    </div>`;
  }
  app.innerHTML = `<div class="quiz">${topbar(s, it)}
    <div class="card"><p class="q">${esc(q.q)}</p>
      <div class="opts4">${opts}</div>
      ${done ? "" : `<button class="btn primary submit" data-act="submit" ${it.sel == null ? "disabled" : ""}>CHECK ANSWER</button><p class="hint">Think of the answer before you look at the options. Keys: 1–4 to pick, Enter to check.</p>`}
    </div>${fb}</div>`;
  if (done) document.querySelector(".fb").scrollIntoView({ behavior: "smooth", block: "start" });
}

function rateBtns(good) {
  return `<div class="rate">
    <button class="btn got ${good ? "rec" : ""}" data-act="got">GOT IT</button>
    <button class="btn more ${good ? "" : "rec"}" data-act="more">I NEED MORE PRACTICE</button>
  </div>
  <p class="hint">${good ? "Only hit GOT IT if you could explain it to a friend." : "This concept will come back later in this session."} Keys: G / P.</p>`;
}

function renderW(s, it) {
  const w = QWI[it.q];
  it.checks = it.checks || w.p.map(() => false);
  const hit = it.checks.filter(Boolean).length, need = Math.ceil(w.p.length * 0.7);
  let fb = "";
  if (it.revealed) {
    fb = `<div class="fb neutral">
      <div class="lbl">CORRECT ANSWER</div>
      <div class="model">${nl(w.a)}</div>
      <div class="sec"><h4>Mark yourself: tick each point your answer included</h4>
        <div class="checks">${w.p.map((p, i) => `<label class="ck ${it.checks[i] ? "on" : ""}"><input type="checkbox" data-act="chk" data-v="${i}" ${it.checks[i] ? "checked" : ""}><span>${esc(p)}</span></label>`).join("")}</div>
        <p class="score">You hit <b>${hit} / ${w.p.length}</b> key points. ${hit >= need ? "That would earn strong marks." : `Aim for at least ${need} to feel safe.`}</p>
      </div>
      <div class="sec concept"><h4>Concepts tested</h4><p>${w.cs.map(c => esc(CI[c].t)).join(" · ")}</p></div>
      ${rateBtns(hit >= need)}
    </div>`;
  }
  app.innerHTML = `<div class="quiz">${topbar(s, it)}
    <div class="card"><p class="q pre">${nl(w.q)}</p>
      <textarea id="ans" placeholder="Type your answer from memory. Use the key terms." ${it.revealed ? "readonly" : ""}>${esc(it.text || "")}</textarea>
      ${it.revealed ? "" : `<button class="btn primary submit" data-act="reveal">REVEAL ANSWER</button>
        <button class="link center" data-act="reveal" data-v="skip">I'm stuck, show me the answer</button>`}
    </div>${fb}</div>`;
  const ta = document.getElementById("ans");
  if (!it.revealed) {
    ta.addEventListener("input", () => { it.text = ta.value; save(); });
    if (!it.text) ta.focus();
  } else document.querySelector(".fb").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSummary() {
  const s = S.sess, sc = s.score;
  const hist = s.chain.concat([sc.pct]);
  const trend = hist.length > 1 ? `<div class="trend">${hist.map((p, i) => `<span><small>Round ${i + 1}</small><b>${p}%</b></span>`).join("<em>→</em>")}</div>` : "";
  const missed = s.missed;
  const improved = hist.length > 1 && sc.pct > hist[hist.length - 2];
  app.innerHTML = `<div class="summary">
    <div class="eyebrow">${s.mode === "retry" ? `Retry round ${s.round}` : s.mode === "written" ? "Short-answer drill" : s.mode === "missed" ? "Missed-question review" : "Study session"} complete</div>
    <div class="big">${sc.pct}%</div>
    <p class="sub">${sc.ok} of ${sc.n} right on the first try${improved ? ". You improved on your last round." : "."}</p>
    ${trend}
    ${missed.length ? `<div class="card">
      <h3>Your weakest concepts this round</h3>
      <div class="terms">${missed.map(id => `<span class="term t-practice">${esc(CI[id].t)}</span>`).join("")}</div>
      <button class="btn primary" data-act="retry">RETRY WEAKEST ${missed.length} NOW</button>
      <p class="hint">A focused round with fresh questions on only these concepts. Keep going until this list is empty.</p>
    </div>` : `<div class="card clean"><h3>Clean round.</h3><p>No weak spots this time. Start a new session to cover more concepts.</p></div>`}
    <div class="row2">
      <button class="btn ${missed.length ? "ghost" : "primary"}" data-act="start">${missed.length ? "New study session" : "NEXT STUDY SESSION"}</button>
      <button class="btn ghost" data-act="home">Dashboard</button>
    </div>
  </div>`;
}

function render() {
  const s = S.sess;
  if (view === "home" || !s) { renderHome(); return; }
  if (s.finished) { renderSummary(); return; }
  const it = s.items[s.i];
  if (it.k === "mc") renderMC(s, it); else renderW(s, it);
}

let view = "home";
function go(v) { view = v; ui.resetAsk = false; render(); window.scrollTo(0, 0); }

app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const act = b.dataset.act, v = b.dataset.v, s = S.sess;
  const it = s && !s.finished ? s.items[s.i] : null;
  switch (act) {
    case "start": newSession({ mode: "study", ch: S.prefs.ch, size: +S.prefs.size }); go("quiz"); break;
    case "studych": newSession({ mode: "study", ch: v, size: +S.prefs.size }); go("quiz"); break;
    case "missed": newSession({ mode: "missed", size: 40 }); go("quiz"); break;
    case "written": newSession({ mode: "written", ch: S.prefs.ch }); go("quiz"); break;
    case "resume": go("quiz"); break;
    case "retry": newSession({ mode: "retry", focus: s.missed, size: s.missed.length, chain: s.chain.concat([s.score.pct]) }); go("quiz"); break;
    case "home": go("home"); break;
    case "ch": S.prefs.ch = v; save(); render(); break;
    case "size": S.prefs.size = +v; save(); render(); break;
    case "toggle": ui.open[v] = !ui.open[v]; render(); break;
    case "reset": ui.resetAsk = true; render(); break;
    case "resetno": ui.resetAsk = false; render(); break;
    case "resetyes": S = blank(); save(); ui.resetAsk = false; render(); break;
    case "opt": if (it && !it.done) { it.sel = +v; save(); render(); } break;
    case "submit":
      if (it && it.sel != null && !it.done) { it.done = true; it.correct = it.sel === 0; markQ(it.q, it.correct); save(); render(); }
      break;
    case "reveal":
      if (it && !it.revealed) {
        const ta = document.getElementById("ans");
        it.text = ta ? ta.value : it.text;
        if (v !== "skip" && (!it.text || it.text.trim().length < 10)) { ta.classList.add("shake"); ta.placeholder = "Write something first, even a rough guess. Retrieval is what makes it stick."; setTimeout(() => ta.classList.remove("shake"), 400); ta.focus(); break; }
        it.revealed = true; save(); render();
      }
      break;
    case "got": if (it && (it.done || it.revealed)) rate(true); break;
    case "more": if (it && (it.done || it.revealed)) rate(false); break;
  }
});
app.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.act === "chk") { const it = S.sess.items[S.sess.i]; it.checks[+t.dataset.v] = t.checked; save(); render(); }
});
document.addEventListener("keydown", e => {
  if (view !== "quiz" || !S.sess || S.sess.finished) return;
  if (e.target.tagName === "TEXTAREA") return;
  const it = S.sess.items[S.sess.i]; if (!it) return;
  const k = e.key.toLowerCase();
  if (it.k === "mc" && !it.done) {
    const idx = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
    if (idx >= 0) { it.sel = it.order[idx]; save(); render(); }
    else if (k === "enter" && it.sel != null) { it.done = true; it.correct = it.sel === 0; markQ(it.q, it.correct); save(); render(); }
  } else if (it.done || it.revealed) {
    if (k === "g") rate(true); else if (k === "p") rate(false);
  }
});

render();
