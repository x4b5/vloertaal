import { expect, test, type Page } from '@playwright/test';
import { lessonStep, openAsLearner, progress, tapUntilChanged } from './helpers';

/**
 * "Het verhaal" (src/lib/verhaal.ts, src/components/Verhaal.tsx, 22 December 2026): after the first
 * practice of the day a part, before the day streak; read, it waits on the Hulp tab.
 */
const pad = (n: number) => String(n).padStart(2, '0');
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const words = ['w.hallo', 'w.goedemorgen', 'w.dankjewel', 'w.ja', 'w.nee'];

/** Today's review of a learner who practised on an earlier day (no part on the first day), stopped at the rest halfway: the shortest way to a result. */
async function review(page: Page, story: unknown): Promise<string> {
  const today = key(new Date());
  await openAsLearner(page, { completed: { 'l.hello': { best: 1, times: 1 } }, cards: Object.fromEntries(words.map((id) => [id, { box: 1, due: today }])), lastDay: '2020-01-01', story });
  await tapUntilChanged(page, page.locator('.home3 .daily-due'));
  const done = page.locator('.breather-done');
  for (let i = 0; i < 60 && !(await done.isVisible()); i++) await lessonStep(page);
  await expect(async () => {
    if (await done.isVisible()) await done.click();
    await expect(page.locator('.result-screen')).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15_000 });
  await tapUntilChanged(page, page.locator('.result-screen .result-go'));
  return today;
}

test('the first part after the review: read to its end, then the day streak, then on the Hulp tab', async ({ page }) => {
  test.setTimeout(120_000);
  const today = await review(page, null);
  await expect(page.locator('.story-cover')).toContainText('Deel 1 van 10');
  // In the help language (Turkish): its texts are a file of their own, here in time.
  await expect(page.locator('.story-cover')).toContainText('Bölüm 1 / 10');
  const go = page.locator('.story-go');
  await tapUntilChanged(page, go);
  for (let i = 0; i < 6 && !(await page.locator('.story-choices').isVisible()); i++) await tapUntilChanged(page, go);
  await expect(go).toHaveCount(0);
  // Another line than the one that fits: that one is shown, and the story goes on.
  await tapUntilChanged(page, page.locator('.story-choices .choice').nth(1));
  await expect(page.locator('.story-choices .choice.reveal')).toHaveCount(1);
  await tapUntilChanged(page, go);
  await expect(page.locator('.story-end')).toBeVisible();
  expect((await progress(page)).story).toEqual({ n: 1, day: today });
  await tapUntilChanged(page, go);
  await expect(page.locator('.milestone-screen')).toBeVisible();
  // A reload: not the story again, and the part is in the list.
  await page.goto('/');
  await expect(page.locator('.home3')).toBeVisible();
  await page.locator('.bottom-nav button').nth(1).click();
  await page.locator('.story-link').click();
  await expect(page.locator('.story-list .hub-card')).toHaveCount(1);
  await page.locator('.story-list .hub-card').click();
  await expect(page.locator('.story-cover')).toContainText('Het briefje');
  await expect(page.locator('.story-later')).toHaveCount(0);
});

test('"Later": the day streak at once, and the same part waits for the next day', async ({ page }) => {
  test.setTimeout(120_000);
  const today = await review(page, { n: 3, day: '2020-01-01' });
  await expect(page.locator('.story-cover')).toContainText('Deel 4 van 10');
  await tapUntilChanged(page, page.locator('.story-later'));
  await expect(page.locator('.milestone-screen')).toBeVisible();
  expect((await progress(page)).story).toEqual({ n: 3, day: today });
});
