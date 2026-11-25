/* Local storage: one key per pack plus app settings. Backup export/import. */
(function () {
  "use strict";
  const SA = (window.SA = window.SA || {});
  const E = SA.engine;
  const PREFIX = "studyapp:v1:";
  const SETTINGS = PREFIX + "settings";
  const PACK = id => PREFIX + "pack:" + id;

  let ok = true;
  try { const k = PREFIX + "probe"; localStorage.setItem(k, "1"); localStorage.removeItem(k); } catch (e) { ok = false; }

  function read(key) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function write(key, val) {
    if (!ok) return false;
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { console.error("Save failed", e); return false; }
  }
  function normalize(raw) {
    const st = E.blankState();
    if (!raw || typeof raw !== "object" || raw.v !== 1) return st;
    Object.assign(st, raw);
    st.prefs = Object.assign(E.blankState().prefs, raw.prefs || {});
    ["c", "q"].forEach(k => { if (!st[k] || typeof st[k] !== "object") st[k] = {}; });
    ["ev", "hist"].forEach(k => { if (!Array.isArray(st[k])) st[k] = []; });
    return st;
  }

  const store = {
    available: () => ok,
    load: id => normalize(read(PACK(id))),
    save: (id, st) => write(PACK(id), st),
    reset: id => { try { localStorage.removeItem(PACK(id)); } catch (e) {} },
    hasProgress: st => !!(st && (st.ev.length || st.sess)),
    settings: () => Object.assign({ sbCollapsed: false, lastExport: 0 }, read(SETTINGS) || {}),
    saveSettings: s => write(SETTINGS, s),

    exportAll(states) {
      return { app: "study-app", kind: "progress-backup", v: 1, exportedAt: new Date().toISOString(), packs: states };
    },
    parseBackup(text) {
      let data;
      try { data = JSON.parse(text); } catch (e) { throw new Error("That file isn't valid JSON."); }
      if (!data || data.app !== "study-app" || data.kind !== "progress-backup" || !data.packs || typeof data.packs !== "object")
        throw new Error("That file isn't a Study App progress backup.");
      return data;
    },
    importPack(id, raw) { const st = normalize(raw); write(PACK(id), st); return st; }
  };
  SA.store = store;
})();
