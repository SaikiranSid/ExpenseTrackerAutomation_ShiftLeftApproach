import { BasePage } from './BasePage';
import { User } from '../types/User';

export const REGISTRATION_TEST_IDS = {
  FIRST_NAME: 'input-first-name',
  LAST_NAME: 'input-last-name',
  EMAIL: 'input-email',
  PASSWORD: 'input-password',
  CONFIRM_PASSWORD: 'input-confirm-password',
  REGISTER_BUTTON: 'btn-register',
  ERROR_MESSAGE: 'msg-error',
  HEADING: 'text-heading-register',
} as const;

export class RegistrationPage extends BasePage {
  async enterFirstName(firstName: string): Promise<void> {
    await this.fillByTestId(REGISTRATION_TEST_IDS.FIRST_NAME, firstName);
  }

  async enterLastName(lastName: string): Promise<void> {
    await this.fillByTestId(REGISTRATION_TEST_IDS.LAST_NAME, lastName);
  }

  async enterEmail(email: string): Promise<void> {
    await this.fillByTestId(REGISTRATION_TEST_IDS.EMAIL, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillByTestId(REGISTRATION_TEST_IDS.PASSWORD, password);
  }

  async enterConfirmPassword(password: string): Promise<void> {
    await this.fillByTestId(REGISTRATION_TEST_IDS.CONFIRM_PASSWORD, password);
  }

  async clickRegister(): Promise<void> {
    await this.clickByTestId(REGISTRATION_TEST_IDS.REGISTER_BUTTON);
  }

  async register(user: User, confirmPassword?: string): Promise<void> {
    await this.enterFirstName(user.firstName);
    await this.enterLastName(user.lastName);
    await this.enterEmail(user.email);
    await this.enterPassword(user.password);
    await this.enterConfirmPassword(confirmPassword ?? user.password);
    await this.clickRegister();
  }
}
