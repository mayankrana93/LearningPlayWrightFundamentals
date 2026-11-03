import { test, expect, FrameLocator, Locator } from '@playwright/test'

test('Multiple iFrames', async ({ page }) => {


    await page.goto('https://app.thetestingacademy.com/playwright/frames/multi-frames');

    let mainFrame: FrameLocator = page.frameLocator("[name='main']");

    const headerText = await mainFrame.locator('h2').innerText()
    console.log(headerText);

    const allFrames: Locator[] = await page.locator('//frame').all();
    console.log(allFrames.length);

    for (const frame of allFrames) {
        console.log(await frame.getAttribute('name'), ':', await frame.getAttribute('src'));

    }

    await page.frameLocator("[name='side']").getByText('Vehicle registration').click();
    await page.waitForTimeout(3000);



})