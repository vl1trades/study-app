#!/usr/bin/env node
/* Study pack checker (format v1). No dependencies.
 * Usage:
 *   node tools/check-pack.js packs/bio12.js
 *   node tools/check-pack.js packs/bio12.js --prev old/bio12.js   (also checks that no existing IDs were removed)
 * Exit code 1 if there are errors. Warnings don't fail the check.
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");

const TYPES = ["mc", "tf", "fill", "match", "order", "short", "long"];
const QUIZ = ["mc", "tf", "fill", "match", "order"];
const LEVELS = ["recall", "understand", "apply", "analyze"];
const PROVENANCE = ["material", "added-explanation", "inferred"];
const ISSUE_KINDS = ["gap", "contradiction", "unclear"];
const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const MAX_LENGTH_BIAS = 0.3;

function loadPackFile(file) {
  let pack = null, calls = 0;
  const ctx = { registerPack: p => { pack = p; calls++; }, window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
  if (calls !== 1) throw new Error(`${file}: expected exactly one registerPack(...) call, found ${calls}`);
  return JSON.parse(JSON.stringify(pack));
}

const norm = s => String(s || "").toLowerCase().replace(/\s+/g, " ").replace(/[^\p{L}\p{N} ]/gu, "").trim();
const isArr = Array.isArray;
const nonEmpty = s => typeof s === "string" && s.trim().length > 0;

function checkPack(pack, prev) {
  const errors = [], warnings = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

  if (!pack || typeof pack !== "object") return { errors: ["pack: not an object"], warnings, stats: {} };
  if (pack.schema !== 1) err("pack", `schema must be 1 (got ${pack.schema})`);
  if (!nonEmpty(pack.id) || !/^[a-z0-9][a-z0-9-]*$/.test(pack.id)) err("pack", "id must be lowercase letters, numbers and dashes");
  if (!nonEmpty(pack.title)) err("pack", "title is required");
  for (const k of ["topics", "concepts", "questions"]) if (!isArr(pack[k]) || !pack[k].length) err("pack", `${k} must be a non-empty array`);
  for (const k of ["sources", "flashcards", "guide", "issues"]) if (pack[k] !== undefined && !isArr(pack[k])) err("pack", `${k} must be an array`);
  if (pack.examDate && !/^\d{4}-\d{2}-\d{2}$/.test(pack.examDate)) err("pack", "examDate must be YYYY-MM-DD");
  if (errors.length) return { errors, warnings, stats: {} };

  const sources = new Set(), topics = {}, concepts = {}, allIds = new Set();
  const claim = (id, where) => {
    if (!nonEmpty(id) || !ID_RE.test(id)) { err(where, `invalid id "${id}"`); return; }
    if (allIds.has(id)) err(where, `duplicate id "${id}"`);
    allIds.add(id);
  };
  const checkSrc = (src, where) => {
    if (src === undefined) return;
    if (!isArr(src)) { err(where, "src must be an array"); return; }
    src.forEach(r => { if (!r || !sources.has(r.s)) err(where, `src refers to unknown source "${r && r.s}"`); });
  };

  (pack.sources || []).forEach((s, i) => {
    const w = `sources[${i}]`;
    if (!nonEmpty(s.id)) err(w, "id is required");
    else if (sources.has(s.id)) err(w, `duplicate source id "${s.id}"`);
    else sources.add(s.id);
    if (!nonEmpty(s.file)) err(w, "file is required");
  });

  pack.topics.forEach((t, i) => { claim(t.id, `topics[${i}]`); topics[t.id] = t; if (!nonEmpty(t.title)) err(`topic ${t.id}`, "title is required"); });
  pack.topics.forEach(t => {
    if (t.parent && !topics[t.parent]) err(`topic ${t.id}`, `parent "${t.parent}" doesn't exist`);
    const seen = new Set([t.id]); let p = t.parent;
    while (p && topics[p]) { if (seen.has(p)) { err(`topic ${t.id}`, "parent chain has a cycle"); break; } seen.add(p); p = topics[p].parent; }
  });

  pack.concepts.forEach((c, i) => {
    const w = `concept ${c.id || "[" + i + "]"}`;
    claim(c.id, w); concepts[c.id] = c;
    if (!nonEmpty(c.term)) err(w, "term is required");
    if (!nonEmpty(c.definition)) err(w, "definition is required");
    if (!topics[c.topic]) err(w, `topic "${c.topic}" doesn't exist`);
    if (c.provenance && !PROVENANCE.includes(c.provenance)) err(w, `provenance must be one of ${PROVENANCE.join(", ")}`);
    if (!c.provenance) warn(w, "no provenance (material / added-explanation / inferred)");
    checkSrc(c.src, w);
    if (c.provenance === "material" && !(c.src && c.src.length)) warn(w, "provenance is 'material' but there's no src reference");
  });

  const quizPerConcept = {}, stems = {};
  let mcCount = 0, mcUnflagged = 0, mcBiased = 0, flagged = 0;
  pack.questions.forEach((q, i) => {
    const w = `question ${q.id || "[" + i + "]"}`;
    claim(q.id, w);
    if (!TYPES.includes(q.type)) { err(w, `type must be one of ${TYPES.join(", ")}`); return; }
    if (!isArr(q.concepts) || !q.concepts.length) err(w, "concepts must be a non-empty array");
    else q.concepts.forEach(cid => { if (!concepts[cid]) err(w, `concept "${cid}" doesn't exist`); });
    if (!nonEmpty(q.stem)) err(w, "stem is required");
    if (q.difficulty !== undefined && ![1, 2, 3].includes(q.difficulty)) err(w, "difficulty must be 1, 2 or 3");
    if (q.level !== undefined && !LEVELS.includes(q.level)) err(w, `level must be one of ${LEVELS.join(", ")}`);
    checkSrc(q.src, w);

    const key = norm(q.stem);
    if (key) { if (stems[key]) err(w, `same question text as ${stems[key]}`); else stems[key] = q.id; }
    if (QUIZ.includes(q.type) && isArr(q.concepts)) q.concepts.forEach(cid => { quizPerConcept[cid] = (quizPerConcept[cid] || 0) + 1; });
    const isFlagged = isArr(q.flags) && q.flags.includes("length-bias");

    if (q.type === "mc") {
      mcCount++;
      if (!isArr(q.options) || q.options.length < 2) { err(w, "options must have at least 2 entries"); return; }
      if (q.options.length !== 4) warn(w, `has ${q.options.length} options (4 is the norm)`);
      if (q.options.some(o => !nonEmpty(o))) err(w, "every option needs text");
      if (new Set(q.options.map(norm)).size !== q.options.length) err(w, "options aren't unique");
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(w, "answer must be the index of the correct option");
      if (!nonEmpty(q.why)) err(w, "why (explanation of the correct answer) is required");
      if (!isArr(q.optionReasons) || q.optionReasons.length !== q.options.length) err(w, "optionReasons must have one entry per option (null for the correct one)");
      else q.optionReasons.forEach((r, k) => { if (k !== q.answer && !nonEmpty(r)) err(w, `option ${k} has no reason why it's wrong`); });
      if (Number.isInteger(q.answer) && q.options[q.answer] !== undefined) {
        const lens = q.options.map(o => String(o).length);
        const longest = lens.every((l, k) => k === q.answer || l < lens[q.answer]);
        if (isFlagged) flagged++;
        else { mcUnflagged++; if (longest) mcBiased++; }
      }
    } else if (q.type === "tf") {
      if (typeof q.answer !== "boolean") err(w, "answer must be true or false");
      if (!nonEmpty(q.why)) err(w, "why is required");
    } else if (q.type === "fill") {
      if (!isArr(q.accept) || !q.accept.length || q.accept.some(a => !nonEmpty(a))) err(w, "accept must list at least one accepted answer");
      if (!/_{3,}/.test(q.stem || "")) warn(w, "stem has no blank (___)");
      if (!nonEmpty(q.why)) err(w, "why is required");
    } else if (q.type === "match") {
      if (!isArr(q.pairs) || q.pairs.length < 3 || q.pairs.some(p => !isArr(p) || p.length !== 2 || !nonEmpty(p[0]) || !nonEmpty(p[1]))) err(w, "pairs must have at least 3 [left, right] entries");
    } else if (q.type === "order") {
      if (!isArr(q.items) || q.items.length < 3 || q.items.some(x => !nonEmpty(x))) err(w, "items must list at least 3 steps in the correct order");
    } else {
      if (!nonEmpty(q.modelAnswer)) err(w, "modelAnswer is required");
      if (!isArr(q.points) || !q.points.length) err(w, "points (marking checklist) must be a non-empty array");
      else q.points.forEach((p, k) => {
        const text = typeof p === "string" ? p : p && p.text;
        if (!nonEmpty(text)) err(w, `point ${k} has no text`);
        if (p && typeof p === "object" && p.concept && !(q.concepts || []).includes(p.concept)) err(w, `point ${k} concept "${p.concept}" isn't one of the question's concepts`);
      });
    }
  });

  const cardsPerConcept = {};
  (pack.flashcards || []).forEach((f, i) => {
    const w = `flashcard ${f.id || "[" + i + "]"}`;
    claim(f.id, w);
    if (!nonEmpty(f.front) || !nonEmpty(f.back)) err(w, "front and back are required");
    if (!isArr(f.concepts) || !f.concepts.length) err(w, "concepts must be a non-empty array");
    else f.concepts.forEach(cid => { if (!concepts[cid]) err(w, `concept "${cid}" doesn't exist`); else cardsPerConcept[cid] = (cardsPerConcept[cid] || 0) + 1; });
  });
  (pack.guide || []).forEach((g, i) => { if (!topics[g.topic]) err(`guide[${i}]`, `topic "${g.topic}" doesn't exist`); });
  (pack.issues || []).forEach((x, i) => {
    if (!ISSUE_KINDS.includes(x.kind)) err(`issues[${i}]`, `kind must be one of ${ISSUE_KINDS.join(", ")}`);
    if (!nonEmpty(x.detail)) err(`issues[${i}]`, "detail is required");
    checkSrc(x.src, `issues[${i}]`);
  });

  // Coverage
  pack.concepts.forEach(c => {
    const n = quizPerConcept[c.id] || 0;
    if (n < 2) err(`concept ${c.id}`, `has ${n} quiz question(s); needs at least 2 so retries show something new`);
    if (!cardsPerConcept[c.id]) warn(`concept ${c.id}`, "has no flashcard");
  });

  // Answer-length bias
  const biasShare = mcUnflagged ? mcBiased / mcUnflagged : 0;
  if (mcUnflagged >= 10 && biasShare > MAX_LENGTH_BIAS)
    err("pack", `correct option is the longest in ${mcBiased}/${mcUnflagged} unflagged MC questions (${Math.round(biasShare * 100)}%, limit ${MAX_LENGTH_BIAS * 100}%). Rebalance option lengths.`);
  if (flagged) warn("pack", `${flagged} MC questions are flagged length-bias and still need their options rebalanced`);

  // ID stability against the previous version
  if (prev) {
    const now = new Set(allIds);
    const prevIds = [].concat(prev.topics || [], prev.concepts || [], prev.questions || [], prev.flashcards || []).map(x => x.id);
    prevIds.forEach(id => { if (!now.has(id)) err("ids", `"${id}" existed in the previous version and was removed or renamed (progress would be lost)`); });
    const prevQ = {}; (prev.questions || []).forEach(q => { prevQ[q.id] = q; });
    pack.questions.forEach(q => { if (prevQ[q.id] && prevQ[q.id].type !== q.type) err(`question ${q.id}`, `type changed from ${prevQ[q.id].type} to ${q.type}; use a new id instead`); });
  }

  const byType = {}; pack.questions.forEach(q => { byType[q.type] = (byType[q.type] || 0) + 1; });
  const stats = { topics: pack.topics.length, concepts: pack.concepts.length, questions: pack.questions.length, byType,
    flashcards: (pack.flashcards || []).length, mcLengthBias: `${mcBiased}/${mcUnflagged}`, flagged };
  return { errors, warnings, stats };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const file = args.find(a => !a.startsWith("--"));
  const pi = args.indexOf("--prev");
  if (!file) { console.error("Usage: node tools/check-pack.js <pack.js> [--prev <old-pack.js>]"); process.exit(2); }
  let pack, prev = null;
  try { pack = loadPackFile(file); if (pi >= 0) prev = loadPackFile(args[pi + 1]); }
  catch (e) { console.error("Could not load pack: " + e.message); process.exit(1); }
  const { errors, warnings, stats } = checkPack(pack, prev);
  console.log(`Pack "${pack.id}" (${path.basename(file)})`);
  console.log("  " + Object.entries(stats).map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`).join(" · "));
  const show = (label, list) => {
    if (!list.length) return;
    console.log(`\n${label} (${list.length}):`);
    list.slice(0, 50).forEach(m => console.log("  - " + m));
    if (list.length > 50) console.log(`  … and ${list.length - 50} more`);
  };
  const flagWarn = warnings.filter(w => !w.includes("has no flashcard"));
  const noCard = warnings.length - flagWarn.length;
  show("Errors", errors);
  show("Warnings", flagWarn.concat(noCard ? [`${noCard} concepts have no flashcard`] : []));
  console.log(errors.length ? `\nFAILED: ${errors.length} error(s).` : "\nPASSED.");
  process.exit(errors.length ? 1 : 0);
}
module.exports = { checkPack, loadPackFile };
