#!/usr/bin/env node
// End-to-end checks of the wizard in headless Chromium, at phone and desktop sizes.
// Usage: npm run build && node tests/e2e.mjs [baseUrl]
import { chromium } from 'playwright-core';
import { serve } from '../bin/serve.mjs';

const external = process.argv[2];
const server = external ? null : await serve(8765);
const base = external || 'http://127.0.0.1:8765';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
let failures = 0;
const check = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`); if (!ok) failures++; };

const sizes = { phone: { width: 375, height: 812 }, desktop: { width: 1280, height: 860 } };
const goals = {
  business: 'I want to sell homemade sourdough bread to neighbours.',
  automate: 'Every month I copy amounts from 40 invoices into a spreadsheet.',
  customers: 'I teach guitar and want more regular students.',
  problem: 'Our team wants to reorganise how we store project files and client data.',
};

for (const [sizeName, viewport] of Object.entries(sizes)) {
  for (const path of Object.keys(goals)) {
    const ctx = await browser.newContext({ viewport, locale: 'en-GB', permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    const tag = `[${sizeName} ${path}]`;

    await page.goto(base);
    await page.getByRole('button', { name: 'Start' }).click();
    await page.locator(`[data-path="${path}"]`).click();
    // Decision tree: tap answers that should lead to a known method
    const taps = { business: ['Something physical', 'An idea, no business yet'], automate: ['The same steps every time'], customers: ['Not yet', 'Knowing why people would buy'], problem: ['My team', 'How information is organised', 'client data, personal details'] }[path];
    for (const t of taps) await page.locator('label.choice', { hasText: t }).click();
    const expected = { business: 'Lean Canvas with Lean Startup', automate: 'Process mapping (SIPOC, then as-is to to-be)', customers: 'Jobs-to-be-Done', problem: 'Information architecture review' }[path];
    await page.getByRole('button', { name: 'Next' }).click();

    // Goal is required
    await page.getByRole('button', { name: 'Next' }).click();
    check(`${tag} goal required`, await page.getByRole('alert').isVisible());
    await page.fill('#f-goal', goals[path]);

    // Live prompt panel shows the goal (open it on phones)
    if (sizeName === 'phone') {
      const box = await page.locator('#f-goal').boundingBox();
      check(`${tag} answer box on the first screen`, box.y + 60 < viewport.height - 100, `top at ${Math.round(box.y)}px`);
    }
    if (sizeName === 'phone') await page.click('#togglePrompt');
    check(`${tag} live panel shows goal`, (await page.textContent('#promptLive')).includes(goals[path]));
    if (sizeName === 'phone') await page.click('#togglePrompt');

    await page.getByRole('button', { name: 'Next' }).click();          // -> have
    await page.getByRole('button', { name: 'Use this' }).click();      // example
    check(`${tag} example fills field`, (await page.inputValue('#f-have')).length > 10);
    await page.getByRole('button', { name: 'Next' }).click();          // -> method
    check(`${tag} method step shows lessons 2 and 3`, (await page.locator('[data-lesson]').evaluateAll((els) => els.map((e) => e.dataset.lesson).join())) === 'l2,l3');
    check(`${tag} lessons folded by default`, !(await page.locator('[data-lesson="l2"]').evaluate((d) => d.open)));
    await page.locator('[data-lesson="l2"] > summary').click();
    const more = page.locator('[data-lesson="l2"] details.more');
    await more.locator('summary').click();
    check(`${tag} Learn more opens with example`, await more.locator('.example-table').isVisible());
    const shortlist = await page.locator('label.choice').count();
    check(`${tag} method choices: AI, each method, another`, shortlist >= 5, `${shortlist} choices`);
    check(`${tag} tree preselects the suggested method`, await page.locator('label.choice', { hasText: expected }).locator('input').isChecked());
    check(`${tag} suggested method has a badge`, (await page.locator('label.choice:has(.badge)').count()) === 1 && (await page.textContent('label.choice:has(.badge)')).includes(expected));
    if (path === 'business') {                                          // pick a method with one tap
      await page.locator('label.choice', { hasText: 'Business Model Canvas' }).click();
      await page.locator('label.choice', { hasText: 'Another method' }).click();
      check(`${tag} 'another method' shows a text box`, await page.locator('#f-method').isVisible());
      await page.fill('#f-method', 'My own checklist');
      await page.locator('label.choice', { hasText: 'Lean Canvas with Lean Startup' }).click();
      check(`${tag} text box hides again`, await page.locator('#f-method').isHidden());
    }
    await page.getByRole('button', { name: 'Next' }).click();          // -> wanted
    await page.fill('#f-wanted', 'A simple plan.');
    await page.getByRole('button', { name: 'Next' }).click();
    if (path === 'automate') {
      check(`${tag} code-or-AI step shown`, (await page.textContent('h1')).includes('Code or AI'));
      await page.getByRole('button', { name: 'Next' }).click();
    }

    // Report link names the step but never carries what the learner typed
    const href = await page.locator('.report a').getAttribute('href');
    check(`${tag} report link is a prefilled GitHub issue`, href.startsWith('https://github.com/fuzzy-logic/metodo/issues/new?') && !href.includes(encodeURIComponent(goals[path]).slice(0, 20)));

    // Prompt step
    const prompt = await page.textContent('#finalPrompt');
    check(`${tag} prompt has goal`, prompt.includes(goals[path]));
    check(`${tag} prompt has no unfilled placeholders`, !/\{\{\w+\}\}/.test(prompt));
    check(`${tag} method preference in prompt`, path === 'business'
      ? prompt.includes('**Lean Canvas with Lean Startup**\n') || prompt.includes(': **Lean Canvas with Lean Startup**')
      : prompt.includes(`: **${expected}**`));
    check(`${tag} prompt carries the tap answers`, prompt.includes({ automate: 'What the task is like: The same steps every time', business: "What I'm making: Something physical", customers: 'Customers so far: Not yet', problem: 'Kind of problem: How information is organised' }[path]));
    check(`${tag} sensitive-information rules only when tapped`, prompt.includes('# Sensitive information (strict rules)') === (path === 'problem') && (path !== 'problem' || prompt.includes('Never ask me to paste or upload real client data')));
    check(`${tag} prompt asks for testing with real people`, prompt.includes('## Test with real people') && (path === 'automate' || prompt.includes('**segments**')));
    if (path === 'business') check(`${tag} physical branch brings cheap physical tests`, prompt.includes('samples, tastings') && !prompt.includes('clickable prototype'));
    check(`${tag} prompt demands one question at a time with options`, prompt.includes('Ask exactly ONE question per reply') && prompt.includes('Something else: tell me in your own words') && prompt.includes('clickable options (choice buttons or a selection box), always use it'));
    await page.getByRole('button', { name: 'Copy prompt' }).click();
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    check(`${tag} copy puts prompt on clipboard`, clip === prompt);
    check(`${tag} example interview shown`, (await page.locator('.next .chat > li').count()) === 5 && (await page.locator('.next .chat .opts li').count()) >= 8);
    check(`${tag} three AI links`, (await page.locator('a[data-open]').count()) === 3);
    await page.evaluate(() => window.scrollTo(0, 0));
    const linkBox = await page.locator('a[data-open]').first().boundingBox();
    const vh = page.viewportSize().height;
    check(`${tag} copy and AI links above the fold`, linkBox && linkBox.y + linkBox.height < vh - 90, linkBox && `${Math.round(linkBox.y)}/${vh}`);

    // No sideways scrolling on any step we visited last
    check(`${tag} no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));

    check(`${tag} prompt is the last step (no Next)`, (await page.getByRole('button', { name: 'Next' }).count()) === 0 && (await page.locator('progress.bar').evaluate((e) => e.value === e.max)));
    if (!(await page.locator('[data-lesson="l8"]').count())) await page.click('[data-action="lessons"]');
    check(`${tag} where-to-build table on the prompt step`, (await page.locator('table.tools tr').count()) === 4);
    await page.getByRole('button', { name: "I'm done" }).click();
    check(`${tag} I'm done opens saved prompts`, (await page.locator('h1').textContent()) === 'Your saved prompts' && await page.getByRole('button', { name: 'Build another prompt' }).isVisible());

    // Saved list persists across reload, and edit works
    await page.reload();
    await page.click('[data-action="home"]');
    await page.getByRole('link', { name: /Your saved prompts/ }).click();
    check(`${tag} saved prompt listed after reload`, (await page.locator('.saved-item').count()) === 1);
    await page.locator('[data-saved="edit"]').click();
    check(`${tag} edit loads the goal`, (await page.inputValue('#f-goal')) === goals[path]);

    // Delete with inline confirm (no browser dialogs)
    await page.click('[data-action="home"]');
    await page.getByRole('link', { name: /Your saved prompts/ }).click();
    await page.locator('[data-saved="delete"]').click();
    await page.locator('[data-saved="delete-yes"]').click();
    check(`${tag} delete removes it`, (await page.locator('.saved-item').count()) === 0);

    // Language toggle switches the whole page to Spanish, and back
    await page.click('#lang');
    await page.getByRole('button', { name: 'English' }).waitFor();
    check(`${tag} toggle switches to Spanish`, (await page.textContent('h1')) === 'Tus instrucciones guardadas' && await page.locator('#banner').isHidden());
    await page.getByRole('button', { name: 'English' }).click();
    await page.getByRole('button', { name: 'Español' }).waitFor();
    check(`${tag} toggle switches back to English`, (await page.textContent('h1')) === 'Your saved prompts');

    check(`${tag} no console errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
}

// Spanish: a Spanish-language browser gets Spanish by default
for (const [sizeName, viewport] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ viewport, locale: 'es-MX', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  const tag = `[${sizeName} es]`;
  await page.goto(base);
  await page.getByRole('button', { name: 'Empezar' }).waitFor();
  check(`${tag} Spanish by default, no preview note`, await page.locator('#banner').isHidden());
  await page.getByRole('button', { name: 'Empezar' }).click();
  await page.locator('[data-path="automate"]').click();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await page.getByRole('button', { name: 'Usar este' }).click();
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Siguiente' }).click();
  check(`${tag} code-or-AI step in Spanish`, (await page.textContent('h1')).includes('¿Código o IA?'));
  await page.getByRole('button', { name: 'Siguiente' }).click();
  const prompt = await page.textContent('#finalPrompt');
  check(`${tag} prompt in Spanish`, prompt.includes('## Etapa 1: Elegir un método') && prompt.includes('escribe en español') && !prompt.includes('Stage '));
  check(`${tag} no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
  check(`${tag} no page errors`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// Launch checks: content policy, names for every control, and a keyboard-only run
{
  const ctx = await browser.newContext({ viewport: sizes.phone, locale: 'en-GB' });
  await ctx.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI)); });
  const page = await ctx.newPage();
  await page.goto(base);
  await page.getByRole('button', { name: 'Start' }).waitFor();
  // Keyboard only: Tab to Start, Enter, pick a path, type a goal, go on to the method step
  let guard = 0;
  while (!(await page.evaluate(() => document.activeElement?.textContent?.trim() === 'Start')) && guard++ < 15) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.locator('[data-path]').first().waitFor();
  guard = 0;
  while (!(await page.evaluate(() => !!document.activeElement?.dataset?.path)) && guard++ < 15) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  // Tap step by keyboard: Tab to the first option, Space to pick it, then on to Next
  await page.locator('input[data-profile]').first().waitFor();
  guard = 0;
  while (!(await page.evaluate(() => !!document.activeElement?.dataset?.profile)) && guard++ < 15) await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  check('[launch] tap answer by keyboard', await page.locator('input[data-profile]').first().isChecked());
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#f-goal').focus();
  await page.keyboard.type('Keyboard only goal');
  check('[launch] keyboard alone reaches the goal step and types', (await page.inputValue('#f-goal')) === 'Keyboard only goal');
  const unnamed = await page.evaluate(() => [...document.querySelectorAll('button, a, input, textarea, select')]
    .filter((el) => !el.hidden && el.type !== 'hidden' && !(el.getAttribute('aria-label') || el.textContent.trim() || el.labels?.length || el.placeholder)).length);
  check('[launch] every control has a name', unnamed === 0, `${unnamed} unnamed`);
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next' }).click();
  check('[launch] no content-policy violations', (await page.evaluate(() => window.__csp)).length === 0, (await page.evaluate(() => window.__csp)).join(' | '));
  check('[launch] one h1 per screen', (await page.locator('h1').count()) === 1);
  await ctx.close();
}

