import { Page, Locator } from '@playwright/test';
import { expect } from "@playwright/test";

export class ShokMainPage {
    // Локаторы для всех состояний
    public mainTitle: Locator;
    public input: Locator;
    public checkButton: Locator;
    public notLoggedText: Locator;
    public loggedText: Locator;
    public logoutButton: Locator;
    public profileTitle: Locator;

    constructor(public readonly page: Page) {
        // Общие элементы
        this.mainTitle = this.page.getByText('Я в ШОКе', { exact: true });
        this.input = this.page.getByTestId('main-email-input');
        this.checkButton = this.page.getByTestId('main-check-button');

        // Текстовые состояния
        this.notLoggedText = this.page.getByText('Ты еще не в ШОКе', { exact: true });
        this.loggedText = this.page.getByText('Ты уже в ШОКе', { exact: true });

        // Элементы профиля
        this.logoutButton = this.page.getByTestId('user-logout-button');
        this.profileTitle = this.page.getByText('Neko', { exact: true });
    }

    public async open() {
        await this.page.goto('/');
        await this.waitForInitialState();
    }

    private async waitForInitialState() {
        await Promise.race([
            expect(this.profileTitle).toBeVisible(),
            expect(this.mainTitle).toBeVisible()
        ]);
    }

    public async logout() {
        if (await this.logoutButton.isVisible()) {
            await this.logoutButton.click();
            await expect(this.mainTitle).toBeVisible({ timeout: 10000 });
        }
    }

    public async checkEmail(email: string) {
        await this.input.fill(email);
        await this.checkButton.click();
    }

    public async expectProfileState() {
        await expect(this.profileTitle).toBeVisible();
        await expect(this.logoutButton).toBeVisible();
    }

    public async expectEmailCheckState() {
        await expect(this.mainTitle).toBeVisible();
        await expect(this.input).toBeVisible();
    }

    public async expectNotLoggedState() {
        await expect(this.notLoggedText).toBeVisible();
        await expect(this.loggedText).not.toBeVisible();
    }

    public async expectLoggedState() {
        await expect(this.loggedText).toBeVisible();
        await expect(this.notLoggedText).not.toBeVisible();
    }

    public async expectNullState() {
        await expect(this.mainTitle).toBeVisible();
        // Проверяем атрибут aria-disabled вместо стандартного disabled
        await expect(this.checkButton).toHaveAttribute('aria-disabled', 'true');
    }
}