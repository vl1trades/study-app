# Phase 1: Audit, Design Analysis, and Plan for the Local Study App

**Written:** November 24, 2026 (rewritten the same day for the local, AI-free version)
**Status:** Proposal for review. No code has been changed.
**Reads with:** `PROJECT_HANDOFF.md`. That document describes a hosted AI platform (accounts, uploads, Claude API, AI tutor), and **it's out of date on those points.** This plan replaces them.

---

## 0. Summary

**The decision (Nov 24, 2026).** The app runs on your computer and contains **no AI**. When you have new material, you bring it into a Claude session. Claude reads it and writes a **study pack**: a single file with topics, concepts, questions, flashcards and a study guide. The app loads your packs, and everything else (quizzes, practice tests, flashcards, progress, study plan) works offline with no running cost.

**What exists today:** one working prototype, the Psychology 12 cram app. It's a single HTML file, vanilla JS, `localStorage`, no backend. Its learning engine is solid and worth keeping, and its content becomes the first study pack.

**What changes from the earlier draft:** no Next.js, no Supabase, no accounts, no server, no API keys, no AI cost. The build gets much smaller.

**What carries over:** the audit findings, the design analysis, the engine port and its bug fixes, the mastery rules, the quality checks (now run in the Claude session), and the priority order: quizzes, practice tests and flashcards first.

**Six small decisions** are in section 12, each with a default.

---

## 1. Audit of the existing app

### 1.1 What I checked and how
- Read `app.js` (377 lines), `shell.html`, `build.py`, and the structure of `data.js`.
- Loaded `data.js` in Node and counted everything programmatically.
- Rebuilt `index.html` from source and compared it byte for byte with the shipped file.

### 1.2 Verified facts

| Check | Result |
|---|---|
| `index.html` matches `build.py` output | **Yes, identical.** The source is the published version. |
| Zip vs. extracted folder | Same 5 files, same sizes. |
| Chapters / concepts / MC / written | 4 / 72 / 170 / 15. Matches the handoff. |
| MC question types | Scenario 59, Application 48, Term→Def 36, Compare 15, Def→Term 12. |
| MC per concept | Min 2, max 5. Every concept has ≥2, so retries always show a new question. |
| Structural integrity | All MC have 4 options, a "why", 3 wrong-option reasons. No duplicate options or stems. No broken concept references. |
| Answer-length bias | Correct option is **strictly the longest in 86/170 (51%)**; longest-or-tied in 97/170 (57%). Chance is ~25%. |
| Written coverage | 33 of 72 concepts are never tested by a written question. |
| Written → concepts | Each written answer updates 1–5 concepts at once (avg ~2.9). |

### 1.3 How the engine works (as built)

**Data shapes**
- Concept: `{id, t, d, e, k}` (term, definition, example, memory trick). The chapter is **encoded in the first letter of the ID** (`m`, `b`, `d`, `s`).
- MC question: `{c, ty, q, o[4], why, w[3]}`. `o[0]` is always correct and gets shuffled at display time. IDs (`q0`…`q169`) are **assigned from array position at runtime**.
- Written question: `{id, cs[], q, a, p[]}` (concepts, prompt, model answer, key-point checklist).

**Mastery (`applyResult`)**
- Wrong → `practice`, streak 0, `lw` (last wrong) = true.
- Right + GOT IT → streak+1; streak ≥2 → `mastered`, else `learning`.
- Right + NEED PRACTICE → `practice`, streak 0.

**Priority (`prio`)**: last wrong 1 → needs practice 2 → not attempted 3 → getting there 3.5 → mastered 5.

**Session building (`newSession`)**: sort concepts by priority (random tie-break), reserve ~10% of slots for mastered-concept reinforcement, add 1 written question per 10 MC (sessions ≥15), pick the least-seen question per concept.

**In-session retry (`rate`)**: a wrong answer or NEED PRACTICE inserts a different question on that concept 4 positions later, once per concept per session.

**Rounds (`finish` + `retry`)**: first-attempt score, list of missed concepts, focused retry round, round-over-round score chain.

**Persistence**: whole state object in `localStorage["psych12cram_v1"]`, saved after every interaction, including the in-progress session, option order, and typed answers.

