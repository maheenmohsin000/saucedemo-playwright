const { test, expect } = require('@playwright/test');

test('Complete checkout', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  await page.locator('.shopping_cart_link').click();

  await page.locator('#checkout').click();

  await page.locator('#first-name').fill('Maheen');
  await page.locator('#last-name').fill('Mohsin');
  await page.locator('#postal-code').fill('75500');

  await page.locator('#continue').click();
  await page.locator('#finish').click();

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});