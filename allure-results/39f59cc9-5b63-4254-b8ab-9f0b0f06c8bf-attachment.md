# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 10_Keyboard/24_Drag_and_Drop.spec.ts >> Drag and Drop
- Location: tests/10_Keyboard/24_Drag_and_Drop.spec.ts:3:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "B"
Received: {"_apiName": "Locator", "_frame": {"_guid": "frame@610af05ea1b24e1cd6eaa948288c3ae0", "_type": "Frame"}, "_selector": "#column-a", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=e5]
  - main [ref=e7]:
    - generic [ref=e8]:
      - heading "Drag and Drop" [level=3] [ref=e9]
      - generic:
        - generic [ref=e10]: B
        - generic [ref=e12]: A
  - contentinfo [ref=e14]:
    - generic [ref=e16]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e17] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=e18] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Drag and Drop", async ({ page }) => {
  4  |     await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
  5  |     const columnA = page.locator("#column-a");
  6  |     const columnB = page.locator("#column-b");
  7  | 
  8  |     await expect(columnA).toHaveText("A");
  9  |     await expect(columnB).toHaveText("B");
  10 | 
  11 |     columnA.dragTo(columnB);
  12 | 
  13 |     await page.waitForTimeout(3000);
  14 | 
> 15 |     expect(columnA).toBe("B");
     |                     ^ Error: expect(received).toBe(expected) // Object.is equality
  16 |     expect(columnB).toBe("A");
  17 | });
  18 | 
```