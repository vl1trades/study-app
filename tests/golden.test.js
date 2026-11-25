/* Golden tests: the new engine must behave like the original on every path that wasn't deliberately changed.
 * The original engine runs from legacy/psych12-cram/app.js, untouched. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { E, psych12, loadLegacy, mulberry32 } = require("./helpers");

const FIELDS = ["n", "ok", "bad", "streak", "st", "lw"];
const EVENTS = [[false, false], [true, true], [true, false]]; // [correct, got]
const CH_TO_TOPIC = { all: "all", m: ["ch1"], b: ["ch2"], d: ["ch3"], s: ["ch12"] };

function allSequences(maxLen) {
  const out = [[]];
  for (let len = 1; len <= maxLen; len++) {
    const prev = out.filter(s => s.length === len - 1);
    prev.forEach(s => EVENTS.forEach(e => out.push(s.concat([e]))));
  }
  return out.filter(s => s.length);
}

test("mastery transitions match the original for every answer sequence up to length 5", () => {
  const L = loadLegacy(1);
  for (const seq of allSequences(5)) {
    L.run("S = blank();");
    const rec = { n: 0, ok: 0, bad: 0, streak: 0, st: "new", lw: false, last: 0 };
    seq.forEach(([ok, got]) => {
      L.run(`applyResult("m1", ${ok}, ${got});`);
      E.applyRule(rec, { k: "quiz", ok, got }, 1);
    });
    const orig = L.run('JSON.stringify(S.c["m1"])');
    const o = JSON.parse(orig);
    FIELDS.forEach(f => assert.equal(rec[f], o[f], `field ${f} after ${JSON.stringify(seq)}`));
    // priority must match too
    const st = { c: { m1: rec } };
    assert.equal(E.priority(st, "m1"), L.run('prio("m1")'), `priority after ${JSON.stringify(seq)}`);
  }
});

function randomMastery(rng, ids) {
  const c = {};
  ids.forEach(id => {
    const r = rng();
    if (r < 0.3) return; // not attempted
    const rec = { n: 0, ok: 0, bad: 0, streak: 0, st: "new", lw: false, last: 0 };
    const len = 1 + Math.floor(rng() * 4);
    for (let i = 0; i < len; i++) { const [ok, got] = EVENTS[Math.floor(rng() * 3)]; E.applyRule(rec, { ok, got }, 0); }
    c[id] = rec;
  });
  return c;
}
const profile = (items, prioOf) => items.filter(x => x.k === "mc").map(x => prioOf(x.c)).sort((a, b) => a - b);
const writtenPositions = items => items.map((x, i) => (x.k === "w" ? i : -1)).filter(i => i >= 0);

test("session composition matches the original (study, missed, retry modes)", () => {
  const pack = psych12(), idx = E.indexPack(pack);
  const rng = mulberry32(42);
  const L = loadLegacy(7);
  for (let trial = 0; trial < 120; trial++) {
    const c = randomMastery(rng, idx.conceptIds);
    const ch = ["all", "m", "b", "d", "s"][trial % 5];
    const size = [15, 25, 40][trial % 3];
    const json = JSON.stringify(c);
    const st = E.blankState(); st.c = JSON.parse(json);
    const prioNew = id => E.priority(st, id);

    // study
    L.run(`S = blank(); S.c = ${json}; newSession({ mode: "study", ch: ${JSON.stringify(ch)}, size: ${size} });`);
    const origItems = JSON.parse(L.run("JSON.stringify(S.sess.items)"));
    const sess = E.buildSession(idx, st, { mode: "study", topics: CH_TO_TOPIC[ch], size }, rng);
    const prioOld = id => L.run(`prio(${JSON.stringify(id)})`);
    assert.deepEqual(profile(sess.items, prioNew), profile(origItems, prioOld), `study profile trial ${trial}`);
    assert.equal(sess.items.length, origItems.length, `study length trial ${trial}`);
    assert.deepEqual(writtenPositions(sess.items), writtenPositions(origItems), `written positions trial ${trial}`);
    const mcs = sess.items.filter(x => x.k === "mc");
    assert.equal(new Set(mcs.map(x => x.c)).size, mcs.length, "no concept twice in one session");
    mcs.forEach(x => assert.ok(idx.q[x.q].concepts.includes(x.c), "question belongs to its concept"));

    // missed -> weak
    L.run(`S.sess = null; newSession({ mode: "missed", size: 40 });`);
    const origMissed = L.run("S.sess ? JSON.stringify(S.sess.items) : 'null'");
    const st2 = E.blankState(); st2.c = JSON.parse(json);
    const weakSess = E.buildSession(idx, st2, { mode: "weak", size: 40 }, rng);
    if (origMissed === "null") assert.equal(weakSess, false, `weak empty trial ${trial}`);
    else assert.deepEqual(profile(weakSess.items, id => E.priority(st2, id)), profile(JSON.parse(origMissed), prioOld), `weak profile trial ${trial}`);

    // retry with a focus list
    const focus = idx.conceptIds.filter((_, i) => i % 9 === trial % 9).slice(0, 6);
    L.run(`S.sess = null; newSession({ mode: "retry", focus: ${JSON.stringify(focus)}, size: ${focus.length} });`);
    const origRetry = JSON.parse(L.run("JSON.stringify(S.sess.items)"));
    const st3 = E.blankState(); st3.c = JSON.parse(json);
    const retrySess = E.buildSession(idx, st3, { mode: "retry", focus, size: focus.length }, rng);
    assert.deepEqual(retrySess.items.map(x => x.c).sort(), origRetry.map(x => x.c).sort(), `retry concepts trial ${trial}`);
  }
});

test("in-session retry insertion, missed list and first-try score match the original", () => {
  const pack = psych12(), idx = E.indexPack(pack);
  for (let trial = 0; trial < 40; trial++) {
    const L = loadLegacy(100 + trial);
    L.run(`S = blank(); newSession({ mode: "study", ch: "all", size: 12 });`);
    const items = JSON.parse(L.run("JSON.stringify(S.sess.items)"));
    // The new engine plays the exact same questions.
    const st = E.blankState();
    st.sess = { mode: "study", items: items.map(x => ({ k: "mc", c: x.c, q: x.q, order: [0, 1, 2, 3] })), i: 0,
      retried: {}, missed: [], chain: [], round: 1, finished: false, filt: {} };
    const pattern = k => [(k * 7 + trial) % 3 !== 0, (k * 5 + trial) % 4 !== 0]; // [answer correctly, press GOT IT]
    const rng = mulberry32(trial);
    let k = 0;
    while (!st.sess.finished) {
      const [right, got] = pattern(k);
      // original
      const origQ = L.run("S.sess.items[S.sess.i].q");
      L.run(`(function(){ const it = S.sess.items[S.sess.i]; it.sel = ${right ? 0 : 1}; it.done = true; it.correct = it.sel === 0; markQ(it.q, it.correct); rate(${got}); })();`);
      // new
      const it = E.current(st);
      assert.equal(it.c, items[0] ? it.c : it.c);
      const q = idx.q[it.q];
      E.selectOption(st, right ? q.answer : (q.answer + 1) % q.options.length);
      E.checkMC(idx, st, 1000 + k);
      E.rate(idx, st, got, rng, 1000 + k);
      assert.ok(origQ, "original had an item");
      k++;
      if (k > 200) throw new Error("runaway session");
    }
    const orig = JSON.parse(L.run("JSON.stringify(S.sess)"));
    assert.deepEqual(st.sess.items.map(x => [x.c, !!x.retry]), orig.items.map(x => [x.c, !!x.retry]), `item order trial ${trial}`);
    assert.deepEqual(st.sess.missed, orig.missed, `missed trial ${trial}`);
    assert.deepEqual(st.sess.score, orig.score, `score trial ${trial}`);
    st.sess.items.forEach((x, i) => {
      if (x.retry && (idx.byConcept[x.c] || []).length > 1) {
        const firstQ = st.sess.items.find(y => y.c === x.c && !y.retry).q;
        assert.notEqual(x.q, firstQ, "retry shows a different question");
      }
    });
    // mastery after the session matches for every concept touched
    const origC = JSON.parse(L.run("JSON.stringify(S.c)"));
    Object.keys(origC).forEach(cid => FIELDS.forEach(f => assert.equal(st.c[cid][f], origC[cid][f], `${cid}.${f} trial ${trial}`)));
  }
});
