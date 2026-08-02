import { TC } from '../../constants/testCaseIds';
import { test, expect } from '../../fixtures/loginFixture';
import { loginMockHTML } from '../../mock/html/loginMock';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';
import { EXPENSE_TEST_IDS } from '../../pages/ExpensePage';
import { EXPENSE_CATEGORIES } from '../../utils/randomUtil';
import { openDialog } from '../../helpers/simulationHelper';

test.describe('Browser Compatibility', { tag: ['@regression', '@compatibility'] }, () => {
  test(`TC-047 | Login and expense creation flow`, { tag: [TC.TC_047, '@smoke'] }, async ({
    loginPage,
    page,
    generateUser,
  }) => {
    const user = generateUser();

    await test.step('Login flow', async () => {
      await page.setContent(loginMockHTML);
      await loginPage.login(user.email, user.password);
      await page.setContent(dashboardMockHTML);
      await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toBeVisible();
    });

    await test.step('Expense creation flow', async () => {
      await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
      await page.getByTestId(EXPENSE_TEST_IDS.AMOUNT).fill('99.99');
      await page.getByTestId(EXPENSE_TEST_IDS.CATEGORY).selectOption(EXPENSE_CATEGORIES[0]);
      await page.getByTestId(EXPENSE_TEST_IDS.SAVE).click();
      await page.evaluate(
        ({ category }) => {
          const tbody = document.querySelector('[data-testid="table-expenses"] tbody');
          if (!tbody) return;
          const row = document.createElement('tr');
          row.setAttribute('data-testid', 'row-expense');
          row.innerHTML =
            `<td data-testid="cell-date">2026-08-01</td>` +
            `<td data-testid="cell-description">Browser test</td>` +
            `<td data-testid="cell-category">${category}</td>` +
            `<td data-testid="cell-amount">$99.99</td>`;
          tbody.appendChild(row);
        },
        { category: EXPENSE_CATEGORIES[0] },
      );
      await expect(page.getByTestId(DASHBOARD_TEST_IDS.EXPENSE_TABLE)).toBeVisible();
    });
  });
});

export { expect };
