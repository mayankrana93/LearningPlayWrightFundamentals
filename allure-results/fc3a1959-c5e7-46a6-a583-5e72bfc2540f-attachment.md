# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 09_Frame_iFrame/19_Multiple_IFrame.spec.ts >> Multiple iFrames
- Location: tests/09_Frame_iFrame/19_Multiple_IFrame.spec.ts:3:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import { test, expect, FrameLocator, Locator } from '@playwright/test'
  2  | 
  3  | test('Multiple iFrames', async ({ page }) => {
  4  | 
  5  | 
  6  |     await page.goto('https://app.thetestingacademy.com/playwright/frames/multi-frames');
  7  | 
  8  |     let mainFrame: FrameLocator = page.frameLocator("[name='main']");
  9  | 
  10 |     const headerText = await mainFrame.locator('h2').innerText()
  11 |     console.log(headerText);
  12 | 
  13 |     const allFrames: Locator[] = await page.locator('//frame').all();
  14 |     console.log(allFrames.length);
  15 | 
  16 |     for (const frame of allFrames) {
  17 |         console.log(await frame.getAttribute('name'), ":", await frame.getAttribute('src'));
  18 | 
  19 |     }
  20 | 
  21 | 
  22 |     await page.frameLocator("[name='side']").getByText('Vehicle registration').click();
> 23 |     page.waitForTimeout(3000);
     |          ^ Error: page.waitForTimeout: Test ended.
  24 | 
  25 | })
```