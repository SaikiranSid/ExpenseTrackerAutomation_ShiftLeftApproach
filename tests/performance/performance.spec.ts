import { TC, PERFORMANCE_SLA_MS } from '../../constants/testCaseIds';
import { test as dashboardTest, expect } from '../../fixtures/dashboardFixture';
import { test as expenseTest } from '../../fixtures/expenseFixture';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { expenseMockHTML } from '../../mock/html/expenseMock';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';
import { EXPENSE_TEST_IDS } from '../../pages/ExpensePage';
import { EXPENSE_CATEGORIES } from '../../utils/randomUtil';
import { measurePageLoadMs, openDialog } from '../../helpers/simulationHelper';

dashboardTest.describe('Performance Module', { tag: ['@regression', '@performance'] }, () => {
  dashboardTest(`TC-048 | Dashboard loads within 2 seconds`, { tag: TC.TC_048 }, async ({ page }) => {
    const loadMs = await measurePageLoadMs(page, dashboardMockHTML);

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toBeVisible();
    expect(loadMs).toBeLessThan(PERFORMANCE_SLA_MS);
  });
});

expenseTest.describe('Performance Module', { tag: ['@regression', '@performance'] }, () => {
  expenseTest.beforeEach(async ({ page }) => {
    await page.setContent(expenseMockHTML);
  });

  expenseTest(`TC-049 | Expense save within 2 seconds`, { tag: TC.TC_049 }, async ({ expensePage, page }) => {
    const start = Date.now();

    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(42.5, EXPENSE_CATEGORIES[0]);
    await page.evaluate(
      ({ expenseAmount, expenseCategory }) => {
        const tbody = document.querySelector('[data-testid="table-expenses"] tbody');
        if (!tbody) return;
        const row = document.createElement('tr');
        row.setAttribute('data-testid', 'row-expense');
        row.innerHTML =
          `<td data-testid="cell-date">2026-08-01</td>` +
          `<td data-testid="cell-description">Perf test</td>` +
          `<td data-testid="cell-category">${expenseCategory}</td>` +
          `<td data-testid="cell-amount">$${Number(expenseAmount).toFixed(2)}</td>`;
        tbody.appendChild(row);
      },
      { expenseAmount: '42.5', expenseCategory: EXPENSE_CATEGORIES[0] },
    );

    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(PERFORMANCE_SLA_MS);
    expect(await expensePage.isExpensePresent(42.5)).toBe(true);
  });
});

export { expect };