// Stage 6 round trip: paste the AI's METODO block back into Metodo
{
  const ctx = await browser.newContext({ viewport: sizes.phone, locale: 'en-GB' });
  const page = await ctx.newPage();
  await page.goto(base);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('[data-path="business"]').click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.fill('#f-goal', 'Sell bread');
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next' }).click();
  check('[update] prompt step offers the update box', await page.getByRole('button', { name: 'Paste an update from your AI' }).isVisible());
  await page.getByRole('button', { name: 'Paste an update from your AI' }).click();
  await page.fill('.update-form textarea', 'not an update');
  await page.getByRole('button', { name: 'Update my prompt' }).click();
  check('[update] rejects text without a block', (await page.textContent('.update > .status')).includes("doesn't look like"));
  await page.fill('.update-form textarea', 'Sure! Here it is:\n```\nMETODO\ngoal: Sell sourdough to 20 neighbours every week\nhave: Oven, 200, Saturday stall booked\nwanted: A 4-week test plan\nmethod: Lean Canvas with Lean Startup\n```');
  await page.getByRole('button', { name: 'Update my prompt' }).click();
  check('[update] confirms the update', (await page.textContent('.update > .status')).startsWith('Updated'));
  await page.getByRole('button', { name: "I'm done" }).click();
  check('[update] saved list shows the new goal', (await page.textContent('.saved-item strong')) === 'Sell sourdough to 20 neighbours every week');
  await page.locator('[data-saved="edit"]').click();
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next' }).click();
  const prompt = await page.textContent('#finalPrompt');
  check('[update] new prompt carries the improved answers', prompt.includes('Saturday stall booked') && prompt.includes('**Lean Canvas with Lean Startup**') && prompt.includes('## Stage 6'));
  await page.goto(base); await page.click('[data-action="home"]');
  const savedLink = await page.getByRole('link', { name: /Your saved prompts \(\d+\)/ }).textContent({ timeout: 10000 }).catch(() => '');
  check('[update] still one saved prompt (updated, not duplicated)', savedLink.includes('(1)'), savedLink);
  await ctx.close();
}

