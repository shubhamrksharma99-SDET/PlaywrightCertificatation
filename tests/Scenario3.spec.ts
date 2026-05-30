import { test, expect } from '@playwright/test';
 
test('Input Form Submit', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
 
  await page.waitForLoadState('networkidle');
 
  // Navigate directly to the form page
  await page.goto('https://www.lambdatest.com/selenium-playground/input-form-demo', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
 
  await page.waitForLoadState('networkidle');
 
  // Click Submit without filling form
  await page.locator('.selenium_btn').click();
 
  // Assert validation error
  await expect(page.locator('#name:invalid')).toBeVisible({ timeout: 5000 });
 
  // Fill all fields
  await page.fill('#name', 'Test User');
  await page.fill('#inputEmail4', 'test@test.com');
  await page.fill('#inputPassword4', 'Password123');
  await page.fill('#company', 'TestCo');
  await page.fill('#websitename', 'https://test.com');
  await page.selectOption('[name="country"]', { label: 'United States' });
  await page.fill('#inputCity', 'New York');
  await page.fill('#inputAddress1', '123 Main St');
  await page.fill('#inputAddress2', 'Apt 1');
  await page.fill('#inputState', 'NY');
  await page.fill('#inputZip', '10001');
 
  await page.click('.selenium_btn');
 
  await expect(page.locator('.success-msg'))
    .toHaveText('Thanks for contacting us, we will get back to you shortly.',
    { timeout: 10000 });
});