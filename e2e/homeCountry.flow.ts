import { expect, test, type Page } from '@playwright/test';
import { openAsLearner, progress } from './helpers';

/**
 * Living in one country and working in the other (src/lib/home.ts, 23 December 2026): "Waar woon
 * je?" comes once, right before the first lesson about living, and that lesson is then the one of
 * the country the learner lives in.
 */
const openLesson = async (page: Page, slug: string, extra: Record<string, unknown>) => {
  await openAsLearner(page, extra);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await page.goto(`/?les=${slug}`);
};
/** Picks a card. A tap in the first moment after new cards came is ignored on purpose (Choice.tsx useFreshCards): tap again. */
const pick = (page: Page, card: number) => expect(async () => {
  await page.locator('.home-country .max3-card').nth(card).click({ timeout: 1000 });
  await expect(page.locator('.home-country')).toHaveCount(0, { timeout: 1000 });
}).toPass();
const title = (page: Page) => page.locator('.player');

test('works in Belgium, lives in Zuid-Limburg: the Dutch lesson, with the free advice', async ({ page }) => {
  await openLesson(page, 'insurance', { country: 'be' });
  const ask = page.locator('.home-country');
  await expect(ask).toContainText('Waar woon je?');
  await expect(ask.locator('.max3-card')).toHaveCount(3);
  await pick(page, 1);
  await expect(title(page)).toBeVisible();
  await expect(page.locator('.be-note-border')).toContainText('GrensInfoPunt');
  await expect(page.locator('.be-note-nl')).toHaveCount(0);
  const p = await progress(page);
  expect([p.country, p.home, p.region]).toEqual(['be', 'nl', 'zl']);
  // Never asked again.
  await page.goto('/?les=council');
  await expect(title(page)).toBeVisible();
  await expect(page.locator('.home-country')).toHaveCount(0);
});

test('works in the Netherlands, lives in Belgium: the Belgian lesson; Back from the question goes home', async ({ page }) => {
  await openLesson(page, 'council', { country: 'nl' });
  await expect(page.locator('.home-country')).toBeVisible();
  // The phone's Back: out of the question, no lesson to pause.
  await page.goBack();
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await page.goto('/?les=council');
  await pick(page, 2);
  await expect(title(page)).toBeVisible();
  await expect.poll(() => page.evaluate(() => (history.state as { view: { lessonId?: string } }).view.lessonId)).toBe('be.l.council');
  expect((await progress(page)).home).toBe('be');
});

test('a lesson about work asks nothing', async ({ page }) => {
  await openLesson(page, 'payslip', { country: 'be' });
  await expect(title(page)).toBeVisible();
  await expect(page.locator('.home-country')).toHaveCount(0);
});
