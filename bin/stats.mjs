#!/usr/bin/env node
// Private view of the anonymous counts. Uses your own Netlify CLI login; nothing is public.
// Usage: npm run stats [days]   (default 30)
import { execFileSync } from 'node:child_process';

const SITE = 'aff668e4-954c-44e2-a4bf-ea7ae6e498bc';
const days = Number(process.argv[2] || 30);
const since = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
// blobs:list has no --site flag; it reads the site from NETLIFY_SITE_ID.
const out = execFileSync('npx', ['-y', 'netlify-cli@27.29.0', 'blobs:list', 'metodo-events', '--json'],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 256 * 1024 * 1024, env: { ...process.env, NETLIFY_SITE_ID: SITE } });
const keys = (JSON.parse(out).blobs || []).map((b) => b.key);

const byDay = {}; const total = {}; const byLang = {}; const byPath = {};
for (const k of keys) {
  const [day, e, lang, path] = k.split('/');
  if (day < since) continue;
  (byDay[day] ||= {})[e] = (byDay[day][e] || 0) + 1;
  total[e] = (total[e] || 0) + 1;
  (byLang[lang] ||= {})[e] = (byLang[lang][e] || 0) + 1;
  if (path !== '-') (byPath[path] ||= {})[e] = (byPath[path][e] || 0) + 1;
}
const E = ['started', 'copied', 'returned', 'reused'];
const row = (label, o = {}) => console.log(label.padEnd(12) + E.map((e) => String(o[e] || 0).padStart(10)).join(''));
console.log(`Metodo, last ${days} days (since ${since})\n`);
row(''.padEnd(12), Object.fromEntries(E.map((e) => [e, e])));
for (const d of Object.keys(byDay).sort()) row(d, byDay[d]);
console.log(''); row('TOTAL', total);
for (const l of Object.keys(byLang).sort()) row(l, byLang[l]);
for (const p of Object.keys(byPath).sort()) row(p, byPath[p]);
const ret = (total.returned || 0) + (total.reused || 0);
console.log(`\nThe one measure (Q9): ${total.returned || 0} return visits, ${total.reused || 0} reuses of a saved prompt.`);
if (!ret) console.log('No returns yet.');
