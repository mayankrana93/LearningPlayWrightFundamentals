import { test, expect } from '@playwright/test'

test('', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/tables/dropdowns');
    await page.locator('//div[@data-testid="dropdown-language"]').click();

    await page.getByText('Java', { exact: true }).click();


    await page.locator('#framework-trigger').click();
    await page.getByText('Angular', { exact: true }).click();

    await page.locator('#experience-trigger').click();
    await page.getByText('Mid-level (4-6 years)', { exact: true }).click();

    await page.waitForTimeout(3000);




})