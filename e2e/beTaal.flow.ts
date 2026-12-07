import { expect, test, type Page } from '@playwright/test';
import { openAsLearner } from './helpers';

/**
 * The Belgian lessons are a file of their own (src/content/taalBe loadBeTaal, 6 December 2026):
 * a learner in the Netherlands never downloads it; a learner in Belgium gets it before the home.
 */
const beFileAsked = (page: Page): string[] => {
  const asked: string[] = [];
  page.on('request', (r) => { if (/\/assets\/files-[^/]+\.js$/.test(r.url())) asked.push(r.url()); });
  return asked;
};

test('a learner in the Netherlands: the home opens without the Belgian lessons\' file', async ({ page }) => {
  const asked = beFileAsked(page);
  await openAsLearner(page);
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  // A lesson opens too (it asks for nothing Belgian either).
  await page.locator('.home3 button.bay-card').click();
  await expect(page.locator('.player .lbar')).toBeVisible();
  expect(asked).toEqual([]);
});

test('a learner in Belgium: the Belgian lessons\' file comes before the home', async ({ page }) => {
  const asked = beFileAsked(page);
  await openAsLearner(page, { country: 'be' });
  await expect(page.locator('.home3 button.bay-card')).toBeVisible();
  // Once, before the home (the app waits for it, so the Dutch course never shows meanwhile).
  expect(asked.length).toBe(1);
});