**Written evaluation**: self-assessment only. Model answer + checklist; GOT IT is recommended at ≥70% of points ticked. Reveal is blocked under 10 typed characters.

### 1.4 Engine bugs and weaknesses found in the code
These go beyond what the handoff lists. Each gets fixed when the engine is ported.

| # | Issue | Where | Effect |
|---|---|---|---|
| 1 | Written answers always count as **correct**: `applyResult(cid, true, got)` | `app.js:100` | Pressing NEED PRACTICE on a written answer never sets "last wrong". Two GOT IT written answers can master up to 5 concepts with no MC evidence. |
| 2 | "I'm stuck, show me the answer" still allows GOT IT and full credit | `app.js:350` | A student can skip retrieval and still earn mastery. Breaks the "honest mastery" rule. |
| 3 | Chapter derived from `id[0]` | `app.js:53, 134, 205` | Hard-codes the 4-chapter Psych 12 layout into the engine. Must become a `topic` field. |
| 4 | Question IDs from array index | `app.js:2` | Editing `data.js` silently mismatches saved stats and breaks resume. |
| 5 | Retry inserted once per concept per session | `app.js:92` | A concept missed twice in one session doesn't come back a third time. Probably fine; make it configurable. |
| 6 | No time dimension | whole engine | "Mastered" never decays. Your spec asks for time-since-review to count. |
| 7 | Header, exam date, teacher name, chapter chips are literal strings | `app.js:150, 176` | Psych-12-specific UI. Becomes pack data. |
| 8 | Answer-length bias (51%) | `data.js` | Correct answers can be guessed. The pack validator catches this in new packs; the existing questions get flagged (decision 4). |

### 1.5 Reusable vs. Psychology-12-specific

