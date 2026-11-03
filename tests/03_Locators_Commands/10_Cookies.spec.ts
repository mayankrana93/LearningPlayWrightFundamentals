
import { test, expect } from '@playwright/test'

test('Cookies test', async ({ page, context }) => {
    await page.goto("https://www.flipkart.com");

    let cookieees = await context.cookies();
    console.log(cookieees.length);

    for (let i = 0; i < cookieees.length; i++) {
        console.log(" " + cookieees[i].name + " " + cookieees[i].value);
    }
})
