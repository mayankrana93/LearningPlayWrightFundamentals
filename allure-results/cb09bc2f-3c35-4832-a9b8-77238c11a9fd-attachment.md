# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 09_Frame_iFrame/20_iFrame_within_iFrame.spec.ts >> Frame within Frame
- Location: tests/09_Frame_iFrame/20_iFrame_within_iFrame.spec.ts:3:5

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('.attachment-full size-full wp-image-21614')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('Frame within Frame', async ({ page }) => {
  4  | 
  5  | 
  6  |     await page.goto('https://selectorshub.com/iframe-scenario/');
  7  | 
  8  |     const frame1 = page.frameLocator('#pact1').first();
  9  |     const frame2 = frame1.frameLocator('#pact2');
  10 |     const frame3 = frame2.frameLocator('#pact3');
  11 | 
  12 |     await frame1.getByPlaceholder('First Crush', { exact: true }).fill('5000');
  13 |     await frame2.getByPlaceholder('Current Crush Name', { exact: true }).fill('DNHJ');
  14 |     await frame3.getByPlaceholder('Destiny', { exact: true }).fill('dnek');
  15 | 
> 16 |     const text = await page.locator('.attachment-full size-full wp-image-21614').textContent();
     |                                                                                  ^ Error: locator.textContent: Target page, context or browser has been closed
  17 |     console.log(text);
  18 | 
  19 |     await page.waitForTimeout(5000);
  20 | 
  21 | });
```