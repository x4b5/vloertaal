import { readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { openAsLearner, playSteps } from './helpers';

/**
 * A new version deployed while the app is on the phone (src/lib/appUpdate.ts, public/sw.js): the
 * phone keeps the version it has until a calm moment, never reloads in a lesson, then runs the new
 * one, also offline. And a file that does not come shows "Try again", never a blank page.
 *
 * The "new version" is this build with another start file: a page that names
 * assets/index-e2eNewV1.js, a file that sets a mark and imports the real start file (so the app
 * stays one copy of itself), and a sw.js with another BUILD that lists that file too. For the
 * browser and the app that is a deploy: another page, another start file, another worker. A small
 * server of its own serves dist/ and, once `deployed` is set, those three instead (the browser
 * asks for sw.js itself, outside what a test can route).
 */

const NEW_ENTRY = 'assets/index-e2eNewV1.js';
const NEW_BUILD = 'e2e0new0v001';
const SITE_PORT = Number(process.env.E2E_PORT ?? 4317) + 61;
const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };

let deployed = false;

/** What the server answers instead of dist/ once the new version is out. */
function newVersion(): Record<string, { type: string; body: string }> {
  const html = readFileSync('dist/index.html', 'utf8');
  const entry = /<script type="module"[^>]* src="\.\/(assets\/index-[\w-]+\.js)"/.exec(html)?.[1];
  if (!entry) throw new Error('no start file in dist/index.html');
  const page = { type: TYPES['.html'], body: html.replace(`src="./${entry}"`, `src="./${NEW_ENTRY}"`) };
  const sw = readFileSync('dist/sw.js', 'utf8')
    .replace(/^const BUILD = '[^']*';$/m, `const BUILD = '${NEW_BUILD}';`)
    .replace(/^const FILES = \[/m, `const FILES = ["./${NEW_ENTRY}",`);
  return {
    '/': page,
    '/index.html': page,
    '/sw.js': { type: TYPES['.js'], body: sw },
    [`/${NEW_ENTRY}`]: { type: TYPES['.js'], body: `window.__newVersion = true;\nimport './${entry.slice('assets/'.length)}';\n` },
  };
}

let server: Server | undefined;

/** dist/ as the host serves it (a missing file: 404), with the new version's files once deployed. */
function serveSite(): Promise<void> {
  server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    const over = deployed ? newVersion()[path] : undefined;
    if (over) {
      res.writeHead(200, { 'Content-Type': over.type, 'Cache-Control': 'no-cache' });
      res.end(over.body);
      return;
    }
    let file = join('dist', normalize(path));
    try {
      if (statSync(file).isDirectory()) file = join(file, 'index.html');
      const body = readFileSync(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      res.end('not found');
    }
  });
  return new Promise((done) => server!.listen(SITE_PORT, '127.0.0.1', done));
}

/** The phone checks for a new worker (as it does when the app opens) and the new one takes over. */
async function newWorkerTakesOver(page: Page): Promise<void> {
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r?.update()));
  await expect.poll(() => page.evaluate(async (b) => {
    const reg = await navigator.serviceWorker.getRegistration();
    return !reg?.installing && !reg?.waiting && (await caches.keys()).includes(`vloertaal-app-${b}`) && Boolean(navigator.serviceWorker.controller);
  }, NEW_BUILD), { timeout: 30_000 }).toBe(true);
}

const runningEntry = (page: Page) => page.evaluate(() => document.querySelector('script[type="module"][src*="assets/index-"]')?.getAttribute('src') ?? '');
// (False while the page is reloading.)
const isNewVersion = (page: Page) => page.evaluate(() => Boolean((window as unknown as { __newVersion?: boolean }).__newVersion)).catch(() => false);

/** Until the service worker runs this page and keeps every app file it loaded (as e2e/offline.flow.ts). */
async function appKept(page: Page): Promise<void> {
  await expect.poll(() => page.evaluate(async () => {
    if (!navigator.serviceWorker?.controller) return false;
    const files = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => /\/assets\/[^/]+\.js$/.test(u));
    for (const u of files) if (!(await caches.match(u))) return false;
    return files.length > 0;
  }), { timeout: 30_000 }).toBe(true);
}

/** The app comes back into view (the phone's screen on again): the moment it checks. */
const backInView = (page: Page) => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

