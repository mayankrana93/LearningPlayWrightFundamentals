import { test, expect } from '@playwright/test'
import { count } from 'node:console';

test('css locators', async ({ page }) => {
    await page.goto("https://awesomeqa.com/css/");

    const allSpans = page.locator("div.first>span");
    console.log(await allSpans.count());
    let count = await allSpans.count();

    const span1 = await allSpans.first().textContent();
    const span2 = await allSpans.nth(1).textContent();
    const span3 = await allSpans.nth(2).textContent();
    const span4 = await allSpans.nth(3).textContent();
    const span5 = await allSpans.nth(4).textContent();
    const span6 = await allSpans.last().textContent();

    console.log('First (Span 1): ', span1)
    console.log('Second (Span 2): ', span2)
    console.log('Third (Span 3): ', span3)
    console.log('Fourth (Span 4): ', span4)
    console.log('Last (Span 7): ', span6)

    for (let i = 0; i < count; i++) {
        let inth = await allSpans.nth(i).textContent();
        console.log(inth);
    }

});