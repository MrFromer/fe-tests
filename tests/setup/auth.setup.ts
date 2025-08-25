import { expect } from '@playwright/test';
import { test } from '../../fixtures/index'


test('login', async ({ page }) => {

    if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
        throw new Error('Не заданы TEST_EMAIL или TEST_PASSWORD в .env файле');
    }
    await page.goto('/login');
    await page.getByTestId('login-email-input').fill(process.env.TEST_EMAIL);
    await page.getByTestId('login-password-input').fill(process.env.TEST_PASSWORD);
    await page.getByTestId('login-submit-button').click();

    await expect(page.getByTestId('user-logout-button')).toBeVisible();

    await page.context().storageState({ path: './tests/setup/.auth/user.json' })
})