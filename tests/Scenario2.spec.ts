import { test, expect } from '@playwright/test';
 
test('Slider Demo', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.click('text=Drag & Drop Sliders');
  await page.waitForLoadState('networkidle');
  const slider = page.locator('#slider3 input[type="range"]');
  await slider.focus();
  const currentValue = await slider.inputValue();
  const presses = 95 - parseInt(currentValue);
  
  for (let i = 0; i < presses; i++) {
    await slider.press('ArrowRight');
  }
 
  await expect(page.locator('#rangeSuccess'))
    .toHaveText('95', { timeout: 10000 });
});