import { test, expect } from "@playwright/test";

test('press sequentially', async ({ page }) => {

    await page.goto("https://awesomeqa.com/practice.html");
    //await page.goto("https://awesomeqa.com/css/#");
    await page.locator('[name="firstname"]').pressSequentially(' i am the boss', { delay: 200 });
    console.log(await page.getByRole('list').nth(2).textContent());
    // console.log(await page.getByText('CSS', { exact: true }).textContent());

    await page.waitForTimeout(5000);

});