import {test} from '@playwright/test'

test("Launch",async({page})=>{

    console.log("Browser Launch:")

    await page.goto('https://www.amazon.in/');
    await page.screenshot({path : 'Screenshots/amazon.png'})
    await page.waitForTimeout(3000);
     await page.goto('https://www.instagram.com/');
    await page.waitForTimeout(3000);
     await page.goto('https://sauce-demo.myshopify.com/');
    await page.waitForTimeout(3000);
    await page.goBack();
  // await page.waitForTimeout(3000);
    await page.goForward();
   //await page.waitForTimeout(3000);
    await page.reload();

    console.log("Browser Launch Completed")

})

test("redbus",async({page})=>{

    console.log("Redbus Launch:")

    await page.goto('https://www.redbus.in/');
    await page.screenshot({path : 'Screenshots/redbus.png'})
    await page.waitForTimeout(3000)
    const url=page.url();
    console.log(url);
     const title=page.title();
    console.log(title);

    console.log("Redbus Launch Completed")
    

})

