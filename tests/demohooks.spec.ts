import { test, expect, Page } from '@playwright/test';

let page:Page;

test.beforeAll(async({browser})=>{
  page=await browser.newPage();
  page.setDefaultTimeout(80000);
  
  await page.goto('https://www.saucedemo.com/');
  console.log('Navigate to URL before all test');
});
test.beforeEach('login',async()=>{
  
await page.locator('//input[@id="user-name"]').fill('standard_user');
await page.waitForTimeout(7000);
await page.locator('//input[@id="password"]').fill('secret_sauce');
await page.locator('//input[@id="login-button"]').click();
console.log('Login before each test');
});

test('Add to cart', async()=>{
  await page.waitForTimeout(2000);
  await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();
  await page.waitForTimeout(6000);
  await page.locator('//a[@class="shopping_cart_link"]').click();
  await page.waitForTimeout(5000);
  console.log('Test case1-- Add to cart');

});
test('Reverse sort', async()=>{
  await page.locator('//select[@class="product_sort_container"]').selectOption({label: 'Name (Z to A)'});
  await page.waitForTimeout(5000);
  console.log('Test case 2---Reverse sort');

});

test.afterEach(async()=>{
  await page.locator('//button[@id="react-burger-menu-btn"]').click();
  await page.locator('//a[@id="logout_sidebar_link"]').click();
  await page.waitForTimeout(6000);
  console.log('Logout after each test');
});



test.afterAll(async({browser})=>{
  browser.close();
  console.log('closing browser after all tests');
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
