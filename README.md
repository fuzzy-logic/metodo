# Método

**Use AI like an expert, even if you've never used it.** A free, bilingual (English and Spanish) guide for people new to AI who have a real goal: starting a business, automating a chore, or winning and supporting customers.

Live at **https://metodo-ai.netlify.app**

## What it does

Método is a short wizard. Each step explains why experts do it, shows an example and asks one question. At the end the learner has **one prompt** to paste into ChatGPT, Claude or Gemini (free tiers are fine). That prompt makes the AI:

1. **choose a proven method** that suits the goal (or check the learner's own), explain why, and ask before going on
2. **interview the learner** one question at a time, using that method's steps
3. **build structured results**: tables and checklists, with guesses marked, and code for anything that must repeat
4. **recommend where to build next** (chat, an app builder, a coding agent, or connectors)
5. **write a hand-off brief** so the work can carry on in a new chat or another tool

Prompts are saved only in the learner's browser. There are no accounts, no cookies, and no AI backend.

## How it's built

| Folder | What's in it |
|---|---|
| `content/en/`, `content/es/` | All words: wizard text and lessons (`ui.json`), the prompt template (`template.md`), the three paths and their methods (`paths.json`), tool categories (`tools.json`) |
| `src/render.mjs` | Builds the prompt from the content and the learner's answers. Shared by the browser and the tests |
| `site/` | The wizard: plain HTML, CSS and one JavaScript module. No framework, no bundler |
| `netlify/functions/event.mjs` | Anonymous counter: started, copied, returned, reused |
| `tests/` | Browser tests, translation checks, test cases and runs of the prompts against real AI tools |
| `docs/` | The plan, the decision log, the approved lessons and the Spanish review pack |

To change any wording, edit `content/`; no code changes are needed. The method shortlists in `paths.json` are the heart of the product.

## Commands

```bash
npm install
npm test          # translation checks, build, and browser tests at phone and desktop size
npm run serve     # build and serve on http://127.0.0.1:8765
npm run stats     # private view of the anonymous counts (needs your Netlify login)
```

Deploy (the site is not linked to GitHub; it's deployed from this folder):

```bash
npx -y netlify-cli@27.29.0 deploy --build --prod --site aff668e4-954c-44e2-a4bf-ea7ae6e498bc
```

The browser tests need Chromium at `/usr/bin/chromium`.

## Privacy

- Nothing a learner types leaves their device. Saved prompts live in the browser's local storage.
- The counter receives only an event name, the language and the path. No IP address, ID or cookie is stored. Visitors with Global Privacy Control or Do Not Track switched on aren't counted.
- The prompt itself tells the AI not to ask for passwords, ID numbers or bank details, and to send legal, medical, tax and investment questions to a professional.

## Something broken?

Use the "Something not working on this step?" link in the app, or [open an issue](https://github.com/fuzzy-logic/metodo/issues/new). Tool names in `content/*/tools.json` go out of date fastest; they're dated and checked whenever someone reports a broken step.

Made by Gawain.
