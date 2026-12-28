import { expect, test } from '@playwright/test';
import { lessonPlace, lessonStep, openAsLearner } from './helpers';

/**
 * Every step of a lesson on one screen, nothing to scroll to (Xavier, 25 December 2026): an iPhone
 * with the browser's bars (his own, 393 × 646) and the smallest one still in use (375 × 553).
 * And a laptop with the browser's bars and a larger one: the drawings take the room that is left
 * (28 December 2026, src/components/FitScreen.ts), and still nothing to scroll to.
 */
for (const [width, height] of [[393, 646], [375, 553], [1366, 650], [1440, 800]] as const) {
  test(`a lesson never needs scrolling at ${width} × ${height}`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.setViewportSize({ width, height });
    await openAsLearner(page);
    await page.locator('.home3 button.bay-card').click();
    await expect(page.locator('.player .lbar')).toBeVisible();
    // The first word's drawing: 140 px was its one size before.
    if (width !== 375) await expect.poll(async () => (await page.locator('.intro-card svg.emoji-xl').boundingBox())?.width ?? 0).toBeGreaterThan(width > 700 ? 220 : 150);
    for (let n = 0; n < 60 && (await lessonPlace(page)) < 9; n++) {
      // (A new screen is measured in the frame it comes in; the feedback label within a second.)
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight), { message: `step ${await lessonPlace(page)}`, timeout: 3000 })
        .toBeLessThanOrEqual(1);
      await lessonStep(page);
    }
    expect(await lessonPlace(page)).toBeGreaterThanOrEqual(9);
  });
}
