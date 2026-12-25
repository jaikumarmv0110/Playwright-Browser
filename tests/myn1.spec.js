import {test} from '@playwright/test'

test("Launch",async({page})=>{

    await page.goto('https://www.myntra.com/boy-tshirts');

    //total product and count:
    const products = page.locator('//li[@class="product-base"]');

    const prodcount = await products.count();

    console.log("Total products:", prodcount);

    //Total Price and count:
    const price = page.locator('//span[@class="product-discountedPrice"]');
    //await page.waitForSelector(price);

    const pricecount = await price.count();

    console.log("Total Price:", pricecount);

    //Minimum Price Amoung all Product 145:
    const minprice = await price.allInnerTexts();
    console.log("prints price", minprice)

    const mini =minprice.map((val)=>{
      const value = val.replace(/Rs\.|\s|,/g,"");
       return Number(value)
    });
console.log("Minimum price number",mini);

const discountedminimumprice=Math.min(...mini);
console.log("Final Minimum Price:",discountedminimumprice);


const minprodname = await page.locator(`//li[@class="product-base"]/descendant::span[@class="product-discountedPrice" and contains(.,"${discountedminimumprice}")]/ancestor::div[@class="product-productMetaInfo"]/child::h4[@class="product-product"]`).textContent()
console.log("Minimum ProductName:",minprodname);

// //notdiscount prices:
// const notdiscountedPrice=await page.locator('//li[@class="product-base"]//div[@class="product-productMetaInfo"]//div[@class="product-price"]//span[not(@class) and text()]')

// const countnotdiscountedPrice = await notdiscountedPrice.count()
// console.log("actual price:",countnotdiscountedPrice)

// const notdiscountTextprice = await notdiscountedPrice.allInnerTexts()
// console.log("not discounted price:",notdiscountTextprice)

// const notdiscountprice = notdiscountTextprice.map((nv)=>{
//   return Number(nv.replace(/Rs\.|\s|,/g,""))

// })
// console.log("not discounted minimum price:",notdiscountprice)

// const notdiscountedPriceminimum = Math.min(...notdiscountprice)
// console.log("NotdiscountedpriceMinimum:",notdiscountedPriceminimum)


// //total Minimum price:
const totalminimumprice = page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${discountedminimumprice}'] | //li[@class="product-base"]//div[@class="product-price"]//span[not(@class)and normalize-space()= text()]`).textContent();
console.log("Totalminimumpricecount:",totalminimumprice)


});

                                                                                                                                                                                                                                                                                                                       