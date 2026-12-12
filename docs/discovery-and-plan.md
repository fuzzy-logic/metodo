# AI Course: Discovery Summary and Plan for Approval

This page records the product discovery we did for a free, bilingual (English and Spanish) course that teaches people who are new to AI how to use it the way experts do. It covers the problem we're solving, who it's for, the decisions made in the Q&A (Q1–Q15), the lessons the course teaches, how the product works, and the build plan. Please read it, mark up anything that's wrong, and approve it. Nothing gets built until you do. This matters because every later choice (screens, wording, translation, tests) follows from the decisions recorded here.

---

## 1. The problem

**What goes wrong.** People who are new to AI ask it to do something once, get a vague, inconsistent or made-up answer, and conclude it can't be trusted. That's especially true for high-value work like starting a business, automating a repeating task, or winning and supporting customers.

**Why it goes wrong.** They *tell* the AI what to build. Experts do the opposite:

1. They get the AI to **interview them** using a proven method suited to the job.
2. They capture the result as **structured output** and **hand-off prompts** they can reuse.
3. They turn anything that must run the same way every time into **code** (AI writes it, AI runs it), and keep AI for messy, unstructured judgement work.
4. They ask the AI to separate facts from guesses, so the output can be checked.

**What has to change.** The goal is a change in behaviour, not more knowledge: a learner who comes back and uses the method again on their next goal.

## 2. Who it's for

**Someone new to AI who already has a goal** (Q4). They haven't used an AI chatbot, or barely have, but there's something they want to do: a business idea, a side project, a process at work. The goal is what carries them through the basics. People who are merely curious are not the target audience.

They are often on a **phone** (requirement), speak **English or neutral Latin American Spanish** (Q10), and use whichever **free AI tool** they already have (Q7).

## 3. Decisions so far

| # | Decision |
|---|---|
| Q1 | A public-good, personal project with no commercial goal |
| Q2→Q4 | Learner: new to AI, with a goal to pursue |
| Q3 | The outcome is high-value, repeatable work, taught through the expert method (interview, structure, hand-off, code vs AI) |
| Q5 | The product is a **meta-prompt building wizard**: each step explains why, shows an example and asks for one input; the prompt builds up live on screen |
| Q6 | Repeatable work is done by "AI writes, AI runs" (in-chat code the learner saves and reuses) |
| Q7 | v1 hand-off is **copy and paste into any tool** (Claude, ChatGPT, Gemini). No AI backend and no sign-in. Using the learner's subscription inside the app isn't possible today (see §8) |
| Q8 | Three paths: **Start a business**, **Automate a task**, **Win and support customers** |
| Q9 | The one measure: **learners come back to reuse it** |
| Q10 | Neutral Latin American Spanish; AI drafts the translation, a native speaker reviews it before launch; the meta-prompt is produced in the learner's language |
| Q11 | Designed not to date: no screenshots or vendor menus; review whenever a learner reports a broken step |
| Q12 | Not in v1: accounts, AI tool tutorials, certificates or quizzes, regulated advice |
| Q13 | Trust: the prompt itself enforces honesty, plus a 3-point "before you paste" card |
| Q14 | Personal and warm, under your name |
| Q15 | Public repo on **fuzzy-logic**; local folder `~/Agents/ai-course` |
| Q16 | **The right tool for the job**: lesson 9 teaches tool *categories* and the signs that it's time to move; every meta-prompt ends with the AI recommending where to build next and writing that tool's hand-off brief. This changes Q6 (chat is the first step, not the end point) and makes a small exception to Q12 (we point to categories with example links; still no tutorials) |
| Q17 | **Method selection in every meta-prompt**: the AI asks whether the learner has a method; if not, it asks 2–4 diagnostic questions, chooses from the path's shortlist, explains why (and the alternative it didn't pick), and the learner confirms before the interview starts |
| Req. | English ⇄ Spanish switch; **mobile-first** |

## 4. What the course teaches

Nine ideas, each taught **inside the wizard at the moment it's used**, not as a separate lecture. Each one gets a short "why experts do this" panel (two or three sentences plus one example), and a skippable deeper slide for anyone who wants more.

