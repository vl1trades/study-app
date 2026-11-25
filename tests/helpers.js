"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const E = require(path.join(ROOT, "app", "engine.js"));
const { loadPackFile } = require(path.join(ROOT, "tools", "check-pack.js"));

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

let _pack = null;
function psych12() { return _pack || (_pack = loadPackFile(path.join(ROOT, "packs", "psych12.js"))); }

/* Load the ORIGINAL engine (legacy app.js up to the render section) with the original data,
 * a fake localStorage, a seeded Math.random, and a no-op render(). */
function loadLegacy(seed) {
  const dir = path.join(ROOT, "legacy", "psych12-cram");
  const app = fs.readFileSync(path.join(dir, "app.js"), "utf8");
  const engineSrc = app.slice(0, app.indexOf("// ===== RENDER ====="));
  const store = {};
  const rng = mulberry32(seed || 1);
  const MathSeeded = Object.create(Math); MathSeeded.random = rng;
  const ctx = {
    Math: MathSeeded, Date, JSON, Object, Array, String, Number, Set,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    render: () => {}
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dir, "data.js"), "utf8"), ctx);
  vm.runInContext(engineSrc, ctx);
  const run = code => vm.runInContext(code, ctx);
  return { ctx, run, rng };
}

module.exports = { ROOT, E, psych12, loadLegacy, mulberry32 };
