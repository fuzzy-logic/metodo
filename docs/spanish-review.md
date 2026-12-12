# Spanish review pack

Método's Spanish version was drafted with AI and is waiting for a native speaker to review it before it goes public. This page is for that reviewer. It tells you how to see the Spanish site, what the text is meant to sound like, and which word choices most need your judgement.

## How to see it

Open **https://metodo-ai.netlify.app/?review** on your phone. The `?review` part unlocks the Spanish version for that browser tab; without it, visitors still see English. A strip at the top says "Vista previa para revisión" so you know you're in the preview.

Walk through all three paths (Empezar un negocio, Automatizar una tarea, Conseguir y atender clientes), open each "Saber más", and read the finished prompt on the last steps. The prompt is what learners paste into ChatGPT, Claude or Gemini, so it matters as much as the screens.

## What it should sound like

- **Neutral Latin American Spanish**, readable from Mexico to Argentina. Avoid regional slang, *vosotros* and Spain-only words (*ordenador*, *móvil*, *vale*).
- **Tú, not usted**: warm and friendly, like a patient coach.
- **Plain words** for people who have never used AI. If a term needs explaining, the text should explain it.
- **Short**: most people will read it on a phone.

## Decisions to check first

| # | Where | What we chose | Question for you |
|---|---|---|---|
| 1 | Everywhere | "prompt" → **instrucción** | Would learners recognise "prompt" better? Other options: *indicación*, *prompt* |
| 2 | Lesson 5, prompt Stage 5 | "hand-off brief" → **resumen para continuar** | Natural? Other options: *resumen de traspaso*, *nota para continuar* |
| 3 | Prompt ground rules, lesson 7 | the markers "(guess)" and "(check)" → **(suposición)** and **(verificar)** | Short and clear enough for an AI to write and a learner to spot? |
| 4 | Prompt, first line | "Eres un {role}" with roles like *asesor de producto* | The AI is addressed in the masculine. Fine, or use a neutral wording? |
| 5 | Prompt, first line | the learner says "Soy principiante en la IA" (gender-neutral on purpose) | Natural? |
| 6 | Method names | some kept in English with a Spanish gloss: *Lean Canvas*, *Design Thinking (pensamiento de diseño)*, *Jobs-to-be-Done (trabajos por hacer)*, *Plano del servicio (service blueprint)* | Which names do Spanish speakers actually search for and recognise? |
| 7 | Path names | *Empezar un negocio*, *Automatizar una tarea*, *Conseguir y atender clientes* | Clear and inviting? |
| 8 | Examples | bread at the *feria del sábado*, invoices, guitar lessons, money as "200" with no currency | Do they feel local enough without favouring one country? |

## Where the text lives

If you're comfortable editing files, everything is in `content/es/` in the GitHub repo [fuzzy-logic/metodo](https://github.com/fuzzy-logic/metodo):

- `ui.json`: every screen, button and lesson
- `template.md`: the prompt learners copy
- `paths.json`: the three paths and their methods
- `tools.json`, `prompt-parts.json`: smaller pieces of the prompt

Otherwise, notes in any form (comments on screenshots, a list in an email) are fine, and Gawain will make the changes.

## After the review

1. Apply the corrections in `content/es/`.
2. Run `npm test`: it checks that Spanish has every piece the English has and that the prompt renders with no English left in it.
3. In `content/languages.json`, move `"es"` from `review` to `available`. That publishes Spanish for everyone.
4. Deploy.

Page metadata
- Status: waiting for a reviewer (not yet named)
- Drafted: 2026-12-12, AI translation of the approved English
- Model check: 3 Spanish cases run through a local model with a simulated learner; all answered in Spanish and chose the expected method (tests/local-runs/es/)
