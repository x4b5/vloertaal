import { expect, test } from '@playwright/test';
import { finishLesson, openAsLearner, tapUntilChanged } from './helpers';

/**
 * Day 2 (the UX round, 19 December 2026): "Herhaal vandaag" fills the home, so the start test's
 * line under the next lesson had no room and "Wat ken je al?" never came. Now it follows the
 * review's result, as one question (src/App.tsx toetsAfterReview).
 */
test('day 2: after "Herhaal vandaag" the start test is offered', async ({ page }) => {
  test.setTimeout(240_000);
  const day1 = new Date();
  day1.setHours(10, 0, 0, 0);
  await page.clock.install({ time: day1 });
  // The test not yet done nor put off: it is due after the first lesson.
  await openAsLearner(page, { toets: { v: 1 } });
  await page.locator('.home3 button.bay-card').click();
  await finishLesson(page);
  // The next day: the review of lesson 1's words is due.
  await page.clock.setSystemTime(new Date(day1.getTime() + 24 * 3600 * 1000));
  await page.goto('/');
  await tapUntilChanged(page, page.locator('.home3 .daily-card').first());
  // "Gelukt?" comes first when the result asked to try a sentence at work: "Nog niet" starts the review.
  const notYet = page.locator('.gelukt-page .notice-more');
  await page.locator('.gelukt-page, .player .lbar').first().waitFor();
  if (await notYet.isVisible()) await tapUntilChanged(page, notYet);
  await finishLesson(page);
  await tapUntilChanged(page, page.locator('.result-screen .result-go'));
  // On through the screens after the result (the day streak), to the test's question.
  const offer = page.locator('.toets-offer-page');
  for (let i = 0; i < 6 && !(await offer.isVisible()); i++) {
    const on = page.locator('.milestone-screen .btn-primary, .milestone-screen .btn-go').first();
    await page.locator('.toets-offer-page, .milestone-screen, .home3').first().waitFor();
    if (await offer.isVisible()) break;
    if (await on.isVisible()) await tapUntilChanged(page, on);
  }
  await expect(offer).toBeVisible();
  await expect(offer.locator('.toets-do')).toBeVisible();
});
