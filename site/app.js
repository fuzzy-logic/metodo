// Método wizard. Plain ES module, no framework, no network calls except loading its own content files.
import { renderPrompt, parseUpdate, suggestMethod } from '/src/render.mjs';
import { icon } from '/icons.js';

const LS = { lang: 'metodo.lang', draft: 'metodo.draft', saved: 'metodo.saved', lessons: 'metodo.lessons' };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const $ = (sel) => document.querySelector(sel);
const app = $('#app');

let C = null;           // content for the current language: { ui, template, paths, tools, parts }
let lang = 'en';
let fellBack = false;   // true when the chosen language isn't translated yet
const blank = () => ({ path: '', profile: {}, goal: '', have: '', method: '', wanted: '' });
let state = store.get(LS.draft, null) || { step: 'welcome', answers: blank(), editingId: null };
let showLessons = store.get(LS.lessons, true);
let view = 'wizard';    // or 'saved'
let showErrors = false;

// ---------- helpers ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
const save = () => store.set(LS.draft, state);

function steps() {
  const s = ['welcome', 'path'];
  if (C?.paths[state.answers.path]?.profile?.length) s.push('profile');
  s.push('goal', 'have', 'method', 'wanted');
  if (state.answers.path === 'automate') s.push('repeatable');
  s.push('prompt');
  return s;
}

const cache = {};
async function loadContent(l) {
  if (cache[l]) return cache[l];
  const get = async (f) => {
    const r = await fetch(`/content/${l}/${f}`);
    if (!r.ok) throw new Error(`${l}/${f}`);
    return f.endsWith('.json') ? r.json() : r.text();
  };
  const [ui, template, paths, tools, parts] = await Promise.all(
    ['ui.json', 'template.md', 'paths.json', 'tools.json', 'prompt-parts.json'].map(get));
  return (cache[l] = { ui, template, paths, tools, parts });
}

// Languages: 'available' are public; 'review' languages open only with ?review in the address
// (kept for this browser tab), so a reviewer can check a translation on the live site before launch.
let available = null; let inReview = [];
async function setLang(l) {
  lang = l;
  store.set(LS.lang, l);
  if (!available) {
    let cfg = { available: ['en'], review: [] };
    try { cfg = await (await fetch('/content/languages.json')).json(); } catch {}
    if (new URLSearchParams(location.search).has('review')) sessionStorage.setItem('metodo.review', '1');
    inReview = sessionStorage.getItem('metodo.review') ? (cfg.review || []) : [];
    available = [...cfg.available, ...inReview];
  }
  const use = available.includes(l) ? l : 'en';
  C = await loadContent(use);
  fellBack = use !== l;
  document.documentElement.lang = l;
  const other = l === 'en' ? 'es' : 'en';
  const btn = $('#lang');
  btn.textContent = other === 'es' ? 'Español' : 'English';
  btn.setAttribute('aria-label', other === 'es' ? 'Cambiar a español' : 'Switch to English');
  btn.onclick = () => setLang(other);
  const reviewing = inReview.includes(use);
  $('#banner').hidden = !fellBack && !reviewing;
  $('#banner').textContent = fellBack ? C.ui.spanishSoon : reviewing ? C.ui.reviewBanner : '';
  $('#footer').textContent = C.ui.footer;
  render();
}

function currentPrompt() {
  if (!state.answers.path) return '';
  return renderPrompt(C, state.answers);
}

// ---------- saved prompts ----------
const allSaved = () => store.get(LS.saved, []);
function upsertSaved() {
  const list = allSaved();
  const now = new Date().toISOString();
  const entry = { id: state.editingId || `p${Date.now()}`, updated: now, lang, answers: { ...state.answers } };
  const i = list.findIndex((x) => x.id === entry.id);
  if (i >= 0) list[i] = entry; else list.unshift(entry);
  store.set(LS.saved, list);
  state.editingId = entry.id;
  save();
}

// ---------- anonymous counts ----------
// Sends only an event name, the language and the path. Never anything the learner typed.
// Skipped for automated browsers (tests) and for anyone with Global Privacy Control or Do Not Track on.
function count(e) {
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (!/netlify\.app$/.test(location.hostname) && !new URLSearchParams(location.search).has('count')) return;
  try {
    const body = JSON.stringify({ e, lang, path: state.answers.path || '-' });
    fetch('/api/event', { method: 'POST', body, keepalive: true }).catch(() => {});
  } catch {}
}
function countReturn() { // once a day, for a browser that already has a saved prompt
  const today = new Date().toISOString().slice(0, 10);
  if (allSaved().length && store.get('metodo.lastReturn', '') !== today) { store.set('metodo.lastReturn', today); count('returned'); }
}

