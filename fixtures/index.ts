import { ShokMainPage } from "./ShokMainPage";
import { ShokRegisterPage } from "./ShokRegisterPage";
import { ShokLoginPage } from "./ShokLoginPage";
import { test as base } from "@playwright/test";
import { ShokEditPage } from "./ShokEditPage"

type ShokFixtures = {
    mainPage: ShokMainPage;
    unauthMainPage: ShokMainPage;
    LoginPage: ShokLoginPage;
    RegisterPage: ShokRegisterPage;
    EditPage: ShokEditPage;
}

export const test = base.extend<ShokFixtures>({
    mainPage: async ({ page }, use) => {
        const mainPage = new ShokMainPage(page)

        use(mainPage)
    },
    LoginPage: async ({ page }, use) => {
        const LoginPage = new ShokLoginPage(page)

        use(LoginPage)
    },
    RegisterPage: async ({ page }, use) => {
        const RegisterPage = new ShokRegisterPage(page)

        use(RegisterPage)
    },
    EditPage: async ({ page }, use) => {
        const EditPage = new ShokEditPage(page)

        use(EditPage)
    },


})