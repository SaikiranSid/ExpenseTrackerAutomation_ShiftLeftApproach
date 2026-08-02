import { RegistrationPage } from '../pages/RegistrationPage';
import { expect, test as base } from './baseFixture';

export type RegistrationFixtures = {
  registrationPage: RegistrationPage;
};

export const test = base.extend<RegistrationFixtures>({
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
});

export { expect };
