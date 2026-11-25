/* Tests for the deliberate changes from the original engine (bug fixes and new rules). */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { E, psych12, mulberry32 } = require("./helpers");

const idx = E.indexPack(psych12());
const NOW = Date.UTC(2026, 10, 25);

function writtenSession(qid) {
  const st = E.blankState();
  st.sess = { mode: "written", items: [{ k: "w", q: qid }], i: 0, retried: {}, missed: [], chain: [], round: 1, finished: false, filt: {} };
  return st;
}

test("bug 1 fixed: a written answer scores each concept from its own checklist points", () => {
  // w1 concepts: m10 (experiment), m11 (IV/DV), m12 (controls), m13 (confounds), m8 (sampling).
  // Points 0,1 -> m11; 2 -> m12; 3 -> m13; 4 -> m8; 5 -> m10.
  const st = writtenSession("w1");
  E.revealWritten(idx, st, "IV is music, DV is words recalled, control is silence.");
  const it = E.current(st);
  it.checks = [true, true, true, false, false, false];
  E.rate(idx, st, true, mulberry32(1), NOW);
  assert.equal(st.c.m11.st, "learning");
  assert.equal(st.c.m12.st, "learning");
  assert.equal(st.c.m13.st, "practice");
  assert.equal(st.c.m13.lw, true, "missed concept is marked last-wrong");
  assert.equal(st.c.m8.st, "practice");
  assert.equal(st.c.m10.st, "practice");
  assert.deepEqual(st.sess.missed.sort(), ["m10", "m13", "m8"].sort());
});

test("bug 1 fixed: NEED PRACTICE on a written answer never counts as correct", () => {
  const st = writtenSession("w14");
  E.revealWritten(idx, st, "FAE means blaming the person and ignoring the situation.");
  E.current(st).checks = [true, true, true, true];
  E.rate(idx, st, false, mulberry32(1), NOW);
  assert.equal(st.c.s1.st, "practice");
  assert.equal(st.c.s1.streak, 0);
});

test("bug 1 fixed: two written answers can't master concepts whose points were missed", () => {
  const st = E.blankState();
  for (let r = 0; r < 2; r++) {
    st.sess = { mode: "written", items: [{ k: "w", q: "w1" }], i: 0, retried: {}, missed: [], chain: [], round: 1, finished: false, filt: {} };
    E.revealWritten(idx, st, "Only talks about the IV and DV, nothing else at all.");
    E.current(st).checks = [true, true, false, false, false, false];
    E.rate(idx, st, true, mulberry32(r), NOW + r);
  }
  assert.equal(st.c.m11.st, "mastered");
  ["m12", "m13", "m8", "m10"].forEach(c => assert.notEqual(st.c[c].st, "mastered", c));
});

test("bug 2 fixed: 'show me the answer' without an attempt counts as a miss, even if GOT IT is sent", () => {
  const st = writtenSession("w6");
  E.revealWritten(idx, st, "", true);
  E.current(st).checks = [true, true, true, true, true];
  E.rate(idx, st, true, mulberry32(1), NOW);
  ["b11", "b12"].forEach(c => { assert.equal(st.c[c].st, "practice"); assert.equal(st.c[c].lw, true); });
  assert.equal(st.sess.items[0].got, false);
  assert.equal(st.sess.score.ok, 0);
});

test("flashcards are weak evidence: they reach Getting there but never Mastered", () => {
  const st = E.blankState();
  for (let i = 0; i < 10; i++) E.applyEvidence(st, "m3", { k: "card", ok: true, weak: true }, NOW + i);
  assert.equal(st.c.m3.st, "learning");
  assert.equal(st.c.m3.streak, 0);
  E.applyEvidence(st, "m3", { k: "quiz", ok: true, got: true }, NOW + 20);
  assert.equal(st.c.m3.st, "learning", "one real correct answer after cards is still not mastery");
  E.applyEvidence(st, "m3", { k: "quiz", ok: true, got: true }, NOW + 21);
  assert.equal(st.c.m3.st, "mastered");
  E.applyEvidence(st, "m3", { k: "card", ok: false, weak: true }, NOW + 22);
  assert.equal(st.c.m3.st, "practice");
  assert.equal(st.c.m3.lw, false, "a missed flashcard is not a wrong quiz answer");
});

test("practice-test answers (no self-rating) count a correct answer as GOT IT", () => {
  const st = E.blankState();
  E.applyEvidence(st, "s6", { k: "test", ok: true }, NOW);
  E.applyEvidence(st, "s6", { k: "test", ok: true }, NOW + 1);
  assert.equal(st.c.s6.st, "mastered");
});

test("mastery can be recomputed from the raw events and matches the live records", () => {
  const st = E.blankState(), rng = mulberry32(9);
  for (let i = 0; i < 400; i++) {
    const cid = idx.conceptIds[Math.floor(rng() * idx.conceptIds.length)];
    const kind = ["quiz", "test", "card", "written"][Math.floor(rng() * 4)];
    E.applyEvidence(st, cid, { k: kind, ok: rng() < 0.6, got: kind === "test" ? undefined : rng() < 0.7, weak: kind === "card" }, NOW + i);
  }
  assert.deepEqual(E.recompute(st.ev), st.c);
});

