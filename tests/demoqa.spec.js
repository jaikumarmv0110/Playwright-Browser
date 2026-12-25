import {test} from '@playwright/test'

test("form",async({page})=>{
   await page.goto("https://demo-qa-app.azurewebsites.net/automation-practice-form");
    await page.getByPlaceholder("First Name").type("Jai");
    await page.getByPlaceholder("Last Name").type("kumar");
    await page.getByPlaceholder("name@example.com").type("jk@gmail.com");
    await page.locator('//input[@id="gender-radio-1"][1]').click();
    await page.getByPlaceholder("Mobile Number").fill("123456789");
    await page.locator('//div[contains(@class,"subjects-auto-complete__v")]').fill("software");
    await page.getByRole('button',{name:'Submit'}).click();
    await page.waitForTimeout(3000);

})