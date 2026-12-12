#!/usr/bin/env node
// Renders every test case in tests/cases.json into tests/rendered/<id>.md
// Usage: node bin/render-prompts.mjs [lang]   (default: en)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPrompt } from '../src/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const lang = process.argv[2] || 'en';
const read = (p) => readFileSync(join(root, p), 'utf8');

const content = {
  template: read(`content/${lang}/template.md`),
  paths: JSON.parse(read(`content/${lang}/paths.json`)),
  tools: JSON.parse(read(`content/${lang}/tools.json`)),
  parts: JSON.parse(read(`content/${lang}/prompt-parts.json`)),
};
const cases = JSON.parse(read(`tests/cases.${lang}.json`));

const outDir = join(root, 'tests', 'rendered', lang);
mkdirSync(outDir, { recursive: true });
for (const c of cases) {
  const prompt = renderPrompt(content, c);
  writeFileSync(join(outDir, `${c.id}.md`), prompt);
  console.log(`${c.id}: ${prompt.length} chars, ~${Math.round(prompt.split(/\s+/).length)} words`);
}
