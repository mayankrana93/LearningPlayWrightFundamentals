
import { test, expect } from '@playwright/test'

test('Basic web table', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/webtable');
    //    const count = await page.getByText('Priya.Nair', { exact: true }).count();
    //  console.log(count);
    // await page.getByText('Priya.Nair', { exact: true }).first().locator('td').click();

    await page.locator('//td[text()="Priya.Nair"]/preceding-sibling::td//input[@type="checkbox"]').click();


    await page.waitForTimeout(6000);
});