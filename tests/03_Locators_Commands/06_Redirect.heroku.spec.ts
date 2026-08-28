import { test, expect } from '@playwright/test';


test('Verify', async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/#appointment");
    let appointmentBtn = page.locator("#btn-make-appointment");
    await appointmentBtn.click();

    await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/profile.php#login");
    let userName = page.locator('#txt-username');
    let userPwd = page.locator('#txt-password');
    let loginBtn = page.locator('#btn-login');

    await userName.fill('John Doe');
    await userPwd.fill('ThisIsNotAPassword');
    await loginBtn.click();

    // let headerText = page.locator("h2", { hasText: "Make Appointment" });
    let headerText = page.locator("h2", { hasText: "Make Appointment" });


    await expect(headerText).toHaveText("Make Appointment");

})