test("time decay: a mastered concept not seen for 7+ days becomes due (priority 4) and moves up the queue", () => {
  const st = E.blankState();
  E.applyEvidence(st, "b6", { k: "quiz", ok: true, got: true }, NOW);
  E.applyEvidence(st, "b6", { k: "quiz", ok: true, got: true }, NOW);
  assert.equal(E.priority(st, "b6", NOW + 2 * E.DAY), 5);
  assert.equal(E.priority(st, "b6", NOW + 8 * E.DAY), 4);
  assert.equal(E.stateOf(st, "b6"), "mastered", "decay doesn't demote");
  assert.equal(E.priority(st, "b6", NOW + 4 * E.DAY, { decayDays: 3 }), 4, "decay window is configurable (e.g. near an exam)");
});

test("topics come from concept.topic, including nested topics", () => {
  const pack = JSON.parse(JSON.stringify(psych12()));
  pack.topics.push({ id: "ch1-ethics", title: "Ethics", parent: "ch1" });
  pack.concepts.find(c => c.id === "m15").topic = "ch1-ethics";
  const ix = E.indexPack(pack);
  const inCh1 = E.conceptsIn(ix, ["ch1"]);
  assert.ok(inCh1.includes("m15"), "child topic concepts are included in the parent");
  assert.equal(E.conceptsIn(ix, ["ch1-ethics"]).join(), "m15");
  assert.equal(E.conceptsIn(ix, "all").length, 72);
});

test("difficulty and level filters narrow question choice, falling back when nothing matches", () => {
  const st = E.blankState(), rng = mulberry32(3);
  for (let t = 0; t < 20; t++) {
    const sess = E.buildSession(idx, st, { mode: "study", topics: "all", size: 10, types: ["mc"], difficulty: 1 }, rng);
    sess.items.forEach(x => {
      const qs = idx.byConcept[x.c].map(id => idx.q[id]);
      if (qs.some(q => q.difficulty === 1)) assert.equal(idx.q[x.q].difficulty, 1);
    });
  }
  const sess = E.buildSession(idx, st, { mode: "study", topics: "all", size: 10, types: ["mc"], level: "apply" }, rng);
  sess.items.forEach(x => {
    const qs = idx.byConcept[x.c].map(id => idx.q[id]);
    if (qs.some(q => q.level === "apply")) assert.equal(idx.q[x.q].level, "apply");
  });
});

test("'include missed concepts' off leaves weak concepts out of a normal quiz", () => {
  const st = E.blankState();
  ["m1", "m2", "m3"].forEach(c => E.applyEvidence(st, c, { k: "quiz", ok: false }, NOW));
  const sess = E.buildSession(idx, st, { mode: "study", topics: ["ch1"], size: 40, types: ["mc"], includeMissed: false }, mulberry32(1));
  const cs = sess.items.map(x => x.c);
  ["m1", "m2", "m3"].forEach(c => assert.ok(!cs.includes(c), c));
  assert.equal(cs.length, 14, "the other 14 Ch 1 concepts");
});

test("written-only quizzes and topic-filtered written questions", () => {
  const st = E.blankState();
  const sess = E.buildSession(idx, st, { mode: "study", topics: ["ch12"], size: 10, types: ["written"] }, mulberry32(2));
  assert.ok(sess.items.length > 0 && sess.items.every(x => x.k === "w"));
  sess.items.forEach(x => assert.ok(idx.q[x.q].concepts.some(c => c[0] === "s"), "touches Ch 12"));
});

test("multiple-choice answers are checked against the pack's answer index", () => {
  const st = E.blankState();
  E.buildSession(idx, st, { mode: "study", size: 5, types: ["mc"] }, mulberry32(5));
  const it = E.current(st), q = idx.q[it.q];
  E.selectOption(st, (q.answer + 1) % 4);
  E.checkMC(idx, st, NOW);
  assert.equal(it.correct, false);
  assert.ok(it.order.slice().sort().join() === "0,1,2,3", "options are shown in a shuffled order");
});

test("next action: resume, then weak areas, then new material", () => {
  const st = E.blankState();
  assert.equal(E.nextAction(idx, st, NOW).kind, "study");
  E.buildSession(idx, st, { mode: "study", size: 5, types: ["mc"] }, mulberry32(1));
  assert.equal(E.nextAction(idx, st, NOW).kind, "resume");
  st.sess = null;
  ["m1", "m2", "m3", "m4", "m5"].forEach(c => E.applyEvidence(st, c, { k: "quiz", ok: false }, NOW));
  assert.deepEqual(E.nextAction(idx, st, NOW), { kind: "weak", weak: 5 });
});

test("finished rounds are kept in history for progress and the retry chain", () => {
  const st = E.blankState(), rng = mulberry32(8);
  E.buildSession(idx, st, { mode: "study", size: 4, types: ["mc"] }, rng, NOW);
  while (!st.sess.finished) {
    const it = E.current(st), q = idx.q[it.q];
    E.selectOption(st, q.answer === 0 ? 1 : 0); E.checkMC(idx, st, NOW); E.rate(idx, st, false, rng, NOW);
  }
  assert.equal(st.hist.length, 1);
  assert.equal(st.hist[0].pct, 0);
  const r = E.retryOpts(st);
  assert.equal(r.mode, "retry");
  assert.deepEqual(r.chain, [0]);
  assert.equal(r.focus.length, 4);
});
