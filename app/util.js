/* Shared helpers: escaping, icons, dates, labels. */
(function () {
  "use strict";
  const SA = (window.SA = window.SA || {});
  SA.views = SA.views || {};
  SA.actions = SA.actions || {};

  const esc = t => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const nl = t => esc(t).replace(/\n/g, "<br>");

  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    packs: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    settings: '<path d="M4 6h10M20 6h0M4 12h4M14 12h6M4 18h12"/><circle cx="17" cy="6" r="2"/><circle cx="11" cy="12" r="2"/><circle cx="19" cy="18" r="2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .9-1 1.6v.4"/><path d="M12 17.2h.01"/>',
    overview: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    quiz: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    test: '<path d="M9 3.5h6v3H9z"/><path d="M7.5 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1.5"/><path d="M8 12h8M8 16h5"/>',
    cards: '<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M7.5 7V5.5a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-3"/>',
    guide: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/><path d="M8.5 7.5h7"/>',
    progress: '<path d="M4 4v16h16"/><path d="m7.5 14.5 3.5-3.5 3 3 5-6"/>',
    materials: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    left: '<path d="m14.5 6-6 6 6 6"/>',
    right: '<path d="m9.5 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9m-5 5 5-5 5 5M5 4h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'
  };
  const icon = (name, cls) => `<svg class="i${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ""}</svg>`;
  const logo = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7.5"/></svg>';

  // ---------- Dates ----------
  const DAY = 864e5;
  function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parseDate(s) { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
  function daysUntil(s) { const d = parseDate(s); return d ? Math.round((d - today()) / DAY) : null; }
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // Accepts "YYYY-MM-DD" (read as a local date), an ISO timestamp, or epoch ms. Returns "" for anything unreadable.
  function fmtDate(s) {
    if (s == null || s === "") return "";
    const d = typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) ? parseDate(s) : new Date(s);
    return d && !isNaN(d) ? `${MONTHS[d.getMonth()]} ${d.getDate()}` : "";
  }
  function examLabel(s) {
    const n = daysUntil(s);
    if (n == null) return null;
    if (n < 0) return `Exam was ${fmtDate(s)}`;
    if (n === 0) return "Exam today";
    if (n === 1) return "Exam tomorrow";
    return `Exam in ${n} days`;
  }
  function dayGroup(t) {
    const d = new Date(t); d.setHours(0, 0, 0, 0);
    const n = Math.round((today() - d) / DAY);
    return n <= 0 ? "Today" : n === 1 ? "Yesterday" : n < 7 ? "Last 7 days" : "Earlier";
  }
  function greeting() { const h = new Date().getHours(); return h < 5 ? "Up late" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }

  // ---------- Labels ----------
  const STYLE = { def: "Definition → Term", term: "Term → Definition", scn: "Scenario", app: "Application", cmp: "Tell them apart", analysis: "Written analysis" };
  const TYPE = { mc: "Multiple choice", tf: "True or false", fill: "Fill in the blank", match: "Matching", order: "Ordering", short: "Short answer", long: "Long answer" };
  const qLabel = q => STYLE[q.style] || TYPE[q.type] || q.type;
  const DIFF = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const PROV = { "added-explanation": "Added explanation", inferred: "Inferred", material: "From your materials" };
  const MODE = { study: "Quiz", weak: "Weak areas", retry: "Retry round", written: "Written practice" };
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;

  SA.util = { esc, nl, icon, logo, today, parseDate, daysUntil, fmtDate, examLabel, dayGroup, greeting, qLabel, DIFF, PROV, MODE, plural, TYPE, STYLE };
})();
