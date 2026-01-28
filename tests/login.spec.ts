import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { registerNewUser } from '../utils/user-helper';

test.describe('Login suite', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC_09: Login with Newly Registered User', async ({ page }) => {
    // Step 1: Call Registration Logic to ensure clean state
    const credentials = await test.step('Register New User', async () => {
      return await registerNewUser(page);
    });

    // Step 2: Perform Login
    await test.step('Login with New Credentials', async () => {
      await loginPage.goto(); // Navigate back to login form after registration
      await loginPage.login(credentials.username, credentials.password);
    });

    // Validation using specific Role
    await expect(page.getByRole('heading', { name: 'Accounts Overview', level: 1 })).toBeVisible();
  });

  test('TC_02: Invalid Credentials login', async () => {
    await loginPage.login('fake_user_99', 'wrong_pass_123');
    
    // Verify error message visibility and text
    const error = loginPage.page.locator('.error');
    await expect(error).toHaveText('The username and password could not be verified.');
  });

  test('TC_03: Empty Login Fields', async () => {
    // Submit without typing anything
    await loginPage.loginButton.click();
    
    // Para Bank displays this specific error for empty fields
    const error = loginPage.page.locator('.error');
    await expect(error).toHaveText('Please enter a username and password.');
  });

  test('TC_08: Verify Password is Case-Sensitive', async ({ page }) => {
    // 1. Create a user with a specific mixed-case password
    const credentials = await registerNewUser(page);
    await loginPage.goto();

    // 2. Attempt login with all lowercase password
    await loginPage.login(credentials.username, credentials.password.toLowerCase());

    // 3. Validation: System should reject the login
    const error = loginPage.page.locator('.error');
    await expect(error).toHaveText('The username and password could not be verified.');
  });
});