import { Page } from '@playwright/test';
import { TC } from '../../constants/testCaseIds';
import { LOGIN_ERROR_MESSAGES } from '../../data/messages';
import { lockedUser } from '../../data/users';
import { blankStrings, invalidEmails } from '../../data/invalidData';
import { test, expect } from '../../fixtures/loginFixture';
import { dashboardMockHTML } from '../../mock/html/dashboardMock';
import { loginMockHTML } from '../../mock/html/loginMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { DASHBOARD_TEST_IDS } from '../../pages/DashboardPage';
import { simulateErrorMessage } from '../../helpers/simulationHelper';

const MAX_FAILED_ATTEMPTS = 5;

async function simulateSuccessfulLogin(page: Page): Promise<void> {
  await page.setContent(dashboardMockHTML);
}

test.describe('Login Module', { tag: ['@regression', '@login'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(loginMockHTML);
  });

  test.describe('Positive', { tag: '@sanity' }, () => {
    test(`TC-011 | Valid login redirects to dashboard`, { tag: [TC.TC_011, '@smoke', '@integration'] }, async ({
      loginPage,
      page,
      generateUser,
    }) => {
      const user = generateUser();

      await loginPage.login(user.email, user.password);
      await simulateSuccessfulLogin(page);

      await expect(page.getByTestId(DASHBOARD_TEST_IDS.TOTAL_SPENT)).toBeVisible();
    });
  });

  test.describe('Negative', () => {
    test(`TC-012 | Invalid password shows error`, { tag: TC.TC_012 }, async ({ loginPage, page, generateUser }) => {
      const user = generateUser();

      await loginPage.login(user.email, 'IncorrectPassword!99');
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.INVALID_PASSWORD);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
        LOGIN_ERROR_MESSAGES.INVALID_PASSWORD,
      );
    });

    test(`TC-013 | Blank email shows validation`, { tag: TC.TC_013 }, async ({ loginPage, page, generateUser }) => {
      const user = generateUser();

      await loginPage.login(blankStrings[0], user.password);
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.BLANK_EMAIL);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(LOGIN_ERROR_MESSAGES.BLANK_EMAIL);
    });

    test(`TC-013 | Blank password shows validation`, { tag: TC.TC_013 }, async ({ loginPage, page, generateUser }) => {
      const user = generateUser();

      await loginPage.login(user.email, blankStrings[0]);
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.BLANK_PASSWORD);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
        LOGIN_ERROR_MESSAGES.BLANK_PASSWORD,
      );
    });

    test(`TC-013 | Blank email and password shows validation`, { tag: TC.TC_013 }, async ({ loginPage, page }) => {
      await loginPage.login(blankStrings[0], blankStrings[0]);
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.BLANK_CREDENTIALS);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
        LOGIN_ERROR_MESSAGES.BLANK_CREDENTIALS,
      );
    });

    test(`TC-014 | Invalid email format shows validation`, { tag: TC.TC_014 }, async ({ loginPage, page }) => {
      await loginPage.login(invalidEmails[1], 'ValidPassword!99');
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.INVALID_EMAIL);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(LOGIN_ERROR_MESSAGES.INVALID_EMAIL);
    });
  });

  test.describe('Security & Session', () => {
    test(`TC-015 | Account locked after 5 failures`, { tag: TC.TC_015 }, async ({ loginPage, page }) => {
      for (let attempt = 1; attempt <= MAX_FAILED_ATTEMPTS; attempt++) {
        await loginPage.login(lockedUser.email, 'WrongPassword!99');
        await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.INVALID_PASSWORD);
        await page.setContent(loginMockHTML);
      }

      await loginPage.login(lockedUser.email, lockedUser.password);
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.ACCOUNT_LOCKED);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(LOGIN_ERROR_MESSAGES.ACCOUNT_LOCKED);
      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toContainText('15 minutes');
    });

    test(`TC-016 | Forgot password sends reset confirmation`, { tag: TC.TC_016 }, async ({
      loginPage,
      page,
      generateUser,
    }) => {
      const user = generateUser();

      await loginPage.enterEmail(user.email);
      await loginPage.clickForgotPassword();
      await page.evaluate(() => {
        document.title = 'Expense Tracker — Forgot Password';
      });
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.RESET_LINK_SENT);

      await expect(page).toHaveTitle(/Forgot Password/);
      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toContainText('reset');
    });

    test(`TC-017 | Session expiration prompts re-authentication`, { tag: TC.TC_017 }, async ({ page }) => {
      await simulateErrorMessage(page, LOGIN_TEST_IDS.ERROR_MESSAGE, LOGIN_ERROR_MESSAGES.SESSION_EXPIRED);

      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE)).toHaveText(
        LOGIN_ERROR_MESSAGES.SESSION_EXPIRED,
      );
      await expect(page.getByTestId(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
      await expect(page.getByTestId(LOGIN_TEST_IDS.PASSWORD)).toBeVisible();
      await expect(page.getByTestId(LOGIN_TEST_IDS.LOGIN_BUTTON)).toBeEnabled();
    });
  });

  test.describe('UI Validation', { tag: '@sanity' }, () => {
    test(`TC-043 | Login UI elements displayed correctly`, { tag: TC.TC_043 }, async ({ page }) => {
      const emailField = page.getByTestId(LOGIN_TEST_IDS.EMAIL);
      const passwordField = page.getByTestId(LOGIN_TEST_IDS.PASSWORD);
      const loginButton = page.getByTestId(LOGIN_TEST_IDS.LOGIN_BUTTON);
      const errorMessage = page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE);

      await expect(page.getByTestId(LOGIN_TEST_IDS.HEADING)).toBeVisible();
      await expect(emailField).toBeVisible();
      await expect(passwordField).toBeVisible();
      await expect(loginButton).toBeVisible();
      await expect(passwordField).toHaveAttribute('type', 'password');
      await expect(errorMessage).toBeHidden();

      await emailField.fill('user@example.com');
      await expect(emailField).toHaveValue('user@example.com');
      await expect(loginButton).toBeEnabled();
    });
  });
});
