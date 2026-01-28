import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { registerNewUser } from '../utils/user-helper';

test.describe('Account Balance Suite', () => {
  let overviewPage: AccountsOverviewPage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    overviewPage = new AccountsOverviewPage(page);
    loginPage = new LoginPage(page);
  });

  test('TC_01: Verify Balance View after Successful Registration', async ({ page }) => {
    // 1. Dynamic Setup: Create fresh state for independence
    const credentials = await registerNewUser(page);
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    // 2. Action: Navigate to Overview
    await page.goto('https://parabank.parasoft.com/parabank/overview.htm');
    
    // Resilience: Wait for the table to load with currency data
    const firstAccountRow = page.locator('#accountTable tbody tr').first();
    await expect(firstAccountRow.locator('td').nth(1)).toContainText('$');

    // 3. Dynamic Validation: Capture values directly from UI
    const balanceValue = await firstAccountRow.locator('td').nth(1).textContent();
    const availableValue = await firstAccountRow.locator('td').nth(2).textContent();
    
    // Capture the 'Total' from the table footer (Requirement: Accounts total)
    const totalValue = await page.locator('th:has-text("Total") + td b').textContent();

    // 4. Data Integrity Assertions
    // Ensure Available Balance matches Account Balance for a new user
    expect(availableValue?.trim()).toBe(balanceValue?.trim());
    
    // Ensure the Total matches the single account balance
    expect(totalValue?.trim()).toBe(balanceValue?.trim());
    
    // Verify the user profile name is correctly displayed in the panel
    await expect(page.locator('#leftPanel')).toContainText(`${credentials.firstName} ${credentials.lastName}`);
  });

  test('TC_03: Verify Account Number is Clickable', async ({ page }) => {
    const credentials = await registerNewUser(page);
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    // 1. Action: Dynamically capture the Account ID link
    const accountLink = page.locator('#accountTable td a').first();
    const capturedID = (await accountLink.textContent())?.trim();

    // 2. Navigation
    await accountLink.click();

    // 3. Validation: Use Regex to verify ID-specific URL
    await expect(page.getByRole('heading', { name: 'Account Details' })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`.*activity.htm\\?id=${capturedID}`));
  });
});