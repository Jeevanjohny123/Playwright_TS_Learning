import { test, expect, Page } from '@playwright/test';

test('Prompt handling', async({page})=>{
    page.on('dialog', async(dialog)=>{
        console.log('The type is '+dialog.type());
        console.log(dialog.message());
        dialog.accept('Message for prompt to understand');
    });
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
    await page.locator('//a[@id="prompt"]').click();
    await page.waitForTimeout(5000);
});