import { expect, test } from '@playwright/test';
import { openAsLearner, progress, tapUntilChanged } from './helpers';

/**
 * "Waar woon je?" in Settings (src/content/regio): choosing Zuid-Limburg fetches the region's own
 * file, and its lessons and the Sociale kaart are there.
 */
for (const { helpLang, unit } of [{ helpLang: 'pl', unit: 'Jouw regio: Zuid-Limburg' }, { helpLang: 'nl', unit: 'Leven in Zuid-Limburg' }]) {
  test(`choosing Zuid-Limburg in Settings (${helpLang})`, async ({ page }) => {
    await openAsLearner(page, { helpLang, gender: 'x', rulesNotice: true });
    const nav = page.locator('nav button');
    await nav.nth(2).click();
    await page.getByText('Taal en ik').first().click();
    await page.getByText('Waar woon je?').first().click();
    await tapUntilChanged(page, page.getByRole('radio', { name: 'Zuid-Limburg' }));
    await expect.poll(async () => (await progress(page)).region).toBe('zl');
    await nav.nth(1).click();
    await page.getByText(/Sociale kaart/).first().click();
    await expect(page.getByText('Gemeente Heerlen: Stadskantoor')).toBeVisible();
    await nav.nth(0).click();
    await page.getByRole('button', { name: /Ander onderwerp/ }).click();
    await expect(page.getByRole('button', { name: new RegExp(unit) })).toBeVisible();
  });
}
