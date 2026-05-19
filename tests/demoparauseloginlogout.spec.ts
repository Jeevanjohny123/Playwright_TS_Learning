import { test, expect, Page } from '@playwright/test';
import XLSX from 'xlsx';

const workbook=XLSX.readFile('./tests/testdata/Creds.xlsx');
const sheet=workbook.Sheets[workbook.SheetNames[0]];
const testdata=XLSX.utils.sheet_to_json(sheet);

for(const data of testdata as any[]){
    test(`Login test for ${data.Username}`, async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(data.Username);
        await page.waitForTimeout(3000);
        await page.locator('#password').fill(data.Password);
        await page.locator('xpath=//input[@id="login-button"]').click();
        await page.waitForTimeout(3000);
        await page.locator('//button[@id="react-burger-menu-btn"]').click();
        await page.locator('//a[@id="logout_sidebar_link"]').click();
        // await page.waitForTimeout(2000);
        
    })
}