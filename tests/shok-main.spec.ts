import { test } from '../fixtures/index';
import { expect } from "@playwright/test";


test.describe('Проверка страницы шоковости', () => {
  test('Логаут из профиля', async ({ mainPage }) => {
    await mainPage.open();
    await mainPage.expectProfileState();

    await mainPage.logout();
    await mainPage.expectEmailCheckState();
  });

  test.describe('Проверка email', () => {
    test.beforeEach(async ({ mainPage }) => {
      await mainPage.open();
      // Гарантируем начальное состояние проверки email
      if (await mainPage.profileTitle.isVisible()) {
        await mainPage.logout();
      }
      await mainPage.expectEmailCheckState();
    });

    test('Неверный email → "Ты еще не в ШОКе"', async ({ mainPage }) => {
      await mainPage.checkEmail('invalid@example.com');
      await mainPage.expectNotLoggedState();
    });

    test('Верный email → "Ты уже в ШОКе"', async ({ mainPage }) => {
      await mainPage.checkEmail('testplaywrite111@gmail.com');
      await mainPage.expectLoggedState();
    });

    test('Пустой email → кнопка "Я в шоке?" неактивна', async ({ mainPage }) => {
      await mainPage.input.fill('');
      await mainPage.expectNullState();
    });

  });
});