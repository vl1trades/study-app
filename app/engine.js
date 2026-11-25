/* Learning engine: pure logic, no DOM, no storage.
 * Ported from legacy/psych12-cram/app.js (lines 1-115) and generalized to any study pack.
 * Loads as a classic browser script (window.SA.engine) or as a Node module (tests).
 *
 * Changes from the original, each covered by tests:
 *  - Chapters come from concept.topic, not the first letter of the ID.
 *  - Question IDs come from the pack file (stable), not array position.
 *  - Written answers are scored per concept from the checklist points tied to that concept.
 *    (Original counted every written answer as correct for up to 5 concepts.)
 *  - "Show me the answer" without an attempt counts as a miss. (Original allowed full credit.)
 *  - Every answer is stored as an evidence event; mastery can be recomputed from events.
 *  - Mastered concepts not seen for a while become "due" and move up the queue (time decay).
 *  - Flashcard ratings are weak evidence: they can reach "Getting there", never "Mastered".
 */
(function (root, factory) {
  const E = factory();
  if (typeof module === "object" && module.exports) module.exports = E;
  else (root.SA = root.SA || {}).engine = E;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const DAY = 864e5;
  const RULES_VERSION = 1;
  const QUIZ_TYPES = ["mc"];               // Phase 3 adds tf, fill, match, order
  const WRITTEN_TYPES = ["short", "long"];
  const PASS = 0.7;                        // share of checklist points that counts as a pass
  const ST_LABEL = { mastered: "Mastered", learning: "Getting there", practice: "Needs practice", new: "Not attempted" };

  function shuffle(a, rng) {
    rng = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // ---------- Pack index ----------
  function indexPack(pack) {
    const idx = { pack, concept: {}, topic: {}, q: {}, card: {}, byConcept: {}, written: [], conceptIds: [], children: {}, topicIds: [] };
    (pack.topics || []).forEach(t => {
      idx.topic[t.id] = t; idx.topicIds.push(t.id);
      (idx.children[t.parent || ""] = idx.children[t.parent || ""] || []).push(t.id);
    });
    (pack.concepts || []).forEach(c => { idx.concept[c.id] = c; idx.conceptIds.push(c.id); });
    (pack.questions || []).forEach(q => {
      idx.q[q.id] = q;
      if (QUIZ_TYPES.includes(q.type)) (q.concepts || []).forEach(cid => (idx.byConcept[cid] = idx.byConcept[cid] || []).push(q.id));
      else if (WRITTEN_TYPES.includes(q.type)) idx.written.push(q.id);
    });
    (pack.flashcards || []).forEach(f => { idx.card[f.id] = f; });
    return idx;
  }
  function topicsUnder(idx, tid) {
    const out = new Set([tid]), stack = [tid];
    while (stack.length) (idx.children[stack.pop()] || []).forEach(k => { if (!out.has(k)) { out.add(k); stack.push(k); } });
    return out;
  }
  function rootTopics(idx) { return idx.children[""] || []; }
  function conceptsIn(idx, topics) {
    if (!topics || topics === "all" || (Array.isArray(topics) && !topics.length)) return idx.conceptIds.slice();
    const set = new Set();
    (Array.isArray(topics) ? topics : [topics]).forEach(t => topicsUnder(idx, t).forEach(x => set.add(x)));
    return idx.conceptIds.filter(cid => set.has(idx.concept[cid].topic));
  }

  // ---------- State ----------
  function blankState() {
    return {
      v: 1, rules: RULES_VERSION,
      c: {},        // concept records
      q: {},        // question records {n, ok, t}
      ev: [],       // raw evidence events
      sess: null,   // in-progress or last session
      hist: [],     // finished-round scores
      prefs: { mode: "mixed", topics: "all", size: 25, types: ["mc", "written"], difficulty: null, level: null, includeMissed: true }
    };
  }
  function blankRec() { return { n: 0, ok: 0, bad: 0, streak: 0, st: "new", lw: false, last: 0 }; }
  function cget(st, cid) { return st.c[cid] || (st.c[cid] = blankRec()); }
  function stateOf(st, cid) { return st.c[cid] ? st.c[cid].st : "new"; }
  function isWeak(st, cid) { const c = st.c[cid]; return !!c && (c.lw || c.st === "practice"); }

  // Lower number = shown first. Matches the original, plus 4 for mastered-but-due.
  function priority(st, cid, now, cfg) {
    const c = st.c[cid];
    if (!c || c.st === "new") return 3;
    if (c.lw) return 1;
    if (c.st === "practice") return 2;
    if (c.st === "learning") return 3.5;
    const decay = ((cfg && cfg.decayDays) || 7) * DAY;
    if (now && c.last && now - c.last > decay) return 4;
    return 5;
  }
  function isDue(st, cid, now, cfg) { return priority(st, cid, now, cfg) === 4; }
  function counts(st, cids) {
    const r = { mastered: 0, learning: 0, practice: 0, new: 0 };
    cids.forEach(id => r[stateOf(st, id)]++);
    return r;
  }

  // ---------- Mastery rules v1 ----------
  // ev: {k: 'quiz'|'test'|'written'|'card', ok: bool, got: bool|undefined, weak: bool}
  function applyRule(rec, ev, now) {
    rec.n++; rec.last = now || rec.last;
    if (ev.weak) {                                   // flashcards: never reach mastered alone
      if (ev.ok) { rec.ok++; rec.lw = false; if (rec.st === "new" || rec.st === "practice") rec.st = "learning"; }
      else { rec.bad++; rec.streak = 0; rec.st = "practice"; }
      return rec;
    }
    if (!ev.ok) { rec.bad++; rec.streak = 0; rec.st = "practice"; rec.lw = true; return rec; }
    rec.ok++; rec.lw = false;
    if (ev.got !== false) { rec.streak++; rec.st = rec.streak >= 2 ? "mastered" : "learning"; }
    else { rec.streak = 0; rec.st = "practice"; }
    return rec;
  }
  function applyEvidence(st, cid, ev, now) {
    const e = { t: now || 0, c: cid, k: ev.k, ok: !!ev.ok };
    if (ev.got !== undefined) e.got = !!ev.got;
    if (ev.weak) e.weak = true;
    st.ev.push(e);
    return applyRule(cget(st, cid), e, now);
  }
  function recompute(events) {
    const c = {};
    events.slice().sort((a, b) => a.t - b.t).forEach(e => applyRule(c[e.c] || (c[e.c] = blankRec()), e, e.t));
    return c;
  }
  function markQ(st, qid, ok, now) {
    const r = st.q[qid] || (st.q[qid] = { n: 0, ok: 0, t: 0 });
    r.n++; if (ok) r.ok++; r.t = now || Date.now();
  }

  // ---------- Question picking ----------
  function filterQ(idx, ids, filt) {
    if (!filt) return ids;
    let out = ids;
    if (filt.difficulty) { const f = out.filter(id => idx.q[id].difficulty === filt.difficulty); if (f.length) out = f; }
    if (filt.level) {
      const want = filt.level === "apply" ? ["apply", "analyze"] : [filt.level];
      const f = out.filter(id => want.includes(idx.q[id].level)); if (f.length) out = f;
    }
    return out;
  }
  function pickQuestion(idx, st, cid, avoid, filt, rng) {
    let list = filterQ(idx, (idx.byConcept[cid] || []).slice(), filt);
    if (avoid && list.length > 1) list = list.filter(q => q !== avoid);
    shuffle(list, rng);
    list.sort((a, b) => {
      const A = st.q[a] || { n: 0, t: 0 }, B = st.q[b] || { n: 0, t: 0 };
      return (A.n - B.n) || (A.t - B.t);
    });
    return list[0];
  }
  function pickWritten(idx, st, poolSet, n, exclude, rng, now) {
    rng = rng || Math.random;
    const list = idx.written.filter(id => {
      const q = idx.q[id];
      return (!poolSet || q.concepts.some(c => poolSet.has(c))) && !(exclude || []).includes(id);
    });
    const score = id => {
      const q = idx.q[id];
      return q.concepts.reduce((s, c) => s + priority(st, c, now), 0) / q.concepts.length + ((st.q[id] || {}).n || 0) * 1.5 + rng();
    };
    return list.map(id => [id, score(id)]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  }
  function mcItem(idx, cid, qid, rng, retry) {
    const q = idx.q[qid];
    const it = { k: "mc", c: cid, q: qid, order: shuffle(q.options.map((_, i) => i), rng) };
    if (retry) it.retry = true;
    return it;
  }

  // ---------- Sessions ----------
  // opts: {mode: 'study'|'weak'|'retry'|'written', topics, size, focus, chain, types, difficulty, level, includeMissed, label}
  function buildSession(idx, st, opts, rng, now) {
    rng = rng || Math.random;
    const mode = opts.mode || "study", size = opts.size || 25, chain = opts.chain || [];
    const types = opts.types || ["mc", "written"];
    const filt = { difficulty: opts.difficulty || null, level: opts.level || null };
    const topicPool = new Set(conceptsIn(idx, opts.topics));
    let items = [];
    if (mode === "written" || !types.includes("mc")) {
      items = pickWritten(idx, st, opts.topics && opts.topics !== "all" ? topicPool : null, Math.min(size, 5), null, rng, now).map(q => ({ k: "w", q }));
    } else {
      let pool = opts.focus ? opts.focus.slice() : [...topicPool];
      pool = pool.filter(cid => (idx.byConcept[cid] || []).length);
      if (mode === "weak") pool = pool.filter(cid => isWeak(st, cid));
      else if (opts.includeMissed === false && mode !== "retry") pool = pool.filter(cid => !isWeak(st, cid));
      shuffle(pool, rng);
      const P = {}; pool.forEach(id => { P[id] = priority(st, id, now); });
      pool.sort((a, b) => P[a] - P[b]);
      const nW = mode === "study" && types.includes("written") && size >= 15 ? Math.floor(size / 10) : 0;
      const nMC = Math.min(size - nW, pool.length);
      const mastered = pool.filter(id => P[id] === 5), rest = pool.filter(id => P[id] < 5);
      const reserve = mode === "study" && mastered.length && rest.length ? Math.min(mastered.length, Math.max(1, Math.round(nMC * 0.1))) : 0;
      let picked = rest.slice(0, nMC - reserve);
      picked = picked.concat(shuffle(mastered.slice(), rng).slice(0, nMC - picked.length));
      if (picked.length < nMC) picked = picked.concat(rest.slice(picked.length).slice(0, nMC - picked.length));
      items = shuffle(picked.map(id => mcItem(idx, id, pickQuestion(idx, st, id, null, filt, rng), rng)), rng);
      if (nW) {
        const ws = pickWritten(idx, st, opts.topics && opts.topics !== "all" ? topicPool : null, nW, null, rng, now);
        ws.forEach((w, i) => {
          const pos = Math.min(items.length, Math.round((i + 1) * items.length / (ws.length + 1)));
          items.splice(pos, 0, { k: "w", q: w });
        });
      }
    }
    if (!items.length) return false;
    st.sess = {
      mode, label: opts.label || null, topics: opts.topics || "all", size, items, i: 0,
      retried: {}, missed: [], chain, round: chain.length + 1, finished: false,
      filt, opts: Object.assign({}, opts, { focus: undefined, chain: undefined }), startedAt: now || 0
    };
    return st.sess;
  }
  function current(st) { const s = st.sess; return s && !s.finished ? s.items[s.i] : null; }

  function selectOption(st, optionIndex) { const it = current(st); if (it && it.k === "mc" && !it.done) it.sel = optionIndex; }
  function checkMC(idx, st, now) {
    const it = current(st);
    if (!it || it.k !== "mc" || it.done || it.sel == null) return false;
    it.done = true; it.correct = it.sel === idx.q[it.q].answer;
    markQ(st, it.q, it.correct, now);
    return true;
  }
  function revealWritten(idx, st, text, skipped) {
    const it = current(st);
    if (!it || it.k !== "w" || it.revealed) return false;
    it.text = text || ""; it.revealed = true; it.skipped = !!skipped;
    it.checks = idx.q[it.q].points.map(() => false);
    return true;
  }
  function pointConcept(p) { return p && typeof p === "object" ? p.concept || null : null; }
  function writtenOutcome(q, checks, skipped) {
    const pts = q.points || [];
    const hit = pts.filter((_, i) => checks && checks[i]).length;
    const total = pts.length, need = Math.ceil(total * PASS);
    const pass = !skipped && total > 0 && hit >= need;
    const byConcept = {};
    q.concepts.forEach(cid => {
      if (skipped) { byConcept[cid] = false; return; }
      const mine = pts.map((p, i) => [p, i]).filter(([p]) => pointConcept(p) === cid);
      if (!mine.length) { byConcept[cid] = pass; return; }
      const h = mine.filter(([, i]) => checks && checks[i]).length;
      byConcept[cid] = h / mine.length >= PASS;
    });
    return { hit, total, need, pass, byConcept };
  }

  function rate(idx, st, got, rng, now, cfg) {
    const s = st.sess, it = current(st);
    if (!it || (it.k === "mc" && !it.done) || (it.k === "w" && !it.revealed)) return false;
    if (it.k === "w" && it.skipped) got = false;
    it.got = got;
    const retryLimit = (cfg && cfg.retryLimit) || 1;
    if (it.k === "mc") {
      const q = idx.q[it.q];
      const cids = q.concepts && q.concepts.length ? q.concepts : [it.c];
      cids.forEach(cid => applyEvidence(st, cid, { k: "quiz", ok: it.correct, got }, now));
      if (!it.correct || !got) {
        if (!s.missed.includes(it.c)) s.missed.push(it.c);
        s.retried[it.c] = (s.retried[it.c] || 0);
        if (s.retried[it.c] < retryLimit) {
          s.retried[it.c]++;
          const pos = Math.min(s.items.length, s.i + 4);
          s.items.splice(pos, 0, mcItem(idx, it.c, pickQuestion(idx, st, it.c, it.q, s.filt, rng), rng, true));
        }
      }
    } else {
      const q = idx.q[it.q];
      const out = writtenOutcome(q, it.checks, it.skipped);
      q.concepts.forEach(cid => {
        const ok = out.byConcept[cid];
        applyEvidence(st, cid, { k: "written", ok, got }, now);
        if ((!ok || !got) && !s.missed.includes(cid)) s.missed.push(cid);
      });
      markQ(st, it.q, out.pass && got, now);
    }
    s.i++;
    if (s.i >= s.items.length) finish(st, now);
    return true;
  }
  function finish(st, now) {
    const s = st.sess;
    const first = s.items.filter(x => !x.retry);
    const ok = first.filter(x => x.k === "mc" ? x.correct && x.got : x.got).length;
    s.score = { ok, n: first.length, pct: first.length ? Math.round(ok / first.length * 100) : 0 };
    s.finished = true; s.finishedAt = now || 0;
    st.hist.push({ t: now || 0, mode: s.mode, round: s.round, pct: s.score.pct, ok, n: first.length, label: s.label });
    if (st.hist.length > 500) st.hist.splice(0, st.hist.length - 500);
    return s.score;
  }
  function retryOpts(st) {
    const s = st.sess;
    return { mode: "retry", focus: s.missed.slice(), size: s.missed.length, chain: s.chain.concat([s.score.pct]),
      difficulty: s.filt && s.filt.difficulty, level: s.filt && s.filt.level, label: s.label };
  }

  // ---------- Recommendations ----------
  function nextAction(idx, st, now) {
    const s = st.sess;
    if (s && !s.finished) return { kind: "resume", i: s.i, n: s.items.length, label: s.label };
    const ids = idx.conceptIds.filter(cid => (idx.byConcept[cid] || []).length);
    const weak = ids.filter(cid => isWeak(st, cid)).length;
    const k = counts(st, ids);
    const due = ids.filter(cid => isDue(st, cid, now)).length;
    if (weak >= 5) return { kind: "weak", weak };
    if (k.new > 0) return { kind: "study", fresh: k.new, weak };
    if (weak > 0) return { kind: "weak", weak };
    if (due > 0) return { kind: "due", due };
    return { kind: "review", mastered: k.mastered };
  }

  return {
    DAY, RULES_VERSION, QUIZ_TYPES, WRITTEN_TYPES, ST_LABEL, PASS,
    shuffle, indexPack, topicsUnder, rootTopics, conceptsIn,
    blankState, cget, stateOf, isWeak, isDue, priority, counts,
    applyRule, applyEvidence, recompute, markQ,
    pickQuestion, pickWritten, buildSession, current, selectOption, checkMC, revealWritten,
    writtenOutcome, rate, finish, retryOpts, nextAction
  };
});
