import { test, expect } from '@playwright/test';

test('getByRole', async ({ page }) => {

    await page.goto('https://app.vwo.com/#/login');

    await page.getByRole('textbox', { name: 'Email address' }).fill('wrongusername');
    await page.getByRole('textbox', { name: 'Password' }).fill('ghwdf');
    // let userPwd = page.getByPlaceholder('Enter password');
    // await userPwd.fill('ghwdf');

    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    // await loginBtn.click();

});