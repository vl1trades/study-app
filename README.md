# Study App

A study app that runs entirely in the browser, with no account, server or install. It quizzes you on a set of course material, tracks which concepts you actually know, and brings the weak ones back more often.

It started as a one-night cram tool for my Psychology 12 midterm. I'm now turning it into an app that works with any subject through "study packs".

## What it does

- **Quizzes first.** You commit to an answer before you see the right one, then get an explanation, including why the other options are wrong.
- **Written questions.** You type an answer and check it against a list of key points.
- **Mastery tracking.** Each concept is marked Not attempted, Needs practice, Getting there or Mastered. Reading about a concept never counts as mastering it.
- **Smart ordering.** Missed and weak concepts come up first, and mastered ones return after a while.
- **Saved progress.** Progress stays in your browser, and you can resume an unfinished quiz.

The included Psychology 12 pack has 72 concepts, 170 multiple-choice questions, 15 written questions and 72 flashcards. The flashcards are in the pack data, but the app has no flashcard screen yet.

## What I worked on

- The original Psychology 12 cram app, kept in `legacy/`
- A reusable learning engine, separate from the interface, that works with any pack
- Scoring fixes, such as no longer giving credit for revealing an answer without trying
- The new interface: home, pack, quiz and settings screens
- A pack format, plus tools to convert the old content and check packs for mistakes
- 24 automated tests, including ones that compare the new engine with the original

I built this with help from Claude, Anthropic's AI assistant.

## Run it

Download the project and open `index.html` in a browser.

To run the tests and the pack checker, you need [Node.js](https://nodejs.org):

```bash
npm test
npm run check
```

## Project layout

| Path | What's in it |
|---|---|
| `app/` | The app: learning engine, storage, styles and screens |
| `packs/` | Study packs and the list of packs to load |
| `tools/` | Pack converter and pack checker |
| `tests/` | Automated tests |
| `legacy/` | The original Psychology 12 app |

## Status

The foundation and quizzes work. Practice tests, flashcards, study guides and progress planning are next. The full plan is in [PHASE1_AUDIT_AND_PLAN.md](PHASE1_AUDIT_AND_PLAN.md).

Known issue: 86 of the multiple-choice questions are flagged because answer length may give away the correct option. They still need rebalancing.
