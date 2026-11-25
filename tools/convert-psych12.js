#!/usr/bin/env node
/* One-time converter: legacy/psych12-cram/data.js -> packs/psych12.js (study pack format v1).
 * Usage: node tools/convert-psych12.js
 * Deterministic: re-running produces the same file.
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "legacy", "psych12-cram", "data.js");
const OUT = path.join(ROOT, "packs", "psych12.js");

function loadLegacy(file) {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, "utf8") + ";globalThis.__d={CH,C,QM,QW};", ctx);
  return ctx.__d;
}
// Small seeded RNG so option order is stable across runs.
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const TOPIC_ID = { m: "ch1", b: "ch2", d: "ch3", s: "ch12" };
const STYLE = {
  def: { difficulty: 1, level: "recall" },
  term: { difficulty: 1, level: "recall" },
  cmp: { difficulty: 2, level: "understand" },
  app: { difficulty: 2, level: "apply" },
  scn: { difficulty: 2, level: "apply" }
};
// Which concept each written-answer checklist point tests (null = the question as a whole).
// Needed so self-marking updates only the concepts whose points were hit.
const POINT_CONCEPTS = {
  w1: ["m11", "m11", "m12", "m13", "m8", "m10"],
  w2: ["m9", "m9", "m9", "m9", "m9", "m10"],
  w3: ["m14", "m14", "m12", "m12", "m16", "m15"],
  w4: ["m5", "m5", "m6", "m6", "m7", "m7"],
  w5: ["b10", "b8", null, "b9", "b6"],
  w6: ["b12", "b12", "b11", "b12", "b12"],
  w7: ["b18", "b16", "b15", "b18", null],
  w8: ["d12", "d13", "d11", "d11", null],
  w9: ["d5", "d6", null, "d7", "d7"],
  w10: ["d15", "d15", "d15", "d15", "d15"],
  w11: ["d17", "d16", "d20", "d20"],
  w12: ["s4", "s4", "s3", null, "m16"],
  w13: ["s10", "s10", "s6", "s6"],
  w14: ["s1", "s1", "s12", "s12"],
  w15: ["s2", "s2", "s5", "s5", null]
};

function convert() {
  const { CH, C, QM, QW } = loadLegacy(SRC);
  const rng = mulberry32(1216);

  const topics = Object.keys(CH).map(k => ({ id: TOPIC_ID[k], code: "Ch " + CH[k].n, title: CH[k].name }));

  const concepts = C.map(c => ({
    id: c.id, topic: TOPIC_ID[c.id[0]],
    term: c.t, definition: c.d, example: c.e, tip: c.k,
    kind: "term", importance: "normal", provenance: "added-explanation",
    src: [{ s: "s1" }]
  }));

  let biased = 0;
  const questions = QM.map((q, i) => {
    // Original data always lists the correct option first; store a shuffled order with an answer index.
    const order = q.o.map((_, k) => k);
    for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(rng() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
    const options = order.map(k => q.o[k]);
    const optionReasons = order.map(k => (k === 0 ? null : q.w[k - 1] || null));
    const lens = q.o.map(o => o.length);
    const longest = lens.slice(1).every(l => l < lens[0]);
    if (longest) biased++;
    const out = {
      id: "q" + i, type: "mc", style: q.ty, concepts: [q.c],
      difficulty: STYLE[q.ty].difficulty, level: STYLE[q.ty].level,
      stem: q.q, options, answer: order.indexOf(0), why: q.why, optionReasons
    };
    if (longest) out.flags = ["length-bias"];
    return out;
  });

  QW.forEach(w => {
    const map = POINT_CONCEPTS[w.id];
    if (!map || map.length !== w.p.length) throw new Error("Point map mismatch for " + w.id);
    questions.push({
      id: w.id, type: "long", style: "analysis", concepts: w.cs.slice(),
      difficulty: 3, level: "analyze", marks: w.p.length,
      stem: w.q, modelAnswer: w.a,
      points: w.p.map((text, k) => (map[k] ? { text, concept: map[k] } : { text }))
    });
  });

  const flashcards = C.map(c => ({
    id: "f-" + c.id, concepts: [c.id], kind: "term", front: c.t, back: c.d,
    extra: "Example: " + c.e + "\nMemory trick: " + c.k
  }));

  const pack = {
    schema: 1,
    id: "psych12",
    title: "Psychology 12 — Midterm",
    course: "Psychology 12",
    examDate: null,
    assessment: "Midterm: 65 multiple-choice questions + a 10-mark assignment analysis.",
    builtAt: "2026-11-15",
    builtWith: "Claude session (converted from the original cram app on 2026-11-24)",
    notes: [
      "Converted from the original Psychology 12 cram app. The term list came from the teacher's handout; definitions, examples, memory tricks and questions were written by Claude, not taken from class notes.",
      "Question difficulty and level were assigned from each question's style during conversion.",
      biased + " multiple-choice questions are flagged 'length-bias' (the correct option is the longest). Their options are scheduled to be rebalanced in a later pack session.",
      "Flashcards were generated from the concept records (term on the front, definition on the back)."
    ],
    sources: [{ id: "s1", file: "OPTIONAL Midterm Info (teacher's term list handout)", kind: "term-list" }],
    topics, concepts, questions, flashcards,
    guide: [],
    issues: []
  };
  return { pack, biased };
}

if (require.main === module) {
  const { pack, biased } = convert();
  const body = "/* Study pack: " + pack.title + ". Generated by tools/convert-psych12.js. Edit the converter, not this file. */\nregisterPack(" + JSON.stringify(pack, null, 1) + ");\n";
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, body, "utf8");
  console.log(`Wrote ${path.relative(ROOT, OUT)}: ${pack.concepts.length} concepts, ${pack.questions.length} questions, ${pack.flashcards.length} flashcards, ${biased} flagged length-bias.`);
}
module.exports = { convert, loadLegacy };
