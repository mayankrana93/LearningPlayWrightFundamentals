import { test, expect } from '@playwright/test'

test.describe('Basic Webtable', () => {

    test('Verify Benett is living in UK', async ({ page }) => {
        await page.goto('https://awesomeqa.com/webtable.html');
        //¸

        const rows: number = await page.locator("//table[@id='customers']/tbody/tr").count();
        const cols = await page.locator("//table[@id='customers']/tbody/tr[5]/td").count();

        page.locator('');

        const firstPart = "//table[@id='customers']/tbody/tr[";
        const secondPart = "]/td["
        const thirdPart = "]"


        for (let i = 2; i <= rows; i++) {
            for (let j = 1; j <= cols; j++) {
                const dynamicPath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
                console.log(dynamicPath);

                const data = await page.locator(dynamicPath).innerText();
                console.log(data);

                if (data.includes('Helen Bennett')) {
                    const countrySearch = await page.locator(`${dynamicPath}/following-sibling::td`).innerText();
                    console.log(`Helen lives in ${countrySearch}`);
                }

            }
        }

        //Playwright native
        const row1 = page.locator('#customers tbody tr', { hasText: 'Helen Bennett' });
        const country1 = await row1.locator('td').nth(2).innerText();
        console.log(`Benett lives in ${country1}`);
















        const find = await page.locator('//table[@id="customers"]/tbody/tr', { hasText: 'Giovanni Rovelli' }).locator('td').nth(2).innerText();
        console.log(find);
    });
});

