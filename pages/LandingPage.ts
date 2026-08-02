import { BasePage } from './BasePage';

export const LANDING_TEST_IDS = {
  HEADING: 'text-heading-landing',
  TAGLINE: 'text-landing-tagline',
  GET_STARTED: 'btn-get-started',
  SIGN_IN: 'btn-sign-in',
} as const;

export class LandingPage extends BasePage {
  async clickGetStarted(): Promise<void> {
    await this.clickByTestId(LANDING_TEST_IDS.GET_STARTED);
  }

  async clickSignIn(): Promise<void> {
    await this.clickByTestId(LANDING_TEST_IDS.SIGN_IN);
  }
}
