# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Keyboard/25_Drag_Drop_Advance_Kanban.spec.ts >> Drag Drop Kanban - Advance
- Location: tests/10_Keyboard/25_Drag_Drop_Advance_Kanban.spec.ts:3:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('count-in-progress')
Expected: "1"
Received: "0"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByTestId('count-in-progress') with timeout 5000ms
  - waiting for getByTestId('count-in-progress')
    14 × locator resolved to <span class="column-count" data-testid="count-in-progress">0</span>
       - unexpected value "0"

```

```yaml
- text: "0"
```

# Test source

```ts
  1  | import { test, expect, Locator } from "@playwright/test";
  2  | 
  3  | test("Drag Drop Kanban - Advance", async ({ page }) => {
  4  |     await page.goto("https://app.thetestingacademy.com/playwright/widgets/dnd");
  5  | 
  6  |     let source: Locator = page.locator("#card-write-spec");
  7  |     let sBox = (await source.boundingBox())!;
  8  | 
  9  |     let target: Locator = page.locator('[data-status="in-progress"]');
  10 |     let tBox = (await target.boundingBox())!;
  11 | 
  12 |     await page.mouse.move(sBox.x + sBox.width / 2, sBox.y + sBox.height / 2);
  13 | 
  14 |     await page.mouse.down();
  15 | 
  16 |     await page.mouse.move(tBox.x + tBox.width / 2, tBox.y + tBox.height / 2, { steps: 10 });
  17 |     await page.mouse.up();
  18 | 
  19 |     await page.waitForTimeout(5000);
  20 | 
> 21 |     await expect(page.getByTestId("count-in-progress")).toHaveText("1");
     |                                                         ^ Error: expect(locator).toHaveText(expected) failed
  22 | });
  23 | 
```