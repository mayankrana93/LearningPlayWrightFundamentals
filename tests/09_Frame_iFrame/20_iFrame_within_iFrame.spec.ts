import { test, expect } from '@playwright/test'

test('Frame within Frame', async ({ page }) => {


    await page.goto('https://selectorshub.com/iframe-scenario/');

    const frame1 = page.frameLocator('#pact1').first();
    const frame2 = frame1.frameLocator('#pact2');
    const frame3 = frame2.frameLocator('#pact3');

    await frame1.getByPlaceholder('First Crush', { exact: true }).fill('5000');
    await frame2.getByPlaceholder('Current Crush Name', { exact: true }).fill('DNHJ');
    await frame3.getByPlaceholder('Destiny', { exact: true }).fill('dnek');

    const text = await page.locator('.elementor-element.elementor-element-24ab2f0.elementor-widget.elementor-widget-text-editor p').first().textContent();
    console.log(text);
    console.log('sss');
    await page.waitForTimeout(5000);

});