// Anonymous counts: capture what the page sends (answered locally, nothing reaches the real counter)
{
  const ctx = await browser.newContext({ viewport: sizes.phone, locale: 'en-GB', permissions: ['clipboard-read', 'clipboard-write'] });
  await ctx.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  const sent = [];
  await ctx.route('**/api/event', (route) => { sent.push(route.request().postData()); route.fulfill({ status: 204 }); });
  const page = await ctx.newPage();
  const goal = 'My secret goal text 12345';
  await page.goto(base + '/?count');
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('[data-path="customers"]').click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.fill('#f-goal', goal);
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Copy prompt' }).click();
  await page.waitForTimeout(300);
  const events = sent.map((x) => JSON.parse(x).e);
  check('[counts] started and copied sent', events.includes('started') && events.includes('copied'), events.join());
  await page.goto(base + '/?count');
  await page.locator('h1').waitFor();
  await page.waitForTimeout(300);
  check('[counts] return visit counted once', sent.filter((x) => JSON.parse(x).e === 'returned').length === 1);
  await page.reload(); await page.waitForTimeout(300);
  check('[counts] not counted twice in a day', sent.filter((x) => JSON.parse(x).e === 'returned').length === 1);
  check('[counts] only event, language and path are sent', sent.every((x) => Object.keys(JSON.parse(x)).join() === 'e,lang,path') && !sent.join().includes('secret'));
  await ctx.close();
  // Global Privacy Control turns counting off
  const ctx2 = await browser.newContext({ viewport: sizes.phone, locale: 'en-GB' });
  await ctx2.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => false }); Object.defineProperty(navigator, 'globalPrivacyControl', { get: () => true }); });
  let gpc = 0; await ctx2.route('**/api/event', (r) => { gpc++; r.fulfill({ status: 204 }); });
  const p2 = await ctx2.newPage();
  await p2.goto(base + '/?count');
  await p2.getByRole('button', { name: 'Start' }).click();
  await p2.waitForTimeout(300);
  check('[counts] Global Privacy Control respected', gpc === 0);
  await ctx2.close();
}

await browser.close();
server?.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
