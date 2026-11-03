import { test, expect, FrameLocator } from '@playwright/test'

test('Single iFrame', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/frames/');

    let vehicleFrame: FrameLocator = page.frameLocator('#frame-one');

    await vehicleFrame.getByPlaceholder('e.g. Test Automation').fill('XUV 7X0 AX7L');
    await vehicleFrame.getByPlaceholder('Aarav Sharma').fill('Mayank Rana');
    await vehicleFrame.getByPlaceholder('MH-12-AB-1234').fill('27 BH 1111 A');
    await vehicleFrame.locator('#RESULT_RadioButton-1').selectOption('SUV');
    await vehicleFrame.getByPlaceholder('2024').fill('2027');
    await vehicleFrame.getByPlaceholder('Any notes about the registration').fill('I will buy this some day');
    await vehicleFrame.getByRole('button', { name: 'Submit registration' }).click();

    const output = await vehicleFrame.locator('#vehicle-output').innerText();
    console.log(output);


    await page.waitForTimeout(5000);

})