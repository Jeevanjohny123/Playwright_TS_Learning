import { test, expect, Page } from '@playwright/test';

test('Checkbox testing', async({page})=>{
    test.slow();
    await page.goto('https://www.amazon.in/');
    await page.locator('xpath=//button[@aria-label="Expand Account and Lists"]').click();
    await page.locator('xpath=//span[text()="Sign in"]').click();
    await page.locator('#ap_email_login').fill('9497025995');
    await page.locator('.a-button-input').click();
    await page.locator('#ap_password').fill('Jeevan@123');
    await page.locator('#signInSubmit').click();
    await page.getByAltText('MECRAAF® 12V Cordless Screwdriver and Drill Machine - Compact, Lightweight, Powerful - 1300 RPM | Reversible switch...').click();
    await page.locator('#mbb-offeringID-1').scrollIntoViewIfNeeded();
    const checkboxElement=await page.locator('#mbb-offeringID-1');
    await page.waitForTimeout(5000);
    await checkboxElement.setChecked(true);
    await page.waitForTimeout(5000);
    await checkboxElement.setChecked(false);
    await page.waitForTimeout(2000);


});