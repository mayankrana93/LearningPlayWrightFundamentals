import { test, expect } from "@playwright/test";

test("Drag and Drop", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
    const columnA = page.locator("#column-a");
    const columnB = page.locator("#column-b");

    await expect(columnA).toHaveText("A");
    await expect(columnB).toHaveText("B");

    columnA.dragTo(columnB);

    await page.waitForTimeout(3000);

    expect(columnA).toHaveText("B");
    expect(columnB).toHaveText("A");
});
