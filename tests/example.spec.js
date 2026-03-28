const { test, expect } = require('@playwright/test');

test('homepage has title', async ({ page }) => {
  await page.goto('https://www.bbc.co.uk');
  await expect(page).toHaveTitle(/BBC/);
});
