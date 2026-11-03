import { test, expect } from "@playwright/test";

test('', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/webtable');

    const searchBox = page.getByLabel('Search employee table');
    searchBox.pressSequentially('Vikram', { delay: 2000 });
    //await page.waitForTimeout(4000);

    const userName = page.getByText('Vikram Singh')
    await expect(userName).toBeVisible();

    const locator = page.locator('//td[text()="Vikram.Singh"]/preceding-sibling::td/input[@type="checkbox"]');
    await locator.check();

    const value = await page.locator('div.selected-output').innerText();

    expect(value).toBe('Vikram.Singh');

});