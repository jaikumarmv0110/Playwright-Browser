import {test} from '@playwright/test'

test ("locators",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.waitForTimeout(3000);
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator(".submit-button.btn_action").click();
await page.waitForTimeout(3000);
//await page.screenshot({path:'screenshot/"saucedemo.png'})

})