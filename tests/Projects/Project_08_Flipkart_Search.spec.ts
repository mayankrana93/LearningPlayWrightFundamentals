import { test, expect } from "@playwright/test";

test("Search & Find Cheapest Mac Mini", async ({ page }) => {
    await page.goto("https://www.flipkart.com/search");
    await page.getByPlaceholder("Search for products, brands and more").fill("Mac Mini");

    await page.locator("svg").first().click();
    // await page.locator('//div[contains(@data-id,"MP")]/div/a[3]');

    const products = page.locator("div[data-id]");
    const productsCount = await products.count();

    let cheapestPrice = 999999;
    let cheapestProduct = "";

    for (let i = 0; i < productsCount; i++) {
        let product = products.nth(i);

        const productName = await product.locator("a.pIpigb").innerText();
        const productPrice = await product.locator("div.hZ3P6w").innerText();

        console.log(productName);
        console.log(productPrice);

        let getPrice = Number(productPrice.replace(/[₹,]/g, ""));
        if (getPrice < cheapestPrice) {
            cheapestPrice = getPrice;
            cheapestProduct = productName;
        }
    }

    console.log(cheapestPrice);
    console.log(cheapestProduct);
    //for()
});
