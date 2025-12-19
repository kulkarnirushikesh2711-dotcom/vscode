import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/Login');
  await expect(page.getByTestId('SampleUsersLink')).toBeVisible();
  await page.getByTestId('SampleUsersLink').click();

  await page.getByTestId('SampleUserLoginLink0').click();
  await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/Dashboard');

  await expect(page.getByText('Welcome, Manuel Luís')).toBeVisible();
  await expect(page.getByRole('button', { name: 'New Order' })).toBeVisible();
  await page.getByRole('link', { name: 'Orders' }).click();
  await page.locator('.vscomp-toggle-button').click();
  await page.getByRole('option', { name: 'Manuel Luís' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).dblclick();
  await page.getByRole('link').filter({ hasText: /^$/ }).dblclick();
});