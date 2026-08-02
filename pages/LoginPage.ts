import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export const LOGIN_TEST_IDS = {
  EMAIL: 'input-email',
  PASSWORD: 'input-password',
  LOGIN_BUTTON: 'btn-login',
  FORGOT_PASSWORD: 'btn-forgot-password',
  ERROR_MESSAGE: 'msg-error',
  HEADING: 'text-heading-sign-in',
} as const;

export class LoginPage extends BasePage {
  async enterEmail(email: string): Promise<void> {
    await this.fillByTestId(LOGIN_TEST_IDS.EMAIL, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillByTestId(LOGIN_TEST_IDS.PASSWORD, password);
  }

  async clickLogin(): Promise<void> {
    await this.clickByTestId(LOGIN_TEST_IDS.LOGIN_BUTTON);
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickByTestId(LOGIN_TEST_IDS.FORGOT_PASSWORD);
  }

  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage(): Promise<string> {
    return this.getTextByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE);
  }

  async verifyEmailFieldVisible(): Promise<void> {
    await expect(this.locator(LOGIN_TEST_IDS.EMAIL)).toBeVisible();
  }

  async verifyPasswordFieldVisible(): Promise<void> {
    await expect(this.locator(LOGIN_TEST_IDS.PASSWORD)).toBeVisible();
  }

  async verifyLoginButtonVisible(): Promise<void> {
    await expect(this.locator(LOGIN_TEST_IDS.LOGIN_BUTTON)).toBeVisible();
  }
}
