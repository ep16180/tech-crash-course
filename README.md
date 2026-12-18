# Tech Crash Course — 14 Days from Zero

A self-contained, offline, single-file website that teaches complete beginners (adults new to
CS/tech) how computers work, how software and the web are built, how to talk to a computer
through a terminal, and how to think clearly about AI — with a real analogy for every complex
idea and progress tracking that survives you closing the tab for days.

**No build step to use it.** Double-click `index.html` (or open it from any static host —
GitHub Pages, a USB stick, an intranet share). One file, no network requests, no dependencies.

## What's inside

- **14 days, two weeks.** Week 1: what a computer is (restaurant analogy), binary and the
  operating system, files and "the cloud", what software is, how websites work, how software
  gets made, and a checkpoint on GUI vs terminal. Week 2: hands-on terminal (with a built-in
  practice terminal — 15 guided exercises including pipes and `grep`), the internet, AI without
  hype or fear (including how *local* AI works and why GPUs matter), the whole stack, and a
  final checkpoint with a graduation badge.
- **Per day:** a hook, lesson sections with analogy callouts, a zero-install "Try it" box,
  flashcards for the day's key terms, and a quiz with explanations, spaced re-queue of misses,
  and weak-spot drills.
- **Progress lives in your browser** (`localStorage`): completed days, best quiz scores,
  flashcard status, terminal exercises. Come back after a week and the site welcomes you back
  and resumes at your last day.

## Repo layout

```
index.html            the deliverable — generated, self-contained
build.py              assembles src/ into index.html (python3, stdlib only)
CONTRACT.md           the build contract (data schema, engine spec, terminal spec)
src/engine.html       shell + CSS template
src/engine.js         course engine (views, progress, quizzes, flashcards)
src/terminal.js       the in-page practice terminal
src/content-week1.js  days 1–7 content data
src/content-week2.js  days 8–14 content data
test/                 build-test.py + harness.js (click-through tests),
                      make-persist-tests.py (two-run persistence test)
shots/                layout screenshots
```

## Rebuild after editing content

```sh
python3 build.py                      # regenerate index.html from src/
bash ~/.config/opencode/skills/review-site/scripts/check-site.sh index.html shots
python3 test/build-test.py            # then run the headless-Chrome harness
```

## Notes

- The practice terminal is a sandbox in the page — nothing typed there can touch a real computer.
- Progress is per-browser, per-device. "Reset my progress" lives in the About modal.
- Content is authored for this project; engine pattern adapted from an open review-site reference.