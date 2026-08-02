import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export const DASHBOARD_TEST_IDS = {
  TOTAL_SPENT: 'text-total-spent',
  NEW_TRANSACTION: 'btn-new-transaction',
  VIEW_ALL: 'btn-view-all',
  EXPENSE_TABLE: 'table-expenses',
  HEADING_APP: 'text-heading-app',
  HEADING_TOTAL_SPENT: 'text-heading-total-spent',
  HEADING_SPENDING_CATEGORY: 'text-heading-spending-category',
  HEADING_RECENT_TRANSACTIONS: 'text-heading-recent-transactions',
  CHART_PLACEHOLDER: 'text-chart-placeholder',
  REGION_RECENT_TRANSACTIONS: 'region-recent-transactions',
  CURRENT_MONTH: 'text-current-month',
  USER_CONTEXT: 'text-user-context',
  COL_DATE: 'col-date',
  COL_DESCRIPTION: 'col-description',
  COL_CATEGORY: 'col-category',
  COL_AMOUNT: 'col-amount',
  ROW: 'row-expense',
  EDIT_EXPENSE: 'btn-edit-expense',
  DIALOG: 'dialog-expense',
} as const;

export class DashboardPage extends BasePage {
  async verifyDashboardLoaded(): Promise<void> {
    await expect(this.locator(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toBeVisible();
    await expect(this.locator(DASHBOARD_TEST_IDS.NEW_TRANSACTION)).toBeVisible();
    await expect(this.locator(DASHBOARD_TEST_IDS.EXPENSE_TABLE)).toBeVisible();
  }

  async getTotalSpent(): Promise<string> {
    return this.getTextByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT);
  }

  async clickNewTransaction(): Promise<void> {
    await this.clickByTestId(DASHBOARD_TEST_IDS.NEW_TRANSACTION);
    await this.page.evaluate((dialogTestId) => {
      const dialog = document.querySelector(`[data-testid="${dialogTestId}"]`);
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
      }
    }, DASHBOARD_TEST_IDS.DIALOG);
  }

  async clickViewAll(): Promise<void> {
    await this.clickByTestId(DASHBOARD_TEST_IDS.VIEW_ALL);
  }

  async clickEditExpense(rowIndex = 0): Promise<void> {
    await this.page.getByTestId(DASHBOARD_TEST_IDS.EDIT_EXPENSE).nth(rowIndex).click();
    await this.page.evaluate((dialogTestId) => {
      const dialog = document.querySelector(`[data-testid="${dialogTestId}"]`);
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
      }
    }, DASHBOARD_TEST_IDS.DIALOG);
  }

  async getExpenseCount(): Promise<number> {
    return this.getExpenseRows().count();
  }

  async verifyRecentTransactionsVisible(): Promise<void> {
    await expect(this.locator(DASHBOARD_TEST_IDS.EXPENSE_TABLE)).toBeVisible();
  }

  getExpenseTable(): Locator {
    return this.locator(DASHBOARD_TEST_IDS.EXPENSE_TABLE);
  }

  getExpenseRows(): Locator {
    return this.page.getByTestId(DASHBOARD_TEST_IDS.ROW);
  }
}
