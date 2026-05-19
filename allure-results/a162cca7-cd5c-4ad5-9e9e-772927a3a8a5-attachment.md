# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: draganddropFrames.spec.ts >> Drag and drop
- Location: tests\draganddropFrames.spec.ts:3:1

# Error details

```
Error: locator.dragTo: Target page, context or browser has been closed
Call log:
  - waiting for locator('iframe').nth(1).contentFrame().locator('img[alt="The peaks of High Tatras"]')

```

# Test source

```ts
  1  | import { test, expect, Page } from '@playwright/test';
  2  | 
  3  | test('Drag and drop', async({page})=>{
  4  |     await page.goto('https://www.globalsqa.com/demo-site/draganddrop/');
  5  |     
  6  |     const frame=page.frameLocator('iframe').nth(1);
  7  |     const source=frame.locator('img[alt="The peaks of High Tatras"]');
  8  |     const target=frame.locator('div[id="trash"]');
> 9  |     await source.dragTo(target);
     |                  ^ Error: locator.dragTo: Target page, context or browser has been closed
  10 |     await page.waitForTimeout(2000);
  11 | });
```