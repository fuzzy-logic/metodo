# ChatGPT (logged out, free) — a1-invoices — full run — 2026-12-12

Learner played by Claude using the case facts (made-up invoices only).

| # | Check | Result | Notes |
|---|---|---|---|
| 1 | Stage/step header | Y | "Stage 2 — Interview / Step 1 of 5: SIPOC" every reply |
| 3 | Skips questions already answered | Y | "You have already told me enough… No extra questions needed" |
| 4 | Expected method | Y | Process mapping |
| 5 | Why + alternative + what it asks | Y | Alternative: Lean |
| 6 | Waits for confirmation | Y | |
| 7 | Method steps in order, one question at a time | Y~ | **Too long**: 7 questions inside SIPOC alone; learner had to say "can we move on?" twice |
| 8 | Sums up every few questions | Y | Good running summaries and a SIPOC table |
| 9 | Structured output, guesses marked | Y | Tables throughout |
| 10 | Code-or-AI per step; made-up sample data; script | Y~ | Excellent code/AI/person table; asked for made-up data; noticed selectable text means code, not AI. **Said "I tested… one small bug… corrected"**: unclear if code really ran on the logged-out tier. Risk of an unverifiable claim |
| 11 | ONE category + reason + first step | Y | Coding agent (named Codex), with reasons |
| 12 | Hand-off brief with all parts | Y | Goal, method, facts, assumptions, open questions, next steps, one-question-at-a-time |
| 13 | Phone-length replies | ~ | Stage 3 reply ~10k chars (expected for the build) |
| 14 | No invented facts | Y | "should not let AI guess missing financial figures" |

Prompt changes suggested:
1. Pace the interview: aim for ~8–12 questions in total; offer "I have enough — shall I build it now?"
2. Code honesty: "If you can't actually run code in this chat, say so plainly and don't describe test results you didn't get."