test.describe('a deploy', () => {
  // One server for these tests: in one worker, one at a time.
  test.describe.configure({ mode: 'serial' });
  test.use({ baseURL: `http://127.0.0.1:${SITE_PORT}` });
  test.beforeAll(serveSite);
  test.afterAll(() => new Promise<void>((done) => (server ? server.close(() => done()) : done())));
  test.beforeEach(() => { deployed = false; });

  test('a new version: never in a lesson, after it the new one, also offline', async ({ page, context }) => {
    test.setTimeout(120_000);
    await openAsLearner(page);
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
    await appKept(page);
    // A returning learner: the app opens from the phone, its worker in charge from the start.
    await page.goto('/');
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
    const before = await runningEntry(page);
    await page.locator('.home3 button.bay-card').click();
    await playSteps(page, 2);
    const at = await page.locator('.player-top .lbar').getAttribute('aria-valuenow');
    await page.evaluate(() => { (window as unknown as { __sameTab: boolean }).__sameTab = true; });

    deployed = true;
    await newWorkerTakesOver(page);
    await backInView(page);
    // Still the same lesson in the same tab: no reload in a lesson.
    await page.waitForTimeout(2000);
    expect(await page.evaluate(() => (window as unknown as { __sameTab?: boolean }).__sameTab)).toBe(true);
    await expect(page.locator('.player .lbar')).toBeVisible();
    expect(await page.locator('.player-top .lbar').getAttribute('aria-valuenow')).toBe(at);

    // Out of the lesson (Pause, Stop): the home is a calm moment, the new version loads.
    await page.locator('.player-top .lesson-close').click();
    await page.locator('.pause-sheet .sheet-stop').click();
    await expect.poll(() => isNewVersion(page), { timeout: 30_000 }).toBe(true);
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
    expect(await runningEntry(page)).toBe(`./${NEW_ENTRY}`);
    expect(before).not.toBe(`./${NEW_ENTRY}`);
    // The lesson's place survived the reload (the home offers to go on).
    await expect(page.locator('.home3 .bay-restart')).toBeVisible();

    // Offline after the update: the new version opens from the phone, and a lesson with it.
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
    expect(await runningEntry(page)).toBe(`./${NEW_ENTRY}`);
    await expect(page.locator('html')).toHaveAttribute('lang', /^tr/);
    await page.locator('.home3 button.bay-card').click();
    await expect(page.locator('.player .lbar')).toBeVisible();
  });

  test('a new version during a first visit: the home loads it too', async ({ page }) => {
    // The page started without a worker (a first visit): its own first worker taking over does not
    // count, the next one (a deploy) does (src/lib/appUpdate.ts watchForUpdates).
    await openAsLearner(page);
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
    await appKept(page);
    deployed = true;
    await newWorkerTakesOver(page);
    await backInView(page);
    await expect.poll(() => isNewVersion(page), { timeout: 30_000 }).toBe(true);
    await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  });
});

test('the start file does not come: the splash says so, with Try again', async ({ page, context }) => {
  await context.route(/\/assets\/index-[\w-]+\.js$/, (route) => route.abort());
  await openAsLearner(page);
  await expect(page.locator('.boot-splash .boot-retry')).toBeVisible();
  await expect(page.locator('.boot-splash .boot-failed')).toContainText('Niet geladen');
  // In the help language too (Turkish, src/i18n/meta.ts).
  await expect(page.locator('.boot-splash .boot-failed [lang="tr"]')).toBeVisible();
  await context.unroute(/\/assets\/index-[\w-]+\.js$/);
  await page.locator('.boot-splash .boot-retry').click();
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
});

test('the start file comes but breaks while it runs: "Er ging iets mis", with Try again', async ({ page, context }) => {
  // An old browser that cannot read the file, a module that throws at load: React never draws.
  await context.route(/\/assets\/index-[\w-]+\.js$/, (route) => route.fulfill({ contentType: 'text/javascript', body: 'throw new Error("e2e: broken start file");' }));
  await openAsLearner(page);
  await expect(page.locator('.boot-splash .boot-retry')).toBeVisible();
  await expect(page.locator('.boot-splash .boot-failed')).toContainText('Er ging iets mis');
  await expect(page.locator('.boot-splash .boot-failed [lang="tr"]')).toBeVisible();
  await context.unroute(/\/assets\/index-[\w-]+\.js$/);
  await page.locator('.boot-splash .boot-retry').click();
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
});

test('a help-language sector file that does not come: Try again, not a blank page', async ({ page, context }) => {
  // The greenhouse lesson needs every sector file of the help language (src/lib/workNeed.ts).
  await context.route(/\/assets\/tr-horticulture-[\w-]+\.js$/, (route) => route.abort());
  await openAsLearner(page);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await page.goto('/?les=harvest');
  await expect(page.locator('.boot-splash .boot-retry')).toBeVisible({ timeout: 20_000 });
  await context.unroute(/\/assets\/tr-horticulture-[\w-]+\.js$/);
  await page.locator('.boot-splash .boot-retry').click();
  await expect(page.locator('.player .lbar, .home3 button.bay-card').first()).toBeVisible({ timeout: 20_000 });
});
