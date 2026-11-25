"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { ROOT, psych12 } = require("./helpers");
const { checkPack } = require(path.join(ROOT, "tools", "check-pack.js"));

const clone = x => JSON.parse(JSON.stringify(x));
const has = (list, re) => list.some(m => re.test(m));

test("the converted Psychology 12 pack passes with only the known length-bias warning", () => {
  const { errors, warnings, stats } = checkPack(psych12());
  assert.deepEqual(errors, []);
  assert.equal(stats.flagged, 86);
  assert.equal(stats.concepts, 72);
  assert.equal(stats.byType.mc, 170);
  assert.equal(stats.byType.long, 15);
  assert.ok(has(warnings, /86 MC questions are flagged length-bias/));
});

test("catches broken references, bad answers, duplicates and missing explanations", () => {
  const p = clone(psych12());
  p.concepts[0].topic = "nope";
  p.questions[0].answer = 7;
  p.questions[1].why = "";
  p.questions[2].stem = p.questions[3].stem;
  p.questions[4].options[1] = p.questions[4].options[0];
  p.questions[5].concepts = ["ghost"];
  p.flashcards[0].concepts = ["ghost"];
  const { errors } = checkPack(p);
  assert.ok(has(errors, /concept m1: topic "nope" doesn't exist/));
  assert.ok(has(errors, /question q0: answer must be the index/));
  assert.ok(has(errors, /question q1: why/));
  assert.ok(has(errors, /same question text as/));
  assert.ok(has(errors, /question q4: options aren't unique/));
  assert.ok(has(errors, /question q5: concept "ghost" doesn't exist/));
  assert.ok(has(errors, /flashcard f-m1: concept "ghost"/));
});

test("flags answer-length bias when it isn't marked as a known issue", () => {
  const p = clone(psych12());
  p.questions.forEach(q => { delete q.flags; });
  const { errors } = checkPack(p);
  assert.ok(has(errors, /correct option is the longest in 86\/170/));
});

test("requires at least 2 quiz questions per concept", () => {
  const p = clone(psych12());
  p.questions = p.questions.filter(q => !(q.type === "mc" && q.concepts[0] === "m1"));
  const { errors } = checkPack(p);
  assert.ok(has(errors, /concept m1: has 0 quiz question/));
});

test("rejects removed or retyped ids compared with the previous version", () => {
  const prev = psych12(), p = clone(prev);
  p.questions = p.questions.filter(q => q.id !== "q10");
  p.questions.find(q => q.id === "q11").type = "tf";
  p.questions.find(q => q.id === "q11").answer = true;
  const { errors } = checkPack(p, prev);
  assert.ok(has(errors, /"q10" existed in the previous version/));
  assert.ok(has(errors, /question q11: type changed from mc to tf/));
});

test("written-answer checklist points must point to the question's own concepts", () => {
  const p = clone(psych12());
  p.questions.find(q => q.id === "w1").points[0].concept = "s1";
  const { errors } = checkPack(p);
  assert.ok(has(errors, /question w1: point 0 concept "s1" isn't one of the question's concepts/));
});
