import { test, expect } from '@playwright/test'

test('Multiple contexts', async ({ browser }) => {
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();

    let guestContext = await browser.newContext();
    let guestPage = await guestContext.newPage();

    await adminPage.goto("https://www.flipkart.com");
    await guestPage.goto("https://www.amazon.com");

    console.log(adminPage.url());
    console.log(guestPage.url());

    await adminContext.close();
    await guestContext.close();


});