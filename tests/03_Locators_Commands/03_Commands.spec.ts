import { test, expect } from '@playwright/test'


test("go to with different wait until options", async ({ page }) => {

    //fastest - works as early as possible when server starts responding
    await page.goto("https://aap.com/page1", { waitUntil: 'commit' })
    console.log("document loaded: server parsed");


    //wait for HTML to be parsed
    await page.goto("https://aap.com/page2", { waitUntil: 'domcontentloaded' })
    console.log("document loaded: server parsed");

    //Default(wait for everything-HTML, CSS, JS)
    await page.goto("https://aap.com/page3", { waitUntil: 'load' })
    console.log("all resources loaded");

    //Slowest - wait for all network activity toi stop (like APIs, HTML, CSS, Scripts)
    await page.goto("https://aap.com/page4", { waitUntil: 'networkidle' })
    console.log("nwtwork idle, no requests for 500 ms");
});

