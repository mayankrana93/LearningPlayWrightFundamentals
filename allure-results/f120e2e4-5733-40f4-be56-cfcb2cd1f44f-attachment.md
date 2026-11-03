# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_WebTables/16_WebTable_Basic.spec.ts >> Basic Webtable >> Verify Benett is living in UK
- Location: tests/07_WebTables/16_WebTable_Basic.spec.ts:5:9

# Error details

```
ReferenceError: c is not defined
```

# Page snapshot

```yaml
- table [ref=e2]:
  - rowgroup [ref=e3]:
    - row [ref=e4]:
      - columnheader "Company" [ref=e5]
      - columnheader "Contact" [ref=e6]
      - columnheader "Country" [ref=e7]
    - row [ref=e8]:
      - cell "Google" [ref=e9]
      - cell "Maria Anders" [ref=e10]
      - cell "Germany" [ref=e11]
    - row [ref=e12]:
      - cell "Meta" [ref=e13]
      - cell "Francisco Chang" [ref=e14]
      - cell "Mexico" [ref=e15]
    - row [ref=e16]:
      - cell "Microsoft" [ref=e17]
      - cell "Roland Mendel" [ref=e18]
      - cell "Austria" [ref=e19]
    - row [ref=e20]:
      - cell "Island Trading" [ref=e21]
      - cell "Helen Bennett" [ref=e22]
      - cell "UK" [ref=e23]
    - row [ref=e24]:
      - cell "Adobe" [ref=e25]
      - cell "Yoshi Tannamuri" [ref=e26]
      - cell "Canada" [ref=e27]
    - row [ref=e28]:
      - cell "Amazon" [ref=e29]
      - cell "Giovanni Rovelli" [ref=e30]
      - cell "Italy" [ref=e31]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('Basic Webtable', () => {
  4  | 
  5  |     test('Verify Benett is living in UK', async ({ page }) => {
  6  |         await page.goto('https://awesomeqa.com/webtable.html');
  7  |         //¸
  8  | 
  9  |         const rows: number = await page.locator("//table[@id='customers']/tbody/tr").count();
  10 |         const cols = await page.locator("//table[@id='customers']/tbody/tr[5]/td").count();
  11 | 
  12 |         page.locator('');
  13 | 
  14 |         const firstPart = "//table[@id='customers']/tbody/tr[";
  15 |         const secondPart = "]/td["
  16 |         const thirdPart = "]"
  17 | 
  18 | 
  19 |         for (let i = 2; i <= rows; i++) {
  20 |             for (let j = 1; j <= cols; j++) {
  21 |                 const dynamicPath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
  22 |                 console.log(dynamicPath);
> 23 |                 c
     |                 ^ ReferenceError: c is not defined
  24 | 
  25 |             }
  26 |         }
  27 | 
  28 |     })
  29 | 
  30 | });
  31 | 
```