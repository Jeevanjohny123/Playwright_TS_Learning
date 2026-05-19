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

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
      - generic [ref=e14]:
        - generic [ref=e15]: Products
        - generic [ref=e17] [cursor=pointer]:
          - generic [ref=e18]: Name (A to Z)
          - combobox [ref=e19]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - generic [ref=e23]:
      - generic [ref=e24]:
        - link "Sauce Labs Backpack" [ref=e26] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Backpack"
        - generic [ref=e27]:
          - generic [ref=e28]:
            - link "Sauce Labs Backpack" [ref=e29] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e30]: Sauce Labs Backpack
            - generic [ref=e31]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e32]:
            - generic [ref=e33]: $29.99
            - button "Add to cart" [ref=e34] [cursor=pointer]
      - generic [ref=e35]:
        - link "Sauce Labs Bike Light" [ref=e37] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bike Light"
        - generic [ref=e38]:
          - generic [ref=e39]:
            - link "Sauce Labs Bike Light" [ref=e40] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e41]: Sauce Labs Bike Light
            - generic [ref=e42]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
          - generic [ref=e43]:
            - generic [ref=e44]: $9.99
            - button "Add to cart" [ref=e45] [cursor=pointer]
      - generic [ref=e46]:
        - link "Sauce Labs Bolt T-Shirt" [ref=e48] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bolt T-Shirt"
        - generic [ref=e49]:
          - generic [ref=e50]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e51] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e52]: Sauce Labs Bolt T-Shirt
            - generic [ref=e53]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
          - generic [ref=e54]:
            - generic [ref=e55]: $15.99
            - button "Add to cart" [ref=e56] [cursor=pointer]
      - generic [ref=e57]:
        - link "Sauce Labs Fleece Jacket" [ref=e59] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Fleece Jacket"
        - generic [ref=e60]:
          - generic [ref=e61]:
            - link "Sauce Labs Fleece Jacket" [ref=e62] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e63]: Sauce Labs Fleece Jacket
            - generic [ref=e64]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
          - generic [ref=e65]:
            - generic [ref=e66]: $49.99
            - button "Add to cart" [ref=e67] [cursor=pointer]
      - generic [ref=e68]:
        - link "Sauce Labs Onesie" [ref=e70] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Onesie"
        - generic [ref=e71]:
          - generic [ref=e72]:
            - link "Sauce Labs Onesie" [ref=e73] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e74]: Sauce Labs Onesie
            - generic [ref=e75]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
          - generic [ref=e76]:
            - generic [ref=e77]: $7.99
            - button "Add to cart" [ref=e78] [cursor=pointer]
      - generic [ref=e79]:
        - link "Test.allTheThings() T-Shirt (Red)" [ref=e81] [cursor=pointer]:
          - /url: "#"
          - img "Test.allTheThings() T-Shirt (Red)"
        - generic [ref=e82]:
          - generic [ref=e83]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e84] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e85]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e86]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e87]:
            - generic [ref=e88]: $15.99
            - button "Add to cart" [ref=e89] [cursor=pointer]
  - contentinfo [ref=e90]:
    - list [ref=e91]:
      - listitem [ref=e92]:
        - link "Twitter" [ref=e93] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e94]:
        - link "Facebook" [ref=e95] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e96]:
        - link "LinkedIn" [ref=e97] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e98]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  14 |         await page.waitForTimeout(3000);
  15 |         await page.locator('#password').fill(data.password);
  16 |         await page.locator('xpath=//input[@id="login-button"]').click();
> 17 |         await page.waitForTimeout(3000);
     |                    ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  18 |         await page.locator('//button[@id="react-burger-menu-btn"]').click();
  19 |         await page.locator('//a[@id="logout_sidebar_link"]').click();
  20 |     });
  21 | 
  22 | });
  23 | 
```