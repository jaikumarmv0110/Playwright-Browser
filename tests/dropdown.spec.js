import { test, expect } from '@playwright/test';

test("Select Dropdown",async({page})=>{
  await page.goto('https://demoqa.com/select-menu')

  //single Select:
   await  page.locator('//select[@id="oldSelectMenu"]').selectOption("2");
    await page.waitForTimeout(3000)

     await  page.locator('//select[@id="oldSelectMenu"]').selectOption({label:"Yellow"});
    await page.waitForTimeout(3000)

//Multiple Select:
  await  page.locator('//select[@id="oldSelectMenu"]').selectOption(["8","9"]);
    await page.waitForTimeout(3000)

     await  page.locator('//select[@id="oldSelectMenu"]').selectOption([{label:"Purple"},{label:"Aqua"}]);
    await page.waitForTimeout(3000)


})

test("General Dropdown",async({page})=>{
     await page.goto('https://demoqa.com/select-menu')
     await page.locator('//input[@id="react-select-2-input"]').click()
     await page.getByText('Group 1, option 1').click()
     await page.waitForTimeout(3000)


})