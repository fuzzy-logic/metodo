// Anonymous event counter. Stores one empty blob per event, keyed by day/event/language,
// so counts are just key listings and parallel writes never collide.
// Nothing about the visitor is stored: no IP, no user agent, no IDs, no text they typed.
import { getStore } from '@netlify/blobs';

const EVENTS = new Set(['started', 'copied', 'returned', 'reused']);
const LANGS = new Set(['en', 'es']);
const PATHS = new Set(['business', 'automate', 'customers', 'problem', '-']);

export default async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  let body;
  try { body = JSON.parse(await req.text()); } catch { return new Response(null, { status: 400 }); }
  const e = body?.e, lang = body?.lang, path = body?.path || '-';
  if (!EVENTS.has(e) || !LANGS.has(lang) || !PATHS.has(path)) return new Response(null, { status: 400 });
  const day = new Date().toISOString().slice(0, 10);
  await getStore('metodo-events').set(`${day}/${e}/${lang}/${path}/${crypto.randomUUID()}`, '');
  return new Response(null, { status: 204 });
};

export const config = {
  path: '/api/event',
  // Each visitor gets 30 events a minute, far more than real use; stops casual flooding.
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
