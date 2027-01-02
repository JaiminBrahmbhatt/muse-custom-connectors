// UI tests for the built site. Serves ../../docs on localhost by default
// (VM Chromium cannot tunnel through the egress proxy to live URLs).
// Set UI_BASE_URL=https://muse-custom-connectors.vercel.app to run the
// same checks against the live site instead.
// Run: npm run test:ui   (needs: npx playwright-core install chromium,
// or an existing Playwright Chromium in ~/.cache/ms-playwright)
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let base = process.env.UI_BASE_URL?.replace(/\/$/, '');
let server = null;
if (!base) {
  const root = join(here, '..', '..', 'docs');
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.ico': 'image/x-icon', '.txt': 'text/plain', '.xml': 'application/xml',
    '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
  server = createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = normalize(join(root, p));
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
    res.end(readFileSync(f));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
}
console.log(`UI tests against ${base}`);

const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const DESKTOP = { viewport: { width: 1280, height: 900 } };

let passed = 0, failed = 0;
const pageErrors = [];
async function test(name, fn) {
  try { await fn(); passed++; console.log(`PASS ${name}`); }
  catch (e) { failed++; console.log(`FAIL ${name}\n  ${String(e.message || e).split('\n')[0]}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

const browser = await chromium.launch(
  base.includes('127.0.0.1') ? { args: ['--no-proxy-server'] } : {});
async function newPage(opts) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => pageErrors.push(`${page.url()} ${e}`));
  return { ctx, page };
}
const visible = async (loc) => loc.first().isVisible().catch(() => false);
async function goto(page, path) {
  const res = await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 45000 });
  assert(res && res.ok(), `${path} returned ${res && res.status()}`);
  await page.waitForTimeout(300);
}
async function chrome(page, label) {
  const counts = await page.evaluate(() => ({
    headers: document.querySelectorAll('header').length,
    footers: document.querySelectorAll('footer').length,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  }));
  assert(counts.headers === 1, `${label}: ${counts.headers} headers`);
  assert(counts.footers === 1, `${label}: ${counts.footers} footers`);
  assert(!counts.overflowX, `${label}: horizontal overflow`);
}

await test('homepage loads with header, footer, search (phone)', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/');
  assert((await page.title()).includes('Muse'), 'title missing Muse');
  await chrome(page, 'home phone');
  assert(await visible(page.locator('input[type="search"]')), 'search input not visible');
  const rows = await page.locator('a[href^="/connectors/"]:visible').count();
  assert(rows > 0, 'no connector rows visible');
  await ctx.close();
});

await test('search filters the connector list', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/');
  await page.locator('input[type="search"]').fill('Motion UI Kit');
  await page.waitForTimeout(600);
  assert(await visible(page.locator('a[href="/connectors/motion-ui-kit/"]')), 'match hidden after search');
  assert(!(await visible(page.locator('a[href="/connectors/immich/"]'))), 'non-match still visible after search');
  await ctx.close();
});

await test('topics narrow the list, and clearing shows every app again', async () => {
  const { ctx, page } = await newPage(DESKTOP);
  await goto(page, '/');
  const shown = () => page.locator('.list li:not([hidden])').count();
  const all = await shown();
  await page.locator('[data-topic="food"]').click();
  const food = await shown();
  assert(food > 0 && food < all, `food shows ${food} of ${all}`);
  assert(await visible(page.locator('.list a[href="/connectors/o-doordash/"]')), 'DoorDash missing from Food');
  await page.locator('.found button').click();
  assert(await shown() === all, 'clearing did not bring every app back');
  await ctx.close();
});

await test('phone tap opens the connector page', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/');
  await page.locator('input[type="search"]').fill('Motion UI Kit');
  await page.waitForTimeout(600);
  await page.locator('a[href="/connectors/motion-ui-kit/"]').first().click();
  await page.waitForURL('**/connectors/motion-ui-kit/', { timeout: 15000 });
  assert(await visible(page.getByRole('heading', { name: 'Motion UI Kit' })), 'connector heading missing');
  await ctx.close();
});

await test('direct community page: chrome, buttons, footer below content', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/connectors/motion-ui-kit/');
  await chrome(page, 'motion phone');
  for (const label of ['Open in Muse', 'Copy prompt', 'Share', 'Back to list'])
    assert(await visible(page.getByText(label, { exact: true })), `${label} not visible`);
  const order = await page.evaluate(() => {
    const main = document.querySelector('main'), footer = document.querySelector('footer');
    return !!(main && footer &&
      (main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  assert(order, 'footer is not after main in document order');
  await ctx.close();
});

await test('direct official page: 1Password connect + share', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/connectors/o-1password/');
  await chrome(page, '1password phone');
  assert(await visible(page.getByRole('heading', { name: '1Password' })), 'heading missing');
  assert(await visible(page.getByText('Connect in Muse', { exact: true })), 'Connect button missing');
  assert(await visible(page.getByText('Share', { exact: true })), 'Share missing');
  await ctx.close();
});

await test('changelog page: shared header, current link marked', async () => {
  const { ctx, page } = await newPage(PHONE);
  await goto(page, '/changelog/');
  await chrome(page, 'changelog phone');
  const current = await page.locator('header a[aria-current="page"]').first().textContent();
  assert(current.trim() === 'Changelog', `aria-current is "${current}"`);
  await ctx.close();
});

await test('theme choice persists across reload', async () => {
  const { ctx, page } = await newPage(DESKTOP);
  await goto(page, '/');
  await page.getByRole('button', { name: 'Theme' }).first().click();
  await page.locator('[data-mode-choice="dark"]').first().click();
  await page.waitForTimeout(300);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark',
    'dark mode not applied');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark',
    'dark mode not persisted after reload');
  await ctx.close();
});

await test('no horizontal overflow on desktop pages', async () => {
  const { ctx, page } = await newPage(DESKTOP);
  for (const path of ['/', '/connectors/motion-ui-kit/', '/changelog/']) {
    await goto(page, path);
    await chrome(page, `desktop ${path}`);
  }
  await ctx.close();
});

await test('no page errors anywhere', async () => {
  assert(pageErrors.length === 0, pageErrors.join(' | '));
});

await browser.close();
server?.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
