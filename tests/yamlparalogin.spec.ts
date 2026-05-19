import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import YAML from 'yaml';
import path from 'path';
//Read file
const file=fs.readFileSync('./tests/testdata/users.yaml', 'utf8');
//Parse YAML--> JSON Object
const testData=YAML.parse(file);

for(const data of testData){
    test(`Login test for ${data.username}`, async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(data.username);
        await page.waitForTimeout(3000);
        await page.locator('#password').fill(data.password);
        await page.locator('xpath=//input[@id="login-button"]').click();
        await page.waitForTimeout(3000);
        if(page.url()=='https://www.saucedemo.com/inventory.html'){
            await page.locator('//button[@id="react-burger-menu-btn"]').click();
            await page.locator('//a[@id="logout_sidebar_link"]').click();
            console.log(`Successfully logged in Mr.${data.username}`);
        }else{
            console.log(`Unsuccessful login for ${data.username}`);
        }
    });
}
