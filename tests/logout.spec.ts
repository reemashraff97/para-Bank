import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { registerNewUser } from '../utils/user-helper';

test.describe('Logout Suite', () => {

  test('TC_06: Verify Logout across Multiple Tabs', async ({ browser }) => {
    // 1. Setup: Create a shared browser context to share cookies between tabs
    const context = await browser.newContext();
    const tab1 = await context.newPage();
    const tab2 = await context.newPage();

    const loginPage1 = new LoginPage(tab1);
    const logoutPage1 = new LogoutPage(tab1);
    const loginPage2 = new LoginPage(tab2);

    // 2. Action: Register and Login in Tab 1
    const credentials = await registerNewUser(tab1);
    await loginPage1.goto();
    await loginPage1.login(credentials.username, credentials.password);

    // 3. Action: Open private page in Tab 2 and verify access
    await tab2.goto('https://parabank.parasoft.com/parabank/overview.htm');
    await expect(tab2.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();

    // 4. Action: Perform Logout in Tab 1
    await logoutPage1.logout();

    // 5. Validation: Refresh Tab 2 and ensure session is terminated
    await tab2.reload();
    
    // Check for login button or redirection
    await expect(loginPage2.loginButton).toBeVisible();
    // Verify private data is hidden
    await expect(tab2.getByRole('heading', { name: 'Accounts Overview' })).not.toBeVisible();
  });

  test('TC_04: Verify Session Invalidation (Back Button)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const logoutPage = new LogoutPage(page);

    // 1. Setup: Register and Login
    const credentials = await registerNewUser(page);
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    // 2. Action: Logout and then click Browser Back
    await logoutPage.logout();
    await page.goBack();

    // 3. Validation: The private "Accounts Overview" must NOT be visible
    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).not.toBeVisible();
  });

  test('TC_05: Verify Direct URL Access after Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const logoutPage = new LogoutPage(page);

    // 1. Setup: Login
    const credentials = await registerNewUser(page);
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    // 2. Action: Logout
    await logoutPage.logout();

    // 3. Action: Attempt to navigate directly to a secure URL
    await page.goto('https://parabank.parasoft.com/parabank/overview.htm');

    // 4. Validation: Access should be denied
    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).not.toBeVisible();

    // Check that we are presented with the Login form (the universal 'Logged Out' state)
    await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });
});