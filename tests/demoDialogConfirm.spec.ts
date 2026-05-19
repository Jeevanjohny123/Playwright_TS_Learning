import { test, expect, Page } from '@playwright/test';

test('Confirm hanle', async({page})=>{
    page.on('dialog', async(dialog)=>{
        console.log(dialog.message());
        console.log('The type is '+dialog.type());
        await dialog.accept()
        // await page.waitForTimeout(3000);
    });
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
    await page.locator('//a[@id="confirm"]').click();
    await page.waitForTimeout(5000);
});