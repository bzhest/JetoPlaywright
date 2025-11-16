import { expect } from '@playwright/test';
import {test} from '../../tests/ui/base';

test('test should login with valid creds', async ({ app }) => {
await app.loginPage.open();
await app.loginPage.login('admin', '123456');

await expect(app.mainPage.logoutBtn).toBeVisible();
});

test('test should not login with bad creds', async ({ app }) => {
    await app.loginPage.open();
    await app.loginPage.login('admin', 'wef');
    await expect(app.loginPage.errorMessage).toHaveText("Bad credentials");

    await expect(app.page).toHaveScreenshot('bad_login.png');
    
    });
