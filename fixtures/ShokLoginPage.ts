import { Page, Locator } from '@playwright/test';
import { expect } from "@playwright/test";

export class ShokLoginPage {
    // Локаторы для всех состояний
    public LoginTitle: Locator;
    public InputEmail: Locator;
    public InputPassword: Locator;
    public checkButton: Locator;
    public ErrorTextMask: Locator;
    public ErrorTextNullEmail: Locator;
    public logoutButton: Locator;
    public profileTitle: Locator;

    constructor(public readonly page: Page) {
        // Общие элементы страницы для проверок
        this.LoginTitle = this.page.getByText('Войти в ШОК', { exact: true });
        this.InputEmail = this.page.getByTestId('login-email-input');
        this.InputPassword = this.page.getByTestId('login-password-input');
        this.checkButton = this.page.getByTestId('login-submit-button');

        // Тестовые состояния
        this.ErrorTextMask = this.page.getByText('Произошла ошибка', { exact: true });
        this.ErrorTextNullEmail = this.page.getByText('Введите email', { exact: true });
        this.logoutButton = this.page.getByTestId('user-logout-button');
        this.profileTitle = this.page.getByText('Neko', { exact: true });

    }

    public async open() {
        await this.page.goto('/login');
        await this.waitForInitialState();
    }

    private async waitForInitialState() {
        await Promise.race([
            expect(this.LoginTitle).toBeVisible(),
            expect(this.InputEmail).toBeVisible()
        ]);
    }

    public async checkEmail_Password(email: string, password: string) {
        await this.InputEmail.fill(email);
        await this.InputPassword.fill(password);
        await this.checkButton.click();
    }

    public async expectErrorTextMask() {
        await expect(this.ErrorTextMask).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectErrorTextEmail() {
        await expect(this.ErrorTextNullEmail).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectPositiveEnd() {
        await expect(this.logoutButton).toBeVisible();
        await expect(this.profileTitle).toBeVisible();
    }

}