import { LandingPage } from '../pages/LandingPage';
import { expect, test as base } from './baseFixture';

export type LandingFixtures = {
  landingPage: LandingPage;
};

export const test = base.extend<LandingFixtures>({
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect };
