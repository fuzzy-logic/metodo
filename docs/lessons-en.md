# Método lessons (English): draft for approval

This page holds the exact English text of the nine lessons in the Método wizard, so you can read and approve them in one place before they go into the app. Each lesson has a **short panel** (the "Why experts do this" box on a wizard step, kept to 2–3 sentences for phones) and a **Learn more** page (opened from that box) with a few points and a weak-versus-strong example. Mark anything that sounds wrong, too long or not like you'd say it. Once approved, this text is copied into `content/en/ui.json` and becomes the source for the Spanish translation in Phase 4.

Voice: warm coach, talking about what "experts" do. Plain words, no jargon without a short explanation, UK spelling.

---

## Lesson 1: AI knows nothing about you
**Shown on:** "Your goal" and "What you already have"

**Short panel**
> Think of AI as a brilliant new colleague on their first day. They're quick and capable, but they know nothing about you, your situation or what "good" looks like. Experts start by giving that context.

**Learn more**
- The AI fills every gap in what you tell it with a guess. The fewer gaps, the fewer guesses.
- The most useful context is usually: your goal, what you already have (time, money, skills, tools), and who it's for.
- One clear sentence beats a vague paragraph. You can always add more later.

| Weak | Strong |
|---|---|
| "Help me sell bread." | "I bake sourdough at home and want to sell it to neighbours and at the Saturday market. I have about 200 to spend and two free mornings a week." |

---

## Lesson 2: Don't tell it what to build. Ask it to interview you
**Shown on:** "How should the AI work with you?"

**Short panel**
> This is the biggest upgrade. Instead of asking the AI to produce something straight away, ask it to **interview you first**, one question at a time. Its questions replace its guesses with your facts.

**Learn more**
- Ask for a finished thing ("write me a business plan") and you get something generic, built on guesses.
- Ask to be interviewed and the AI finds out what matters before it builds anything, so the result fits you.
- "One question at a time" matters. A list of ten questions at once is overwhelming, and people skip the hard ones.
- You stay in charge: you can say "I don't know, what would you suggest?" at any point.

| Weak | Strong |
|---|---|
| "Write me a business plan for a bakery." | "Before you write anything, ask me one question at a time until you understand my situation. Then write the plan." |

---

## Lesson 3: Use a method that suits the job
**Shown on:** "How should the AI work with you?" (with the list of methods for your path)

**Short panel**
> Experts don't make up questions as they go. They use a **proven method**: a set of the right questions in the right order. If you don't have one, the AI will pick one for your goal and explain why.

**Learn more**
- A method is like a recipe that thousands of people have already tested. It stops important questions being forgotten.
- Different goals need different methods. A phone app suits *product discovery*, a bakery suits a *lean canvas*, and a repetitive chore suits *process mapping*.
- Your prompt gives the AI a shortlist to choose from, so it doesn't pick something random.
- When the AI explains its choice, read the reason. Next time you'll be able to choose for yourself.

| Weak | Strong |
|---|---|
| "Ask me some questions about my idea." | "Choose a method that suits a small local food business, tell me why you chose it, then interview me using its steps." |

---

## Lesson 4: Ask for structure, not essays
**Shown on:** "What do you want at the end?"

**Short panel**
> Ask for **tables, checklists and numbered steps**, not long paragraphs. Structured answers are easy to check, compare and reuse, and much harder for mistakes to hide in.

**Learn more**
- Paragraphs read well but hide gaps. In a table, a missing number or an odd guess stands out.
- Structure can be reused: a table pastes straight into a spreadsheet, and a checklist becomes your to-do list.
- Ask for a column that says whether each item is known or a guess.

| Weak | Strong |
|---|---|
| "Tell me about my costs." | "Make a table of my monthly costs with three columns: item, cost, and whether it's known or a guess." |

---

## Lesson 5: Save a hand-off brief
**Shown on:** "What do you want at the end?"

