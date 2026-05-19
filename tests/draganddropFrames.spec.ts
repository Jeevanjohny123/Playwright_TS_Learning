import { test, expect, Page } from '@playwright/test';

test('Drag and drop', async({page})=>{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/');
    
    const frame=page.frameLocator('iframe').nth(2);
    const source=frame.locator('img[alt="The peaks of High Tatras"]');
    const target=frame.locator('div[id="trash"]');
    await source.dragTo(target);
    await page.waitForTimeout(2000);
});