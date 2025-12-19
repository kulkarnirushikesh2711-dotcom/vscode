import { test, expect } from '@playwright/test';
import {PlaywrightOSAssertions} from './OSAssertions';
import {PlaywrightOSInterations} from './OSInterations';
import {PlaywrightOSBehaviors} from './OSBehaviors';

test('test', async ({ page }) => {
  const customOSAssertions = new PlaywrightOSAssertions(page);
  const customOSInterations = new PlaywrightOSInterations(page);
  const customOSBehaviors = new PlaywrightOSBehaviors(page);



await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/Login');
await page.waitForLoadState('networkidle');
await expect(page.locator('#Input_UsernameVal')).toBeVisible();
await expect(page.locator('#Input_PasswordVal')).toBeVisible();
await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
await customOSInterations.ClickElementByOSPropertyName("Input_UsernameVal");
await page.locator('#Input_UsernameVal').fill('manuel.luis@observeverything.example');
await page.locator('#Input_PasswordVal').click();
await page.locator('#Input_PasswordVal').fill('Outsystems@1234');
await page.getByRole('button', { name: 'Login' }).click();
await page.goto('https://personal-5f6lsdw0.outsystemscloud.com/OrderManagement/');
await page.waitForLoadState('networkidle');
await expect(page.getByText('Welcome, Manuel Luís')).toBeVisible();
await expect(page.getByRole('link', { name: 'Orders' })).toBeVisible();
//await expect(page.getByRole('button', { name: 'New Order' })).toBeVisible();
await customOSAssertions.AssertElementVisible("ButtonNewOrder");
await expect(page.locator('#b1-Header').getByRole('link').filter({ hasText: /^$/ })).toBeVisible();
await page.getByRole('link', { name: 'Orders' }).click();
//await expect(page.getByRole('button', { name: 'New Order' })).toBeVisible();
await expect(page.locator('.vscomp-toggle-button')).toBeVisible();
await page.getByRole('link').filter({ hasText: /^$/ }).click();
});
