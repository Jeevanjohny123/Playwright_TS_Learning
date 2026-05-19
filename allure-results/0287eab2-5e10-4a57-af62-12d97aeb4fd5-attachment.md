# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: yamlparaloginlogout.spec.ts >> Login test for visual_user
- Location: tests\yamlparaloginlogout.spec.ts:11:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[@id="logout_sidebar_link"]')
    - locator resolved to <a href="#" id="logout_sidebar_link" class="bm-item menu-item" data-test="logout-sidebar-link">Logout</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - generic:
            - generic [ref=e7]:
              - button "Open Menu" [ref=e8] [cursor=pointer]
              - img "Open Menu" [ref=e9]
            - generic [ref=e10]:
              - navigation [ref=e12]:
                - link "All Items" [active] [ref=e13] [cursor=pointer]:
                  - /url: "#"
                - link "About" [ref=e14] [cursor=pointer]:
                  - /url: https://saucelabs.com/
                - link "Logout" [ref=e15] [cursor=pointer]:
                  - /url: "#"
                - link "Reset App State" [ref=e16] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e17]:
                - button "Close Menu" [ref=e18] [cursor=pointer]
                - img "Close Menu" [ref=e19]
        - generic [ref=e21]: Swag Labs
      - generic [ref=e24]:
        - generic [ref=e25]: Products
        - generic [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: Name (A to Z)
          - combobox [ref=e29]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - generic [ref=e33]:
      - generic [ref=e34]:
        - link "Sauce Labs Backpack" [ref=e36] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Backpack" [ref=e37]
        - generic [ref=e38]:
          - generic [ref=e39]:
            - link "Sauce Labs Backpack" [ref=e40] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e41]: Sauce Labs Backpack
            - generic [ref=e42]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e43]:
            - generic [ref=e44]: $73.86
            - button "Add to cart" [ref=e45] [cursor=pointer]
      - generic [ref=e46]:
        - link "Sauce Labs Bike Light" [ref=e48] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bike Light"
        - generic [ref=e49]:
          - generic [ref=e50]:
            - link "Sauce Labs Bike Light" [ref=e51] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e52]: Sauce Labs Bike Light
            - generic [ref=e53]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
          - generic [ref=e54]:
            - generic [ref=e55]: $23.65
            - button "Add to cart" [ref=e56] [cursor=pointer]
      - generic [ref=e57]:
        - link "Sauce Labs Bolt T-Shirt" [ref=e59] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bolt T-Shirt"
        - generic [ref=e60]:
          - generic [ref=e61]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e62] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e63]: Sauce Labs Bolt T-Shirt
            - generic [ref=e64]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
          - generic [ref=e65]:
            - generic [ref=e66]: $76.28
            - button "Add to cart" [ref=e67] [cursor=pointer]
      - generic [ref=e68]:
        - link "Sauce Labs Fleece Jacket" [ref=e70] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Fleece Jacket" [ref=e71]
        - generic [ref=e72]:
          - generic [ref=e73]:
            - link "Sauce Labs Fleece Jacket" [ref=e74] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e75]: Sauce Labs Fleece Jacket
            - generic [ref=e76]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
          - generic [ref=e77]:
            - generic [ref=e78]: $66.72
            - button "Add to cart" [ref=e79] [cursor=pointer]
      - generic [ref=e80]:
        - link "Sauce Labs Onesie" [ref=e82] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Onesie"
        - generic [ref=e83]:
          - generic [ref=e84]:
            - link "Sauce Labs Onesie" [ref=e85] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e86]: Sauce Labs Onesie
            - generic [ref=e87]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
          - generic [ref=e88]:
            - generic [ref=e89]: $23.54
            - button "Add to cart" [ref=e90] [cursor=pointer]
      - generic [ref=e91]:
        - link "Test.allTheThings() T-Shirt (Red)" [ref=e93] [cursor=pointer]:
          - /url: "#"
          - img "Test.allTheThings() T-Shirt (Red)"
        - generic [ref=e94]:
          - generic [ref=e95]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e96] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e97]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e98]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e99]:
            - generic [ref=e100]: $2.03
            - button "Add to cart" [ref=e101] [cursor=pointer]
  - contentinfo [ref=e102]:
    - list [ref=e103]:
      - listitem [ref=e104]:
        - link "Twitter" [ref=e105] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e106]:
        - link "Facebook" [ref=e107] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e108]:
        - link "LinkedIn" [ref=e109] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e110]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  17 |         await page.waitForTimeout(3000);
  18 |         await page.locator('//button[@id="react-burger-menu-btn"]').click();
> 19 |         await page.locator('//a[@id="logout_sidebar_link"]').click();
     |                                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  20 |     });
  21 | 
  22 | });
  23 | 
```