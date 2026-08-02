import { LoginPage } from '../pages/LoginPage';
import { expect, test as base } from './baseFixture';

export type LoginFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect };
