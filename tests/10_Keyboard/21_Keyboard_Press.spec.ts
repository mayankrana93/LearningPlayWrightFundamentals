import { test, expect } from '@playwright/test'

test('Keyboard press and screenshot', async ({ page }) => {

    await page.goto('https://keycode.info');

    await page.keyboard.press('A');
    await page.screenshot({ path: 'A.png' });

    await page.keyboard.press('Shift+Digit8');
    await page.screenshot({ path: 'Star.png' });

    await page.keyboard.press('.');
    await page.screenshot({ path: 'dot.png' })

    await page.keyboard.down('Shift');

    await page.keyboard.press('6');

    await page.screenshot({ path: 'Shift6.png' })

    await page.keyboard.down('Shift');

    await page.waitForTimeout(3000);

});