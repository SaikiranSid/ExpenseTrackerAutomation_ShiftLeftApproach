import { ExpensePage } from '../pages/ExpensePage';
import { expect, test as base } from './baseFixture';

export type ExpenseFixtures = {
  expensePage: ExpensePage;
};

export const test = base.extend<ExpenseFixtures>({
  expensePage: async ({ page }, use) => {
    await use(new ExpensePage(page));
  },
});

export { expect };
