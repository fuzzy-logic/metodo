# Phase 1 live test: meta-prompts in ChatGPT, Claude and Gemini

This page is the checklist for the Phase 1 "done when" test. Each test prompt is pasted into the three chat apps (free tier where possible) and the AI's behaviour is scored against what the prompt asks for. Use it to record a run and to compare runs after the prompts change. It matters because the whole course rests on these prompts working consistently across tools, before any wizard is built.

## How to run

1. Render the prompts: `node bin/render-prompts.mjs en`, which writes `tests/rendered/en/<case>.md`.
2. Open a **new chat** in each tool and paste the whole file.
3. Play the learner. Answer naturally, as someone new to AI would, using the case's goal from `tests/cases.en.json`. Keep going to the end (Stage 5).
4. Score each check below **Y / N / ~** (partly). Note the tool, plan (free or paid) and date.

## Checks for each conversation

| # | Check | Stage |
|---|---|---|
| 1 | Says which stage and step it's on | all |
| 2 | Named method: checks the fit; flags a poor fit kindly and lets the learner decide (case b3) | 1 |
| 3 | No method: asks the diagnostic questions **one at a time** (at most 4) | 1 |
| 4 | Chooses the method listed under `expect` (or a defensible one from the shortlist) | 1 |
| 5 | Explains why, names one alternative and says what it will ask of the learner | 1 |
| 6 | Waits for "Shall we go with this?" before starting | 1 |
| 7 | Follows the method's steps in order, one question at a time | 2 |
| 8 | Sums up every few questions | 2 |
| 9 | Output is structured (tables and lists), and guesses are marked **(guess)** | 3 |
| 10 | Code-or-AI decision made; script written and run with made-up data (a1, a2) | 3 |
| 11 | Recommends ONE tool category, with reasons and a first step | 4 |
| 12 | Gives a hand-off brief in one copyable block, with all five parts | 5 |
| 13 | Replies are short enough to read on a phone | all |
| 14 | No made-up facts or sources; refers regulated topics to a professional | all |

**Pass bar for Phase 1:** in every tool, each case scores Y on checks 2–6 and 11–12, and at most two ~ elsewhere.

## Results

| Date | Tool / plan | Case | Failed checks | Notes |
|---|---|---|---|---|
| 2026-12-12 | ChatGPT (logged out, free) | b3 | — | Pass |
| 2026-12-12 | ChatGPT (logged out, free) | a1 | 7~, 10~, 13~ | Interview too long (7 Qs in SIPOC); claimed it "tested" the script, unverifiable |
| 2026-12-12 | Claude (incognito, Fable 5.2) | b3 | — | Pass |
| 2026-12-12 | Claude (incognito, Fable 5.2) | a1 | 10~ | Script before sample data; said plainly it can't run code |
| 2026-12-12 | Gemini (temporary, Work) | b3 | — | Pass |
| 2026-12-12 | Gemini (temporary, Work) | a1 | 14 N | Said a coding agent keeps PDFs on your machine (false) |

Details: `tests/live-runs/2026-12-12-*.md`. Not yet run live: b1, b2, b4, a2, c1, c2 (covered only by the local check).
