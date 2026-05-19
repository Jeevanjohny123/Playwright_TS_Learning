import { test, expect, Page } from '@playwright/test';

test('test dropdown', async({page})=>{
    test.slow();
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.waitForTimeout(7000);
    await page.locator('#password').fill('secret_sauce');
    await page.locator('xpath=//input[@id="login-button"]').click();
    await page.waitForTimeout(7000);
    //selecting by index
    await page.locator('.product_sort_container').selectOption({index:1});
    await page.waitForTimeout(7000);
    //selecting by value
    await page.locator('.product_sort_container').selectOption('lohi');
    await page.waitForTimeout(7000);
    //selecting by visible text or label
    await page.locator('.product_sort_container').selectOption({label:'Price (high to low)'});
    await page.waitForTimeout(7000);
    await page.close();

});