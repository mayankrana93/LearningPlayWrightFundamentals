import { test, expect } from '@playwright/test'

test('Verify thye title of the page app.vwo.com', async ({ page }) => {
    await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
});
