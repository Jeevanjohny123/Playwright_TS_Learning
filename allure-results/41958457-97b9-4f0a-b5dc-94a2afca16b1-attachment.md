# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: yamlparaloginlogout.spec.ts >> Login test for problem_user
- Location: tests\yamlparaloginlogout.spec.ts:11:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Test source

```ts
  1  | import { test, expect, Page } from '@playwright/test';
  2  | import fs from 'fs';
  3  | import YAML from 'yaml';
  4  | import path from 'path';
  5  | //Read file
  6  | const file=fs.readFileSync('./tests/testdata/users.yaml', 'utf8');
  7  | //Parse YAML--> JSON Object
  8  | const testData=YAML.parse(file);
  9  | 
  10 | testData.forEach((data:any)=>{
  11 |     test(`Login test for ${data.username}`, async({page})=>{
  12 |         await page.goto('https://www.saucedemo.com/');
  13 |         await page.locator('#user-name').fill(data.username);
> 14 |         await page.waitForTimeout(3000);
     |                    ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  15 |         await page.locator('#password').fill(data.password);
  16 |         await page.locator('xpath=//input[@id="login-button"]').click();
  17 |         await page.waitForTimeout(3000);
  18 |         await page.locator('//button[@id="react-burger-menu-btn"]').click();
  19 |         await page.locator('//a[@id="logout_sidebar_link"]').click();
  20 |     });
  21 | 
  22 | });
  23 | 
```