// ---------- copy ----------
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }
}

// ---------- rendering ----------
// Lessons for a step: a short panel each, with a "Learn more" section that expands in place.
// `extra` maps a lesson id to HTML shown under its short panel (e.g. the method shortlist).
function lessonBlock(step, extra = {}, open = false) {
  const ids = C.ui[step].lessons || [];
  if (!showLessons) return '';
  return ids.map((id) => {
    const l = C.ui.lessons[id];
    const ex = l.example ? `<table class="example-table"><thead><tr>${l.example.head.map((h) => `<th scope="col">${md(h)}</th>`).join('')}</tr></thead>
      <tbody>${l.example.rows.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<details class="lesson"${open ? ' open' : ''} data-lesson="${id}"><summary>${icon(id, 'icon lesson-icon')}<span>${esc(C.ui.why)}: ${esc(l.title)}</span></summary>
      <p>${md(l.short)}</p>${extra[id] || ''}
      <details class="more"><summary>${esc(C.ui.learnMore)}</summary><ul>${l.more.map((m) => `<li>${md(m)}</li>`).join('')}</ul>${ex}</details>
    </details>`;
  }).join('');
}

function exampleLine(key) {
  const ex = C.ui[key].examples?.[state.answers.path];
  if (!ex) return '';
  return `<p class="example">${esc(C.ui.exampleLabel)}: “${esc(ex)}” <button type="button" data-use-example="${key}">${esc(C.ui.useExample)}</button></p>`;
}

function fieldStep(key, required = false) {
  const u = C.ui[key];
  const err = required && showErrors && !state.answers[key].trim()
    ? `<p class="error" role="alert">${esc(u.required)}</p>` : '';
  return `<h1>${esc(u.title)}</h1>
    <label class="field" for="f-${key}">${esc(u.label)}</label>
    <textarea id="f-${key}" data-field="${key}" rows="3">${esc(state.answers[key])}</textarea>
    ${exampleLine(key)}${err}${lessonBlock(key)}`;
}

