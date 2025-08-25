import { test } from '../fixtures/index';
import { expect } from "@playwright/test";
import dotenv from 'dotenv';


test.describe('Негативные сценарии', () => {
    test.beforeEach(async ({ RegisterPage }) => {
        await RegisterPage.open();
    });

    test('Неверная маска email, отсутствует @', async ({ RegisterPage }) => {
        await RegisterPage.Fill_Email_Password_Age('invalidexample.com', '123456', '20');
        await RegisterPage.expectErrorTextMaskEmail();
    });

    test('Пустое поле email', async ({ RegisterPage }) => {
        await RegisterPage.Fill_Email_Password_Age('', '123456', '20');
        await RegisterPage.expectErrorTextNullEmail();
    });

    test('Пустое поле Age', async ({ RegisterPage }) => {
        await RegisterPage.Fill_Email_Password_Age('invalid@example.com', '123456', '');
        await RegisterPage.expectErrorTextNullAge();
    });

    test('Пароль менее 6 символов', async ({ RegisterPage }) => {
        await RegisterPage.Fill_Email_Password_Age('invalid@example.com', '12', '20');
        await RegisterPage.expectErrorTextLittleAge();
    });


});

test.describe('Позитивные сценарии', () => {
    test.beforeEach(async ({ RegisterPage }) => {
        await RegisterPage.open();
    });

    test('Email и Password введены, в соответствии с позитивным сценарием', async ({ RegisterPage }) => {
        if (!process.env.TEST_EMAIL_REGISTER || !process.env.TEST_PASSWORD || !process.env.TEST_AGE) {
            throw new Error('Не заданы TEST_EMAIL или TEST_PASSWORD или TEST_AGE в .env файле');
        }
        await RegisterPage.Fill_Email_Password_Age(process.env.TEST_EMAIL_REGISTER, process.env.TEST_PASSWORD, process.env.TEST_AGE);
        await RegisterPage.expectPositiveEnd();
    });

    test('Проверка trim() для email', async ({ RegisterPage }) => {
        if (!process.env.TEST_EMAIL_REGISTER_SECOND || !process.env.TEST_PASSWORD || !process.env.TEST_AGE) {
            throw new Error('Не заданы TEST_EMAIL или TEST_PASSWORD или TEST_AGE в .env файле');
        }

        const emailWithSpaces = `             ${process.env.TEST_EMAIL_REGISTER_SECOND}  `;
        await RegisterPage.Fill_Email_Password_Age(emailWithSpaces, process.env.TEST_PASSWORD, process.env.TEST_AGE);
        await RegisterPage.expectPositiveEnd();
    });


});

