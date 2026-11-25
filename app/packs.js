/* Loads study packs listed in packs/manifest.js. Each pack file calls registerPack({...}).
 * Script tags (not fetch) so the app works when index.html is opened straight from disk. */
(function () {
  "use strict";
  const SA = (window.SA = window.SA || {});
  const E = SA.engine;

  const registry = { byId: {}, order: [], errors: [] };
  let loadingFile = null;

  function basicCheck(p) {
    const probs = [];
    if (!p || typeof p !== "object") return ["not an object"];
    if (p.schema !== 1) probs.push("unsupported schema " + p.schema);
    if (!p.id) probs.push("missing id");
    if (!p.title) probs.push("missing title");
    ["topics", "concepts", "questions"].forEach(k => { if (!Array.isArray(p[k])) probs.push(`missing ${k}`); });
    return probs;
  }

  window.registerPack = function (pack) {
    const file = loadingFile || "?";
    const probs = basicCheck(pack);
    if (probs.length) { registry.errors.push(`${file}.js: ${probs.join(", ")}`); return; }
    if (registry.byId[pack.id]) { registry.errors.push(`${file}.js: a pack with id "${pack.id}" is already loaded`); return; }
    try {
      registry.byId[pack.id] = { pack, idx: E.indexPack(pack), file };
      registry.order.push(pack.id);
    } catch (e) { registry.errors.push(`${file}.js: ${e.message}`); }
  };

  // Load sequentially so each registerPack call knows which file it came from.
  function loadAll(list, done) {
    const queue = (list || []).slice();
    const next = () => {
      if (!queue.length) { loadingFile = null; done(registry); return; }
      const name = queue.shift();
      if (!/^[A-Za-z0-9_-]+$/.test(name)) { registry.errors.push(`manifest: invalid pack name "${name}"`); next(); return; }
      loadingFile = name;
      const before = registry.order.length + registry.errors.length;
      const s = document.createElement("script");
      s.src = `packs/${name}.js`;
      s.onload = () => {
        if (registry.order.length + registry.errors.length === before) registry.errors.push(`${name}.js loaded but didn't call registerPack(...)`);
        next();
      };
      s.onerror = () => { registry.errors.push(`Couldn't load packs/${name}.js (missing file or a syntax error)`); next(); };
      document.body.appendChild(s);
    };
    next();
  }

  SA.packs = { registry, loadAll, get: id => registry.byId[id] || null, list: () => registry.order.map(id => registry.byId[id]) };
})();