const views = {
  welcome() {
    const u = C.ui.welcome; const n = allSaved().length;
    const how = `<section class="how" aria-label="${esc(u.how.title)}"><h2 class="sr-only">${esc(u.how.title)}</h2><ol>${u.how.steps.map((st, i) =>
      `<li><span class="how-icon">${icon(st.icon, 'icon big')}</span><strong>${esc(st.title)}</strong><small>${esc(st.text)}</small></li>${i < u.how.steps.length - 1 ? `<li class="how-arrow" aria-hidden="true">${icon('arrow')}</li>` : ''}`).join('')}</ol></section>`;
    return `<h1>${esc(u.title)}</h1>${how}${u.body.map((p) => `<p>${md(p)}</p>`).join('')}
      <p class="muted">${esc(C.ui.privacy)}</p>
      ${n ? `<p><a href="#" data-action="saved">${esc(fill(u.savedLink, { n }))}</a></p>` : ''}`;
  },
  path() {
    const u = C.ui.path;
    return `<h1>${esc(u.title)}</h1><div class="options" role="group">${Object.entries(u.options).map(([k, o]) =>
      `<button type="button" class="option with-icon" data-path="${k}" aria-pressed="${state.answers.path === k}">
        <span class="tile">${icon(k, 'icon big')}</span><span class="option-text"><strong>${esc(o.title)}</strong><span>${esc(o.text)}</span></span></button>`).join('')}</div>`;
  },
  // Decision-tree step: one tap per question; the answers pick the suggested method.
  profile() {
    const p = C.paths[state.answers.path]; const u = C.ui.profile; const cur = state.answers.profile || {};
    return `<h1>${esc(u.titles[state.answers.path])}</h1>${p.profile.map((q) => `
      <fieldset class="plain choices taps"><legend class="field strong">${esc(q.question)}</legend>
      <div class="tap-grid">${q.options.map((o) => `<label class="choice compact tap"><input type="radio" name="pf-${esc(q.id)}" value="${esc(o.value)}" data-profile="${esc(q.id)}" ${cur[q.id] === o.value ? 'checked' : ''}>
        <span class="tile small">${icon(o.value)}</span><span><strong>${esc(o.label)}</strong><small>${esc(o.text)}</small></span></label>`).join('')}</div>
      </fieldset>`).join('')}
      <p class="muted">${esc(u.why)}</p>`;
  },
  goal: () => fieldStep('goal', true),
  have: () => fieldStep('have'),
  method() {
    // The shortlist is the choice: one tap for a method, or let the AI choose, or type another.
    const u = C.ui.method; const p = C.paths[state.answers.path];
    const cur = state.answers.method; const names = p.methods.map((m) => m.name);
    const other = cur !== '' && !names.includes(cur);
    const suggested = suggestMethod(p, state.answers.profile);
    const choice = (value, title, text, checked, isSuggested, ic) => `<label class="choice"><input type="radio" name="m" value="${esc(value)}" ${checked ? 'checked' : ''}>
      ${ic ? `<span class="tile small">${icon(ic)}</span>` : ''}<span>${isSuggested ? `<em class="badge">${esc(u.suggested)}</em>` : ''}<strong>${esc(title)}</strong>${text ? `<small>${esc(text)}</small>` : ''}</span></label>`;
    return `<h1>${esc(u.title)}</h1>
      <fieldset class="plain choices"><legend class="field strong">${esc(u.question)}</legend>
      ${choice('', u.auto, u.autoText, cur === '', false, 'chat')}
      ${p.methods.map((m) => choice(m.name, m.name, `${C.parts.fitsWhen}: ${m.fitsWhen}`, cur === m.name, m === suggested, m.id)).join('')}
      ${choice('__other', u.other, '', other, false, 'brief')}
      <input type="text" id="f-method" data-field="method" placeholder="${esc(u.otherPlaceholder)}" aria-label="${esc(u.other)}" value="${other ? esc(cur) : ''}" ${other ? '' : 'hidden'}>
      </fieldset>${lessonBlock('method')}`;
  },
  wanted: () => fieldStep('wanted'),
  repeatable() {
    const u = C.ui.repeatable;
    return `<h1>${esc(u.title)}</h1><p>${md(u.note)}</p>${lessonBlock('repeatable', {}, true)}`;
  },
  prompt() {
    const u = C.ui.prompt;
    upsertSaved();
    return `<h1>${esc(u.title)}</h1>
      <div class="handoff">
        <div class="handoff-step"><span class="num" aria-hidden="true">1</span>
          <button type="button" class="btn primary grow" data-action="copy">${icon('copy')}<span>${esc(u.copy)}</span></button></div>
        <p class="status" id="copyStatus" role="status"></p>
        <div class="handoff-step"><span class="num" aria-hidden="true">2</span><p class="strong">${esc(u.openIntro)}</p></div>
        <div class="ai-links">${u.tools.map((t) => `<a class="btn ai" href="${esc(t.url)}" target="_blank" rel="noopener" data-open="1">${icon('chat')}<span>${esc(t.name)}</span></a>`).join('')}</div>
      </div>
      <p class="saved-note">${icon('l7', 'icon')}<span>${md(u.saved)}</span></p>${updateBox(state.editingId)}
      <div class="card"><h2>${esc(u.beforeTitle)}</h2><ol>${u.before.map((b) => `<li>${esc(b)}</li>`).join('')}</ol></div>
      <pre class="prompt-box" id="finalPrompt" tabindex="0">${esc(currentPrompt())}</pre>
      ${nextCard()}
      ${lessonBlock('prompt', { l8: toolsTable() })}`;
  },
};

// What happens after pasting: a short sample of the interview, so the prompt doesn't feel like the end.
function toolsTable() {
  const u = C.ui.prompt; const t = C.tools;
  return `<h2 class="spaced">${esc(u.toolsTitle)}</h2><table class="tools"><tbody>${t.categories.map((c) =>
    `<tr><th scope="row">${esc(c.name)}</th><td>${esc(c.bestFor)}<br><span class="muted">${esc(c.examples.join(', '))}</span></td></tr>`).join('')}</tbody></table>
    <p class="muted">${esc(fill(u.toolsChecked, { date: t.checked }))}</p>`;
}

