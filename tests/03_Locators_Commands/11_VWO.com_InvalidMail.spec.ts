import { test, expect } from '@playwright/test'

test('Invalid mail', async ({ page }) => {

    await page.goto("https://app.vwo.com/#/login");
    await page.getByRole("link", { name: 'Start a free trial' }).click();

    await page.getByPlaceholder("name@yourcompany.com").fill("gmail.com");


    await expect(page.getByPlaceholder("name@yourcompany.com")).toHaveValue('gmail.com');


});