//Creating first playwright tests

//Test Structure
//Basic assertions
//Navigation
//Element Interaction

import { test, expect } from '@playwright/test'


test('Verify our 1st TC', async ({ page }) => {

    await page.goto('https://www.flipkart.com');
    await expect(page).toHaveTitle('Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!');

    const img = page.locator('img');
    await expect(img).toBeVisible();


});