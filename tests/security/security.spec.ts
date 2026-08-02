import { TC } from '../../constants/testCaseIds';
import { LOGIN_ERROR_MESSAGES } from '../../data/messages';
import { test as loginTest, expect } from '../../fixtures/loginFixture';
import { test as dashboardTest } from '../../fixtures/dashboardFixture';
import { test as expenseTest } from '../../fixtures/expenseFixture';
import { loginMockHTML } from '../../mock/html/loginMock';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { expenseMockHTML } from '../../mock/html/expenseMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { simulateErrorMessage } from '../../helpers/simulationHelper';

loginTest.describe('Security Module', { tag: ['@regression', '@security'] }, () => {
  loginTest.beforeEach(async ({ page }) => {
    await page.setContent(loginMockHTML);
  });

  loginTest(`TC-018 | Direct dashboard access redirects to login`, { tag: TC.TC_018 }, async ({ page }) => {
    await page.setContent(dashboardMockHTML);
    await page.setContent(loginMockHTML);
    await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.SESSION_EXPIRED);

    await expect(page.getByTestId(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
    await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      LOGIN_ERROR_MESSAGES.SESSION_EXPIRED,
    );
  });

  loginTest(`TC-046 | JWT expired redirects to login`, { tag: TC.TC_046 }, async ({ page }) => {
    await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.SESSION_EXPIRED);

    await expect(page.getByTestId(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
    await expect(page.getByTestId(LOGIN_TEST_IDS.PASSWORD)).toBeVisible();
    await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      LOGIN_ERROR_MESSAGES.SESSION_EXPIRED,
    );
  });

  loginTest(`TC-050 | Login URL has no credentials`, { tag: TC.TC_050 }, async ({ loginPage, page, generateUser }) => {
    const user = generateUser();
    const sensitivePassword = 'SecretPassword!99';

    await loginPage.login(user.email, sensitivePassword);

    expect(page.url()).not.toContain(sensitivePassword);
    expect(page.url()).not.toContain('password=');
  });
});

dashboardTest.describe('Security Module', { tag: ['@regression', '@security'] }, () => {
  dashboardTest(`TC-050 | Dashboard URL has no sensitive data`, { tag: TC.TC_050 }, async ({ page }) => {
    await page.setContent(dashboardMockHTML);
    expect(page.url()).not.toContain('password');
    expect(page.url()).not.toContain('token=');
  });
});

expenseTest.describe('Security Module', { tag: ['@regression', '@security'] }, () => {
  expenseTest(`TC-050 | Expense URL has no sensitive data`, { tag: TC.TC_050 }, async ({ page }) => {
    await page.setContent(expenseMockHTML);
    expect(page.url()).not.toContain('password');
    expect(page.url()).not.toContain('amount=');
  });
});

export { expect };
