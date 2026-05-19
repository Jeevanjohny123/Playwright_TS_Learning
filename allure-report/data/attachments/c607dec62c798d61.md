# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demowindowhandles.spec.ts >> Window handles
- Location: tests\demowindowhandles.spec.ts:3:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('input#twotabsearchtextbox')

```

# Test source

```ts
  1  | import { test, expect, Page } from '@playwright/test';
  2  | 
  3  | test('Window handles', async({page})=>{
  4  |      await page.goto('https://www.amazon.in/');
  5  |     await page.locator('xpath=//button[@aria-label="Expand Account and Lists"]').click();
  6  |     await page.locator('xpath=//span[text()="Sign in"]').click();
  7  |     await page.locator('#ap_email_login').fill('9497025995');
  8  |     await page.locator('.a-button-input').click();
  9  |     await page.locator('#ap_password').fill('Jeevan@123');
  10 |     await page.locator('#signInSubmit').click();
  11 |     const search= page.locator('input#twotabsearchtextbox');
> 12 |     await search.fill('iPhone 16');
     |                  ^ Error: locator.fill: Target page, context or browser has been closed
  13 |     await search.press('Enter');
  14 |     // await page.locator('xpath=//span[text()="iPhone 15 (128 GB) - Blue"]').click();
  15 |     await page.waitForTimeout(3000);
  16 |     const [newPage]=await Promise.all([page.context().waitForEvent('page'),
  17 |      page.locator('xpath=//span[text()="iPhone 15 (128 GB) - Blue"]').click()]);
  18 |     await newPage.waitForLoadState();
  19 |     console.log(await newPage.title());
  20 |     console.log(await page.title());
  21 |     console.log(await newPage.locator('//span[@class="a-size-extra-large inemi-amount"]').innerText());
  22 |     // await page.bringToFront();
  23 |     // console.log(await page.title());
  24 | });
```