function nextCard() {
  const n = C.ui.prompt.next; const ex = n.examples[state.answers.path] || [];
  const j = C.ui.prompt.journey;
  const journey = `<h3>${esc(j.title)}</h3><ol class="journey">${j.stages.map((st) =>
    `<li><span class="tile small">${icon(st.icon)}</span><span><strong>${esc(st.title)}</strong><small>${esc(st.text)}</small></span></li>`).join('')}</ol>`;
  return `<div class="card next"><h2>${esc(n.title)}</h2>${journey}<p>${esc(n.intro)}</p>
    <ol class="chat">${ex.map(([who, text]) => {
      // Show lettered options on their own lines, as the AI will.
      const [q, ...opts] = text.split(/\s+(?=[A-E]\) )/);
      const list = opts.length ? `<ul class="opts">${opts.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : '';
      return `<li class="${who}"><span class="who">${esc(n[who])}</span> ${esc(q)}${list}</li>`;
    }).join('')}</ol>
    <p class="tip">${md(n.tip)}</p></div>`;
}

// Box for pasting the AI's Stage 6 "METODO" block back into a saved prompt.
function updateBox(id) {
  if (!id) return '';
  const u = C.ui.update;
  return `<div class="update" data-update-for="${esc(id)}">
    <button type="button" class="btn small" data-update="open">${esc(u.button)}</button>
    <div class="update-form" hidden><p>${md(u.text)}</p>
      <label class="field" for="upd-${esc(id)}">${esc(u.label)}</label>
      <textarea id="upd-${esc(id)}" rows="6" spellcheck="false"></textarea>
      <button type="button" class="btn small primary" data-update="apply">${esc(u.apply)}</button></div>
    <p class="status" role="status"></p></div>`;
}

function savedView() {
  const u = C.ui.saved; const list = allSaved();
  const items = list.length ? list.map((s) => {
    const path = C.ui.path.options[s.answers.path]?.title || s.answers.path;
    return `<div class="saved-item" data-id="${esc(s.id)}"><strong>${esc(s.answers.goal || '…')}</strong>
      <div class="meta">${esc(path)} · ${esc(new Date(s.updated).toLocaleDateString(lang))}</div>
      <div class="row"><button type="button" class="btn small" data-saved="copy">${esc(u.copy)}</button>
      <button type="button" class="btn small" data-saved="edit">${esc(u.edit)}</button>
      <button type="button" class="btn small" data-saved="delete">${esc(u.delete)}</button></div>
      <div class="confirm" hidden><p>${esc(u.deleteConfirm)}</p><div class="row">
        <button type="button" class="btn small primary" data-saved="delete-yes">${esc(u.confirmYes)}</button>
        <button type="button" class="btn small" data-saved="delete-no">${esc(u.confirmNo)}</button></div></div>
      <p class="status" role="status"></p>${updateBox(s.id)}</div>`;
  }).join('') : `<p>${esc(u.empty)}</p>`;
  return `<h1>${esc(u.title)}</h1><p>${esc(u.intro)}</p>
    <div class="row"><button type="button" class="btn primary" data-action="another">${esc(u.another)}</button></div>${items}
    <div class="row">${list.length ? `<button type="button" class="btn small" data-action="export">${esc(u.export)}</button>` : ''}
    <label class="btn small">${esc(u.import)}<input type="file" accept="application/json" id="importFile" hidden></label></div>
    <p class="status" id="importStatus" role="status"></p>
    <div class="row"><button type="button" class="btn" data-action="home">${esc(u.back)}</button></div>`;
}

function render() {
  if (!C) return;
  const list = steps();
  if (state.step === 'done') state.step = 'prompt';   // drafts saved before the last screen was removed
  if (!list.includes(state.step)) state.step = 'welcome';
  const i = list.indexOf(state.step);
  const u = C.ui;
  let html;
  if (view === 'saved') html = savedView();
  else {
    const progress = i > 0 ? `<div class="progress">${esc(fill(u.nav.step, { n: i, total: list.length - 1 }))}</div>
      <progress class="bar" max="${list.length - 1}" value="${i}"></progress>` : '';
    html = progress + views[state.step]();
  }
  // Bottom navigation
  const navHtml = view === 'saved' ? '' : `<nav class="navbar" aria-label="Steps"><div class="navbar-inner">
    ${i > 0 ? `<button type="button" class="btn" data-action="back">${esc(u.nav.back)}</button>` : ''}
    ${state.step === 'path' ? '' : state.step === 'prompt'
      ? `<button type="button" class="btn grow" data-action="finish">${icon('check')}<span>${esc(u.nav.done)}</span></button>`
      : `<button type="button" class="btn grow primary" data-action="next">${esc(state.step === 'welcome' ? u.nav.start : u.nav.next)}</button>`}
    </div></nav>`;
  const lessonsToggle = view === 'wizard' && !['welcome', 'path', 'profile'].includes(state.step)
    ? `<p><button type="button" class="chip" data-action="lessons">${esc(showLessons ? u.nav.hideLessons : u.nav.showLessons)}</button></p>` : '';
  // Review trigger (Q11): a prefilled GitHub issue naming the step. Carries no answers the learner typed.
  const where = view === 'saved' ? 'saved' : state.step;
  const v = { step: where, lang, path: state.answers.path || '-' };
  const issue = `https://github.com/fuzzy-logic/metodo/issues/new?title=${encodeURIComponent(fill(u.report.title, v))}&body=${encodeURIComponent(fill(u.report.body, v))}`;
  const report = where === 'welcome' ? '' : `<p class="report"><a href="${esc(issue)}" target="_blank" rel="noopener">${esc(u.report.link)}</a></p>`;
  app.innerHTML = html + lessonsToggle + report + navHtml;
  updatePanel();
  showErrors = false;
}

