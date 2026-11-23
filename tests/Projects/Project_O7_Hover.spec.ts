import { test, expect } from "@playwright/test";

test("Hover Menu", async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/hover-menu");

    await page.getByTestId("nav-add-ons").hover();

    const addOns = await page.locator('[data-testid="nav-add-ons"] .submenu .submenu-item').allInnerTexts();
    console.log(addOns);

    await page.getByTestId("test-id-Hotel").click();

    await page.getByTestId("nav-account").hover();

    await page.waitForTimeout(5000);

    const output = await page.locator("#output").innerText();

    expect(output).toContain('"test-id-Hotel"');
});
