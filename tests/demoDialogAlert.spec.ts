import { test, expect, Page } from '@playwright/test';

test('Alert handle', async({page})=>{
    page.on('dialog', async(dialog)=>{
    console.log(dialog.message());
    console.log(dialog.type());
    await dialog.accept();
    });
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
    await page.locator('//a[@id="alert"]').click();
});