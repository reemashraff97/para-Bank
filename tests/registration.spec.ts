import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage.ts';

//Registration Suite
test.describe('Registration Suite', () => {
  
  // Helper to generate a unique SSN for each test
  const getRandomSSN = () => `${Math.floor(100+Math.random()*900)}-${Math.floor(10+Math.random()*90)}-${Math.floor(1000+Math.random()*9000)}`;

  test('TC_01: Verify registration with valid and unique data.', async ({ page }) => {
    const regPage = new RegistrationPage(page);
    const uniqueUser = `Reem_${Date.now()}`; // Clean state for username
    const uniqueSSN = getRandomSSN(); // Clean state for SSN

    await regPage.goto();
    await regPage.fillForm({
      username: uniqueUser,
      ssn: uniqueSSN,
      password: 'SafePassword123',
      confirm: 'SafePassword123'
    });
    await regPage.submit();

    // Validation 
    const welcomeHeading = page.getByRole('heading', { level: 1 });
    await expect(welcomeHeading).toContainText(`Welcome ${uniqueUser}`);
  });
  
  test('TC_03: Verify attempted registration with missing mandatory data.', async ({ page }) => {
    const regPage = new RegistrationPage(page);

    await regPage.goto();
    // Logic to submit with missing fields
    await regPage.submit();

    // Validate that validation errors appear for required fields
    await expect(page.locator('span[id="customer.firstName.errors"]')).toBeVisible();
    await expect(page.locator('span[id="customer.lastName.errors"]')).toBeVisible();
  });

  test('TC_06: Verify password mismatch validation', async ({ page }) => {
    const regPage = new RegistrationPage(page);
    const uniqueSSN = getRandomSSN();

    await regPage.goto();
    await regPage.fillForm({
      username: `mismatch_${Date.now()}`,
      ssn: uniqueSSN,
      password: 'Password1',
      confirm: 'Password2' // intentionally different
    });
    await regPage.submit();

    // Error message validation per business logic
    const error = page.locator('span[id="repeatedPassword.errors"]');
    await expect(error).toHaveText('Passwords did not match.');
  });
});