# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_WebTables/18_Web.spec.ts >> Basic web table
- Location: tests/07_WebTables/18_Web.spec.ts:4:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Priya.Nair', { exact: true }).locator('td').first()

```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test'
  3  | 
  4  | test('Basic web table', async ({ page }) => {
  5  | 
  6  |     await page.goto('https://app.thetestingacademy.com/playwright/webtable');
  7  |     //    const count = await page.getByText('Priya.Nair', { exact: true }).count();
  8  |     //  console.log(count);
> 9  |     await page.getByText('Priya.Nair', { exact: true }).locator('td').first().click();
     |                                                                               ^ Error: locator.click: Target page, context or browser has been closed
  10 | 
  11 | 
  12 | });
```