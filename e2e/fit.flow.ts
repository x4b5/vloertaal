import { expect, test } from '@playwright/test';
import { lessonPlace, lessonStep, openAsLearner, tapUntilChanged } from './helpers';

test('on a high laptop window Continue stands right under the word card, and stays there', async ({ page }) => {
  await page.setViewportSize({ width: 1300, height: 1200 });
  await openAsLearner(page);
  await page.locator('.home3 button.bay-card').click();
  const go = page.locator('.player-foot .btn-go');
  const card = page.locator('.player .intro-card');
  await expect(go).toBeVisible();
  const gap = async () => { const [g, c] = [await go.boundingBox(), await card.boundingBox()]; return Math.round(g!.y - c!.y - c!.height); };
  await expect.poll(gap).toBeLessThanOrEqual(48);
  expect(await gap()).toBeGreaterThan(8);
  // "Luister" becomes "Verder" in the same place.
  await page.evaluate(() => document.fonts.ready);
  const y = (await go.boundingBox())!.y;
  await tapUntilChanged(page, go);
  await expect(go).not.toHaveAttribute('aria-disabled', 'true', { timeout: 20_000 });
  expect(Math.abs((await go.boundingBox())!.y - y)).toBeLessThanOrEqual(1);
});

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
    if (width !== 375) await expect.poll(async () => (await page.locator('.intro-card svg.emoji-xl').boundingBox())?.width ?? 0).toBeGreaterThan(width > 700 ? 220 : 200);
    for (let n = 0; n < 60 && (await lessonPlace(page)) < 9; n++) {
      // (A new screen is measured in the frame it comes in; the feedback label within a second.)
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight), { message: `step ${await lessonPlace(page)}`, timeout: 3000 })
        .toBeLessThanOrEqual(1);
      // Four text sizes on a wide screen (src/tekst.css); the stamp's own letters are a drawing.
      if (width >= 760) {
        const other = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.player *')]
          .filter((el) => !el.closest('svg, .stamp-word, .sr-only') && el.checkVisibility()
            && [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && /[\p{L}\d]/u.test(n.textContent ?? '')))
          .filter((el) => ![16, 20, 22, 32].includes(parseFloat(getComputedStyle(el).fontSize)))
          .map((el) => `${getComputedStyle(el).fontSize} ${el.className}: ${el.textContent}`));
        expect(other, `step ${await lessonPlace(page)}`).toEqual([]);
      }
      await lessonStep(page);
    }
    expect(await lessonPlace(page)).toBeGreaterThanOrEqual(9);
  });
}
