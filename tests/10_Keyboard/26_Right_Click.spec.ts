import { test, expect } from "@playwright/test";

test("Right click check", async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/context-menu");

    await page.locator("span.context-menu-one").first().click({ button: "right" });

    await page.waitForTimeout(5000);
});
