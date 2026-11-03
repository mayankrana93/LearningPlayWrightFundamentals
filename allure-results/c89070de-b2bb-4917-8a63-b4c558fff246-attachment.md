# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 09_Frame_iFrame/20_iFrame_within_iFrame.spec.ts >> Frame within Frame
- Location: tests/09_Frame_iFrame/20_iFrame_within_iFrame.spec.ts:3:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#frame1').contentFrame().locator('#inp_val')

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
  8  |     const frame1 = page.frameLocator('#frame1');
  9  |     const frame2 = frame1.frameLocator('#frame2');
  10 |     const frame3 = frame2.frameLocator('#frame3');
  11 | 
> 12 |     await frame1.locator('#inp_val').fill('5000');
     |                                      ^ Error: locator.fill: Target page, context or browser has been closed
  13 | 
  14 |     await page.waitForTimeout(5000);
  15 | 
  16 | });
```