import { Page, Locator } from '@playwright/test';

export class RegistrationPage {
  readonly page: Page;
  // Define Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmInput: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('input[id="customer.firstName"]');
    this.lastNameInput = page.locator('input[id="customer.lastName"]');
    this.addressInput = page.locator('input[id="customer.address.street"]');
    this.cityInput = page.locator('input[id="customer.address.city"]');
    this.stateInput = page.locator('input[id="customer.address.state"]');
    this.zipCodeInput = page.locator('input[id="customer.address.zipCode"]');
    this.phoneInput = page.locator('input[id="customer.phoneNumber"]');
    this.ssnInput = page.locator('input[id="customer.ssn"]');
    this.usernameInput = page.locator('input[id="customer.username"]');
    this.passwordInput = page.locator('input[id="customer.password"]');
    this.confirmInput = page.locator('input[id="repeatedPassword"]');
    this.registerButton = page.locator('input[value="Register"]');
  }

  async goto() {
    await this.page.goto('https://parabank.parasoft.com/parabank/register.htm');
  }

  async fillForm(details: any) {
    await this.firstNameInput.fill(details.firstName || 'Test');
    await this.lastNameInput.fill(details.lastName || 'User');
    await this.addressInput.fill(details.address || '123 street');
    await this.cityInput.fill(details.city || 'TechCity');
    await this.stateInput.fill(details.state || 'State');
    await this.zipCodeInput.fill(details.zip || '12345');
    await this.phoneInput.fill(details.phone || '01205483554');
    await this.ssnInput.fill(details.ssn);
    await this.usernameInput.fill(details.username);
    await this.passwordInput.fill(details.password);
    await this.confirmInput.fill(details.confirm);
  }

  async submit() {
    await this.registerButton.click();
  }
}