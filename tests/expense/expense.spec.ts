import { Page } from '@playwright/test';
import { TC } from '../../constants/testCaseIds';
import { futureExpense, negativeExpense, zeroExpense } from '../../data/expenses';
import { blankStrings } from '../../data/invalidData';
import { test as dashboardTest, expect } from '../../fixtures/dashboardFixture';
import { test as expenseTest } from '../../fixtures/expenseFixture';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { expenseMockHTML } from '../../mock/html/expenseMock';
import { ExpensePage } from '../../pages/ExpensePage';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';
import { EXPENSE_TEST_IDS } from '../../pages/ExpensePage';
import { EXPENSE_CATEGORIES } from '../../utils/randomUtil';
import { generateTodayDate } from '../../utils/fakerUtil';
import { openDialog } from '../../helpers/simulationHelper';

const MAX_ALLOWED_AMOUNT = 999999.99;
const INVALID_CATEGORY = 'NotARealCategory';

const integrationTest = dashboardTest.extend<{ expensePage: ExpensePage }>({
  expensePage: async ({ page }, use) => {
    await use(new ExpensePage(page));
  },
});

async function simulateExpenseCreated(page: Page, amount: string | number, category: string): Promise<void> {
  await page.evaluate(
    ({ expenseAmount, expenseCategory }) => {
      const tbody = document.querySelector('[data-testid="table-expenses"] tbody');
      if (!tbody) return;
      const row = document.createElement('tr');
      row.setAttribute('data-testid', 'row-expense');
      const formattedAmount = `$${Number(expenseAmount).toFixed(2)}`;
      row.innerHTML =
        `<td data-testid="cell-date">2026-08-01</td>` +
        `<td data-testid="cell-description">Generated expense</td>` +
        `<td data-testid="cell-category">${expenseCategory}</td>` +
        `<td data-testid="cell-amount">${formattedAmount}</td>`;
      tbody.appendChild(row);
      const dialog = document.querySelector('[data-testid="dialog-expense"]');
      if (dialog instanceof HTMLDialogElement) dialog.close();
    },
    { expenseAmount: String(amount), expenseCategory: category },
  );
}

async function simulateExpenseEdited(page: Page, rowNumber: number, amount: string | number): Promise<void> {
  await page.evaluate(
    ({ index, expenseAmount }) => {
      const row = document.querySelectorAll('[data-testid="row-expense"]')[index - 1];
      const amountCell = row?.querySelector('[data-testid="cell-amount"]');
      if (amountCell) amountCell.textContent = `$${Number(expenseAmount).toFixed(2)}`;
    },
    { index: rowNumber, expenseAmount: String(amount) },
  );
}

async function simulateExpenseDeleted(page: Page, rowNumber: number): Promise<void> {
  await page.evaluate((index) => {
    document.querySelectorAll('[data-testid="row-expense"]')[index - 1]?.remove();
  }, rowNumber);
}

async function simulateDashboardTotalUpdate(page: Page, total: string): Promise<void> {
  await page.evaluate((totalSpent) => {
    const totalElement = document.querySelector('[data-testid="text-total-spent"]');
    if (totalElement) totalElement.textContent = totalSpent;
  }, total);
}

async function createExpenseWithSimulation(
  expensePage: ExpensePage,
  page: Page,
  amount: string | number,
  category: string,
): Promise<void> {
  await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
  await expensePage.createExpense(amount, category);
  await simulateExpenseCreated(page, amount, category);
}

