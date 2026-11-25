# PROJECT_HANDOFF.md

**Project:** AI-powered study platform, evolved from the "Psychology 12 — MIDTERM CRAM" app
**Owner:** Vince (Grade 12 student and product builder)
**Handoff written:** November 24, 2026
**Source conversation:** one Claude session, November 15 to 24, 2026

---

## How to read this document

Every requirement here carries a source label. Respect the labels.

| Label | Meaning |
|---|---|
| **[BUILT]** | Exists in the original Psychology 12 app. Verified in code and in a headless browser test. |
| **[STATED]** | Vince stated it as a requirement. These come from two places: the original Psychology 12 spec (Nov 15) and his handoff request (Nov 24), which set the new platform direction. |
| **[PROPOSED]** | A suggestion from the previous Claude session. Not approved. Treat as a starting idea only. |
| **[UNKNOWN]** | Never discussed or never decided. Needs an audit or a question to Vince. |

Important context on scope: almost all of the conversation was spent designing and building the Psychology 12 app. The shift to a general AI study platform was set out in Vince's handoff request, not worked through in an earlier back-and-forth. So the new platform's direction and feature list are **[STATED]**, but most of the detailed design (stack, data model, AI provider, visual design) is **[UNKNOWN]**.

---

## 1. Project Overview

### What the project is
A study platform for students. Students upload their own learning materials (notes, slides, textbooks, handouts). AI turns those materials into quizzes, practice tests, flashcards, study guides, and tutoring, then tracks what each student has and has not mastered. **[STATED]**

It began as a single-subject app: an active-recall cram tool for one Grade 12 Psychology midterm. **[BUILT]**

### The problem it solves
Students study by rereading. Rereading feels productive but builds weak recall. They also have no clear view of which concepts they actually know. And making good practice questions by hand from your own notes takes too long, especially the night before an exam.

The original spec put it this way: the student "should never simply read through definitions and assume they understand them." The goal is "genuine understanding, not memorization through repeated reading." **[STATED]**

