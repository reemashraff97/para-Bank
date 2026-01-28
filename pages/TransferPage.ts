import { Page, expect } from '@playwright/test';

export class TransferFundsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
    // Wait for the dropdowns to load data (ParaBank often uses async calls here)
    await this.page.locator('#fromAccountId').waitFor({ state: 'visible' });
  }

  async performTransfer(amount: string, fromAccountIndex: number = 0, toAccountIndex: number = 1) {
    await this.page.locator('#amount').fill(amount);
    
    // Selecting by index is often safer in ParaBank as account IDs are dynamic
    await this.page.locator('#fromAccountId').selectOption({ index: fromAccountIndex });
    await this.page.locator('#toAccountId').selectOption({ index: toAccountIndex });
    
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}