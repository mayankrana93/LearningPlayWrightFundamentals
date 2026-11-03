import { test, expect } from '@playwright/test'

test.use({
    storageState: "./user-session.json"
});

test('use session state -  go directly to settings - no login', async ({ page }) => {

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1284698");
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(/dashboard/);
    console.log('Dashboard - login not needed');
    await page.waitForTimeout(2000);



});

test('Navigate directly to settings - no login', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/settings/accounts/general?accountId=1284698');
    await expect(page).toHaveURL(/settings/);
    console.log('Setting- Login not needed');
    await page.waitForTimeout(3000);
});
