import { test as base, expect } from '@playwright/test';
import { AllureHelper } from '../helpers/allureHelper';
import { Expense } from '../types/Expense';
import { User } from '../types/User';
import {
  generateExpense as buildExpense,
  generateUser as buildUser,
} from '../utils/fakerUtil';

export type BaseFixtures = {
  generateUser: (overrides?: Partial<User>) => User;
  generateExpense: (overrides?: Partial<Expense>) => Expense;
  allureHelper: AllureHelper;
};

export const test = base.extend<BaseFixtures>({
  generateUser: async ({}, use) => {
    await use(buildUser);
  },

  generateExpense: async ({}, use) => {
    await use(buildExpense);
  },

  allureHelper: async ({ page }, use, testInfo) => {
    await use(new AllureHelper(page, testInfo));
  },
});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === testInfo.expectedStatus) {
    return;
  }

  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach('mock-html-state', {
    body: screenshot,
    contentType: 'image/png',
  });
});

export { expect };
