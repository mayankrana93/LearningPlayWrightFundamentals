# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Projects/Project_06_WebTable.spec.ts >> 
- Location: tests/Projects/Project_06_WebTable.spec.ts:3:5

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://app.thetestingacademy.com/playwright/webtable", waiting until "load"

```

# Test source

```ts
  1 | import { test, expect } from "@playwright/test";
  2 | 
  3 | test('', async ({ page }) => {
  4 | 
> 5 |     page.goto('https://app.thetestingacademy.com/playwright/webtable');
    |          ^ Error: page.goto: Test ended.
  6 | 
  7 |     const elementCount = await page.getByLabel('Search employee table').count();
  8 |     console.log(elementCount);
  9 | });
```