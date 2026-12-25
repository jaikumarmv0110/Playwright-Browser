import { test, expect } from '@playwright/test';

test('Total No.of.Products', async ({ page }) => {

    await page.goto('https://www.myntra.com/boys-tshirts');

    //find the locator all products
    let product = page.locator("//li[@class='product-base']");
     
    //verify the first product
    await expect(product.first()).toBeVisible();

    //count total products
    let count = await product.count();

    console.log("Total number of product:", count);

    //create the minprice function
    async function minPrice() {

    //locate all prices
        let discountedPrice = page.locator(
            "//div[@class='product-price']/descendant::span[@class='product-discountedPrice' or (not(@class) and not(child::span))]"
        );
    
    //count prices
        let discountCount = await discountedPrice.count();

        console.log("Total price count:", discountCount);

    //Get all prices
        let prices = await discountedPrice.allTextContents();

        console.log(prices);
     
    //convert prices text into numbers
        let priceNumbers = prices.map(price =>
            Number(price.replace(/[^0-9]/g, ''))
        );

        console.log(priceNumbers);

    //find the minimum price
        let minimumPrice = Math.min(...priceNumbers);

        console.log("Minimum Price:", minimumPrice);
 
    //call the productName() function
       const bName= await productName(minimumPrice);
       console.log(bName)
    }
    
    //find the product name
    async function productName(minPrice) {

    
        let minProduct = page.locator(
            `//div[@class='product-price']/descendant::span
            [@class='product-discountedPrice' or (not(@class) and not(child::span))]
            [normalize-space()='Rs. ${minPrice}']
            /ancestor::div[@class='product-productMetaInfo']`
        ).first();

    //Get brand name
        let brandName = await minProduct
            .locator("xpath=./h3[@class='product-brand']")
            .textContent();

    //Get product description
        let productDescription = await minProduct
            .locator("xpath=./h4[@class='product-product']")
            .textContent();

    //print final result
        
        console.log("Product Description:", productDescription);
        console.log("Minimum Product Price: Rs.", minPrice);
        return brandName;
    }
    
    //Execute the function
    await minPrice();

});