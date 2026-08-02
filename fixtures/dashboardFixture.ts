import { DashboardPage } from '../pages/DashboardPage';
import { expect, test as base } from './baseFixture';

export type DashboardFixtures = {
  dashboardPage: DashboardPage;
};

export const test = base.extend<DashboardFixtures>({
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

export { expect };
