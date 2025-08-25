import { test, expect } from '@playwright/test';

test.use({ storageState: 'tests/setup/.auth/user.json' });

// Базовый мок с изменяемыми параметрами
const baseMock = {
    flags: {
        age: {
            enabled: true,
            young: { from: 0, to: 21 },
            adult: { from: 22, to: 68 },
            old: { from: 69, to: 99 },
            oldFrom: 35,
            youngFrom: 2,
            currentAge: null
        }
    }
};

test('Проверка молодого котика (age < oldFrom)', async ({ page }) => {
    const mock = {
        ...JSON.parse(JSON.stringify(baseMock)),
        flags: {
            age: {
                ...baseMock.flags.age,
                currentAge: 21,
                oldFrom: 35
            }
        }
    };

    await page.route('https://api.yavshok.ru/experiments', route => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mock)
        });
    });

    await page.goto('/');

    console.log('Current mock:', JSON.stringify(mock, null, 2));

    await expect(page.getByText('Ты молоденький котик')).toBeVisible();
});

test('Проверка старого котика с измененным oldFrom', async ({ page }) => {
    const mock = {
        ...JSON.parse(JSON.stringify(baseMock)),
        flags: {
            age: {
                ...baseMock.flags.age,
                currentAge: 35, // Возраст, который теперь считается "старым"
                oldFrom: 30     // сделал ниже порог для "старого котика"
            }
        }
    };

    await page.route('https://api.yavshok.ru/experiments', route => {
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mock)
        });
    });

    await page.goto('/');
    console.log('Current mock:', JSON.stringify(mock, null, 2));

    await expect(page.getByText('Ты старый котик')).toBeVisible();
});

test.skip('Проверка взрослого котика (skip тест)', async ({ page }) => {
    // Этот тест будет пропущен
    const mock = {
        ...JSON.parse(JSON.stringify(baseMock)),
        flags: {
            age: {
                ...baseMock.flags.age,
                currentAge: 30,
                oldFrom: 35
            }
        }
    };

    await page.route('https://api.yavshok.ru/experiments', route => {
        route.fulfill({
            status: 200,
            body: JSON.stringify(mock)
        });
    });

    await page.goto('/');
    console.log('Current mock:', JSON.stringify(mock, null, 2));

    await expect(page.getByText('Ты взрослый котик')).toBeVisible();
});