function updatePanel() {
  const panel = $('#promptPanel'); const toggle = $('#togglePrompt');
  const show = view === 'wizard' && state.answers.path && ['profile', 'goal', 'have', 'method', 'wanted', 'repeatable'].includes(state.step);
  const wide = matchMedia('(min-width: 900px)').matches;
  document.querySelector('.layout').classList.toggle('with-panel', !!show && wide);
  toggle.hidden = !show || wide;
  toggle.textContent = panel.hidden ? C.ui.nav.showPrompt : C.ui.nav.hidePrompt;
  if (!show) { panel.hidden = true; return; }
  if (wide) panel.hidden = false;
  $('#promptPanelTitle').textContent = C.ui.nav.showPrompt;
  // Highlight the learner's own words inside the prompt, so they see where their answers go.
  let html = esc(currentPrompt());
  for (const k of ['goal', 'have', 'wanted', 'method']) {
    const v = state.answers[k].trim();
    if (v.length > 2) html = html.split(esc(v)).join(`<mark>${esc(v)}</mark>`);
  }
  $('#promptLive').innerHTML = html;
}

function go(delta) {
  const list = steps(); const i = list.indexOf(state.step);
  if (delta > 0 && state.step === 'goal' && !state.answers.goal.trim()) { showErrors = true; render(); $('#f-goal')?.focus(); return; }
  state.step = list[Math.max(0, Math.min(list.length - 1, i + delta))];
  save(); render(); window.scrollTo(0, 0);
  app.querySelector('h1')?.focus?.();
}

// ---------- events ----------
document.addEventListener('input', (e) => {
  const f = e.target.dataset?.field;
  if (f) { state.answers[f] = e.target.value; save(); updatePanel(); }
});

document.addEventListener('change', async (e) => {
  if (e.target.dataset?.profile) {
    // Follow the tree: if the method is still the old suggestion (or unset), move it to the new one.
    const p = C.paths[state.answers.path];
    const before = suggestMethod(p, state.answers.profile)?.name || '';
    state.answers.profile = { ...(state.answers.profile || {}), [e.target.dataset.profile]: e.target.value };
    const after = suggestMethod(p, state.answers.profile)?.name || '';
    if (state.answers.method === '' || state.answers.method === before) state.answers.method = after;
    save(); updatePanel();
  }
  if (e.target.name === 'm') {
    const other = e.target.value === '__other';
    const box = $('#f-method'); box.hidden = !other;
    state.answers.method = other ? box.value.trim() : e.target.value;
    save(); updatePanel();
    if (other) box.focus();
  }
  if (e.target.id === 'importFile' && e.target.files[0]) {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(data)) throw new Error('not a list');
      const ok = data.filter((x) => x && x.id && x.answers && typeof x.answers.goal === 'string');
      const list = allSaved(); const ids = new Set(list.map((x) => x.id));
      ok.forEach((x) => { if (!ids.has(x.id)) list.push(x); });
      store.set(LS.saved, list); render();
      $('#importStatus').textContent = fill(C.ui.saved.imported, { n: ok.length });
    } catch { $('#importStatus').textContent = '✗'; }
  }
});

