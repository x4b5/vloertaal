import { expect, test, type Page } from '@playwright/test';
import { lessonStep, openAsLearner } from './helpers';

/**
 * Until the service worker runs this page and keeps every app file it loaded (its help
 * language's file too, src/lib/offline.ts warmLanguageCache): then the app opens offline.
 * A lesson also needs the files that come behind the first screen: the sectors' texts and the other
 * word pictures (src/lib/workNeed.ts, src/pictures/wordsRest.ts). So it waits for those to be asked.
 */
async function appKept(page: Page): Promise<void> {
  await expect.poll(() => page.evaluate(async () => {
    if (!navigator.serviceWorker?.controller) return false;
    const files = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => /\/assets\/[^/]+\.js$/.test(u));
    for (const u of files) if (!(await caches.match(u))) return false;
    return files.some((u) => u.includes('/wordsRest-')) && files.some((u) => /\/tr-care-/.test(u));
  }), { timeout: 30_000 }).toBe(true);
}

test('offline, a reload opens the app (and a lesson)', async ({ page, context }) => {
  await openAsLearner(page);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await appKept(page);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  // In the help language (its file came from the phone), and a lesson opens.
  await expect(page.locator('html')).toHaveAttribute('lang', /^tr/);
  await page.locator('.home3 button.bay-card').click();
  await expect(page.locator('.player .lbar')).toBeVisible();
});

test('the current topic is on the phone by default: offline its lesson still has its sound', async ({ page, context }) => {
  await openAsLearner(page);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  // "Lessen bewaren" is on without asking (src/lib/offline.ts offlineAuto): the topic is saved.
  await page.waitForFunction(() => Boolean(JSON.parse(localStorage.getItem('vloertaal:offline') ?? '{}').units?.['u.firstday']), undefined, { timeout: 45_000, polling: 250 });
  await appKept(page);
  await context.setOffline(true);
  await page.reload();
  await page.locator('.home3 button.bay-card').click();
  await expect(page.locator('.player .lbar')).toBeVisible();
  // The first word's clip comes from the phone (the service worker answers from the saved topic).
  const clip = await page.evaluate(async () => {
    const res = await fetch('./audio-el/thijmen/w.hallo.mp3').catch(() => null);
    return res ? { ok: res.ok, size: (await res.blob()).size } : null;
  });
  expect(clip?.ok).toBe(true);
  expect(clip?.size).toBeGreaterThan(1000);
  // A few steps: never the line "Geen internet" (nothing of this topic needs the network).
  for (let i = 0; i < 6; i++) await lessonStep(page);
  await expect(page.locator('.sound-note-net')).toHaveCount(0);
});

test('offline after a first visit, a lesson of another sector opens too, in the help language', async ({ page, context }) => {
  // A Productie learner; the greenhouse lesson (Tuinbouw) needs that sector's file of the help
  // language's work translations (scripts/workSectors.ts), which comes after the first screen.
  await openAsLearner(page, { sector: 'production' });
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  // Every sector file of Turkish (one per sector of src/content/sectors.ts) loaded in the background.
  await expect.poll(() => page.evaluate(() => new Set(performance.getEntriesByType('resource').map((e) => e.name).filter((u) => /\/assets\/tr-[a-z]+-[\w-]{8}\.js$/.test(u))).size), { timeout: 30_000 }).toBeGreaterThanOrEqual(16);
  await appKept(page);
  await context.setOffline(true);
  await page.goto('/?les=harvest');
  await expect(page.locator('.player .lbar')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', /^tr/);
  // No help text in English: the lesson's Turkish came from the phone.
  await expect(page.locator('.player .bi > .bi-en[lang="en"]')).toHaveCount(0);
});

test('a topic saved with an older recording is saved again, and plays the new one', async ({ page, context }) => {
  await openAsLearner(page);
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('vloertaal:offline') ?? '{}').units?.['u.firstday'] as { urls: string[]; index?: string } | undefined);
  await expect.poll(saved, { timeout: 45_000 }).toBeTruthy();
  const { urls, index } = (await saved())!;
  const clip = urls.find((u) => u.includes('/thijmen/w.hallo.mp3'))!;
  expect(clip).toMatch(/\?v=/);
  // As a phone from before 22 December 2026 has it: this clip without a version, with other sound.
  await page.evaluate(async (clip) => {
    const cache = await caches.open('vloertaal-offline-v1');
    await cache.delete(clip);
    await cache.put(clip.split('?')[0], new Response('old take', { headers: { 'Content-Type': 'audio/mpeg' } }));
    const s = JSON.parse(localStorage.getItem('vloertaal:offline')!);
    const u = s.units['u.firstday'];
    u.urls = u.urls.map((x: string) => (x === clip ? x.split('?')[0] : x));
    delete u.index;
    localStorage.setItem('vloertaal:offline', JSON.stringify(s));
  }, clip);
  await page.reload();
  await expect.poll(async () => (await saved())?.index, { timeout: 30_000 }).toBe(index);
  await context.setOffline(true);
  const size = await page.evaluate(async (u) => (await (await fetch(u)).blob()).size, clip);
  expect(size).toBeGreaterThan(1000);
  expect(await page.evaluate(async (u) => Boolean(await (await caches.open('vloertaal-offline-v1')).match(u.split('?')[0])), clip)).toBe(false);
});
