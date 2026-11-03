import { test, expect } from '@playwright/test'

test('Type and select in dropddown', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/tables/select-boxes');
    await page.getByTestId('rs-async').click();

    await page.getByTestId('rs-async-input').fill('Pu');

    await expect(page.getByTestId('rs-async-menu')).toContainText('Pune');
    //const puneOption = page.locator('.tta-rs__option').getByText('Pune', { exact: true });
    //    await expect(puneOption).toHaveText('Pune');

    //  await puneOption.click();
    page.getByRole('option', { name: 'Pune' });
    await page.waitForTimeout(5000);

});