import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/Login');
  await expect(page.locator('#Input_UsernameVal')).toBeVisible();
  await expect(page.locator('#Input_PasswordVal')).toBeVisible();
  await page.locator('#Input_UsernameVal').click();
  await page.locator('#Input_UsernameVal').fill('manuel.luis@observeverything.example');
  await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/');
  await page.locator('#Input_PasswordVal').click();
  await page.locator('#Input_PasswordVal').fill('Outsystems@1234');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/');
 
});