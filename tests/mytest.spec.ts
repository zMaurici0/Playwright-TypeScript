import {test, expect} from '@playwright/test'; 

test('My first test', async ({ page }) => {
    await page.goto('https://google.com');
    await page.locator('textarea[name="q"]').fill('Playwright');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);
});