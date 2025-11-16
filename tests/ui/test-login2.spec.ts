import { expect } from '@playwright/test';
import {test2} from '../../tests/ui/base';

test2('test should login with valid creds @smoke', async ({ loginPage, mainPage }) => {
await loginPage.open();
await loginPage.login('admin', '123456');

await expect(mainPage.logoutBtn).toBeVisible();
});