import {test} from '@playwright/test'

test("context1",async({browser})=>{
    let context1 = await browser.newContext({
        recordVideo :{
            dir : 'screenrecord/'
        }
    })
    let page1 = await context1.newPage();
   await page1.goto('https://www.saucedemo.com/');

      await page1.waitForTimeout(5000)

   let page2 = await context1.newPage();
   await page2.goto('https://www.instagram.com/');
   page2.screenshot({path: 'Screenshots/page2.png'})

   await page1.waitForTimeout(5000)


})