document.addEventListener('click', async (e) => {
  const t = e.target.closest('button, a'); if (!t) return;
  if (t.dataset.path) {
    if (state.answers.path !== t.dataset.path) { state.answers.path = t.dataset.path; state.answers.profile = {}; state.answers.method = ''; }
    state.step = steps()[2]; save(); render(); window.scrollTo(0, 0); return;
  }
  if (t.dataset.useExample) {
    const k = t.dataset.useExample; state.answers[k] = C.ui[k].examples[state.answers.path];
    save(); render(); return;
  }
  if (t.dataset.open) { copyText(currentPrompt()); count('copied'); return; } // copy first; the link then opens the AI
  if (t.id === 'togglePrompt') { $('#promptPanel').hidden = !$('#promptPanel').hidden; updatePanel(); return; }
  if (t.dataset.update) {
    const box = t.closest('.update'); const id = box.dataset.updateFor;
    const status = box.querySelector(':scope > .status');
    if (t.dataset.update === 'open') { box.querySelector('.update-form').hidden = false; box.querySelector('textarea').focus(); return; }
    const parsed = parseUpdate(box.querySelector('textarea').value);
    if (!parsed) { status.textContent = C.ui.update.invalid; return; }
    const list = allSaved(); const entry = list.find((x) => x.id === id);
    if (!entry) return;
    entry.answers = { ...entry.answers, ...parsed }; entry.updated = new Date().toISOString();
    store.set(LS.saved, list);
    if (state.editingId === id) { state.answers = { ...state.answers, ...parsed }; save(); }
    count('reused');
    box.querySelector('.update-form').hidden = true; box.querySelector('textarea').value = '';
    status.textContent = C.ui.update.applied;
    const title = box.closest('.saved-item')?.querySelector('strong');
    if (title) title.textContent = parsed.goal;
    return;
  }
  if (t.dataset.saved) {
    const item = t.closest('.saved-item'); const id = item.dataset.id;
    const entry = allSaved().find((x) => x.id === id);
    const act = t.dataset.saved;
    if (act === 'copy') {
      // A saved prompt is copied in the language it was made in, if that language is open here.
      const src = available.includes(entry.lang) ? await loadContent(entry.lang) : C;
      const ok = await copyText(renderPrompt(src, entry.answers));
      item.querySelector('.status').textContent = ok ? C.ui.prompt.copied : C.ui.prompt.copyFailed;
      count('reused');
    } else if (act === 'edit') {
      state = { step: 'goal', answers: { ...blank(), ...entry.answers }, editingId: id };
      count('reused');
      view = 'wizard'; save(); render(); window.scrollTo(0, 0);
    } else if (act === 'delete') item.querySelector('.confirm').hidden = false;
    else if (act === 'delete-no') item.querySelector('.confirm').hidden = true;
    else if (act === 'delete-yes') { store.set(LS.saved, allSaved().filter((x) => x.id !== id)); render(); }
    return;
  }
  const a = t.dataset.action; if (!a) return;
  e.preventDefault();
  if (a === 'next') { if (state.step === 'welcome') count('started'); go(1); }
  else if (a === 'back') go(-1);
  else if (a === 'home') { view = 'wizard'; state.step = 'welcome'; save(); render(); }
  else if (a === 'finish' || a === 'saved') { view = 'saved'; render(); window.scrollTo(0, 0); }
  else if (a === 'another') { state = { step: 'path', answers: blank(), editingId: null }; view = 'wizard'; save(); render(); window.scrollTo(0, 0); }
  else if (a === 'lessons') { showLessons = !showLessons; store.set(LS.lessons, showLessons); render(); }
  else if (a === 'copy') {
    const ok = await copyText(currentPrompt());
    count('copied');
    $('#copyStatus').textContent = ok ? C.ui.prompt.copied : C.ui.prompt.copyFailed;
  } else if (a === 'export') {
    const blob = new Blob([JSON.stringify(allSaved(), null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = 'metodo-prompts.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
});

matchMedia('(min-width: 900px)').addEventListener('change', () => updatePanel());

// ---------- start ----------
const browserLang = (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
const savedLang = store.get(LS.lang, null);
setLang(savedLang === 'en' || savedLang === 'es' ? savedLang : browserLang).then(countReturn);
