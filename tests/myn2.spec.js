import {test} from '@playwright/test'

test("Launch",async({page})=>{

    await page.goto('https://www.myntra.com/boy-tshirts');
    let totalPrice= await page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice" or not(@class) and text()]`).allInnerTexts();
    console.log("Total price:",totalPrice)

    let minimumprice = totalPrice.map((minimum)=>{
        const remove = minimum.replace('Rs. ','')
       return Number(remove)

    })
    console.log("removed:",minimumprice)

    let minimumValueNumber = Math.min(...minimumprice)
    console.log("MinimumValue:",minimumValueNumber)

    const finalMinimumprice = await page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice" and normalize-space()="Rs. ${minimumValueNumber} or not(@class) and normalize-space()="Rs. ${minimumValueNumber}"]/ancestor::div[@class="product-productMetaInfo"]/child::h4[@class="product-product"]`).textContent();
    console.log("FinalMinimumPrice:",finalMinimumprice)

})