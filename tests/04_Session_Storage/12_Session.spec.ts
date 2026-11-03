
import { chromium } from "playwright"

async function saveSession() {

    let browser = await chromium.launch();
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://app.vwo.com/#login');
    await page.waitForTimeout(2000);



    // await page.getByRole('textbox', { name: 'Email address' }).fill('opg73@singleuseemail.site');
    await page.getByRole('textbox', { name: 'Email address' }).fill('jerajav969@cwsgear.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Wingify@4321');
    // await page.fill('', '');
    //await page.getByPlaceholder('Enter password').fill('Wingify@4321');

    await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await page.waitForTimeout(5000);
    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 1500 });


    await context.storageState({ path: "./user-session.json" });
    console.log("Session saved");



    await page.waitForTimeout(2000);
    await browser.close();
}

saveSession();