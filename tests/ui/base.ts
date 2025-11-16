import {test as base} from "@playwright/test"
import { App } from "../../src/app"
import { LoginPage } from "../../src/pages/login.page";
import { MainPage } from "../../src/pages/Main.page";

export const test = base.extend<{ app: App }>({
    app: async ({ page }, use) =>{
        const app = new App(page);
        await use(app);
    },
})
//Alternative of injections specific pages (LoginPage, MainPage)

type Objects= {
loginPage: LoginPage
mainPage: MainPage
}

export const test2 = base.extend<Objects>({
    loginPage: async ({ page }, use) =>{
        const app = new App(page);
        await use(new LoginPage(page));
    },
    mainPage: async ({ page }, use) =>{
        const app = new App(page);
        await use(new MainPage(page));
    }
})