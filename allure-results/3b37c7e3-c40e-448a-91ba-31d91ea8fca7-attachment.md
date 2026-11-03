# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 08_Web_SelectFrame_IFrame/21_Advance_MultiSelect.spec.ts >> Select - Multiselect
- Location: tests/08_Web_SelectFrame_IFrame/21_Advance_MultiSelect.spec.ts:3:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('Select - Multiselect', async ({ page }) => {
  4  |     await page.goto('https://app.thetestingacademy.com/playwright/tables/select-boxes');
  5  | 
  6  |     await page.locator('#rs-single').click();
  7  |     await page.getByText('WebdriverIO').click();
  8  | 
  9  | 
  10 |     await page.locator('#rs-multi').click();
  11 |     await page.getByText('Pytest', { exact: true }).click();
  12 |     await page.getByText('Mocha', { exact: true }).click();
  13 | 
  14 |     await page.keyboard.press("Escape");
  15 | 
> 16 |     page.waitForTimeout(30000);
     |          ^ Error: page.waitForTimeout: Test ended.
  17 | 
  18 | })
```