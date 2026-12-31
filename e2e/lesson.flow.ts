import { expect, test } from '@playwright/test';
import { answerReadEasy, finishLesson, lessonPlace, openAsLearner, playSteps, progress, tapUntilChanged } from './helpers';

test('a first start, to lesson 1.1 finished', async ({ page }) => {
  // A whole first lesson with the game's juice (the standard since 23 November 2026): more than the default 60 s on a slow runner.
  // Each new word card waits until "Zeg het hardop" is done (src/lib/goHold.ts, 14 December 2026).
  test.setTimeout(150_000);
  await page.goto('/');
  // The first page is the list of languages (on this Dutch test phone at once, "Nederlands" on
  // top); then "Lees je makkelijk in je eigen taal?", the sector, the country, and the page "use this one phone" with
  // its one button.
  // (A page ignores a tap that came in the moment it opened, meant for the page before: tap again.)
  await tapUntilChanged(page, page.locator('.onb-lang-list .lang-btn', { hasText: 'Türkçe' }));
  // "Lees je makkelijk in je eigen taal?" (a help language the phone can read aloud): "Ja", so nothing is read aloud.
  await answerReadEasy(page);
  await tapUntilChanged(page, page.locator('.sector-group-row[data-group="none"]'));
  await tapUntilChanged(page, page.locator('.country-screen .max3-card').first());
  await expect(page.locator('.one-phone .one-phone-title')).toBeVisible();
  await tapUntilChanged(page, page.locator('.one-phone .one-phone-ok'));
  expect((await progress(page)).phoneNotice).toBe(true);
  // The home: lesson 1.1 to start.
  await expect(page.locator('.one-phone')).toHaveCount(0);
  await page.locator('.home3 button.bay-card').click();
  await expect(page.locator('.player .lbar')).toBeVisible();
  await finishLesson(page);
  expect(Object.keys((await progress(page)).completed)).toEqual(['l.hello']);
  // On from the result: the app goes on (the day streak, no story on the first day), no error.
  await tapUntilChanged(page, page.locator('.result-screen .result-go'));
  await expect(page.locator('.player .lbar')).toHaveCount(0);
  await expect(page.locator('.milestone-screen')).toBeVisible();
});

test('"Ik leer voor het dagelijks leven": the first lesson is about you and your family', async ({ page }) => {
  await page.goto('/');
  await tapUntilChanged(page, page.locator('.onb-lang-list .lang-btn', { hasText: 'Türkçe' }));
  await answerReadEasy(page);
  // The kinds of work come first: the last two rows are daily life and "Weet ik nog niet".
  await expect(page.locator('.sector-group-row').nth(-2)).toHaveAttribute('data-group', 'life');
  await expect(page.locator('.sector-group-row').last()).toHaveAttribute('data-group', 'none');
  await tapUntilChanged(page, page.locator('.sector-group-row[data-group="life"]'));
  await expect(page.locator('.country-screen')).toContainText('Waar woon je?');
  await tapUntilChanged(page, page.locator('.country-screen .max3-card').first());
  await tapUntilChanged(page, page.locator('.one-phone .one-phone-ok'));
  await expect(page.locator('.home3 #unit-family')).toBeVisible();
  expect((await progress(page)).sector).toBe('life');
});

test('after lesson 3: the next lesson stays, one question a day as a line under it', async ({ page }) => {
  const did = { best: 1, times: 1 };
  await page.addInitScript(() => localStorage.setItem('vloertaal:persist', 'denied'));
  await openAsLearner(page, { completed: { 'l.hello': did, 'l.people': did, 'l.understand': did } });
  const line = page.locator('.home3 .offer-line-nudge');
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await expect(line).toContainText('Bewaar je voortgang');
  // The arrow back leaves the question open.
  await tapUntilChanged(page, line);
  await tapUntilChanged(page, page.locator('.offer-page .chrome-back'));
  await tapUntilChanged(page, line);
  await tapUntilChanged(page, page.locator('.offer-page .bewaar-later'));
  // "Waarom leer jij Nederlands?" is due too, but waits for another day.
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  await expect(page.locator('.offer-line')).toHaveCount(0);
});

test('a new word in steps: the picture and its meaning, "Luister", then the word and Continue', async ({ page }) => {
  await openAsLearner(page);
  await page.locator('.home3 button.bay-card').click();
  const word = page.locator('.player .intro-nl').first();
  const go = page.locator('.player-foot .btn-go');
  await expect(word).toHaveClass(/is-waiting/);
  // It waits for the learner, not for a clock.
  await page.waitForTimeout(2500);
  await expect(word).toHaveClass(/is-waiting/);
  await tapUntilChanged(page, go);
  await expect(word).toHaveClass(/is-in/);
  // The word is there to be read first, then the voice says it. The button is gone right after the tap, no bar.
  await expect(go).toHaveCSS('opacity', '0', { timeout: 500 });
  await expect(go.locator('.go-fill')).toHaveCount(0);
  await expect(page.locator('.player .intro-sounds')).not.toHaveAttribute('inert', { timeout: 5000 });
  await expect(page.locator('.player .say-aloud.is-waiting')).toHaveCount(0);
  // Out of sight and without a bar while the word is said twice; then it is Continue, there at once.
  await expect(go).toHaveCSS('opacity', '0');
  await expect(go.locator('.go-fill')).toHaveCount(0);
  await expect(go).not.toHaveAttribute('aria-disabled', 'true', { timeout: 20_000 });
  await expect(go).toHaveCSS('opacity', '1');
  expect(await lessonPlace(page)).toBe(0);
  await tapUntilChanged(page, go);
  await expect.poll(() => lessonPlace(page)).toBe(1);
});

test('a reload in the middle of a lesson goes on where it was', async ({ page }) => {
  await openAsLearner(page);
  await page.locator('.home3 button.bay-card').click();
  await playSteps(page, 4);
  // The place is kept after each answer (on the exercise that comes next).
  const at = await lessonPlace(page);
  await page.reload();
  // The home offers to go on (and to start again); Continue opens the lesson at the same place.
  await expect(page.locator('.home3 .bay-restart')).toBeVisible();
  await page.locator('.home3 button.bay-card').click();
  await expect(page.locator('.player .lbar')).toBeVisible();
  expect(await lessonPlace(page)).toBe(at);
});

test('Pause: Keep going, the phone\'s Back, and Stop', async ({ page }) => {
  await openAsLearner(page);
  await page.locator('.home3 button.bay-card').click();
  await playSteps(page, 2);
  const at = await lessonPlace(page);
  const sheet = page.locator('.pause-sheet');
  // The ✕ opens the pause sheet; Keep going closes it, the lesson is where it was.
  await page.locator('.player-top .lesson-close').click();
  await expect(sheet).toBeVisible();
  await sheet.locator('.btn-go').click();
  await expect(sheet).toBeHidden();
  expect(await lessonPlace(page)).toBe(at);
  // The phone's Back opens it too, and Back again closes it.
  await page.goBack();
  await expect(sheet).toBeVisible();
  await page.goBack();
  await expect(sheet).toBeHidden();
  await expect(page.locator('.player .lbar')).toBeVisible();
  // Stop: to the home, which offers to go on.
  await page.locator('.player-top .lesson-close').click();
  await sheet.locator('.sheet-stop').click();
  await expect(page.locator('.home3 .bay-restart')).toBeVisible();
});
