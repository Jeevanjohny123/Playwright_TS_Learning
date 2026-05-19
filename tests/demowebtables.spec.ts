import { test, expect, Page } from '@playwright/test';

test('Simple web table', async ({page})=>{
    await page.goto('file:///C:/Users/JeevanPJohny/Desktop/table.html');
    const table= page.locator('table');
    const rows= table.locator('tr');
    console.log('Rows count: '+await rows.count());
    const headers= rows.locator('th');
    console.log('Headers count: '+await headers.count());
    const columnCount=await rows.locator('td').count();
    console.log('Columns count: '+columnCount);

    let allElements=[];
    allElements.push(...await rows.locator(':scope').allInnerTexts());
    allElements.forEach(element=>console.log(element));
})