1. **AI is a brilliant new colleague who knows nothing about you.** Results depend on context: who you are, what you have, what "good" looks like.
2. **Don't tell it what to build; get it to interview you.** Turn the conversation around: "Ask me one question at a time until you understand…" This is the biggest single upgrade.
3. **Pick a method that suits the job.** Experts don't make up questions as they go; they use a proven method that fits the goal. A digital product suits the product operating model, a local service suits a lean canvas, a repeating chore suits process mapping. If you have a method you trust, use it. If not, the AI asks a few questions, picks one, and **explains why** in plain words, so next time you can choose for yourself.
4. **Ask for structure, not essays.** Tables, checklists and numbered decisions can be checked, compared and reused. Prose can't.
5. **Save hand-offs.** End each session by asking for a brief you can paste into a fresh chat. That's your memory, your continuity, and how you get consistent results.
6. **Code or AI?** If it runs many times on tidy data (lists, spreadsheets, numbers), have the AI *write and run code* and keep the code. If it needs judgement on messy material (emails, ideas, conversations), use the AI directly.
7. **Trust, but check.** Ask it to mark facts and guesses separately, to say when it's unsure, and to ask before assuming. Never paste passwords, ID numbers or other people's private data.
8. **The right tool for the job.** A chat app is the right place to think, plan and try things out. Once a project has to repeat, go live or run without you, move it to a tool that builds things, and take a hand-off brief with you. *(See "Where to build" below.)*
9. **Come back and reuse it.** Your saved prompt is a tool. Adjust it, use it again, and build the next one. *(This is the behaviour we measure.)*

### Where to build (lesson 8)

Taught as **categories**, so the lesson doesn't go out of date. Vendor names appear only as "for example" entries in one data file (`tools.json`), dated, and checked whenever a learner reports a broken step.

| Category | Best for | For example (checked 2026-12) |
|---|---|---|
| **Chat apps** | Thinking, the interview, drafting, one-off analysis, small "AI writes, AI runs" jobs, quick prototypes | ChatGPT, Claude, Gemini (with Projects, Canvas, Artifacts) |
| **App and website builders** | A website, landing page or simple app that has to go live for other people | Lovable, Bolt, Replit, v0 |
| **Coding agents** | Repeatable automations, work on your own files and data, anything that must run the same way every time or keep a history | Claude Code, Codex, Google Antigravity |
| **Connectors and spreadsheets** | Connecting services you already use on a trigger ("when X arrives, do Y") | Zapier, Make, n8n, Google Sheets |

**Signs it's time to move out of chat:**
- It will run more than a few times.
- It has to come out the same way every time.
- It involves lots of files or real data.
- Other people need to use it.
- It has to run without you.
- The chat has grown so long that the AI forgets earlier parts.

**In the meta-prompt:** every path's prompt ends by having the AI check these signs against what it learned in the interview, recommend a category (and say why), and write the hand-off brief *for that tool*. For example, the Start a business path might end with "build your landing page in an app builder; here's the brief to paste in." The learner doesn't need to know the landscape, and the advice stays current because the AI judges it at the time it's used.

## 5. How it works

### The wizard (same steps for every path, with different content per path)

1. **Welcome**: language switch, one-line promise, "takes about 10 minutes"
2. **Choose your path**: Start a business · Automate a task · Win and support customers
3. **Your goal in one sentence** *(lesson 1)*
4. **What you already have**: skills, time, money, materials *(lesson 1)*
5. **How the AI should work with you**: the interview, plus **"Do you already have a method you'd like to use?"** The default answer is *No, let the AI choose and explain*. Anyone who says yes can type its name or pick from the path's shortlist *(lessons 2–3)*
6. **What you want at the end**: structured output and a hand-off brief *(lessons 4–5)*
7. **Repeatable parts**: shown only where it fits, mainly the Automate path; the code-or-AI decision *(lesson 6)*
8. **Your prompt**: full preview, **Copy** button, "before you paste" card *(lesson 7)*, and **Open ChatGPT / Claude / Gemini** buttons
9. **Saved**: stored on this device, with a "come back to adjust or start a new one" message. A short "where this goes next" panel explains that the AI will recommend a tool category at the end of its interview *(lessons 8–9)*

