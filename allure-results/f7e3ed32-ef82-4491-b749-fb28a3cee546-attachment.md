# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Keyboard/23_Spicejet_Hover.spec.ts >> SpiceJet Hover test
- Location: tests/10_Keyboard/23_Spicejet_Hover.spec.ts:3:5

# Error details

```
Error: locator.hover: Test ended.
Call log:
  - waiting for getByText('Add-ons', { exact: true })

```

# Test source

```ts
  1 | import { test, expect } from "@playwright/test";
  2 | 
  3 | test("SpiceJet Hover test", async ({ page }) => {
  4 |     await page.goto("https://www.spicejet.com/");
  5 | 
> 6 |     page.getByText("Add-ons", { exact: true }).hover();
    |                                                ^ Error: locator.hover: Test ended.
  7 |     page.getByText("Senior Citizen Discount", { exact: true }).click();
  8 | });
  9 | 
```