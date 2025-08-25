import { Page, Locator } from '@playwright/test';
import { expect } from "@playwright/test";

export class ShokRegisterPage {
    // Локаторы для всех состояний
    public RegisterTitle: Locator;
    public InputEmail: Locator;
    public InputPassword: Locator;
    public InputAge: Locator;
    public checkButton: Locator;

    public ErrorTextMaskEmail: Locator;
    public ErrorTextNullEmail: Locator;
    public ErrorTextNullAge: Locator;
    public ErrorTextLittleAge: Locator;
    public logoutButton: Locator;
    public profileTitle: Locator;

    constructor(public readonly page: Page) {
        // Элементы страницы для проверок
        this.RegisterTitle = this.page.getByText('Регистрация в ШОКе', { exact: true });
        this.InputEmail = this.page.getByTestId('register-email-input');
        this.InputPassword = this.page.getByTestId('register-password-input');
        this.InputAge = this.page.getByTestId('register-age-input');
        this.checkButton = this.page.getByTestId('register-submit-button');

        // Тестовые состояния
        // Негативные
        this.ErrorTextMaskEmail = this.page.getByText('Неправильный email-адрес', { exact: true });
        this.ErrorTextNullEmail = this.page.getByText('Введите email', { exact: true });
        this.ErrorTextNullAge = this.page.getByText('Введите возраст', { exact: true });
        this.ErrorTextLittleAge = this.page.getByText('Пароль должен содержать минимум 6 символов', { exact: true });

        // Позитивные
        this.logoutButton = this.page.getByTestId('user-logout-button');
        this.profileTitle = this.page.getByText('Neko', { exact: true });

    }

    public async open() {
        await this.page.goto('/register');
        await this.waitForInitialState();
    }

    private async waitForInitialState() {
        await expect(this.RegisterTitle).toBeVisible();
        await expect(this.InputEmail).toBeVisible();
        await expect(this.InputAge).toBeVisible();
    }

    public async Fill_Email_Password_Age(email: string, password: string, age: string) {
        await this.InputEmail.fill(email);
        await this.InputPassword.fill(password);
        await this.InputAge.fill(age);
        await this.checkButton.click();
    }

    public async expectErrorTextMaskEmail() {
        await expect(this.ErrorTextMaskEmail).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectErrorTextNullEmail() {
        await expect(this.ErrorTextNullEmail).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectErrorTextNullAge() {
        await expect(this.ErrorTextNullAge).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectErrorTextLittleAge() {
        await expect(this.ErrorTextLittleAge).toBeVisible();
        await expect(this.profileTitle).not.toBeVisible();
    }

    public async expectPositiveEnd() {
        await expect(this.logoutButton).toBeVisible();
        await expect(this.profileTitle).toBeVisible();
    }

}