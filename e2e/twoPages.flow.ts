import { expect, test } from '@playwright/test';
import { openAsLearner, progress, tapUntilChanged } from './helpers';

/** The app open twice on one phone: a setting changed in the older page keeps the lessons done in the newer one. */
test('two pages of the app: the older one does not wipe what the newer one learned', async ({ page, context }) => {
  await openAsLearner(page);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  const second = await context.newPage();
  // What the second page does is written by hand, so from a page of the site without the app in it.
  await second.goto('/privacy/index.html');
  // A lesson finished there (saved as the app does; the first page hears of it).
  await second.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('vloertaal:v1')!);
    localStorage.setItem('vloertaal:v1', JSON.stringify({ ...p, xp: 99, completed: { 'l.greet': { best: 1, times: 1 } } }));
  });
  await page.bringToFront();
  await page.locator('nav button').nth(2).click();
  await page.getByRole('button', { name: /Lessen/ }).first().click();
  await page.getByRole('button', { name: /Tekstgrootte/ }).click();
  // (A tap just after the page opens is ignored: tapped again until it counts.)
  await tapUntilChanged(page, page.getByRole('radio', { name: 'Büyük', exact: true }));
  await expect.poll(async () => (await progress(page)).textSize).toBe('large');
  expect(await progress(page)).toMatchObject({ xp: 99, completed: { 'l.greet': { best: 1 } } });
});
