import { test, expect } from '../../fixtures/landingFixture';
import { landingMockHTML } from '../../mock/html/landingMock';

/**
 * Intentional failure to demonstrate Allure screenshot attachment.
 * Run with: npm run test:allure:demo
 * Excluded from the main suite via @intentional-failure tag.
 */
test.describe('Allure Reporting Demo', { tag: ['@allure-demo', '@intentional-failure'] }, () => {
  test.describe.configure({ retries: 0 });

  test.beforeEach(async ({ page }) => {
    await page.setContent(landingMockHTML);
  });

  test(
    'Intentional failure — non-existent element triggers screenshot in Allure',
    { tag: '@intentional-failure' },
    async ({ page }) => {
      await expect(page.getByTestId('non-existent')).toBeVisible();
    },
  );
});
