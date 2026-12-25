import { expect, test } from '@playwright/test';
import { finishLesson, lessonStep, openAsLearner, progress, tapUntilChanged } from './helpers';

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
  // The first open of a new day: the start button, for the welcome sound (src/App.tsx tapFirst).
  // (force: the button moves gently all the time, and Playwright waits for a still one.)
  await page.locator('.boot-start').click({ force: true });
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

/**
 * The rest halfway "Herhaal vandaag" (22 December 2026, src/lib/breather.ts): first all the words,
 * then go on or be done for today. Done there is done: the result comes at once, and the day counts.
 */
test('"Herhaal vandaag": after the words the learner may stop, and the day counts', async ({ page }) => {
  test.setTimeout(120_000);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const words = ['w.hallo', 'w.goedemorgen', 'w.dankjewel', 'w.ja', 'w.nee'];
  await openAsLearner(page, {
    completed: { 'l.hello': { best: 1, times: 1 } },
    cards: Object.fromEntries(words.map((id) => [id, { box: 1, due: today }])),
  });
  await tapUntilChanged(page, page.locator('.home3 .daily-due'));
  const done = page.locator('.breather-done');
  for (let i = 0; i < 60 && !(await done.isVisible()); i++) await lessonStep(page);
  await expect(done).toBeVisible();
  await expect(page.locator('.breather-word')).toHaveCount(words.length);
  // A tap right after the last answer is not taken (it may be meant for Continue, which stood there): again.
  await expect(async () => {
    if (await done.isVisible()) await done.click();
    await expect(page.locator('.result-screen')).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15_000 });
  const saved = await progress(page);
  expect(saved.reviewDay).toBe(today);
  expect(saved.streak).toBe(1);
});

/**
 * The warm-up (25 December 2026, src/lib/warmup.ts): many old words waiting, and the learner starts
 * a new lesson: four words and a sentence of earlier lessons first, and their cards move.
 */
test('a new lesson with many words waiting starts with a warm-up, and its cards move', async ({ page }) => {
  test.setTimeout(180_000);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const words = 'hallo goedemorgen dankjewel ja nee werk collega leidinggevende naam nieuw herhalen langzaam woord vertalen instructie waar totmorgen'.split(' ').map((w) => `w.${w}`);
  await openAsLearner(page, {
    completed: { 'l.hello': { best: 1, times: 1 } },
    reviewDay: today,
    cards: { ...Object.fromEntries(words.map((id) => [id, { box: 2, due: today }])), 's.hello.1': { box: 2, due: today } },
  });
  await tapUntilChanged(page, page.locator('.rb-current'));
  const label = page.locator('.player-body > .ex-slide .build-earlier');
  await expect(label).toBeVisible();
  const result = page.locator('.result-screen');
  for (let i = 0; i < 200 && !(await result.isVisible()); i++) await lessonStep(page);
  await expect(result).toBeVisible();
  const cards = (await progress(page)).cards as Record<string, { box: number; due: string }>;
  // Right goes to box 3, wrong to box 1: a card still in box 2 was not asked. (The new lesson
  // teaches five of these words itself: those move with the lesson, not with the warm-up.)
  const own = ['w.werk', 'w.collega', 'w.leidinggevende', 'w.naam', 'w.nieuw'];
  expect(words.filter((id) => !own.includes(id) && cards[id].box !== 2)).toHaveLength(4);
  expect(cards['s.hello.1'].box).not.toBe(2);
});
