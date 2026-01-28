import { Page, Locator } from '@playwright/test';

export class LogoutPage {
  readonly page: Page;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // The logout link is usually in the left sidebar menu
    this.logoutLink = page.locator('a[href*="logout.htm"]');
  }

  async logout() {
    await this.logoutLink.click();
  }
}