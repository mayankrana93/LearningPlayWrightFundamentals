import { test, expect } from '@playwright/test'

test('', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    let links = page.locator('a.list-group-item');
    let names: string[] = await links.allInnerTexts();

    console.log(names.length);

    expect(names.length).toBe(13)

    // for (const identifier of names) {
    //     if (identifier === 'My Account') {
    //         await page.getByText(identifier).click();
    //     }
    // }

    for (let i = 0; i < names.length; i++) {
        if (names[i].trim() === 'My Account') {
            await links.nth(i).click();
            break;
        }
    }

    await links.filter({ hasText: 'My Account' }).click();

});