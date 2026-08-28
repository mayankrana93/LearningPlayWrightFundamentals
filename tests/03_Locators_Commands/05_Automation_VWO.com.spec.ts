import { test, expect } from '@playwright/test'


test('Verify login fail on invalid creds', async ({ page }) => {

    await page.goto("https://app.vwo.com/#/login");

    let userName = page.locator("#login-username");
    let userPassword = page.locator("#login-password");
    let submitBtn = page.locator("#js-login-btn");

    await userName.fill("Andy");
    await userPassword.fill("cld");
    await submitBtn.click();

    let errorMessage = page.locator("#js-notification-box-msg");
    console.log(await errorMessage.innerText());
    await expect(errorMessage).toContainText("Your email, password, IP address or location did not match");




});