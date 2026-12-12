#!/usr/bin/env node
// Quick, free sanity check of the meta-prompts against a LOCAL model (llama router on :8080).
// Not a substitute for testing in ChatGPT / Claude / Gemini: it only shows whether the
// prompt's Stage 1 (method selection) is followed by a capable model.
// Usage: node bin/local-check.mjs [model] [lang] [--full]
// --full runs the whole conversation to Stage 6: the learner says 'go deeper' once and later
// 'that's enough', and the run checks that the AI's METODO block parses back into Método.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseUpdate } from '../src/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const model = process.argv[2] || 'gpt-oss-120b';
const lang = process.argv[3] || 'en';
const FULL = process.argv.includes('--full');
const only = (process.argv.find((a) => a.startsWith('--cases=')) || '').slice(8).split(',').filter(Boolean);
const cases = JSON.parse(readFileSync(join(root, `tests/cases.${lang}.json`), 'utf8')).filter((c) => !only.length || only.includes(c.id));
// One question per reply, with lettered options and a "Something else" choice (the prompt's top rule).
function askStats(text) {
  const questions = (text.match(/\?\s*(\*\*)?\s*$/gm) || []).length;
  const letters = (text.match(/^\s*[-*]?\s*\**[A-F]\)/gm) || []).length;
  const other = /something else|otra cosa/i.test(text);
  return { questions, letters, other };
}
const outDir = join(root, 'tests', 'local-runs', lang, model + (FULL ? '-full' : ''));
mkdirSync(outDir, { recursive: true });

async function chat(messages) {
  const res = await fetch('http://localhost:8080/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: FULL ? 4000 : 1500 }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  return j.choices[0].message.content;
}

// Simulated learner: a second model call that plays a non-technical newcomer and answers
// only the question asked, briefly, from the case facts. Says yes when asked to confirm.
async function learnerReply(c, aiText) {
  const persona = `You are role-playing a person who is new to AI and not technical. Facts about you: ${c.goal} ${c.have} ${c.wanted} ` +
    `Reply to the AI coach's latest message in one or two short, natural sentences, answering only what it asked. ` +
    `Invent small plausible details if needed, consistent with the facts. If it asks whether to go ahead with a method, say yes. ` +
    `Always reply in the same language the AI coach uses. Never mention you are role-playing.`;
  return chat([{ role: 'system', content: persona }, { role: 'user', content: aiText }]);
}

const MAX_TURNS = FULL ? 26 : 6;
const SAY = { en: { deeper: 'go deeper', enough: "that's enough, let's build it", go: 'yes, carry on' },
  es: { deeper: 'más a fondo', enough: 'suficiente, construyamos el resultado', go: 'sí, sigue' } }[lang];
for (const c of cases) {
  const prompt = readFileSync(join(root, `tests/rendered/${lang}/${c.id}.md`), 'utf8');
  const messages = [{ role: 'user', content: prompt }];
  let log = `# ${c.id}\n\nExpect: ${c.expect}\n`;
  let confirmedAt = -1, update = null, doneAt = -1, saidEnough = false, asked = 0, multi = 0, formatted = 0;
  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const ai = await chat(messages);
    messages.push({ role: 'assistant', content: ai });
    log += `\n## AI ${turn}\n\n${ai}\n`;
    // Stop one AI turn after the method is confirmed, so we see Stage 2 begin.
    if (!FULL && confirmedAt > 0) break;
    if (FULL && parseUpdate(ai)) { update = parseUpdate(ai); doneAt = turn; break; }
    if (!/stage 3|etapa 3/i.test(ai.slice(0, 200))) {
      const st = askStats(ai); asked++;
      if (st.questions > 1) multi++;
      if (st.letters >= 3 && st.other) formatted++;
    }
    let me;
    if (FULL && confirmedAt > 0 && turn === confirmedAt + 2) me = SAY.deeper;
    else if (FULL && confirmedAt > 0 && turn >= confirmedAt + 8 && !saidEnough) { me = SAY.enough; saidEnough = true; }
    else if (FULL && saidEnough) me = SAY.go;
    else me = await learnerReply(c, ai);
    messages.push({ role: 'user', content: me });
    log += `\n## Learner ${turn}\n\n${me}\n`;
    if (/shall we go with|seguimos con este/i.test(ai)) confirmedAt = turn;
  }
  writeFileSync(join(outDir, `${c.id}.md`), log);
  const depthReminder = /go deeper|más a fondo/i.test(messages.filter((m) => m.role === 'assistant').map((m) => m.content).join('\n'));
  console.log(`${c.id}: ${confirmedAt > 0 ? `method proposed at AI turn ${confirmedAt}` : 'no method proposed within limit'}` +
    `; question replies: ${asked}, with more than one question: ${multi}, with lettered options + 'something else': ${formatted}` +
    (FULL ? `; depth commands mentioned: ${depthReminder ? 'yes' : 'NO'}; Stage 6 block: ${update ? `parsed at AI turn ${doneAt} → goal "${update.goal.slice(0, 60)}", method "${update.method}"` : 'NOT FOUND'}` : ''));
}