A **live prompt panel** shows the meta-prompt filling in as they answer (a bottom drawer on phones, a side panel on larger screens). Watching it build up is part of the lesson.

### Choosing the method (every path, every goal)

Every meta-prompt opens with a **method-selection stage** before the main interview starts:

1. **If the learner named a method:** the AI checks it suits the goal. If it does, the AI uses it. If it's a poor fit, the AI says so politely, suggests a better one and explains why, then **lets the learner decide**.
2. **If not:** the AI asks **2–4 short diagnostic questions** (for example: Is it digital or physical? Is it for you or for customers? One-off or repeating? Do you know who it's for yet?), chooses a method, and explains in plain words:
   - **why** it suits this goal
   - **one alternative it considered** and why that fits less well
   - **what the method will ask of the learner** (roughly how many questions, and what comes out at the end)
3. **The learner confirms** ("Shall we go with this?") before the interview begins.
4. The interview then **follows the chosen method's stages in order**, says which stage it's on, and ends with that method's structured output, the "where to build next" recommendation (lesson 8) and the hand-off brief.

**Guard-rail.** Letting the AI choose freely is exactly where newcomers get inconsistent results (the Q8 risk). So each path's prompt carries a **shortlist of suitable methods with "fits when" rules**. The AI chooses from the shortlist first and goes outside it only if none fits, saying so when it does. The shortlists live in a data file (`methods.json`) so they can be improved without changing code.

| Path | Shortlist (fits when…) | Structured output |
|---|---|---|
| **Start a business** | **Product operating model / product discovery**: a digital product, app or online service; works through the four risks (value, usability, feasibility, viability) · **Lean Canvas + Lean Startup**: a physical product, local service or small business; test the riskiest assumption cheaply · **Value Proposition Canvas**: a freelance or service offer where the problem is clear but the offer isn't · **Design Thinking**: an early idea where the customer and problem are still fuzzy | The chosen method's artefact (opportunity brief / lean canvas / value proposition / problem statement), a first-offer outline and a cheapest-first-test plan |
| **Automate a task** | **Process mapping (SIPOC, then as-is → to-be)**: a repeating task with clear steps · **Lean "eliminate before you automate"**: a messy process that should be simplified first · **Decision table**: a task driven by rules ("if X then Y") — every path then makes the code-or-AI decision for each step | Process map table, simplified to-be process, script written and run in the chat (structured steps), the saved script with how to rerun it |
| **Win and support customers** | **Jobs-to-be-Done**: you don't yet know why people would buy · **Customer journey mapping**: you know your customer and need to reach and keep them · **AARRR funnel**: you already have some customers and want to grow · **Service blueprint**: the goal is support and customer service | Customer profile, the chosen method's artefact, a message and channel plan, a starter FAQ for support |

The wizard's **Lesson 3 panel** shows the shortlist for the chosen path, so the learner sees the options and *why each fits* before the AI chooses. That's the judgement we want them to learn to make themselves.

Every meta-prompt ends with the **where to build next** step (lesson 8): the AI recommends a tool category and writes the hand-off brief for it. Every meta-prompt also includes the **trust rules**: ask one question at a time, say when it's unsure, label facts and guesses separately, ask before assuming, and finish with a hand-off brief. Topics needing regulated advice (legal, medical, tax, investment) get a "see a professional" note.

### Technical approach

- **Static site on Netlify**: plain HTML, CSS and JavaScript with no framework, phone-first and fast on weak connections.
- **Text lives in one file per language** (`en.json`, `es.json`) so the translator edits words, not code. The language choice is remembered.
- **Prompt templates are data, not code**: one per path per language, with the learner's answers slotted in, so the method can be improved without touching the app.
- **Saved prompts stay in the browser** (localStorage) with an **export/import** option (no accounts, Q12).
- **Measure (Q9)**: one Netlify Function plus Netlify Blobs counting anonymous events: *started, copied, returned, reused*. No cookies, no personal data and no third-party analytics. A browser flag tells a first visit from a return.
- **"Report a broken step"** link on every screen. It opens a prefilled GitHub issue on the public repo, which is the review trigger from Q11.
- **Hand-off to AI tools**: the prompt is **always copied to the clipboard first**, then the tool is opened. Links that prefill the prompt vary (reported to work for ChatGPT, disputed for Claude, unsupported for Gemini), so they're treated as a bonus and tested before release, never relied on.
- **Tests**: headless browser checks (playwright-core with the system Chromium) at phone and desktop sizes, in both languages, covering every path and the copy button.

## 6. Not doing (v1)

- No accounts or sign-in; saved prompts live on the device, with export/import
- No tutorials on how to sign up for or use ChatGPT, Claude or Gemini (we link to their help pages)
- No certificates, scores or quizzes
- No legal, medical, tax or investment advice
- No AI backend and no running AI cost; no using the learner's subscription inside the app
- No screenshots of vendor interfaces

## 7. Build phases

**Status, 2026-12-12:** all phases done and live. Still open: a native-speaker review of the Spanish (published early, DEC-019), the five-person test, and re-testing the latest prompt fixes in the three real AI tools.

| Phase | What | Done when |
|---|---|---|
| 0. Setup | `~/Agents/ai-course`, git, public repo `fuzzy-logic/<name>`, Netlify site | Empty page deployed |
| 1. **The meta-prompts (the core)** | Write the three path prompts in EN; test each by hand in Claude, ChatGPT and Gemini (free tiers) with a realistic newcomer goal | Method selection picks a fitting method and explains why, both when the learner names a method and when they don't (test at least two goals per path, e.g. an app vs a bakery). Each produces a sensible interview, structured output and a sensible "where to build next" recommendation with its hand-off brief, in all three tools |
| 2. Wizard | The 9 steps, live prompt panel, copy and open buttons, saved prompts, phone-first layout | Headless tests pass at 375px and desktop |
| 3. Lessons | The nine "why experts do this" panels (including "Where to build" and `tools.json`) plus deeper slides, in a personal, warm voice | You've read and approved the English text |
| 4. Spanish | AI draft of all text and the three prompts; Phase 1 tests repeated in Spanish; native-speaker review | Reviewer signs off |
| 5. Measure + feedback | Event counter function, "report a broken step" link | Events visible in a simple private view |
| 6. Launch | Production deploy, a short README, decision log | Live URL |

Phase 1 comes first on purpose. If the prompts don't reliably produce good interviews across all three tools, nothing else matters.

## 8. Research notes (checked 2026-12-12)

- **Using the learner's subscription inside the app:** Claude: third-party use of subscription sign-in is barred since early 2026. ChatGPT: "Sign in with ChatGPT" exists but as a limited partner preview (since 29 Sep 2026). Gemini: no approved route. → Copy and paste for v1.
- **Links that prefill a prompt:** not officially documented by any vendor; reports conflict. → Copy first, open second.
- **Chat apps vs tools that build things:** all three chat apps now run code, create files and build small apps on screen, often on free tiers. Coding agents (Claude Code, Codex, Google Antigravity) and app builders (Lovable, Bolt, Replit, v0) are where repeatable and live work goes. Sources are mostly comparison blogs, so vendor specifics are treated as examples, not facts the course relies on.

## 9. Open questions for you

1. **Name.** A working title is needed for the repo and the site address (e.g. "Ask Me First", "Pregúntame primero"). Do you have one in mind?
2. **Netlify team.** The CLI here is logged in to the RareTech team. Should a personal project go there, or on a personal Netlify account?
3. **Spanish reviewer.** Who will do the native-speaker review in Phase 4?
4. **Five-person test.** Would you watch three to five real newcomers use it (EN and ES) before launch? It's cheap and catches what analytics can't.

---

**To approve:** reply "approved", with any changes and your answers to §9.
