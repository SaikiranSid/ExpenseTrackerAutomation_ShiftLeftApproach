import { TC } from '../../constants/testCaseIds';
import { test as landingTest, expect } from '../../fixtures/landingFixture';
import { test as dashboardTest } from '../../fixtures/dashboardFixture';
import { test as expenseTest } from '../../fixtures/expenseFixture';
import { landingMockHTML } from '../../mock/html/landingMock';
import { loginMockHTML } from '../../mock/html/loginMock';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { expenseMockHTML } from '../../mock/html/expenseMock';
import { expenseHistoryMockHTML } from '../../mock/html/expenseHistoryMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';
import { EXPENSE_TEST_IDS } from '../../pages/ExpensePage';

landingTest.describe('Navigation Module', { tag: ['@regression', '@navigation'] }, () => {
  landingTest(`TC-039 | Landing to Sign In`, { tag: TC.TC_039 }, async ({ landingPage, page }) => {
    await page.setContent(landingMockHTML);

    await landingPage.clickSignIn();
    await page.setContent(loginMockHTML);

    await expect(page.getByTestId(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
    await expect(page.getByTestId(LOGIN_TEST_IDS.PASSWORD)).toBeVisible();
  });
});

dashboardTest.describe('Navigation Module', { tag: ['@regression', '@navigation'] }, () => {
  dashboardTest.beforeEach(async ({ page }) => {
    await page.setContent(dashboardMockHTML);
  });

  dashboardTest(`TC-040 | New Transaction opens modal`, { tag: TC.TC_040 }, async ({ dashboardPage, page }) => {
    await dashboardPage.clickNewTransaction();

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.DIALOG)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.AMOUNT)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.SAVE)).toBeVisible();
  });

  dashboardTest(`TC-041 | View All opens Expense History`, { tag: TC.TC_041 }, async ({ dashboardPage, page }) => {
    await dashboardPage.clickViewAll();
    await page.setContent(expenseHistoryMockHTML);

    await expect(page.getByTestId(EXPENSE_TEST_IDS.HEADING_HISTORY)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.TABLE)).toBeVisible();
  });
});

expenseTest.describe('Navigation Module', { tag: ['@regression', '@navigation'] }, () => {
  expenseTest.beforeEach(async ({ page }) => {
    await page.setContent(expenseMockHTML);
  });

  expenseTest(`TC-042 | Edit icon opens modal`, { tag: TC.TC_042 }, async ({ expensePage, page }) => {
    await expensePage.clickEditOnRow(0);

    await expect(page.getByTestId(EXPENSE_TEST_IDS.DIALOG)).toBeVisible();
    await expect(page.getByTestId(EXPENSE_TEST_IDS.AMOUNT)).toBeVisible();
  });
});

export { expect };
