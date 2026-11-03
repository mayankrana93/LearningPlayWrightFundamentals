import { test, expect } from '@playwright/test'

test.describe('JavaScript Alerts', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');


    })

    test('Scenario1', async ({ page }) => {
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();

    });

    test('Scenario 2', async ({ page }) => {
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    });

    test('Scenario 3', async ({ page }) => {
        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    });




});