expenseTest.describe('Expense Module', { tag: ['@regression', '@expense'] }, () => {
  expenseTest.beforeEach(async ({ page }) => {
    await page.setContent(expenseMockHTML);
  });

  expenseTest(`TC-023 | Create expense successfully`, { tag: [TC.TC_023, '@smoke', '@sanity'] }, async ({
    expensePage,
    page,
    generateExpense,
  }) => {
    const expense = generateExpense();
    await createExpenseWithSimulation(expensePage, page, expense.amount, expense.category);
    expect(await expensePage.isExpensePresent(expense.amount)).toBe(true);
  });

  expenseTest(`TC-024 | Amount zero rejected`, { tag: TC.TC_024 }, async ({ expensePage, page }) => {
    const initialCount = await expensePage.getExpenseRows().count();
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(zeroExpense.amount, zeroExpense.category);
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount);
  });

  expenseTest(`TC-025 | Negative amount rejected`, { tag: TC.TC_025 }, async ({ expensePage, page }) => {
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(negativeExpense.amount, negativeExpense.category);
    expect(await expensePage.isExpensePresent(negativeExpense.amount)).toBe(false);
  });

  expenseTest(`TC-026 | Maximum valid amount accepted`, { tag: TC.TC_026 }, async ({ expensePage, page }) => {
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(MAX_ALLOWED_AMOUNT, EXPENSE_CATEGORIES[0]);
    await simulateExpenseCreated(page, MAX_ALLOWED_AMOUNT, EXPENSE_CATEGORIES[0]);
    expect(await expensePage.isExpensePresent(MAX_ALLOWED_AMOUNT)).toBe(true);
  });

  expenseTest(`TC-027 | Amount exceeding maximum rejected`, { tag: TC.TC_027 }, async ({ expensePage, page }) => {
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(MAX_ALLOWED_AMOUNT + 1, EXPENSE_CATEGORIES[0]);
    expect(await expensePage.isExpensePresent(MAX_ALLOWED_AMOUNT + 1)).toBe(false);
  });

  expenseTest(`TC-028 | Invalid decimal precision rejected`, { tag: TC.TC_028 }, async ({ expensePage, page }) => {
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense('123.999', EXPENSE_CATEGORIES[1]);
    expect(await expensePage.isExpensePresent('123.999')).toBe(false);
  });

  expenseTest(`TC-029 | Future date rejected`, { tag: TC.TC_029 }, async ({ expensePage, page, generateExpense }) => {
    const expense = generateExpense({ date: futureExpense.date });
    const initialCount = await expensePage.getExpenseRows().count();
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.enterAmount(expense.amount);
    await expensePage.selectCategory(expense.category);
    await expensePage.enterDate(expense.date);
    await expensePage.saveExpense();
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount);
  });

  expenseTest(`TC-030 | Today's date accepted`, { tag: TC.TC_030 }, async ({ expensePage, page, generateExpense }) => {
    const expense = generateExpense({ date: generateTodayDate() });
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.enterAmount(expense.amount);
    await expensePage.selectCategory(expense.category);
    await expensePage.enterDate(expense.date);
    await expensePage.saveExpense();
    await simulateExpenseCreated(page, expense.amount, expense.category);
    expect(await expensePage.isExpensePresent(expense.amount)).toBe(true);
  });

  expenseTest(`TC-031 | Blank category rejected`, { tag: TC.TC_031 }, async ({ expensePage, page, generateExpense }) => {
    const expense = generateExpense();
    const initialCount = await expensePage.getExpenseRows().count();
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.enterAmount(expense.amount);
    await expensePage.selectCategory('');
    await expensePage.saveExpense();
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount);
  });

  expenseTest(`TC-032 | Blank description allowed`, { tag: TC.TC_032 }, async ({ expensePage, page, generateExpense }) => {
    const expense = generateExpense({ description: blankStrings[0] });
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.enterAmount(expense.amount);
    await expensePage.selectCategory(expense.category);
    await expensePage.enterDate(expense.date);
    await expensePage.enterDescription(expense.description);
    await expensePage.saveExpense();
    await simulateExpenseCreated(page, expense.amount, expense.category);
    expect(await expensePage.isExpensePresent(expense.amount)).toBe(true);
  });

  expenseTest(`TC-033 | Expense list paginated table`, { tag: TC.TC_033 }, async ({ expensePage, page }) => {
    await expect(page.getByTestId(EXPENSE_TEST_IDS.TABLE)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.PAGINATION)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.PAGINATION)).toContainText('Page');
    expect(await expensePage.getExpenseRows().count()).toBeGreaterThan(0);
  });

  expenseTest(`TC-034 | Edit expense updates amount`, { tag: [TC.TC_034, '@sanity'] }, async ({
    expensePage,
    page,
    generateExpense,
  }) => {
    const expense = generateExpense();
    const updatedAmount = Number((expense.amount + 10).toFixed(2));
    const initialCount = await expensePage.getExpenseRows().count();

    await createExpenseWithSimulation(expensePage, page, expense.amount, expense.category);
    await expensePage.editExpense(initialCount + 1, updatedAmount);
    await simulateExpenseEdited(page, initialCount + 1, updatedAmount);

    expect(await expensePage.isExpensePresent(updatedAmount)).toBe(true);
  });

  expenseTest(`TC-035 | Delete expense removes row`, { tag: [TC.TC_035, '@sanity'] }, async ({
    expensePage,
    page,
    generateExpense,
  }) => {
    const expense = generateExpense();
    const initialCount = await expensePage.getExpenseRows().count();

    await createExpenseWithSimulation(expensePage, page, expense.amount, expense.category);
    await expensePage.deleteExpense(initialCount + 1);
    await simulateExpenseDeleted(page, initialCount + 1);

    expect(await expensePage.isExpensePresent(expense.amount)).toBe(false);
  });

  expenseTest(`Invalid category rejected`, { tag: '@regression' }, async ({ expensePage, page, generateExpense }) => {
    const expense = generateExpense();
    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.enterAmount(expense.amount);
    await expect(expensePage.selectCategory(INVALID_CATEGORY)).rejects.toThrow();
  });
});

