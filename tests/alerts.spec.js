import {test} from '@playwright/test'

test('alert',async({page})=>{
   await page.goto('https://demoqa.com/alerts');

   await page.on('dialog',async(dialog)=>{
        await page.waitForTimeout(2000)
        await dialog.accept();
        console.log(dialog.message());
        console.log(dialog.type());

    })
    await page.locator('[id="alertButton"]').click()


})

test ('Confirm',async({page})=>{
     await page.goto('https://demoqa.com/alerts');


    await page.on('dialog',async(confirm)=>{
        await page.waitForTimeout(2000)
        await confirm.dismiss();
        //await confirm.accept();
        console.log(confirm.message());
        console.log(confirm.type());
    })

    await page.locator('[id="confirmButton"]').click();
})

test('Prompt',async({page})=>{
    await page.goto('https://demoqa.com/alerts'); 

    await page.on('dialog',async(prompt)=>{
        await page.waitForTimeout(2000)
        await prompt.accept('Hello');
        console.log(prompt.message());
        console.log(prompt.type());
    })

    await page.locator('[id="promptButton"]').click();
})