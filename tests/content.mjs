#!/usr/bin/env node
// Checks every translation against English: same keys and list lengths, same placeholders,
// prompts render for every path, and no English section words leak into the translated prompt.
import { readFileSync } from 'node:fs';
import { renderPrompt } from '../src/render.mjs';

const root = new URL('../content/', import.meta.url);
const read = (l, f) => readFileSync(new URL(`${l}/${f}`, root), 'utf8');
const load = (l) => ({ template: read(l, 'template.md'), paths: JSON.parse(read(l, 'paths.json')),
  tools: JSON.parse(read(l, 'tools.json')), parts: JSON.parse(read(l, 'prompt-parts.json')), ui: JSON.parse(read(l, 'ui.json')) });
const cfg = JSON.parse(readFileSync(new URL('languages.json', root)));
const langs = [...cfg.available, ...(cfg.review || [])];
const en = load('en');
let fails = 0;
const fail = (m) => { console.log('FAIL  ' + m); fails++; };

// Same shape: keys, array lengths, and {placeholders} in each string. Keys starting with _ are notes.
function shape(a, b, path) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return fail(`${path}: list length ${a.length} vs ${b?.length}`);
    a.forEach((x, i) => shape(x, b[i], `${path}[${i}]`));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return fail(`${path}: missing`);
    for (const k of Object.keys(a)) if (!k.startsWith('_')) {
      if (!(k in b)) fail(`${path}.${k}: missing`); else shape(a[k], b[k], `${path}.${k}`);
    }
    for (const k of Object.keys(b)) if (!k.startsWith('_') && !(k in a)) fail(`${path}.${k}: extra key`);
  } else if (typeof a === 'string') {
    const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
    if (typeof b !== 'string') fail(`${path}: not text`);
    else if (ph(a) !== ph(b)) fail(`${path}: placeholders ${ph(a)} vs ${ph(b)}`);
  }
}

for (const l of langs) {
  const c = load(l);
  for (const f of ['paths', 'tools', 'parts', 'ui']) shape(en[f], c[f], `${l}/${f}`);
  const tp = (s) => (s.match(/\{\{\w+\}\}/g) || []).sort().join();
  if (tp(en.template) !== tp(c.template)) fail(`${l}/template.md: placeholders differ`);
  for (const path of Object.keys(en.paths).filter((k) => !k.startsWith('_'))) {
    for (const method of ['', c.paths[path].methods[0].name]) {
      const out = renderPrompt(c, { path, goal: 'x', have: '', wanted: '', method });
      if (/\{\{\w+\}\}/.test(out)) fail(`${l} ${path}: unfilled placeholder`);
      const leaks = ['Stage ', 'Good fit for', 'Steps:', 'Result:', 'Not sure yet', 'for example', '(guess)', '(check)'].filter((w) => out.includes(w));
      if (l !== 'en' && leaks.length) fail(`${l} ${path}: English left in prompt: ${leaks.join(', ')}`);
    }
  }
  // Every tap answer that carries testing advice must put it into the prompt, and suggest rules must name real methods
  for (const path of Object.keys(c.paths).filter((k) => !k.startsWith('_'))) {
    const P = c.paths[path];
    for (const q of P.profile || []) for (const o of q.options) {
      const out = renderPrompt(c, { path, goal: 'x', profile: { [q.id]: o.value } });
      if (!out.includes(o.label)) fail(`${l} ${path}: tap answer '${o.value}' missing from prompt`);
      for (const g of o.guard || []) if (!out.includes(g)) fail(`${l} ${path}: sensitive-information rule for '${o.value}' missing from prompt`);
      if (o.testing && !out.includes(o.testing)) fail(`${l} ${path}: testing advice for '${o.value}' missing from prompt`);
    }
    for (const r of P.suggest || []) if (!P.methods.some((m) => m.id === r.method)) fail(`${l} ${path}: suggest rule names unknown method ${r.method}`);
  }
  console.log(`${l}: checked against English`);
}
console.log(fails ? `\n${fails} problem(s)` : '\nContent checks passed');
process.exit(fails ? 1 : 0);
