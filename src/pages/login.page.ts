import { Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage{

    readonly errorMessage: Locator = this.page.locator("div.errors");
    readonly loginField: Locator = this.page.getByPlaceholder("yours@example.com");
    readonly passwordField: Locator = this.page.getByPlaceholder("your password");
    readonly loginButton: Locator = this.page.getByPlaceholder("Log In");
    readonly userLabel: Locator = this.page.getByPlaceholder("Log In");



    async open(){
        await this.page.goto('http://localhost:8087/login');
    }

    async login(name, password){
        await this.page.getByLabel('Username').fill(name);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    async loginAsUser(name, password){
        await loginField.fill(name);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

}

await page.getByPlaceholder('yours@example.com').fill(ADMIN.email);
  await page.getByPlaceholder('your password').fill(ADMIN.password);
  await page.getByLabel('Log In').click();
  await expect(page.getByText('Admin2')).toBeVisible();