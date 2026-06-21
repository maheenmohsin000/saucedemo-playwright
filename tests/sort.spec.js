const { test, expect } = require('@playwright/test');

test('Sort products by Price Low to High', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('[data-test="product-sort-container"]')
    .selectOption('lohi');

  const prices = await page.locator('.inventory_item_price').allTextContents();

  const firstPrice = parseFloat(prices[0].replace('$', ''));
  const lastPrice = parseFloat(prices[prices.length - 1].replace('$', ''));

  expect(firstPrice).toBeLessThan(lastPrice);
});