| Keep and generalize | Replace | Psych-12-specific, becomes pack data |
|---|---|---|
| Recall-first two-step answer flow | Index-based IDs | Teacher, exam date, exam format line |
| Feedback layout: verdict, why, definition, example, why-others-wrong, memory trick | ID-prefix chapter logic | Chapter names and the `m/b/d/s` prefixes |
| GOT IT / NEED PRACTICE self-rating + keyboard shortcuts | One global state object for one subject | The 72 concepts and 185 questions |
| Mastery states + priority queue | Google Fonts (doesn't work offline) | "Stop by midnight" sleep note |
| Session builder (priority, reinforcement slots, written spacing) | | |
| In-session retry + retry rounds + score chain | | |
| Written checklist self-marking | | |
| `localStorage` persistence (kept, now per pack, with backup export) | | |
| Status colour system (mastered / getting there / practice / new) | | |
| No-build-tools approach (plain HTML/CSS/JS) | | |

**Conclusion:** the engine (lines 1–115 of `app.js`) ports almost line for line into a standalone module with tests. The rendering half gets rebuilt into views that follow the new design.

---

## 2. Design reference analysis

Source: the screenshot you sent (a tutor chat screen from an app branded "PocketTutor").

> **Note on the brand:** I'll take the *visual language* from this reference (layout, palette, type, components). I won't copy its name, logo, mascot, or avatar. The app needs its own name (decision 1).

### 2.1 Layout
- **Three columns** on desktop:
  1. **Global sidebar** (about 195px CSS): logo + collapse chevron at top, main nav, a thin divider, secondary nav, and utility nav pinned to the bottom (Progress, Settings, Profile ›, Help & Feedback).
  2. **Context panel** (about 225px CSS): a serif page title, a primary "+ New…" action, a search field, then a list grouped by recency (TODAY / YESTERDAY / LAST 7 DAYS) with an overflow "…" menu on hover.
  3. **Main canvas**: generous padding, reading width around 70ch.
- Columns are separated by 1px borders, not shadows. No cards inside cards.

### 2.2 Colour (sampled from the image)

| Role | Sampled | Token proposal |
|---|---|---|
| App background / sidebar | `#0F172B` | `--bg` |
| Context panel | `#151F32` | `--panel` |
| Raised surface | `#1E293C` | `--raised` |
| Input field | `#253244` | `--field` |
| Chip / secondary button | `#324155` | `--chip` |
| Borders / dividers | `#334050`–`#354053` | `--line` |
| Selected nav / selected list item | `#172452`–`#182A56` | `--selected` (deep navy-blue) |
| Hover list item | `#1C2639` | `--hover` |
| Accent (logo, links, primary buttons) | bright blue, ≈ `#3B6CF6` (estimated) | `--accent` |
| Primary text | ≈ `#E2E8F0` | `--text` |
| Secondary text | ≈ `#94A3B8` | `--muted` |
| De-emphasised nav | ≈ `#64748B` | `--dim` |

Plus the four status colours from the cram app (mastered green, getting-there blue, needs-practice coral, not-attempted slate), retuned to sit on this palette. Single accent hue, dark-navy surfaces, no gradients, no glass effects.

### 2.3 Typography
- **UI and body:** a clean grotesque, ~15–16px CSS body, medium weight for nav labels, bold for list selection. For offline use, the system font stack (Segoe UI on Windows, SF Pro on Mac) is used instead of downloaded fonts. It looks very close to the reference.
- **Page titles:** a **serif**, the reference's main personality cue. System serif stack (Charter / Georgia).
- **Section labels:** small caps, tracked (TODAY, YESTERDAY).
- **Headings in content:** bold sans with numbered steps.
- **Math:** properly typeset, centred display equations. That needs a math renderer (decision 5). Without one, maths, physics and chemistry packs are unusable.

### 2.4 Components that carry over
- Nav item: icon + label, 12px radius, filled `--selected` when active.
- List item: full-width row, `--selected` fill when active, `--hover` + "…" on hover. Used for packs, past sessions and flashcard decks.
- Search field: rounded, 1px border, icon left.
- Selector chips (the reference's "Auto" / "Any subject" chips). Used for quiz and test settings: topics, count, difficulty, type.
- Document-style formatting with no bubbles. Used for answer explanations and the study guide.
- Not used: chat bubbles, the message composer, voice, and the "AI can make mistakes" footer. Instead, each pack shows "Made with Claude from your materials on [date]" on its overview page.

### 2.5 Where the reference differs from your priorities
The reference is a tutor chat screen; the app has no tutor and no AI. **Keep the reference's shell and look, and change what fills it:** the context panel inside a pack leads with a **Practice** group (Quizzes, Practice Tests, Flashcards), then **Learn** (Study Guide), then Progress and Materials.

### 2.6 Responsive plan
- **≥1280px:** three columns.
- **768–1279px:** sidebar collapses to icons; context panel stays.
- **<768px:** bottom tab bar (Home, Practice, Study Guide, Progress). Quiz, flashcard and exam screens go full-bleed.
- Phone use needs a way to get the app onto the phone first (decision 6). The layout gets built responsive from the start either way.

---

## 3. How the local version works

```
 your materials                 a Claude session                   the app (your computer)
 ──────────────                 ────────────────                   ───────────────────────
 notes, slides, PDFs,   ──►   1. read every file             ──►   packs/bio12.js
 scans, photos of             2. draft outline → you review         │
 handwriting, study           3. write concepts, questions,         ├─ Quizzes
 guides, rubrics              flashcards, guide (with page refs)    ├─ Practice Tests
                              4. run the pack checker               ├─ Flashcards
                              5. re-check answer keys               ├─ Study Guide
                              6. save pack + register it            └─ Progress & study plan
```

- **Cost:** covered by your Claude plan's usage limits. No API, no bill. A big textbook may not fit one session's limits; we split it by chapter across sessions.
- **Your progress never leaves your computer.** The pack contains content only. Your answers, mastery and flashcard schedules live in the browser, with an export/import backup file.
- **Adding to a pack later** ("more questions on osmosis", "add Chapter 4") is another Claude session. New items get new IDs, so your progress on existing ones is kept.
- **Who can use it:** you, plus anyone you give the folder and packs to. Classmates can't generate their own packs inside the app. They'd need their own Claude session, using the same pack-building instructions (section 7.1).

---

## 4. Product structure

### 4.1 Navigation
```
Global sidebar                 Inside a pack (context panel)
──────────────                 ─────────────────────────────
Home                           [Pack name · exam in 5 days]
Packs                          PRACTICE
  + Add a pack (how-to)          Quizzes
──────────                       Practice Tests
Calendar (exams + plan)          Flashcards
                               LEARN
(bottom)                         Study Guide
Progress                       ──────────
Settings (backup, reset)         Progress
Help                             Materials (sources + issues)
```

### 4.2 Screens, in build order
1. **Home:** greeting ("Good evening. What are we studying today?"), **one recommended next action**, your packs with progress bars and exam countdowns. No stat walls.
2. **Pack overview:** the single "what to do next" button (the cram app's START STUDY SESSION, generalized), three large Practice entry points, the topic outline with mastery bars (the cram app's chapter bars, generalized), and the study plan when there's an exam date.
3. **Quiz:** the cram app's flow in the new look.
   - Settings: topics, count, difficulty, question types, include missed concepts, and focus (memorize / understand / apply).
   - Modes: Quick, Topic, Weak Areas, Mixed.
   - Then one question at a time, and a summary with retry rounds.
4. **Practice test:** a distraction-free exam screen.
   - Question navigator grid, flags, optional countdown timer, autosave, and answers kept while you move between questions.
   - Review screen before you submit, then a confirmation.
   - Feedback either after submission (exam mode) or immediately.
   - Results by topic and concept, strongest and weakest areas, and every wrong answer with its explanation.
   - "Build a follow-up test from my weak areas."
5. **Flashcards:**
   - Flip, then Know it / Need to review.
   - Previous/next, shuffle, by topic, difficult cards only, resume.
   - Spaced repetition.
   - Create, edit and delete cards. Your edits are stored separately from the pack, so updating the pack doesn't wipe them.
6. **Study guide:** per topic: explanation, definitions, key facts, examples, relationships, formulas/processes, common mistakes, things to remember. Each topic can be expanded, marked as reviewed, and links to its flashcards and a topic quiz.
7. **Progress:** mastered / getting there / needs practice / not attempted, progress by topic, recent scores, practice-test score trend, weak concepts.
8. **Materials:** the source files the pack was built from, with page links. Also issues Claude found while building it ("Your notes list 'Validity' but never define it", contradictions between files, unreadable handwriting).

---

## 5. App architecture

### 5.1 Principles
- **Open by double-clicking `index.html`.** No server, no install, no build step, no internet needed.
- **Plain HTML, CSS and JavaScript**, like the cram app. No frameworks and no npm dependencies in the app itself.
- **One standalone engine module** that's tested separately from the screens.
- **Packs are data, never code paths.** Nothing in the app is specific to one subject.

### 5.2 One technical constraint, and how it's handled
Browsers block a page opened from disk from reading other local files with `fetch` or ES modules. So:
- App code is loaded with classic `<script src>` tags, which do work from disk.
- Each pack is a `.js` file that calls `registerPack({...})`.
- `packs/manifest.js` lists the packs. The app adds a script tag for each one. When Claude builds a pack, it also updates the manifest.
- Backup: **Import pack file** and **Import/Export progress** buttons use the browser's file picker, which works from disk.

### 5.3 Folder layout
```
study app/
  index.html                 ← open this
  app/
    styles.css               ← design tokens + components
    engine.js                ← learning engine (pure functions, no DOM)
    scheduler.js             ← flashcard spaced repetition
    planner.js               ← exam study plan
    store.js                 ← localStorage per pack, backup export/import
    views/                   ← home, pack, quiz, test, cards, guide, progress, materials
    main.js                  ← routing (#/pack/bio12/quiz), pack loading
  vendor/katex/              ← math renderer (decision 5)
  packs/
    manifest.js
    psych12.js               ← converted from the cram app
  materials/
    psych12/                 ← original source files per pack (for page links)
  tools/
    check-pack.js            ← pack checker (Node, no dependencies)
    convert-psych12.js       ← one-time converter from data.js
  tests/                     ← engine + checker tests (node --test, built into Node 24)
  legacy/psych12-cram/       ← original app, untouched, still works
  .claude/skills/build-pack/ ← the pack-building instructions for Claude sessions
  PROJECT_HANDOFF.md, PHASE1_AUDIT_AND_PLAN.md
```
Initialise git at the start of Phase 2, so every step is a reviewable commit you can roll back.

### 5.4 Storage
- `localStorage`, one key per pack (`studyapp:v1:<packId>`) plus one for app settings. Progress for a pack is a few hundred KB at most.
- The engine stores **raw evidence events** and derives mastery from them, so the mastery rules can change later without losing history (section 8.1).
- **Backup:** Settings → Export progress saves a `.json` file; Import restores it. The app also reminds you if your last backup is more than 7 days old.
- Storage is per browser. Use the same browser each time, or move your progress with export/import.

### 5.5 Browser support
Chrome and Edge on Windows are the main target; that's your laptop. Firefox and Safari should work, but I won't test them unless you want that.

---

## 6. Study pack format (v1)

One file per pack. Every item has a **stable string ID** that never gets reused or renumbered. That fixes bug 4 and keeps progress safe when a pack is updated.

```js
registerPack({
  schema: 1,
  id: "bio12-cells",
  title: "Biology 12 — Cell Biology",
  course: "Biology 12",
  examDate: "2026-12-02",               // optional
  assessment: "Unit test: 40 MC + 2 written responses", // optional, from you or your teacher's guide
  builtAt: "2026-11-25", builtWith: "Claude session",
  sources: [ { id: "s1", file: "Unit 3 study guide.pdf", kind: "study-guide" }, … ],
  topics:  [ { id: "t-transport", title: "Cellular Transport", parent: "t-ch2" }, … ],
  concepts: [ {
    id: "c-osmosis", topic: "t-transport",
    term: "Osmosis", definition: "…", example: "…", tip: "…",
    kind: "term",                       // term | formula | process | person | date | comparison
    importance: "emphasised",           // emphasised (teacher's guide / repeated) | normal
    provenance: "material",             // material | added-explanation | inferred
    src: [ { s: "s1", page: 4, quote: "Osmosis is the movement of water…" } ]
  }, … ],
  questions: [ {
    id: "q-osmosis-03", type: "mc",     // mc | tf | fill | match | order | short | long
    concepts: ["c-osmosis"], difficulty: 2, level: "apply", // recall | understand | apply | analyze
    stem: "…", options: ["…","…","…","…"], answer: 2,
    why: "…", optionReasons: ["…", "…", null, "…"],
    src: [ { s: "s1", page: 4 } ]
    // fill: accept: ["…"]   match: pairs: [[a,b],…]   order: items: [...]
    // short/long: modelAnswer, points: [{text, concept}], marks
  }, … ],
  flashcards: [ { id: "f-osmosis-1", concepts: ["c-osmosis"], front: "…", back: "…", extra: "…" }, … ],
  guide: [ { topic: "t-transport", explanation: "…", keyFacts: [], examples: [],
             relationships: [], formulas: [], mistakes: [], remember: [] }, … ],
  issues: [ { kind: "gap", detail: "'Active transport' appears in the slides but isn't explained.", src: [{ s: "s2", page: 11 }] } ]
});
```

Design notes:
- **`answer` is an index, not always 0,** and options are still shuffled on screen.
- **Written questions tie each checklist point to a concept.** Self-marking then updates only the concepts whose points you hit. That fixes bug 1 and the "one answer masters 5 concepts" problem.
- **`provenance` makes "from your notes vs. added by Claude" visible on screen.** Anything not in your materials shows a small "Added explanation" label.
- **Math** is written as LaTeX between `$…$` / `$$…$$` and rendered by the math library.

---

## 7. Building packs in a Claude session

### 7.1 The workflow (saved as a project skill so every session does it the same way)
1. **Collect:** put files in `materials/<pack-id>/` (or attach them in chat). Tell Claude the course, exam date and assessment format if you know them.
2. **Read:**
   - PDFs page by page. Scanned pages and photos are read visually, so handwriting works, with unclear words flagged.
   - Word and PowerPoint files are unzipped and read as text, with Python's built-in tools and no extra installs.
   - Text and Markdown files are read directly.
3. **Outline first:** Claude proposes topics, concepts and the issues list, and **you approve or edit it in chat** before any questions are written. This step matters most; everything after depends on it.
4. **Write:**
   - Concepts with source quotes.
   - At least 2 MC per concept, written to test understanding at different levels, plus the other question types.
   - Flashcards for every concept.
   - Written questions modelled on your assessment, using your teacher's rubric if you upload one.
   - The study guide.
5. **Check (automatic, `tools/check-pack.js`):**
   - Format and IDs; every reference resolves.
   - MC: 4 unique options and a valid answer index.
   - **Length bias:** correct answer longest ≤30% of the time.
   - Duplicate stems.
   - Coverage: every concept has ≥2 questions and ≥1 flashcard.
   - Every `src` points to a real source.
   - When updating a pack, **no existing IDs removed or changed.**
6. **Re-check answer keys:** Claude answers every question again, looking only at the stem, the options and the source quote, not the answer key. Any disagreement or second defensible answer gets fixed or dropped.
7. **Register** the pack in the manifest, open the app, and run a quick smoke test.

### 7.2 Honest limits of in-session checking
- Step 6 is Claude checking Claude's own work. It catches many mistakes, but it's weaker than an independent check. That's why every question and card in the app gets a **"Report a problem" button**. A reported item leaves rotation, and the report is saved, so the next pack session can fix it.
- The checker script is deterministic and free. It runs on your computer and uses no Claude usage.
- Building a full pack (around 70 concepts, 150+ questions, a deck, a guide) uses a big chunk of a session. Large courses are built a few chapters at a time.

---

## 8. Learning system

### 8.1 Mastery [needs your OK]
Every answer is stored as an **evidence event**, and mastery is computed from those events with a versioned rule set (`rules v1`).

| Evidence | Counts as |
|---|---|
| Quiz answer (MC, T/F, fill, match, order) | Full evidence (correct or wrong) × your GOT IT / NEED PRACTICE rating |
| Practice test answer | Full evidence (graded, no self-rating) |
| Written answer, self-marked | Evidence **per concept**, based on which checklist points for that concept you ticked |
| Written answer, "show me the answer" (skipped) | **Counts as wrong** (no recall happened). Fixes bug 2. |
| Flashcard "Know it" | **Weak** evidence. It can move a concept to *Getting there*, never to *Mastered* alone. |
| Viewing the guide or flipping a card | **Nothing** |

States stay as built: Not attempted, Needs practice, Getting there, Mastered. "Getting there" was never reviewed by you, so please confirm it. `rules v1` = the original rules + the fixes + **time decay**: a mastered concept not seen in 7 days (sooner when an exam is close) becomes *due for reinforcement* and moves up the queue, without being demoted.

### 8.2 Flashcard scheduling
A simple, dependency-free scheduler in the SM-2 family, matched to the two buttons:
- **Need to review:** the card comes back later in the same session, and its interval resets.
- **Know it:** the interval grows (about 1 → 3 → 7 → 16 days), stretched less when cards are often missed.
- Before an exam, intervals are capped so everything gets seen at least once more before exam day.

### 8.3 Practice tests
Built from the pack's question bank: balanced across topics (weighted towards `emphasised` concepts and your teacher's guide when there is one), mixed MC and written sections, avoiding questions you've seen recently so repeat tests differ. **Variety is limited by the size of the bank.** When it runs low, the app tells you, and a pack session can add more.

### 8.4 Study plan
Computed in the app, not by AI.
- **Inputs:** exam date, topics, current mastery, and optional minutes per day.
- **Output:** a day-by-day list ("Day 2: Cellular transport · 20 questions · flashcard review"). The last day before the exam is a full practice test plus a final review.
- **It re-plans every day from what you actually did.** Falling behind just reshuffles the remaining days. The wording is never guilt-based ("Here's the updated plan" rather than "You missed yesterday").

### 8.5 What to do next
One recommendation on Home and on each pack's overview, chosen in this order: exam soon → follow the plan; weak concepts → Weak Areas quiz; flashcards due → review them; else → next unattempted topic.

---

## 9. Phased plan

### Phase 2: Foundation + Quizzes on Psychology 12
- `git init`. Copy the original app into `legacy/psych12-cram/` unchanged and confirm it still works.
- App shell in the new design: three columns, responsive, design tokens.
- Port the engine to `app/engine.js`:
  - First, **golden tests that pin the original behaviour** on the Psych 12 data.
  - Then the bug fixes and evidence-based mastery, each with its own tests.
- Pack format v1, `check-pack.js`, and `convert-psych12.js`, which creates `packs/psych12.js`.
- Home, Pack overview, and Quiz (MC + written, settings, modes, retry rounds, resume after refresh).
- Progress export/import.
- **Done when:**
  - The app opens by double-click.
  - Psych 12 shows all 72 concepts.
  - A 25-question quiz with a retry round works, and survives a refresh mid-session.
  - Mastery shows correctly on the overview.
  - Engine and checker tests pass.
  - The original app still works.

### Phase 3: Practice tests + flashcards + more question types
- True/false, fill-in-the-blank (auto-checked against accepted answers, lenient on case and spacing), matching, ordering.
- Practice test mode with everything in 4.2 (4).
- Flashcards with scheduling, filters, resume, and create/edit/delete.
- A small **maths fixture pack** I write to exercise formulas, KaTeX, matching and ordering, so nothing only works with Psych 12.
- **Done when:** each tool works on both Psych 12 and the maths fixture pack, on desktop and at phone width.

### Phase 4: Pack-building workflow with your real materials
- The `build-pack` project skill (section 7.1), the materials folder, the Materials screen with page links and issues, and the "Report a problem" loop.
- Build **your first real pack** from materials you provide. Ideally a different subject from Psych 12, and ideally including a scanned page or handwriting.
- **Done when:** the pack passes the checker, you've reviewed its outline, and you've studied with it in the app.

### Phase 5: Study guide, progress and planning
Study guide view, Progress screen, time decay, study plan, and "what to do next."

### Phase 6: Polish and QA
- Accessibility (keyboard, focus, screen-reader labels, reduced motion).
- Performance with a large pack (500+ questions).
- Corrupted-pack and corrupted-progress handling.
- Multiple packs.
- Mobile layout.
- The phone option you choose in decision 6.

---

## 10. Risks and limits
1. **Content accuracy depends on the pack session.** Mitigation: outline review, source quotes, the checker, the answer-key re-check, and the report button.
2. **Progress lives in one browser.** Clearing browser data erases it. Mitigation: export/import and the backup reminder.
3. **No new questions without a Claude session.** Mitigation: generous question banks per concept, and a warning when a test would mostly repeat questions.
4. **Usage limits.** Big courses take several sessions.
5. **Phone access needs an extra step** (decision 6).
6. **The pack format is a contract.** Changing it later means migrating packs. Mitigation: a `schema` version number and the converter pattern.

---

## 11. What's guaranteed to stay
- The original app keeps working, unchanged, in `legacy/`.
- All 72 concepts, 170 MC and 15 written questions carry over into the Psych 12 pack, with their explanations, examples and memory tricks.
- Recall-first flow, explanations for every option, self-rating, priority queue, in-session retry, retry rounds, score chain, and resume after refresh.

---

## 12. Decisions

| # | Decision | My default if you just approve |
|---|---|---|
| 1 | **App name** | Working name **"Study App"** until you choose one (not "PocketTutor", the reference's brand) |
| 2 | **Mastery rules** | Section 8.1 as written, including "Getting there" and weak flashcard evidence |
| 3 | **Question types** | All seven (MC, true/false, fill-in, matching, ordering, short and long written), with MC + written in Phase 2 and the rest in Phase 3 |
| 4 | **The 86 Psych 12 questions where the right answer is the longest** | Flag them now; rebalance the options in a later pack session (uses some of your Claude usage) |
| 5 | **Math rendering** | Include KaTeX in `vendor/` so it works offline. That's a one-time download of its files from npm, which I'll ask before doing. |
| 6 | **Phone access** | Laptop first. Later, either a single-file build you open as a private Claude artifact (how the original app was shared), or free static hosting. Progress doesn't sync between devices except through export/import. |

More reference images for the dashboard, quiz, flashcard and test screens would still help. Right now I'm extrapolating those from one chat screen.
