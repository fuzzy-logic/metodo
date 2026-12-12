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

    // Goal is required
    await page.getByRole('button', { name: 'Next' }).click();
    check(`${tag} goal required`, await page.getByRole('alert').isVisible());
    await page.fill('#f-goal', goals[path]);

    // Live prompt panel shows the goal (open it on phones)
    if (sizeName === 'phone') await page.click('#togglePrompt');
    check(`${tag} live panel shows goal`, (await page.textContent('#promptLive')).includes(goals[path]));
    if (sizeName === 'phone') await page.click('#togglePrompt');

    await page.getByRole('button', { name: 'Next' }).click();          // -> have
    await page.getByRole('button', { name: 'Use this' }).click();      // example
    check(`${tag} example fills field`, (await page.inputValue('#f-have')).length > 10);
    await page.getByRole('button', { name: 'Next' }).click();          // -> method
    check(`${tag} method step shows lessons 2 and 3`, (await page.locator('[data-lesson]').evaluateAll((els) => els.map((e) => e.dataset.lesson).join())) === 'l2,l3');
    const more = page.locator('[data-lesson="l2"] details.more');
    await more.locator('summary').click();
    check(`${tag} Learn more opens with example`, await more.locator('.example-table').isVisible());
    const shortlist = await page.locator('.methods li').count();
    check(`${tag} method shortlist shown`, shortlist >= 3, `${shortlist} methods`);
    if (path === 'business') {                                          // named method branch
      await page.check('input[value="yes"]');
      await page.fill('#f-method', 'Lean Canvas with Lean Startup');
    }
    await page.getByRole('button', { name: 'Next' }).click();          // -> wanted
    await page.fill('#f-wanted', 'A simple plan.');
    await page.getByRole('button', { name: 'Next' }).click();
    if (path === 'automate') {
      check(`${tag} code-or-AI step shown`, (await page.textContent('h1')).includes('Code or AI'));
      await page.getByRole('button', { name: 'Next' }).click();
    }

    // Prompt step
    const prompt = await page.textContent('#finalPrompt');
    check(`${tag} prompt has goal`, prompt.includes(goals[path]));
    check(`${tag} prompt has no unfilled placeholders`, !/\{\{\w+\}\}/.test(prompt));
    check(`${tag} method preference in prompt`, path === 'business'
      ? prompt.includes('**Lean Canvas with Lean Startup**\n') || prompt.includes(': **Lean Canvas with Lean Startup**')
      : prompt.includes('No, choose one for me'));
    await page.getByRole('button', { name: 'Copy prompt' }).click();
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    check(`${tag} copy puts prompt on clipboard`, clip === prompt);
    check(`${tag} three AI links`, (await page.locator('a[data-open]').count()) === 3);

    // No sideways scrolling on any step we visited last
    check(`${tag} no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));

    await page.getByRole('button', { name: 'Next' }).click();          // -> done
    check(`${tag} done step lists tool categories`, (await page.locator('table.tools tr').count()) === 4);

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

    // Language switch falls back to English with a note until Spanish exists
    await page.click('#lang');
    const noted = await page.locator('#banner').waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false);
    check(`${tag} Spanish switch shows note`, noted && (await page.evaluate(() => document.documentElement.lang)) === 'es');

    check(`${tag} no console errors`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
}

// Spanish, opened with the review link (hidden from normal visitors until a native speaker approves it)
for (const [sizeName, viewport] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ viewport, locale: 'es-MX', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  const tag = `[${sizeName} es-review]`;
  await page.goto(base + '/?review');
  await page.getByRole('button', { name: 'Empezar' }).waitFor();
  await page.locator('#banner').waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  check(`${tag} Spanish shown with review note`, await page.getByRole('button', { name: 'Empezar' }).isVisible() && await page.locator('#banner').isVisible());
  await page.getByRole('button', { name: 'Empezar' }).click();
  await page.locator('[data-path="automate"]').click();
  await page.getByRole('button', { name: 'Usar este' }).click();
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Siguiente' }).click();
  check(`${tag} code-or-AI step in Spanish`, (await page.textContent('h1')).includes('¿Código o IA?'));
  await page.getByRole('button', { name: 'Siguiente' }).click();
  const prompt = await page.textContent('#finalPrompt');
  check(`${tag} prompt in Spanish`, prompt.includes('## Etapa 1: Elegir un método') && prompt.includes('escribe en español') && !prompt.includes('Stage '));
  check(`${tag} no horizontal overflow`, !(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
  check(`${tag} no page errors`, errors.length === 0, errors.join(' | '));
  await ctx.close();
  // Without the review link, a Spanish browser still gets English plus the 'coming soon' note
  const ctx2 = await browser.newContext({ viewport, locale: 'es-MX' });
  const p2 = await ctx2.newPage();
  await p2.goto(base);
  await p2.getByRole('button', { name: 'Start' }).waitFor();
  await p2.locator('#banner').waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  check(`[${sizeName} es-public] Spanish hidden without review link`, await p2.getByRole('button', { name: 'Start' }).isVisible() && await p2.locator('#banner').isVisible());
  await ctx2.close();
}

await browser.close();
server?.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
