import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { registerNewUser } from '../utils/user-helper';

test.describe('Transfer Funds Suite', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("john", "demo");

    await page.goto('https://parabank.parasoft.com/parabank/transfer.htm');
  });


  test('TC_01: Verify successful transfer between two valid accounts', async ({ page }) => {
    const fromAccount = page.locator('#fromAccountId option').nth(0);
    const toAccount = page.locator('#toAccountId option').nth(1);

    const fromValue = await fromAccount.getAttribute('value');
    const toValue = await toAccount.getAttribute('value');

    await page.selectOption('#fromAccountId', fromValue!);
    await page.selectOption('#toAccountId', toValue!);
    await page.locator('#amount').fill('25.00');
    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
      page.getByRole('heading', { name: 'Transfer Complete!' })
    ).toBeVisible();
  });


  test('TC_02: Verify transfer between same accounts will be rejected', async ({ page }) => {
    const accountOption = page.locator('#fromAccountId option').first();
    const accountId = await accountOption.getAttribute('value');

    await page.selectOption('#fromAccountId', accountId!);
    await page.selectOption('#toAccountId', accountId!);
    await page.locator('#amount').fill('10.00');
    await page.getByRole('button', { name: 'Transfer' }).click();

    // Expected
    await expect(
      page.getByRole('heading', { name: 'Transfer Complete!' }),
      'From and to accounts cannot be the same'
    ).toBeVisible();

  });

  test('TC_06: Verify transfer with zero will be rejected', async ({ page }) => {
    await page.locator('#amount').fill('0');
    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
      page.getByText(/amount must be greater than zero/i)
    ).toBeVisible();
  });


  test('TC_06: Verify transfer with negative amount will be rejected', async ({ page }) => {
    await page.locator('#amount').fill('-50');
    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
      page.getByText(/invalid amount/i)
    ).toBeVisible();
  });


  test('TC_05: Verify transfer with insufficient funds will be rejected', async ({ page }) => {
    await page.locator('#amount').fill('999999');
    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
      page.getByText(/insufficient funds/i)
    ).toBeVisible();
  });


  test('TC_10: Verify transfer with exactly two decimal places', async ({ page }) => {
    await page.locator('#amount').fill('10.999');
    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
      page.getByText(/invalid amount format/i)
    ).toBeVisible();
  });

});
