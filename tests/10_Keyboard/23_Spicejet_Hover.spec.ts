import { test, expect } from "@playwright/test";

test("SpiceJet Hover test", async ({ page }) => {
    await page.goto("https://www.spicejet.com/");

    await page.getByText("Add-ons", { exact: true }).hover();
    await page.getByText("Senior Citizen Discount", { exact: true }).click();

    await page.waitForTimeout(5000); 

    
});