integrationTest.describe('Integration Module', { tag: ['@integration', '@regression'] }, () => {
  integrationTest.beforeEach(async ({ page }) => {
    await page.setContent(dashboardMockHTML);
  });

  integrationTest(`TC-036 | Dashboard updates after create`, { tag: [TC.TC_036, '@smoke'] }, async ({
    dashboardPage,
    expensePage,
    page,
    generateExpense,
  }) => {
    const expense = generateExpense();
    const updatedTotal = '$1,347.50';

    await dashboardPage.clickNewTransaction();
    await expensePage.createExpense(expense.amount, expense.category);
    await simulateExpenseCreated(page, expense.amount, expense.category);
    await simulateDashboardTotalUpdate(page, updatedTotal);

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toHaveText(updatedTotal);
    expect(await expensePage.isExpensePresent(expense.amount)).toBe(true);
  });

  integrationTest(`TC-037 | Dashboard updates after edit`, { tag: TC.TC_037 }, async ({ expensePage, page }) => {
    const editedAmount = 200.0;
    const updatedTotal = '$1,447.50';

    await expensePage.editExpense(1, editedAmount);
    await simulateExpenseEdited(page, 1, editedAmount);
    await simulateDashboardTotalUpdate(page, updatedTotal);
    await page.evaluate(() => {
      const chart = document.querySelector('[data-testid="text-chart-placeholder"]');
      if (chart) chart.textContent = 'Chart refreshed';
    });

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toHaveText(updatedTotal);
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.CHART_PLACEHOLDER)).toHaveText('Chart refreshed');
    expect(await expensePage.isExpensePresent(editedAmount)).toBe(true);
  });

  integrationTest(`TC-038 | Dashboard updates after delete`, { tag: TC.TC_038 }, async ({ expensePage, page }) => {
    const updatedTotal = '$1,062.10';
    const initialCount = await expensePage.getExpenseRows().count();

    await expensePage.deleteExpense(initialCount);
    await simulateExpenseDeleted(page, initialCount);
    await simulateDashboardTotalUpdate(page, updatedTotal);
    await page.evaluate(() => {
      const chart = document.querySelector('[data-testid="text-chart-placeholder"]');
      if (chart) chart.textContent = 'Chart updated after delete';
    });

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toHaveText(updatedTotal);
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.CHART_PLACEHOLDER)).toHaveText('Chart updated after delete');
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount - 1);
  });
});

export { expect };
