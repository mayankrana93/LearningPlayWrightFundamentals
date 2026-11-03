# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 08_Web_SelectFrame_IFrame/20_Advance_SelectFramework2.spec.ts >> 
- Location: tests/08_Web_SelectFrame_IFrame/20_Advance_SelectFramework2.spec.ts:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByPlaceholder('Select your experience level')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('', async ({ page }) => {
  4  | 
  5  |     await page.goto('https://app.thetestingacademy.com/playwright/tables/dropdowns');
  6  |     await page.locator('//div[@data-testid="dropdown-language"]').click();
  7  | 
  8  |     await page.getByText('Java', { exact: true }).click();
  9  | 
  10 | 
  11 |     await page.locator('#framework-trigger').click();
  12 |     await page.getByText('Angular', { exact: true }).click();
  13 | 
> 14 |     await page.getByPlaceholder('Select your experience level').click();
     |                                                                 ^ Error: locator.click: Target page, context or browser has been closed
  15 |     await page.getByText('Mid - level(4 - 6 years)').click();
  16 | 
  17 |     await page.waitForTimeout(3000);
  18 | 
  19 | 
  20 | 
  21 | 
  22 | })
```