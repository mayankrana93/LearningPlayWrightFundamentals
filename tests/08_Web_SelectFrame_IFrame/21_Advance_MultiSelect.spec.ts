import { test, expect } from '@playwright/test'

test('Select - Multiselect', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/tables/select-boxes');

    await page.locator('#rs-single').click();
    await page.getByText('WebdriverIO').click();


    await page.locator('#rs-multi').click();
    await page.getByText('Pytest', { exact: true }).click();
    await page.getByText('Mocha', { exact: true }).click();

    await page.keyboard.press("Escape");



    await page.waitForTimeout(3000);



})