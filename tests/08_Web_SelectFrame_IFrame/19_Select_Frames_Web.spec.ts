import { test, expect } from '@playwright/test'

test('Dropdpown click', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dropdown');

    await page.locator('#dropdown').selectOption('Option 1');
    //  await page.getByText('Option 1').click();
    await page.waitForTimeout(3000);

});