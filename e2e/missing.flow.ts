import { expect, test } from '@playwright/test';

/** "Is your language missing?": after Send the learner goes on in English, not back to the same list. */
test.use({ locale: 'hu-HU' });
test('a language that is not in the list: on in English', async ({ page }) => {
  // The mail app would open: the link itself stays, only its default is stopped.
  await page.addInitScript(() => document.addEventListener('click', (e) => {
    if ((e.target as Element).closest?.('a[href^="mailto:"]')) e.preventDefault();
  }, true));
  await page.goto('/');
  await page.locator('.lang-btn-missing').click();
  await page.locator('#missing-name').fill('magyar');
  await page.getByText('Send', { exact: true }).click();
  await expect(page.getByText('magyar is not in Vloertaal yet.')).toBeVisible();
  await page.getByRole('button', { name: 'Start in English' }).click();
  await expect(page.locator('.sector-group-row').first()).toBeVisible();
});
