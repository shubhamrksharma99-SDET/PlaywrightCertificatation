import { test, expect } from '@playwright/test';
 
test('Simple Form Demo', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
 
  await page.waitForLoadState('networkidle');
 
  await page.click('text=Simple Form Demo');
 
  await expect(page).toHaveURL(/simple-form-demo/);
 
  await page.waitForLoadState('networkidle');
 
  const message = 'Welcome to TestMe AI';
 
  await page.fill('#user-message', message);
  await page.click('#showInput');
  await expect(page.locator('#message')).toHaveText(message, { timeout: 10000 });
});