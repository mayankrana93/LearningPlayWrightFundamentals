# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 08_Web_SelectFrame_IFrame/19_Select_Frames_Web.spec.ts >> Dropdpown click
- Location: tests/08_Web_SelectFrame_IFrame/19_Select_Frames_Web.spec.ts:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Option 1')
    - locator resolved to <option value="1">Option 1</option>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    20 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Test source

```ts
  1 | import { test, expect } from '@playwright/test'
  2 | 
  3 | test('Dropdpown click', async ({ page }) => {
  4 | 
  5 |     await page.goto('https://the-internet.herokuapp.com/dropdown');
  6 | 
  7 |     await page.locator('#dropdown').click();
> 8 |     await page.getByText('Option 1').click();
    |                                      ^ Error: locator.click: Target page, context or browser has been closed
  9 | });
```