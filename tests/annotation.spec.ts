import { test, expect, Page } from '@playwright/test';

//Skipping a test
test.skip('This test is skipped', async({page})=>{
    console.log('Inside the test case marked as skip');
    await page.goto('https://www.saucedemo.com/');
    const title:string=await page.title();
    expect(title).toBe('Swag Labs');
});

//Marking a test as expected to fail
test.fail('This test is expected to fail', async({page})=>{
    console.log('Inside the test case marked as failed');
    await page.goto('https://www.saucedemo.com/');
    await expect(page.getByText('Swag Labs')).toHaveText('swag');
    console.log('After assertion failure');
});

//Maring a test with a fixme annotation
test.fixme('This test need to be fixed', async({page})=>{
    console.log('Inside fixme');
    await page.goto('https://www.saucedemo.com/');
    const title:string=await page.title();
    expect(title).toBe('Labs');//Incorrect expectation, this test case will be skipped
});

//Marking a test as slow
test('This test isw slow', async({page})=>{
    test.slow();
    console.log('Inside test slow method');
})