### Intended users
- **Confirmed:** high school students preparing for tests and exams. The first user was a BC Grade 12 Psychology student (Ms. Moxon's class) studying for a midterm with 65 multiple-choice questions and a 10-mark short-answer "assignment analysis" section. **[STATED]**
- **Implied by the new direction:** any student with their own course materials. **[STATED]**
- **[UNKNOWN]:** whether post-secondary students, teachers, or tutors are target users. Whether it is a consumer product, a school tool, or a personal project.

### Product vision
A student creates a study project, uploads their materials, and gets a complete, connected study system built from those materials. Quizzes, practice tests, and flashcards sit at the centre. Study guides, an AI tutor, and progress tracking support them. **[STATED]**

### What makes it different from a basic study app
These points come from the original spec and carry forward to the new platform. **[STATED]**

1. **Active recall first.** Questions appear before answers. The student commits to an answer before seeing the correct one.
2. **Immediate corrective feedback.** Every answer explains why the right answer is right and why each wrong option is wrong.
3. **Honest mastery.** A concept is never marked mastered because the student viewed it. Mastery requires repeated correct answers.
4. **Adaptive targeting.** Weak concepts come back more often. Mastered concepts appear only for occasional reinforcement.
5. **Realistic questions.** Distractors reflect real misconceptions, not obviously silly options.
6. **Prepares for the real exam format,** including both multiple choice and written or short-answer questions.
7. **New platform addition:** all content is grounded in the student's own uploaded materials, not generic content. **[STATED]**

---

## 2. Original Project and Existing Functionality

### 2.1 What it is
"Psychology 12 — MIDTERM CRAM", subtitle "Everything you need to know before tomorrow." A single-page web app built in one night for a midterm on Monday, November 16, 2026. **[BUILT]**

- **Live link (private to Vince's Claude account):** https://claude.ai/artifact/BFFZHrUHPV6Xq6T77nRNCA
- **Source code:** delivered alongside this handoff as `psych12-cram-source.zip`. It was built in a cloud workspace, not on Vince's computer, so **the new session will only see it if Vince adds it to the repo.**

### 2.2 Source files

| File | Lines | Purpose |
|---|---|---|
| `data.js` | ~800 | All content: chapters, 72 concepts, 170 MC questions, 15 written questions |
| `app.js` | ~380 | Engine and UI: state, session building, mastery logic, rendering, events |
| `shell.html` | ~180 | HTML shell and all CSS. Has `/*DATA*/` and `/*APP*/` placeholders |
| `build.py` | ~15 | Inlines `data.js` and `app.js` into `shell.html` to produce `index.html` |
| `index.html` | ~1,350 | The built single file, as published |

Stack: plain HTML, CSS, and vanilla JavaScript. No framework, no build tooling beyond `build.py`, no backend, no accounts, no AI calls. **[BUILT]**

### 2.3 Content
All content was written by the previous Claude session from the teacher's term list. **[BUILT]**

**Chapters and terms (72 total, all covered):**

| Chapter | Terms | MC questions |
|---|---|---|
| Ch 1: Methodology | 17 | 45 |
| Ch 2: The Biology of Mind and Consciousness | 19 | 45 |
| Ch 3: Developing Through the Life Span | 20 | 44 |
| Ch 12: Social Psychology | 16 | 36 |

Full term list (from the teacher's handout):
- **Ch 1:** Psychology, Biopsychosocial approach, Hindsight bias, Overconfidence, Case study, Naturalistic observation, Survey, Sampling, Positive and negative correlation, Experiment, Independent and dependent variables, Controls, Confounding variables, Placebo, Debriefing, Informed consent, Validity.
- **Ch 2:** Neurons, Threshold, Synapses, Sensory and motor neurons, Reticular formation, Cerebellum, Hippocampus, Parietal lobes, Occipital lobes, Frontal lobes, Corpus callosum, Split brain research (Gazzaniga), Consciousness, Selective attention, Circadian rhythm, REM sleep, Insomnia, Sleep deprivation, Neural activation.
- **Ch 3:** Developmental psychology, Teratogens, Embryo / zygote / fetus, Maturation, Assimilation, Accommodation, Object permanence, Egocentrism, Secure attachment, Harlow's monkey studies, Authoritative parenting, Authoritarian parenting, Permissive parenting, Puberty, Kohlberg's 3 stages of moral development, Role confusion, Erikson's adolescence stage, Physical changes in adulthood, Social clock, Erikson's integrity.
- **Ch 12:** Fundamental attribution error, Foot-in-the-door phenomenon, Roles, Zimbardo's experiment, Cognitive dissonance, Conformity, Norms, Social facilitation, Deindividuation, Social loafing, Prejudice, Just-world phenomenon, Modeling, Mere exposure effect, Attraction, Companionate and passionate love.

The spec said: "Every single term must be covered. Do not silently omit, rename, merge, or replace any of them." This was met. **[STATED] [BUILT]**

**Each concept record holds:** `id`, `t` (term), `d` (definition), `e` (example), `k` (memory trick).

**Multiple-choice questions (170):**
- At least 2 per concept, so a retry always shows a different question.
- Each has 4 options. The first option in the data is correct. Options are shuffled at display time.
- Each has a "why" explanation and a reason for each of the 3 wrong options.
- Question types, as the spec requested:

| Type code | Label | Count |
|---|---|---|
| `scn` | Scenario | 59 |
| `app` | Application | 48 |
| `term` | Term → Definition | 36 |
| `cmp` | Tell them apart (easily confused concepts) | 15 |
| `def` | Definition → Term | 12 |

The spec asked for extra depth on IV vs DV, experimental vs observational, positive vs negative correlation, correlation vs causation, controls and confounds, placebo, and research ethics in Ch 1, and on brain structures, the lobes, hippocampus vs cerebellum, the corpus callosum, and split-brain research in Ch 2. These areas got extra questions. **[BUILT]**

**Written questions (15):** modelled on the 10-mark assignment analysis section. Each has a prompt, a model answer, a checklist of key points, and links to several concepts. Topics include research design analysis (IV, DV, control group, confounds, fixes), correlation vs causation, placebo and double-blind design plus ethics, method identification, stroke and brain-area diagnosis, split-brain explanation, sleep and cramming, parenting styles, Piaget, Kohlberg, Erikson, Zimbardo, social loafing vs conformity, FAE vs just-world, and foot-in-the-door vs cognitive dissonance. **[BUILT]**

### 2.4 Features and learning system **[BUILT]**

**Home dashboard**
- Title, subtitle, and an exam info line.
- Completion ring showing the percent of the 72 concepts mastered.
- Stat tiles: Total concepts, Mastered, Needs practice, Not attempted, Getting there.
- One primary button: START STUDY SESSION. When a session is in progress, a RESUME SESSION button appears above it.
- Secondary buttons: "Continue missed questions (N)" and "Short-answer drill".
- Options: chapter filter (All, Ch 1, Ch 2, Ch 3, Ch 12) and session length (15, 25, 40, default 25).
- Progress by chapter: a stacked colour bar per chapter. Tap to expand and see every term as a chip coloured by status, plus a "Study Chapter N" button.
- "How this works" explainer and a sleep reminder.
- Reset progress with an inline confirmation (the sandboxed page blocks `confirm()`).

**Active recall quiz**
- One question at a time, with progress bar, chapter tag, question type tag, and a "Second chance" tag on retries.
- Select an option, then press CHECK ANSWER (two steps, to prevent misclicks).
- Feedback panel: verdict, "CORRECT ANSWER" label, the answer, why it's right, the concept's definition, an example, why each other option is wrong (marking the student's pick), and a memory trick.
- Two self-rating buttons: GOT IT and I NEED MORE PRACTICE. The recommended one is highlighted.
- Keyboard: 1 to 4 or A to D to select, Enter to check, G for got it, P for more practice.

**Written questions**
- Student types an answer. REVEAL ANSWER is blocked until the answer has at least 10 characters, to force a retrieval attempt. An "I'm stuck, show me the answer" link bypasses this.
- After reveal: model answer, a key-point checklist to tick, a score ("You hit 3 / 6 key points"), and the concepts tested.
- GOT IT is recommended when the student ticks at least 70% of points.

**Mastery states (four, per concept)**

| State | Rule |
|---|---|
| Not attempted | Never answered |
| Needs practice | Last answer wrong, or the student pressed I NEED MORE PRACTICE |
| Getting there | One correct answer with GOT IT |
| Mastered | Two correct answers in a row, each with GOT IT |

The spec named three states. "Getting there" was added so one correct answer neither counts as mastery nor floods the practice list. Vince never reviewed this change.

**Review priority (lower number is shown first)**
1. Last answer wrong
2. Marked needs practice
3. Not attempted
4. Getting there (3.5 in code)
5. Mastered, used for reinforcement

**Session building**
- Concepts are sorted by priority with random tie-breaking, filtered by chapter.
- About 10% of slots go to mastered concepts for reinforcement when weaker concepts exist.
- Sessions of 15 or more include one written question per 10 questions, spaced evenly.
- For each concept, the engine picks the least-seen question, avoiding the one just missed.

**In-session retry**
- When a concept is answered wrong or marked for practice, a different question on it is inserted 4 positions later. This happens once per concept per session.

**End-of-round summary**
- First-attempt score as a percent, plus "X of Y right on the first try."
- Chips listing the round's weakest concepts.
- RETRY WEAKEST N NOW starts a focused round with fresh questions on only those concepts.
- Scores from each round in the chain are shown side by side (Round 1: 64% → Round 2: 88%).
- A clean round shows a success message and a NEXT STUDY SESSION button.

**Persistence**
- Everything is saved to `localStorage` under key `psych12cram_v1`: concept stats, per-question stats, the in-progress session (including option order and typed answers), and preferences.
- Survives refresh and closing the tab. Does not sync across devices or browsers.

**Design** (chosen by the previous session, never formally reviewed by Vince)
- Dark "late-night study" theme. Highlighter-yellow accent (`#ffd84a`) used on the title mark and primary buttons.
- Status colours: mastered green, getting-there blue, needs-practice coral, not-attempted slate.
- Fonts: Bricolage Grotesque (headings), IBM Plex Sans (body), IBM Plex Mono (labels).
- Mobile-first, single column, max width 760px.

### 2.5 What to preserve, generalize, improve, or replace **[PROPOSED]**

| Area | Recommendation |
|---|---|
| Recall-first flow, explanations for every option, self-rating, mastery rules, priority queue, in-session retry, retry rounds | **Preserve and generalize.** This is the core learning engine. |
| Concept record (term, definition, example, memory trick) | **Generalize** into a "concept" or "learning objective" entity extracted from uploads. |
| Chapters | **Generalize** into topics or sections of a study project. |
| Hard-coded `data.js` | **Replace** with AI-generated, stored content tied to source material. |
| `localStorage` | **Replace** with a database tied to user accounts. Keep local caching for offline use if wanted. |
| Index-based question IDs (`q0` to `q169`) | **Replace** with stable IDs. |
| Written self-assessment | **Improve,** possibly with AI grading against the key points, with self-assessment kept as a fallback. |
| Single-file vanilla JS | **Replace** with a real app structure once the stack is chosen. |
| Visual design | **Open.** Vince plans to supply design reference images. |

### 2.6 Known limitations and incomplete content
- **No flashcards, no practice test mode, no timer, no question flagging.** These do not exist in the original app.
- **Answer-length giveaway:** in 86 of 170 MC questions (51%), the correct option is the longest one. By chance this would be about 25%. A test-wise student could exploit this. The new generator should balance option lengths.
- **Content was not checked against the student's textbook or teacher notes.** It was written from standard intro psychology knowledge. Only the term list came from the teacher.
- **The original spec file was cut off** at line 197, partway through the Ch 2 focus list ("Neurons, thresholds,"). The rest of that spec, including any Ch 3 and Ch 12 focus areas and any later requirements, never reached the previous session. The Ch 3 and Ch 12 terms came from the handout image.
- **Index-based question IDs:** adding or reordering questions in `data.js` would mismatch saved per-question stats.
- **One written answer updates every linked concept** (up to 5) as one correct answer. This could inflate mastery.
- **Retry insertion happens once per concept per session.**
- **The exam date (Nov 16) is hard-coded** in the header and is now past.
- **Fonts load from Google Fonts.** Offline, the app falls back to system fonts.
- **Testing done:** automated headless Chrome run at a 430px mobile viewport covering a full 25-question session, a written drill, the empty-answer block, a retry round, and reload-and-resume. No JavaScript errors besides blocked font requests in the offline test environment.
- **Not tested:** wide desktop layout, keyboard shortcuts, screen readers or accessibility, real phones, and whether Vince used it for the actual exam.

---

## 3. Updated Product Direction and Priorities

### 3.1 The shift **[STATED]**
The goal has evolved from a single-subject Psychology 12 cram app into a **general-purpose, AI-powered study platform** where students upload their own learning materials. The Psychology 12 app is the prototype and proof of the learning approach.

### 3.2 Product hierarchy **[STATED]**
In priority order:
1. **Quizzes**
2. **Practice Tests**
3. **Flashcards**
4. Study Guides
5. AI Tutor
6. Progress Tracking

### 3.3 The three primary pillars **[STATED]**
Quizzes, practice tests, and flashcards are the three primary pillars of the platform. They are not secondary tools or optional features. Study guides, the AI tutor, and progress tracking exist to support them.

### 3.4 Why these three are central
Vince set the priority. The reasoning below connects it to the learning approach from the original app. **[PROPOSED reasoning]**

- **All three are retrieval practice.** Each one makes the student pull information out of memory, which is the core idea of the original app. Study guides and tutoring are passive by comparison.
- **They cover different time scales.** Flashcards build fast recall of terms and facts every day. Quizzes check understanding of a topic and find weak spots. Practice tests simulate the real exam under real conditions.
- **They generate the data everything else uses.** Mastery, weak areas, and progress all come from answers in these three tools.
- **They match what students already need before a test:** know the terms, apply the ideas, and perform under time pressure.

---

## 4. Core Features and Functional Requirements

Unless marked otherwise, everything in this section is **[STATED]** in Vince's handoff request. Details marked **[PROPOSED]** are suggestions for filling gaps.

### 4.1 Quizzes (pillar 1)
- **[STATED]** Generate quizzes from uploaded learning materials.
- **[STATED]** Multiple question types.
- **[STATED]** Difficulty levels.
- **[STATED]** Customization.
- **[STATED]** Explanations for answers.
- **[STATED]** Scoring.
- **[STATED]** Weak-area detection.
- **[STATED]** Retry functionality.
- **[BUILT, carry forward]** From the original app: one question at a time, answer hidden until the student commits, explanations for the right answer and every wrong option, examples and memory tricks, GOT IT / I NEED MORE PRACTICE self-rating, in-session retry of missed concepts, a focused retry round of weak concepts at the end, and a first-attempt score with round-over-round comparison.
- **[STATED in original spec]** Question types should include definition-to-term, term-to-definition, real-world scenarios, application, and distinguishing similar or easily confused concepts. MC questions use four plausible options with distractors based on common misunderstandings.
- **[PROPOSED]** Additional types to consider: true/false, fill-in-the-blank, matching, ordering, short answer with AI grading. Customization by topic, number of questions, difficulty, and type.
- **[UNKNOWN]** Exact question types for launch, how difficulty is defined, and whether quizzes are timed.

### 4.2 Practice Tests (pillar 2)
- **[STATED]** Full exam simulations.
- **[STATED]** Customizable question count, topics, difficulty, question types, and time limit.
- **[STATED]** A dedicated exam interface with navigation between questions.
- **[STATED]** Question flagging.
- **[STATED]** Answer saving.
- **[STATED]** Submission.
- **[STATED]** Grading.
- **[STATED]** Detailed results.
- **[STATED]** Performance analysis.
- **[STATED]** Targeted follow-up tests built from weak areas.
- **[PROPOSED]** Key difference from quizzes: no feedback until submission, to mirror a real exam. Mixed MC and written sections, like the original midterm (65 MC + 10-mark short answer). Answers autosave so a refresh does not lose work. A review screen before submitting shows unanswered and flagged questions. Results break down by topic and question type and link each wrong answer to its explanation.
- **[UNKNOWN]** How written answers are graded (AI, self-assessment, or both). Whether students can pause a timed test.

### 4.3 Flashcards (pillar 3)
- **[STATED]** AI-generated flashcards from uploaded materials.
- **[STATED]** Different kinds of information can become cards.
- **[STATED]** Card interactions.
- **[STATED]** Shuffling.
- **[STATED]** Topic filtering.
- **[STATED]** Mastery tracking.
- **[STATED]** Spaced repetition.
- **[STATED]** Students can edit, create, and delete cards.
- **[STATED in original spec, carry forward]** The original spec said the product is "not supposed to be a generic flashcard application." Flashcards should keep the active recall principle: the student tries to recall before flipping, then rates themselves. A card should not count as mastered because it was viewed.
- **[PROPOSED]** Card types: term → definition, definition → term, concept → example, question → answer, cause → effect, person or study → finding (for example "Harlow" → "contact comfort"), date → event, formula → use, diagram label → part, and cloze (fill-in-the-blank). Interactions: flip, rate (again, hard, good, easy, or GOT IT / NEED PRACTICE), swipe on mobile, keyboard shortcuts. Spaced repetition algorithm: SM-2 or FSRS, to be decided.
- **[UNKNOWN]** Whether flashcard mastery and quiz mastery share one concept-level score.

### 4.4 Study Guides
- **[STATED]** AI-generated structured study outlines.
- **[STATED]** Cover important concepts, definitions, examples, relationships between concepts, and key information.
- **[PROPOSED]** Each guide section links to the matching flashcards and a quiz on that section. Each fact cites its source location in the uploads.

### 4.5 AI Tutor
- **[STATED]** Context-aware explanations.
- **[STATED]** Answers questions based on the uploaded materials.
- **[STATED]** Helps with difficult concepts.
- **[STATED]** Personalized learning.
- **[PROPOSED]** The tutor knows the student's weak concepts and recent mistakes. It is reachable from inside a quiz explanation ("I still don't get this"). It cites the source material. It says so when the uploads don't cover a question, instead of making up an answer.

### 4.6 Progress Tracking
- **[STATED]** Performance history.
- **[STATED]** Topic-level mastery.
- **[STATED]** Weak-area identification.
- **[STATED]** Progress across quizzes, tests, and flashcards in one place.
- **[BUILT, carry forward]** Dashboard with mastered / getting there / needs practice / not attempted counts, an overall completion ring, per-chapter stacked bars, and expandable term chips coloured by status.
- **[PROPOSED]** A readiness estimate for an upcoming exam date, and score trends across practice tests.

### 4.7 Document Upload and Processing
- **[STATED]** Supported inputs: PDFs, Word documents, PowerPoint files, text files, and images.
- **[STATED]** OCR for scanned and handwritten materials where feasible.
- **[STATED]** Uploaded materials become the source of truth for all generated study content.
- **[PROPOSED]** Pipeline: upload → extract text and structure → OCR images and scanned pages → split into sections → extract concepts, definitions, examples, and relationships → store with page or slide references → generate content from stored concepts. Let the student review and correct the extracted topic list before generation, since this list drives everything else. Handle multiple files per project and merge duplicate concepts.
- **[UNKNOWN]** File size limits, number of files per project, handwriting accuracy expectations, and which OCR and parsing tools to use.

---

## 5. Learning Experience and User Workflow

### 5.1 Intended student journey **[STATED, from the handoff request]**
1. Student creates a study project.
2. Uploads notes, slides, textbooks, or other learning materials.
3. AI analyzes and organizes the content.
4. Student receives a structured study guide.
5. Student studies with generated flashcards.
6. Student takes quizzes to test understanding.
7. AI identifies weak concepts.
8. Student practises those concepts.
9. Student takes a full practice test.
10. Student reviews results and repeats until ready.

### 5.2 How the features connect **[PROPOSED, based on the original app's design]**
The tools must share one model of what the student knows. They must not act as separate apps.

- **One shared concept list per project.** Extracted from uploads. Every flashcard, quiz question, test question, guide section, and tutor answer links to one or more concepts.
- **One mastery record per concept.** Updated by flashcard ratings, quiz answers, and practice test results. A concept missed on a practice test moves up in flashcard and quiz queues.
- **Weak areas flow forward.** Quiz results feed targeted follow-up quizzes. Practice test results feed targeted follow-up tests. Both feed flashcard scheduling.
- **Explanations link to sources.** A wrong answer links to the study guide section and the original page or slide.
- **The tutor is everywhere.** It can open from any question with the question and the student's answer already in context.
- **The dashboard tells the student what to do next,** the same way the original app's single START STUDY SESSION button did. The original spec said the student "should immediately understand what to do without navigating through complicated menus."

---

## 6. AI Behavior, Accuracy, and Content Generation

### 6.1 Grounding **[STATED]**
Uploaded materials are the source of truth. Generated study guides, quizzes, tests, flashcards, and tutor answers must come from them.

### 6.2 No fabrication **[STATED]**
Do not invent facts, definitions, or questions not supported by the uploads.

### 6.3 Incomplete or unclear material **[STATED as a requirement area, details PROPOSED]**
- Flag gaps to the student instead of filling them silently. Example: "Your notes list 'Validity' but never define it."
- If general knowledge is used to fill a gap, label it clearly as outside the uploaded material, and let the student turn this off.
- Ask the student to confirm unclear OCR text before it becomes a question.

### 6.4 Explanations **[STATED]**
Explain why correct answers are correct and why incorrect answers are wrong. The original app's format is the reference: why, definition, example, why each other option is wrong, memory trick.

### 6.5 Consistency **[STATED]**
Study guides, quizzes, tests, and flashcards must agree with each other. **[PROPOSED]** Generate them all from the same stored concept records, not from separate passes over the raw documents.

### 6.6 Large documents and multiple files **[STATED as a requirement area, details PROPOSED]**
Process in chunks. Store extracted concepts with source references. Deduplicate concepts across files. Generate in batches. Avoid sending whole textbooks to the model on every request.

### 6.7 Question quality **[PROPOSED, from lessons in the original build]**
- Distractors must be plausible and based on real misconceptions.
- Balance option lengths. The original hand-written set had the correct answer as the longest option 51% of the time.
- Generate at least 2 questions per concept so retries show something new.
- Run an automated check after generation: 4 unique options, correct answer present, explanation present, linked concept exists.

### 6.8 Model and backend **[UNKNOWN]**
No AI provider, model, or backend design was discussed. This needs a decision. Generation and tutoring calls must run server-side so API keys stay off the client.

---

## 7. UI/UX and Design Direction

### 7.1 Confirmed
- **[STATED]** Quizzes, practice tests, and flashcards must be the most visually prominent features.
- **[STATED]** Vince will provide design reference images. The new session must follow them.
- **[STATED, original spec]** Polished and responsive. The student should know what to do right away with no complicated menus. One clear primary action on the home screen.
- **[BUILT]** The original app was designed mobile-first and tested at phone width.

### 7.2 Visual references so far
- The only image in the conversation was the teacher's handout ("OPTIONAL Midterm Info", Ms. Moxon, Psychology 12): a black header bar, a white page, and a term checklist in two columns. It was a content source, not a design reference.
- **No design references for the new platform have been shared yet.**

### 7.3 Open ideas **[PROPOSED]**
- Keep or drop the original dark theme with highlighter-yellow accent. Decide after Vince shares references.
- Home dashboard: three large cards for Quizzes, Practice Tests, and Flashcards at the top. Study guide, tutor, and progress below them, smaller.
- Project-based navigation: project list → project home (the three pillars plus supporting tools) → each tool.
- A focused, distraction-free exam screen for practice tests, with a question navigator grid and flag markers.

---

## 8. Technical Requirements and Architecture

### 8.1 Existing stack
| Item | Status |
|---|---|
| Original app | **[BUILT]** Vanilla HTML, CSS, JavaScript. Single file. `localStorage` only. No backend. Hosted as a private Claude artifact. |
| New platform stack | **[UNKNOWN]** Not chosen. |
| Existing repository for the new platform | **[UNKNOWN]** Vince's handoff request mentions saving this document "in the project repository," but no repository was shown. Audit what exists. |
| Developer background | Vince has hands-on experience with Next.js, Supabase, Stripe, Node.js, and Roblox development. This is context, not a decision. |

### 8.2 Items needing decisions **[UNKNOWN]**
For each item below, nothing was decided. Proposals are starting points only.

- **Frontend and backend architecture.** *[PROPOSED]* Next.js app with server routes, given Vince's experience.
- **AI integration.** Provider, models, and prompt design. All calls server-side.
- **Database and accounts.** *[PROPOSED]* Supabase (Postgres + Auth + Storage) with row-level security, given Vince's experience.
- **Document processing.** Parsers for PDF, DOCX, PPTX, TXT. OCR for images and scans. Possibly background jobs for large uploads.
- **Persistent storage.** Uploaded files, extracted text, concepts, generated content, attempts, and review schedules.
- **API security and environment variables.** Keys in server environment variables only, never in client code or the repo.
- **Usage limits, caching, and AI cost control.** Rate limits per user. Cache generated content and reuse it. Generate from stored concept records instead of raw documents.
- **Data privacy and user separation.** Students' uploads and progress must be private to them. Enforce at the database level.
- **Payments.** Not discussed. The Claude project this conversation lived in has the instruction "Making money," but monetization of this platform was never discussed.

### 8.3 Proposed core data model **[PROPOSED]**
- `users`
- `projects` (a course or exam, with optional exam date)
- `documents` (uploaded files, status, extracted text)
- `chunks` (text sections with page or slide references)
- `topics` (generalizes "chapters")
- `concepts` (generalizes the original concept record: term, definition, example, memory tip, source refs)
- `questions` (type, difficulty, stem, options, correct answer, explanation, per-option reasons, concept links, source refs)
- `flashcards` (front, back, type, concept links, user-edited flag)
- `study_guides` and sections
- `quiz_attempts`, `test_attempts`, `answers` (with flags, time spent)
- `concept_mastery` (per user and concept: state, streak, last wrong, counts)
- `card_reviews` (spaced repetition schedule)
- `tutor_threads` and messages

### 8.4 Known technical limitations of the original
See section 2.6. Most relevant: no backend, local-only storage, index-based IDs, hard-coded content.

---

## 9. Existing Decisions, Constraints, and Non-Negotiables

### 9.1 Confirmed decisions
1. The product is now a general-purpose AI study platform built on students' own uploaded materials. **[STATED]**
2. Feature priority: Quizzes, Practice Tests, Flashcards, Study Guides, AI Tutor, Progress Tracking. **[STATED]**
3. **Quizzes, practice tests, and flashcards are the three primary pillars.** They are never secondary or optional. **[STATED]**
4. Uploaded materials are the source of truth. No fabricated facts, definitions, or questions. **[STATED]**
5. Supported uploads: PDF, Word, PowerPoint, text, images. OCR for scanned and handwritten material where feasible. **[STATED]**
6. Students can edit, create, and delete flashcards. **[STATED]**
7. Practice tests include time limits, navigation, flagging, answer saving, submission, grading, detailed results, analysis, and targeted follow-up tests. **[STATED]**
8. Follow Vince's design reference images when provided. **[STATED]**
9. Inspect the codebase first. Do not rebuild from scratch blindly. Work in testable phases. Never claim untested work is done. **[STATED]**

### 9.2 Strong product priorities (carried from the original spec)
1. Active recall: the answer stays hidden until the student commits. **[STATED]**
2. Immediate explanations for right and wrong answers. **[STATED]**
3. Mastery is earned through repeated correct answers, never by viewing content. **[STATED]**
4. Weak concepts get priority: wrong answers first, then needs practice, then not attempted, then mastered for occasional reinforcement. **[STATED]**
5. After a round, offer a focused retry of the weakest concepts, and repeat until performance improves. **[STATED]**
6. Realistic distractors, never obviously wrong options. **[STATED]**
7. Simple, obvious navigation with one clear next action. **[STATED]**
8. Progress persists between visits. **[STATED]**

### 9.3 Suggestions not yet approved
- Four mastery states including "Getting there" (built, but never reviewed by Vince).
- Next.js + Supabase stack.
- The data model in section 8.3.
- Spaced repetition algorithm (SM-2 or FSRS).
- AI grading of written answers.
- Student review of extracted topics before generation.
- Labelled general-knowledge gap filling.
- Dashboard layout with three large pillar cards.
- Keeping the dark, highlighter-yellow visual style.

### 9.4 Unknowns needing clarification
- Is there an existing repository or codebase for the new platform? What is in it?
- Target users: high school only, or broader? Personal tool or public product?
- Monetization: free, freemium, subscription? (Never discussed.)
- AI provider and model choice. Budget for AI costs.
- Tech stack.
- Launch scope: which features ship first?
- How written answers on practice tests get graded.
- Does the Psychology 12 content stay in the product as a demo or sample project?
- Offline support: needed or not?
- Accessibility requirements.
- Design references (Vince to supply).

---

## 10. Development Roadmap **[PROPOSED]**

Phases are ordered by dependency. Later phases depend on earlier ones. Do not build everything at once.

### Phase 0: Audit
- Inspect whatever repository exists. List the stack, structure, working features, and broken parts.
- Locate the original Psychology 12 source (`psych12-cram-source.zip`). Confirm whether it lives in the repo.
- Report findings to Vince before changing anything major.
- **Depends on:** nothing. **Blocks:** everything.

### Phase 1: Architecture and data model
- Confirm the stack with Vince if not already set.
- Design the data model around projects, topics, concepts, and sources (section 8.3).
- Set up accounts, database, file storage, and environment variables.
- **Depends on:** Phase 0.

### Phase 2: Generalize the Psychology 12 engine
- Port the learning engine (mastery states, priority queue, session building, in-session retry, retry rounds) into a reusable module driven by data from the database, not `data.js`.
- Import the 72 Psychology 12 concepts and 185 questions as the first seed project. This tests the engine before any AI generation exists.
- Use stable IDs.
- **Depends on:** Phase 1.

### Phase 3: The three pillars, on seed content
- **Quizzes:** the original flow, plus customization (topic, count, difficulty, type).
- **Practice tests:** exam interface, timer, navigator, flagging, autosave, review screen, submission, grading, results by topic, targeted follow-up test.
- **Flashcards:** flip and rate, shuffle, topic filter, spaced repetition, create, edit, delete.
- All three update the shared concept mastery.
- **Depends on:** Phase 2. Building on seed content first means the core experience works before the AI pipeline exists.

### Phase 4: Document upload and AI generation
- Upload and parse PDF, DOCX, PPTX, TXT, images. OCR.
- Chunking with source references. Concept extraction and deduplication.
- Student review of extracted topics.
- Generate questions and flashcards from stored concepts, with automated quality checks (section 6.7).
- Caching and rate limits.
- **Depends on:** Phases 1 and 3.

### Phase 5: Study guides and AI tutor
- Study guides from stored concepts, linked to cards and quizzes.
- Tutor grounded in the project's materials, aware of weak concepts, reachable from any question.
- **Depends on:** Phase 4.

### Phase 6: Progress tracking and adaptive learning
- Unified dashboard across all tools. Topic mastery, history, weak areas, practice test trends.
- "What to study next" recommendation.
- **Depends on:** Phases 3 to 5. Basic progress appears in Phase 3, and this phase deepens it.

### Phase 7: UI/UX refinement
- Apply Vince's design references. Make the three pillars visually dominant. Responsive and accessibility pass.
- **Note:** if Vince provides references early, apply them from Phase 3 onward instead of waiting.

### Phase 8: Testing, security, and deployment
- Automated tests for the learning engine and generation checks.
- Security review: user data separation, server-only keys, upload validation.
- Cost monitoring for AI usage. Deployment.
- **Note:** testing happens in every phase. This phase is the final hardening pass.

---

## 11. Current Project Status and Outstanding Questions

### 11.1 Built
- The Psychology 12 cram app, complete and published as a private Claude artifact (section 2).

### 11.2 Functional (verified by automated browser test)
- Dashboard, study sessions, chapter filter, length options, MC questions with full feedback, written questions with checklist, self-rating, mastery states, priority queue, in-session retry, end-of-round summary, retry rounds with round-to-round scores, missed-question review, short-answer drill, `localStorage` save and resume, reset.

### 11.3 Not built (for the new platform, nothing exists yet)
- Accounts, backend, database.
- Document upload, parsing, OCR.
- Any AI generation or AI tutor.
- Practice test mode (timer, navigator, flagging, submission).
- Flashcards.
- Study guides.
- Multi-project or multi-subject support.

### 11.4 Known bugs and limitations
- Answer-length bias in the MC bank (51% longest-is-correct).
- Index-based question IDs.
- Written answers update up to 5 concepts at once.
- Hard-coded, past exam date.
- Content not checked against the teacher's materials.
- Untested on desktop, with keyboard shortcuts, with assistive tech, and on real devices.

### 11.5 Still to research or decide
See section 9.4.

### 11.6 Never provided in this conversation
- The rest of the original spec past line 197.
- The student's textbook, notes, or slides.
- Any codebase or repository for the new platform.
- Design references for the new platform.
- Whether the original app was used for the real exam, and how it went.
- Any feedback from Vince on the original app's design or features.

---

## 12. Instructions for the New Claude Code Session

You are picking up a project with a working prototype and a new, much larger direction. Here is how to work:

1. **Read this whole document before changing anything.**
2. **Inspect the actual codebase first.** Do not assume how anything works. If the repo doesn't contain the Psychology 12 source, ask Vince for `psych12-cram-source.zip`.
3. **Preserve what works.** The original app's learning engine (recall-first flow, explanations, mastery rules, priority queue, retries) is the heart of the product. Generalize it. Do not throw it away.
4. **Do not rebuild from scratch blindly.** Propose changes based on what you find.
5. **Quizzes, practice tests, and flashcards come first.** In navigation, in visual weight, and in build order. Never treat them as secondary.
6. **Uploaded materials are the foundation** for every piece of generated content. No fabricated facts. Flag gaps instead of filling them silently.
7. **Follow Vince's design reference images** when he provides them.
8. **Find architectural problems before building big features.** Raise them early.
9. **Ask only when a decision truly blocks you.** For everything else, make a reasonable choice, label it, and keep going.
10. **Work in small, testable phases.** Verify each phase before moving on.
11. **Never claim something is implemented or tested unless it is.** Say exactly what you ran and what you saw.
12. **Respect the labels in this document.** [PROPOSED] items are not decisions. [UNKNOWN] items need an audit or a question.

---

## FIRST ACTION FOR CLAUDE CODE

1. Explore the repository: list its structure, read the package and config files, and identify the stack, routes, data layer, and any existing study features.
2. Check whether the Psychology 12 source (`data.js`, `app.js`, `shell.html`, `build.py`, `index.html`) is in the repo. If it isn't, ask Vince to add `psych12-cram-source.zip`.
3. Write a short audit report for Vince: what exists, what works, what's missing compared with this handoff, any architectural problems, and the open questions from section 9.4 that block Phase 1.
4. Make no code changes until Vince has seen the audit.
