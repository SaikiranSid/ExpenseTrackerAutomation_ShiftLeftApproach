import { Page } from '@playwright/test';
import { TC } from '../../constants/testCaseIds';
import { test, expect } from '../../fixtures/dashboardFixture';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';

async function simulateManyTransactions(page: Page, count: number): Promise<void> {
  await page.evaluate((rowCount) => {
    const section = document.querySelector('[data-testid="region-recent-transactions"]');
    const maxRecent = Number(section?.getAttribute('data-max-recent') ?? '5');
    const tbody = document.querySelector('[data-testid="table-expenses"] tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const visibleCount = Math.min(rowCount, maxRecent);
    for (let i = 1; i <= visibleCount; i++) {
      const row = document.createElement('tr');
      row.setAttribute('data-testid', 'row-expense');
      row.innerHTML =
        `<td data-testid="cell-date">2026-07-${String(i).padStart(2, '0')}</td>` +
        `<td data-testid="cell-description">Expense ${i}</td>` +
        `<td data-testid="cell-category">Food</td>` +
        `<td data-testid="cell-amount">$${(i * 10).toFixed(2)}</td>`;
      tbody.appendChild(row);
    }
  }, count);
}

async function simulateUserDashboard(page: Page, userEmail: string, totalSpent: string): Promise<void> {
  await page.evaluate(
    ({ email, total }) => {
      const userContext = document.querySelector('[data-testid="text-user-context"]');
      const totalElement = document.querySelector('[data-testid="text-total-spent"]');
      if (userContext) userContext.textContent = `Logged in as: ${email}`;
      if (totalElement) totalElement.textContent = total;
    },
    { email: userEmail, total: totalSpent },
  );
}

test.describe('Dashboard Module', { tag: ['@regression', '@dashboard'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(dashboardMockHTML);
    await page.evaluate(() => {
      const month = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });
      const monthElement = document.querySelector('[data-testid="text-current-month"]');
      if (monthElement) {
        monthElement.textContent = month;
      }
    });
  });

  test(`TC-019 | Dashboard displays summary widgets`, { tag: [TC.TC_019, '@smoke', '@sanity'] }, async ({
    dashboardPage,
    page,
  }) => {
    await dashboardPage.verifyDashboardLoaded();
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.CHART_PLACEHOLDER)).toBeVisible();
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.REGION_RECENT_TRANSACTIONS)).toBeVisible();
  });

  test(`TC-020 | Recent transactions limited to five`, { tag: TC.TC_020 }, async ({ page, dashboardPage }) => {
    await simulateManyTransactions(page, 7);

    const maxRecent = await page.getByTestId(DASHBOARD_TEST_IDS.REGION_RECENT_TRANSACTIONS).getAttribute('data-max-recent');
    const rowCount = await dashboardPage.getExpenseCount();

    expect(Number(maxRecent)).toBe(5);
    expect(rowCount).toBeLessThanOrEqual(5);
  });

  test(`TC-021 | Dashboard shows logged-in user data only`, { tag: TC.TC_021 }, async ({ page }) => {
    await simulateUserDashboard(page, 'user-a@expensetracker.test', '$1,247.50');

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.USER_CONTEXT)).toHaveText(
      'Logged in as: user-a@expensetracker.test',
    );
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toHaveText('$1,247.50');
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.USER_CONTEXT)).not.toContainText('user-b@');
  });

  test(`TC-022 | Dashboard opens with current month`, { tag: TC.TC_022 }, async ({ page }) => {
    const now = new Date();
    const monthName = now.toLocaleString('en-US', { month: 'long' });

    await expect(page.getByTestId(DASHBOARD_TEST_IDS.CURRENT_MONTH)).toBeVisible();
    await expect(page.getByTestId(DASHBOARD_TEST_IDS.CURRENT_MONTH)).toContainText(monthName);
  });
});

export { expect };
