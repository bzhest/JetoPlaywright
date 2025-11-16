import { test, expect } from '@playwright/test';
import { ADMIN } from '../../src/constants/users';
import { PAGE } from '../../src/constants/pages';

test('test', async ({ page }) => {
  await page.goto(PAGE.baseUrl + PAGE.login);
  await page.getByPlaceholder('yours@example.com').fill(ADMIN.email);
  await page.getByPlaceholder('your password').fill(ADMIN.password);
  await page.getByLabel('Log In').click();
  await expect(page.getByText('Admin2')).toBeVisible();
});