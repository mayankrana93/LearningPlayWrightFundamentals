import { test, expect } from '@playwright/test'

//Same contexts for different tests
test.describe('Shared context tests', () => {

    test.use({
        viewport: { width: 1280, height: 720 },
        locale: 'en-US',
    });

    test('test1', async ({ page }) => {
        await page.goto('https://www.playwright.dev');

    });

    test('test2', async ({ page }) => {
        await page.goto('https://www.playwright.dev')
    });


})