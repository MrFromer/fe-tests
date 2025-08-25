import { test } from '../fixtures/index';
import { expect } from "@playwright/test";

test.describe('Редактирование профиля', () => {
    test.describe('Негативные сценарии', () => {
        test.beforeEach(async ({ EditPage }) => {
            await EditPage.openProfile();
            await EditPage.openEditProfilePage();
        });

        test('Попытка сохранения имени из пробелов', async ({ EditPage }) => {
            const testName = '  ';

            await test.step('Вводим имя из пробелов и сохраняем', async () => {
                await EditPage.fillName(testName);
            });

            await test.step('Проверяем сообщение об ошибке', async () => {
                await EditPage.expectErrorTextVisible();
                await EditPage.expectLogoutButtonHidden();
            });
        });
    });

    test.describe('Позитивные сценарии', () => {
        const validName = 'Neko';
        const nameWithSpaces = '  Neko  ';

        test.beforeEach(async ({ EditPage }) => {
            await EditPage.openProfile();
            await EditPage.openEditProfilePage();
        });

        test('Сохранение корректного имени', async ({ EditPage }) => {
            await test.step('Вводим и сохраняем валидное имя', async () => {
                await EditPage.fillNameAndRedirect(validName);
            });

            await test.step('Проверяем успешное обновление профиля', async () => {
                await EditPage.expectProfileUpdatedSuccessfully();
            });
        });

        test('Проверка автоматического trim при сохранении', async ({ EditPage }) => {
            await test.step('Вводим имя с пробелами и сохраняем', async () => {
                await EditPage.fillNameAndRedirect(nameWithSpaces);
            });

            await test.step('Проверяем, что главная страница загрузилась', async () => {
                await EditPage.expectProfileUpdatedSuccessfully();
            });
        });
    });
});