import { Page, Locator } from '@playwright/test';
import { expect } from "@playwright/test";

export class ShokEditPage {
    // Локаторы
    private readonly inputName: Locator;
    private readonly saveButton: Locator;
    private readonly cancelButton: Locator;
    private readonly errorText: Locator;
    private readonly logoutButton: Locator;
    private readonly profilePostsNumber: Locator;
    private readonly editButton: Locator;


    constructor(public readonly page: Page) {
        // Инициализация локаторов
        this.inputName = this.page.getByTestId('edit-name-input');
        this.saveButton = this.page.getByTestId('edit-save-button');
        this.cancelButton = this.page.getByTestId('edit-cancel-button');
        this.errorText = this.page.getByText('Please check your input and try again', { exact: true });
        this.logoutButton = this.page.getByTestId('user-logout-button');
        this.editButton = this.page.getByTestId('user-edit-profile-button');
        this.profilePostsNumber = this.page.getByText('42', { exact: true });

    }

    // Основные методы
    public async openProfile() {
        await this.page.goto('/');
        await this.expectMainPageLoaded();
    }

    public async openEditProfilePage() {
        await this.editButton.click();
        await this.expectEditPageLoaded();
    }

    public async fillName(name: string) {
        await this.inputName.fill(name);
        await this.saveButton.click();
    }

    public async fillNameAndRedirect(name: string) {
        await this.fillName(name);
        await this.expectSaveButtonVisible();
        await this.page.waitForTimeout(1000);
        await this.cancelButton.click();
    }

    // Методы проверок
    public async expectErrorTextVisible() {
        await expect(this.errorText).toBeVisible();
    }

    public async expectLogoutButtonHidden() {
        await expect(this.logoutButton).not.toBeVisible();
    }

    public async expectProfileUpdatedSuccessfully() {
        await expect(this.profilePostsNumber).toBeVisible();
        await expect(this.logoutButton).toBeVisible();
    }


    private async expectMainPageLoaded() {
        await Promise.all([
            expect(this.profilePostsNumber).toBeVisible(),
            expect(this.logoutButton).toBeVisible()
        ]);
    }

    private async expectEditPageLoaded() {
        await expect(this.inputName).toBeVisible();
    }

    private async expectSaveButtonVisible() {
        await expect(this.saveButton).toBeVisible();
    }
}