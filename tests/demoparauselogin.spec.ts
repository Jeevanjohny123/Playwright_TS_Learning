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
        if(page.url()=='https://www.saucedemo.com/inventory.html'){
            await page.locator('//button[@id="react-burger-menu-btn"]').click();
            await page.locator('//a[@id="logout_sidebar_link"]').click();
            console.log(`Successfully logged in Mr.${data.Username}`);
        }else{
            console.log(`Unsuccessful login for ${data.Username}`);
        }
        // await page.waitForTimeout(2000);
        
    });
}

//use the below as well while learning:

// import { test } from '@playwright/test';
// import { readExcel } from '../utils/excelReader';

// const users = readExcel('./testdata.xlsx');

// users.forEach((user: any) => {
//   test(`Login with ${user.username}`, async ({ page }) => {
//     await page.goto('https://example.com');

//     await page.fill('#username', user.username);
//     await page.fill('#password', user.password);

//     await page.click('button[type="submit"]');
//   });
// });