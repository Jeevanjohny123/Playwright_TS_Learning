# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: yamlparaloginlogout.spec.ts >> Login test for abc
- Location: tests\yamlparaloginlogout.spec.ts:11:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@id="react-burger-menu-btn"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - textbox "Username" [ref=e11]: abc
        - img [ref=e12]
      - generic [ref=e14]:
        - textbox "Password" [ref=e15]: xyz
        - img [ref=e16]
      - 'heading "Epic sadface: Username and password do not match any user in this service" [level=3] [ref=e19]':
        - button [ref=e20] [cursor=pointer]:
          - img [ref=e21]
        - text: "Epic sadface: Username and password do not match any user in this service"
      - button "Login" [active] [ref=e23] [cursor=pointer]
    - generic [ref=e25]:
      - generic [ref=e26]:
        - heading "Accepted usernames are:" [level=4] [ref=e27]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e28]:
        - heading "Password for all users:" [level=4] [ref=e29]
        - text: secret_sauce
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
  10 | for(const data of testData){
  11 |     test(`Login test for ${data.username}`, async({page})=>{
  12 |         await page.goto('https://www.saucedemo.com/');
  13 |         await page.locator('#user-name').fill(data.username);
  14 |         await page.waitForTimeout(3000);
  15 |         await page.locator('#password').fill(data.password);
  16 |         await page.locator('xpath=//input[@id="login-button"]').click();
  17 |         await page.waitForTimeout(3000);
> 18 |         await page.locator('//button[@id="react-burger-menu-btn"]').click();
     |                                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  19 |         await page.locator('//a[@id="logout_sidebar_link"]').click();
  20 |     });
  21 | }
  22 | 
```