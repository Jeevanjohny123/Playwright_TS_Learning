import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import YAML from 'yaml';
import path from 'path';
//Read file
const file=fs.readFileSync('./tests/testdata/users.yaml', 'utf8');
//Parse YAML--> JSON Object
const testData=YAML.parse(file);

testData.forEach((data:any)=>{
    test(`Login test for ${data.username}`, async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(data.username);
        await page.waitForTimeout(4000);
        await page.locator('#password').fill(data.password);
        await page.locator('xpath=//input[@id="login-button"]').click();
        await page.waitForTimeout(3000);
        await page.locator('xpath=//button[@id="react-burger-menu-btn"]').click();
        await page.locator('xpath=//a[@id="logout_sidebar_link"]').click();
    });

});
