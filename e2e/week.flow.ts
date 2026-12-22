import { expect, test, type Locator } from '@playwright/test';
import { answerReadEasy, finishLesson, openAsLearner, progress, tapUntilChanged } from './helpers';

/** Taps until the next screen is there: the page drops a tap in its first 600 ms (a double tap of the screen before). */
const tapTo = (button: Locator, next: Locator) => expect(async () => {
  if (!(await next.isVisible())) await button.click({ timeout: 1000 });
  await expect(next).toBeVisible({ timeout: 1000 });
}).toPass({ timeout: 15_000 });

/** "Weekopdracht" (src/lib/week.ts, 22 December 2026): the coach's link, the lesson, the sentence, the group. */
test('a coach’s link: the lesson, "Ja, gelukt", tell the group; it waits on the Hulp tab', async ({ page }) => {
  test.setTimeout(180_000);
  await openAsLearner(page);
  await page.goto('/?week=payslip&via=week');
  await expect(page).not.toHaveURL(/week=payslip/);
  await tapTo(page.locator('.week-page .week-do'), page.locator('.player .lbar'));
  await finishLesson(page);
  expect(Object.keys((await progress(page)).completed)).toContain('l.payslip');
  // Back at the start of the app: the line under the next lesson, or the row on the Hulp tab.
  await page.goto('/');
  await expect(page.locator('.home3')).toBeVisible();
  await page.locator('.bottom-nav button').nth(1).click();
  await page.locator('.week-link').click();
  await tapTo(page.locator('.week-page .week-yes'), page.locator('.week-tell'));
  expect((await progress(page)).gelukt).toHaveLength(1);
  // Said: no line on the home any more.
  await page.locator('.bottom-nav button').first().click();
  await expect(page.locator('.home3')).toBeVisible();
  await expect(page.locator('.week-line, .week-page')).toHaveCount(0);
});

test('a new learner: the first run, then the task; "Back" leaves the home with its line', async ({ page }) => {
  await page.goto('/?week=payslip&via=week');
  await tapUntilChanged(page, page.locator('.onb-lang-list .lang-btn', { hasText: 'Türkçe' }));
  await answerReadEasy(page);
  await tapUntilChanged(page, page.locator('.sector-group-row[data-group="none"]'));
  await tapUntilChanged(page, page.locator('.country-screen .max3-card').first());
  await tapUntilChanged(page, page.locator('.one-phone .one-phone-ok'));
  await expect(page.locator('.week-page')).toContainText('Haftanın görevi');
  await page.locator('.week-page .chrome-back').click();
  await expect(page.locator('.home3 .week-line')).toBeVisible();
});

test('the coach makes one: topic, sentence, message', async ({ page }) => {
  await openAsLearner(page);
  await page.goto('/#begeleiders');
  await page.locator('.pro-drawer summary').first().click();
  await page.locator('#week-unit').selectOption({ label: 'Loon' });
  await page.locator('.week-choice input').nth(1).check();
  await expect(page.locator('.week-message')).toContainText('Weekopdracht: Loon');
  await expect(page.locator('.week-message')).toContainText('week=extra&via=week');
});
