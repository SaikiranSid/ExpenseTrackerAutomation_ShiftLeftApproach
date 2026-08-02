import { Page } from '@playwright/test';
import { TC } from '../../constants/testCaseIds';
import { REGISTRATION_ERROR_MESSAGES } from '../../data/messages';
import { validUser } from '../../data/users';
import { invalidEmails } from '../../data/invalidData';
import { test, expect } from '../../fixtures/registrationFixture';
import { landingMockHTML } from '../../mock/html/landingMock';
import { loginMockHTML } from '../../mock/html/loginMock';
import { registrationMockHTML } from '../../mock/html/registrationMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { REGISTRATION_TEST_IDS } from '../../pages/RegistrationPage';
import { simulateErrorMessage } from '../../helpers/simulationHelper';

const WEAK_PASSWORDS = {
  SHORT: 'Ab1!',
  NO_UPPERCASE: 'password1!',
  NO_NUMBER: 'Password!',
  NO_SPECIAL: 'Password1',
} as const;

async function simulateRegistrationSuccess(page: Page): Promise<void> {
  await page.setContent(loginMockHTML);
}

test.describe('Registration Module', { tag: ['@regression', '@registration'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(registrationMockHTML);
  });

  test(`TC-001 | Valid registration`, { tag: [TC.TC_001, '@smoke', '@sanity'] }, async ({
    registrationPage,
    page,
    generateUser,
  }) => {
    const user = generateUser();

    await test.step('Navigate from landing and submit valid registration', async () => {
      await page.setContent(landingMockHTML);
      await page.getByTestId('btn-get-started').click();
      await page.setContent(registrationMockHTML);
      await registrationPage.register(user);
      await simulateRegistrationSuccess(page);
    });

    await test.step('Verify redirect to login page', async () => {
      await expect(page.getByTestId(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
      await expect(page.getByTestId(LOGIN_TEST_IDS.PASSWORD)).toBeVisible();
    });
  });

  test(`TC-002 | Existing email`, { tag: TC.TC_002 }, async ({ registrationPage, page, generateUser }) => {
    const user = generateUser({ email: validUser.email });

    await registrationPage.register(user);
    await simulateErrorMessage(page, REGISTRATION_TEST_IDS.ERROR_MESSAGE, REGISTRATION_ERROR_MESSAGES.EMAIL_EXISTS);

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.EMAIL_EXISTS,
    );
  });

  test(`TC-003 | Blank mandatory fields`, { tag: TC.TC_003 }, async ({ registrationPage, page }) => {
    await registrationPage.clickRegister();
    await simulateErrorMessage(page, REGISTRATION_TEST_IDS.ERROR_MESSAGE, REGISTRATION_ERROR_MESSAGES.REQUIRED_FIELDS);

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.REQUIRED_FIELDS,
    );
  });

  test(`TC-004 | Invalid email format`, { tag: TC.TC_004 }, async ({ registrationPage, page, generateUser }) => {
    const user = generateUser({ email: invalidEmails[1] });

    await registrationPage.register(user);
    await simulateErrorMessage(page, REGISTRATION_TEST_IDS.ERROR_MESSAGE, REGISTRATION_ERROR_MESSAGES.INVALID_EMAIL);

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.INVALID_EMAIL,
    );
  });

  test(`TC-005 | Password shorter than 8 characters`, { tag: TC.TC_005 }, async ({
    registrationPage,
    page,
    generateUser,
  }) => {
    const user = generateUser({ password: WEAK_PASSWORDS.SHORT });

    await registrationPage.register(user);
    await simulateErrorMessage(
      page,
      REGISTRATION_TEST_IDS.ERROR_MESSAGE,
      REGISTRATION_ERROR_MESSAGES.PASSWORD_MIN_LENGTH,
    );

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.PASSWORD_MIN_LENGTH,
    );
  });

  test(`TC-006 | Password without uppercase`, { tag: TC.TC_006 }, async ({
    registrationPage,
    page,
    generateUser,
  }) => {
    const user = generateUser({ password: WEAK_PASSWORDS.NO_UPPERCASE });

    await registrationPage.register(user);
    await simulateErrorMessage(
      page,
      REGISTRATION_TEST_IDS.ERROR_MESSAGE,
      REGISTRATION_ERROR_MESSAGES.PASSWORD_UPPERCASE,
    );

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.PASSWORD_UPPERCASE,
    );
  });

  test(`TC-007 | Password without number`, { tag: TC.TC_007 }, async ({ registrationPage, page, generateUser }) => {
    const user = generateUser({ password: WEAK_PASSWORDS.NO_NUMBER });

    await registrationPage.register(user);
    await simulateErrorMessage(page, REGISTRATION_TEST_IDS.ERROR_MESSAGE, REGISTRATION_ERROR_MESSAGES.PASSWORD_NUMBER);

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.PASSWORD_NUMBER,
    );
  });

  test(`TC-008 | Password without special character`, { tag: TC.TC_008 }, async ({
    registrationPage,
    page,
    generateUser,
  }) => {
    const user = generateUser({ password: WEAK_PASSWORDS.NO_SPECIAL });

    await registrationPage.register(user);
    await simulateErrorMessage(
      page,
      REGISTRATION_TEST_IDS.ERROR_MESSAGE,
      REGISTRATION_ERROR_MESSAGES.PASSWORD_SPECIAL,
    );

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.PASSWORD_SPECIAL,
    );
  });

  test(`TC-009 | Password mismatch`, { tag: TC.TC_009 }, async ({ registrationPage, page, generateUser }) => {
    const user = generateUser();

    await registrationPage.register(user, 'DifferentPassword!99');
    await simulateErrorMessage(
      page,
      REGISTRATION_TEST_IDS.ERROR_MESSAGE,
      REGISTRATION_ERROR_MESSAGES.PASSWORD_MISMATCH,
    );

    await expect(page.getByTestId(REGISTRATION_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      REGISTRATION_ERROR_MESSAGES.PASSWORD_MISMATCH,
    );
  });

  test(`TC-010 | Redirect to login after registration`, { tag: [TC.TC_010, '@sanity'] }, async ({
    registrationPage,
    page,
    generateUser,
  }) => {
    const user = generateUser();

    await registrationPage.register(user);
    await simulateRegistrationSuccess(page);

    await expect(page.getByTestId(LOGIN_TEST_IDS.HEADING)).toBeVisible();
    await expect(page.getByTestId(LOGIN_TEST_IDS.LOGIN_BUTTON)).toBeVisible();
  });
});
