# Decision log

This page lists every product decision for the course, newest last, with the reason and any trigger that would reopen it. Read it before changing the product's direction, and add a row whenever a decision is made or reversed, so the reasoning isn't lost. The full discovery write-up is in [discovery-and-plan.md](discovery-and-plan.md).

| ID | Date | Decision | Why | Reopen if |
|---|---|---|---|---|
| DEC-001 | 2026-12-12 | Public-good, personal project; no commercial goal | Gawain's intent (Q1) | A commercial use emerges |
| DEC-002 | 2026-12-12 | Learner: new to AI, with a goal to pursue | Bridges "never used AI" and "do sophisticated things" (Q2→Q4) | Tests show newcomers without a goal are the main users |
| DEC-003 | 2026-12-12 | Teach the expert method: AI interviews you using a method, structured output, hand-off prompts, code for repeatable work | Casual users get inconsistent results and stop trusting AI (Q3) | — |
| DEC-004 | 2026-12-12 | Product is a meta-prompt building wizard with explanations at each step | Learning and doing in one flow (Q5) | — |
| DEC-005 | 2026-12-12 | Repeatable work: AI writes and runs code in the chat, learner keeps the script | No install for newcomers (Q6); refined by DEC-016 | — |
| DEC-006 | 2026-12-12 | v1 hand-off is copy and paste to any chat tool; no AI backend, no sign-in | Third-party use of subscriptions is barred (Claude), partner-only (ChatGPT) or unavailable (Gemini) (Q7) | "Sign in with ChatGPT" (or an equivalent) opens to all apps |
| DEC-007 | 2026-12-12 | Three paths: business, automate, customers | Covers the high-value goals named in Q3 (Q8) | — |
| DEC-008 | 2026-12-12 | One measure: learners come back to reuse it | Behaviour change is the goal (Q9) | — |
| DEC-009 | 2026-12-12 | Spanish: neutral Latin American, AI draft plus native review | Widest reach (Q10) | — |
| DEC-010 | 2026-12-12 | Designed not to date: no screenshots or vendor menus | No business reason to fund upkeep (Q11) | — |
| DEC-011 | 2026-12-12 | Not in v1: accounts, tool tutorials, certificates, regulated advice | Scope and safety (Q12) | — |
| DEC-012 | 2026-12-12 | Trust: rules built into the prompt, plus a "before you paste" card | Q13 | — |
| DEC-013 | 2026-12-12 | Personal and warm, under Gawain's name | Q14 | — |
| DEC-014 | 2026-12-12 | Public repo on fuzzy-logic; folder ~/Agents/ai-course | Q15 | — |
| DEC-015 | 2026-12-12 | English ⇄ Spanish switch; mobile-first | Stated requirements | — |
| DEC-016 | 2026-12-12 | Lesson 8 "right tool for the job"; every prompt ends with the AI recommending where to build next | Chat is the first step; repeatable or live work moves to tools that build things (Q16) | — |
| DEC-017 | 2026-12-12 | Every prompt opens with method selection from a path shortlist, explained, and confirmed by the learner | A goal deserves a suitable method (e.g. a digital product → product operating model) (Q17) | — |
| DEC-018 | 2026-12-12 | Name: **Metodo** (same word in EN and ES); repo fuzzy-logic/metodo; site metodo-ai.netlify.app | Bilingual by nature, the method is the centre | — |
| DEC-019 | 2026-12-12 | Spanish published in the language toggle before native review | Gawain: low risk; a native review is still welcome and can be applied any time (docs/spanish-review.md). Replaces the 'review before launch' part of Q10 | — |
| DEC-020 | 2026-12-12 | Anonymous counts: one empty blob per event, private view via `npm run stats`; no public stats page | Q9 measure with no personal data and no new secret | — |
| DEC-021 | 2026-12-12 | "Report a broken step" opens a prefilled GitHub issue (step, language, path only) | Q11 review trigger. Known cost: needs a GitHub account | — |
| DEC-022 | 2026-12-12 | Launch: strict content-security policy, sharing tags, 404 page, README | Phase 6 | — |
| DEC-023 | 2026-12-12 | No sign-in with the learner's AI account and no app-side AI; make the conversation in their own AI deeper instead (follow-ups, "go deeper" / "that's enough", Stage 6 METODO block pasted back into Metodo) | Sign-in isn't available (Claude barred, ChatGPT partner preview, Gemini none); app-paid AI costs money and breaks "nothing leaves this device" | — |
| DEC-024 | 2026-12-12 | Decision tree: tap questions per path pick a suggested method (preselected with a badge, changeable); method step is a one-tap choice with "let the AI choose" and "another method" | Type of business and stage decide the method; Gawain: answers in the wizard should lead to a different prompt | — |
| DEC-025 | 2026-12-12 | Path 1 renamed "Build a product or business"; asks digital / physical / service / unsure and idea / ready / selling. Business Model Canvas added beside Lean Canvas | Product idea vs business are stages of one journey; BMC covers resources, partners and activities | — |
| DEC-026 | 2026-12-12 | Top rule in every prompt: one question per reply, lettered options, "choose one" or "choose any that apply", always "Something else" | ChatGPT sent all questions in one wall of text in Gawain's test | — |
| DEC-027 | 2026-12-12 | Question and answer first on every step; lessons folded below | Fields were falling below the fold on phones | — |
| DEC-028 | 2026-12-12 | Every prompt pushes testing with real people and customer segmentation, tuned to digital (UX/usability) vs physical (samples, pre-orders) vs service (pilot) | Gawain: testing and segmentation should run through all prompts | — |
| DEC-029 | 2026-12-12 | Own line-icon set, welcome "How it works" diagram, conversation map; no outside icon libraries | Less text, more visual; keeps the strict content policy | — |
| DEC-030 | 2026-12-12 | The wizard ends on the prompt screen (progress full). "Next" becomes "I'm done", which opens Your saved prompts: the home for coming back to paste the AI's update or build another. The separate "Saved on this device" screen is gone; its lessons move onto the prompt screen | Gawain: the extra screen after the prompt was confusing, and "Next" was the wrong word at the end | — |
| DEC-031 | 2026-12-15 | Fourth path "Solve a problem or improve how we work" (key `problem`): taps for who it affects, kind of problem and sensitive information; methods: information architecture review, process mapping, A3 with 5 Whys, stakeholder and change mapping, Double Diamond. Tapping "sensitive" adds strict rules: describe structure only, never paste real client data, made-up examples, check contracts and data-protection duties | Gawain: general problems (first case: a consulting team reorganising files and client data) had no home in the three paths | — |
| DEC-032 | 2026-12-15 | Question rule: use the AI app's own clickable choices whenever it has them; lettered text options only as a fallback. One question per reply and an own-answer option stay | Gawain: since DEC-026 Claude showed plain text instead of clickable choices, because the prompt spelled out a text layout | — |
