import { Page, Locator } from '@playwright/test';

export class AccountsOverviewPage {
  readonly page: Page;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locates all data rows (excluding headers) in the account table
    this.tableRows = page.locator('#accountTable tbody tr');
  }

  /**
   * Finds the account link dynamically. 
   * Best practice: Use getByRole for better accessibility testing.
   */
  async getAccountNumberLink(accountNumber: string): Promise<Locator> {
    return this.page.getByRole('link', { name: accountNumber });
  }

  /**
   * FIX: Robust locator for the total balance.
   * Instead of b.ng-binding (fragile), we find the row that says "Total"
   * and grab the second cell in that row.
   */
  async getBalanceValue(): Promise<string | null> {
    const totalRow = this.page.locator('#accountTable tr').filter({ hasText: 'Total' });
    const balanceCell = totalRow.locator('td').nth(1);
    
    // Explicitly wait for the cell to contain text to avoid race conditions
    await balanceCell.waitFor({ state: 'visible' });
    return await balanceCell.textContent();
  }
}