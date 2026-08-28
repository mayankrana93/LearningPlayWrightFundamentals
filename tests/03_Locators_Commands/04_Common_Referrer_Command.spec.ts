import { test, expect } from '@playwright/test'

test('Common referer', async ({ browser }) => {

    let context = await browser.newContext({
        extraHTTPHeaders: {
            "Referer": "https://www.playwright.com"
        }
    });

    let page1 = await context.newPage();
    await page1.goto("https:www.flipkart.com")
    console.log("Partner1 referrer included");

    let page2 = await context.newPage();
    await page2.goto("www.amazon.com");
    console.log("Partner 2 referer included");

})