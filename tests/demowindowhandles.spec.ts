import { test, expect, Page } from '@playwright/test';

test('Window handles', async({page})=>{
     await page.goto('https://www.amazon.in/');
    await page.locator('xpath=//button[@aria-label="Expand Account and Lists"]').click();
    await page.locator('xpath=//span[text()="Sign in"]').click();
    await page.locator('#ap_email_login').fill('9497025995');
    await page.locator('.a-button-input').click();
    await page.locator('#ap_password').fill('Jeevan@123');
    await page.locator('#signInSubmit').click();
    const search= page.locator('input#twotabsearchtextbox');
    await search.fill('iPhone 16');
    await search.press('Enter');
    // await page.locator('xpath=//span[text()="iPhone 15 (128 GB) - Blue"]').click();
    await page.waitForTimeout(3000);
    const [newPage]=await Promise.all([page.context().waitForEvent('page'),
     page.locator('xpath=//span[text()="iPhone 15 (128 GB) - Blue"]').click()]);
    await newPage.waitForLoadState();
    console.log(await newPage.title());
    console.log(await page.title());
    console.log(await newPage.locator('//span[@class="a-size-extra-large inemi-amount"]').innerText());
    // await page.bringToFront();
    // console.log(await page.title());
});