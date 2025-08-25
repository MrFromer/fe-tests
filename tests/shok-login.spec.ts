import { test } from '../fixtures/index';
import { expect } from "@playwright/test";
import dotenv from 'dotenv';


test.describe('Негативные сценарии: Проверки с разными масками', () => {
    test.beforeEach(async ({ LoginPage }) => {
        await LoginPage.open();
    });

    test('Неверная маска email, отсутствует @', async ({ LoginPage }) => {
        await LoginPage.checkEmail_Password('invalidexample.com', '123456');
        await LoginPage.expectErrorTextMask();
    });

    test('Неверная маска email, отсутствует .com', async ({ LoginPage }) => {
        await LoginPage.checkEmail_Password('invalid@example', '123456');
        await LoginPage.expectErrorTextMask();
    });

    test('Неверная маска email, отсутствует домен', async ({ LoginPage }) => {
        await LoginPage.checkEmail_Password('invalid@.com', '123456');
        await LoginPage.expectErrorTextMask();
    });

    test('Два пробела в поле email', async ({ LoginPage }) => {
        await LoginPage.checkEmail_Password('  ', '123456');
        await LoginPage.expectErrorTextEmail();
    });


});

test.describe('Позитивные сценарии', () => {
    test.beforeEach(async ({ LoginPage }) => {
        await LoginPage.open();
    });

    test('Email и Password введены, в соответствии с позитивным сценарием', async ({ LoginPage }) => {
        if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
            throw new Error('Не заданы TEST_EMAIL или TEST_PASSWORD в .env файле');
        }
        await LoginPage.checkEmail_Password(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
        await LoginPage.expectPositiveEnd();
    });

    test('Проверка trim() для email и password', async ({ LoginPage }) => {
        if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
            throw new Error('Не заданы TEST_EMAIL или TEST_PASSWORD в .env файле');
        }

        const emailWithSpaces = `             ${process.env.TEST_EMAIL}  `;

        await LoginPage.checkEmail_Password(emailWithSpaces, process.env.TEST_PASSWORD);
        await LoginPage.expectPositiveEnd();
    });


});

