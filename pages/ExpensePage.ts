import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Expense } from '../types/Expense';

export const EXPENSE_TEST_IDS = {
  AMOUNT: 'input-amount',
  CATEGORY: 'select-category',
  DATE: 'input-date',
  DESCRIPTION: 'input-description',
  SAVE: 'btn-save-expense',
  TABLE: 'table-expenses',
  ROW: 'row-expense',
  CELL_AMOUNT: 'cell-amount',
  CELL_CATEGORY: 'cell-category',
  CELL_DESCRIPTION: 'cell-description',
  COL_DATE: 'col-date',
  COL_DESCRIPTION: 'col-description',
  COL_CATEGORY: 'col-category',
  COL_AMOUNT: 'col-amount',
  EDIT_EXPENSE: 'btn-edit-expense',
  DIALOG: 'dialog-expense',
  ERROR_MESSAGE: 'msg-error',
  PAGINATION: 'text-pagination',
  HEADING_HISTORY: 'text-heading-expense-history',
  BACK_DASHBOARD: 'btn-back-dashboard',
} as const;

export class ExpensePage extends BasePage {
  async enterAmount(amount: string | number): Promise<void> {
    await this.fillByTestId(EXPENSE_TEST_IDS.AMOUNT, String(amount));
  }

  async enterDate(date: string): Promise<void> {
    await this.fillByTestId(EXPENSE_TEST_IDS.DATE, date);
  }

  async enterDescription(description: string): Promise<void> {
    await this.fillByTestId(EXPENSE_TEST_IDS.DESCRIPTION, description);
  }

  async clearAmount(): Promise<void> {
    await this.clearByTestId(EXPENSE_TEST_IDS.AMOUNT);
  }

  async selectCategory(category: string): Promise<void> {
    await this.locator(EXPENSE_TEST_IDS.CATEGORY).selectOption(category);
  }

  async saveExpense(): Promise<void> {
    await this.clickByTestId(EXPENSE_TEST_IDS.SAVE);
  }

  async createExpense(amount: string | number, category: string): Promise<void> {
    await this.enterAmount(amount);
    await this.selectCategory(category);
    await this.saveExpense();
  }

  async createFullExpense(expense: Expense): Promise<void> {
    await this.enterAmount(expense.amount);
    await this.selectCategory(expense.category);
    await this.enterDate(expense.date);
    await this.enterDescription(expense.description);
    await this.saveExpense();
  }

  async editExpense(_rowNumber: number, amount: string | number): Promise<void> {
    await this.page.evaluate((dialogTestId) => {
      const dialog = document.querySelector(`[data-testid="${dialogTestId}"]`);
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
      }
    }, EXPENSE_TEST_IDS.DIALOG);
    await this.clearAmount();
    await this.enterAmount(amount);
    await this.saveExpense();
  }

  async clickEditOnRow(rowIndex = 0): Promise<void> {
    await this.page.getByTestId(EXPENSE_TEST_IDS.EDIT_EXPENSE).nth(rowIndex).click();
    await this.page.evaluate((dialogTestId) => {
      const dialog = document.querySelector(`[data-testid="${dialogTestId}"]`);
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
      }
    }, EXPENSE_TEST_IDS.DIALOG);
  }

  async deleteExpense(rowNumber: number): Promise<void> {
    await this.getExpenseRows().nth(rowNumber - 1).click();
    await this.page.keyboard.press('Delete');
  }

  getExpenseTable(): Locator {
    return this.locator(EXPENSE_TEST_IDS.TABLE);
  }

  getExpenseRows(): Locator {
    return this.page.getByTestId(EXPENSE_TEST_IDS.ROW);
  }

  async isExpensePresent(amount: string | number): Promise<boolean> {
    const formattedAmount = `$${Number(amount).toFixed(2)}`;
    const count = await this.page
      .getByTestId(EXPENSE_TEST_IDS.CELL_AMOUNT)
      .filter({ hasText: formattedAmount })
      .count();
    return count > 0;
  }
}