**Short panel**
> Your prompt asks the AI to finish with a **hand-off brief**: a short summary of everything decided so far. Save it. It lets you carry on later, in a fresh chat or another tool, without starting again.

**Learn more**
- AI chats don't remember forever. Long chats drift, and a new chat starts from nothing.
- A hand-off brief is your memory: the goal, the decisions, the open questions and the next steps.
- Pasting the brief into a new chat gets you consistent results, because the AI starts from the same facts every time.
- Keep briefs somewhere you'll find them: a notes app, an email to yourself, or a document.

| Weak | Strong |
|---|---|
| Closing the chat and hoping to remember. | "Summarise everything we decided as a brief I can paste into a new chat to carry on." |

---

## Lesson 6: Code or AI?
**Shown on:** "Code or AI?" (Automate path only)

**Short panel**
> If a job runs again and again on tidy information (lists, tables, numbers), it should be done by **code**, so it comes out the same every time. If it needs judgement on messy material (emails, notes, ideas), that's where **AI** shines.

**Learn more**
- AI is creative, which means it can give a slightly different answer each time. Great for ideas, risky for totals.
- Code does exactly the same thing every time. Perfect for adding up invoices or tidying a spreadsheet.
- You don't need to know how to code. Ask the AI to write a small program for the repetitive part, and test it with made-up data first.
- Many jobs are a mix: code for the tidy, repeated steps, AI for the judgement, and you for the final decision.

| Job | Best done by |
|---|---|
| Adding up 40 invoices by supplier, every month | Code |
| Reading an annoyed customer's email and drafting a kind reply | AI, checked by you |
| Deciding whether to give that customer a refund | You |

---

## Lesson 7: Trust, but check
**Shown on:** "Your prompt is ready"

**Short panel**
> AI can sound confident and still be wrong. Your prompt tells it to mark guesses, say when it's unsure and never invent facts. It can still slip, so **check anything important**.

**Learn more**
- When AI makes something up, people call it "hallucinating". It isn't lying: it's predicting what sounds right.
- Watch for anything marked **(guess)** or **(check)**. Those are the bits to verify.
- Check money, law, health and safety with a real source or a qualified professional.
- Never paste passwords, ID numbers or bank details, or other people's private information.
- For work data, check whether your employer allows it, and look at the AI tool's privacy settings.

| Weak | Strong |
|---|---|
| Trusting a price or rule because it sounds confident. | "Mark anything you're not sure about as (guess), and tell me where I can check it." |

---

## Lesson 8: The right tool for the job
**Shown on:** "Saved on this device" (with the "Where to build" table)

**Short panel**
> Chat apps are the right place to think, plan and try things out. When a project has to **repeat, go live or run without you**, it moves to a tool that builds things. At the end of your chat, the AI will recommend which kind and write you a brief for it.

**Learn more**
- **Signs it's time to move:** it will run more than a few times; it must come out the same every time; it involves lots of files or real data; other people need to use it; it has to run without you; the chat has grown so long the AI forgets earlier parts.
- **Chat apps** (ChatGPT, Claude, Gemini): thinking, interviews, drafting, quick one-offs.
- **App and website builders:** a website or simple app other people can use.
- **Coding agents:** repeatable automations working on your own files.
- **Connectors and spreadsheets:** "when this happens, do that" between services you already use.
- Tool names change often. The kinds of tool don't.

---

## Lesson 9: Come back and reuse it
**Shown on:** "Saved on this device"

**Short panel**
> Your saved prompt is a tool, not a one-off. Come back to adjust it, run it again, or build the next one. That's how experts get better results every time.

**Learn more**
- The second time is faster: you already know which answers matter.
- Small changes are powerful. Change the goal, keep the method, and you have a new plan in minutes.
- Each brief you save makes the next conversation better, because you start from what you've learned.
- Try the same prompt in a different AI. Comparing answers is one of the best ways to spot guesses.

---

Page metadata
- Status: draft for approval
- Source of truth after approval: `content/en/ui.json` (`lessons`)
- Next: Spanish translation (Phase 4)
