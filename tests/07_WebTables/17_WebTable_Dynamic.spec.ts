import { test, expect } from '@playwright/test'

test('', async ({ page }) => {

    await page.goto('https://awesomeqa.com/webtable1.html');

    const rows = page.locator('table[summary="Sample Table"]  tr');
    const rowsCount = await rows.count();
    console.log(rowsCount);

    for (let i = 1; i <= rowsCount; i++) {
        const rowData = await rows.nth(i).locator('td').allInnerTexts();
        console.log(`Row ${i} data: ${rowData}`)
    }



});