import { TC } from '../../constants/testCaseIds';
import { EXPENSE_ERROR_MESSAGES } from '../../data/messages';
import { test, expect } from '../../fixtures/expenseFixture';
import { expenseMockHTML } from '../../mock/html/expenseMock';
import { EXPENSE_TEST_IDS } from '../../pages/ExpensePage';
import { EXPENSE_CATEGORIES } from '../../utils/randomUtil';
import { openDialog, simulateErrorMessage } from '../../helpers/simulationHelper';

test.describe('Error Handling Module', { tag: ['@regression', '@error-handling'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(expenseMockHTML);
  });

  test(`TC-044 | Offline save shows network error`, { tag: TC.TC_044 }, async ({ expensePage, page }) => {
    const initialCount = await expensePage.getExpenseRows().count();

    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await page.context().setOffline(true);
    await expensePage.createExpense(25.5, EXPENSE_CATEGORIES[0]);
    await simulateErrorMessage(page, EXPENSE_TEST_IDS.ERROR_MESSAGE, EXPENSE_ERROR_MESSAGES.NETWORK_ERROR);
    await page.context().setOffline(false);

    await expect(page.getByTestId(EXPENSE_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      EXPENSE_ERROR_MESSAGES.NETWORK_ERROR,
    );
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount);
  });

  test(`TC-045 | Server 500 shows generic error`, { tag: TC.TC_045 }, async ({ expensePage, page }) => {
    const initialCount = await expensePage.getExpenseRows().count();

    await openDialog(page, EXPENSE_TEST_IDS.DIALOG);
    await expensePage.createExpense(50, EXPENSE_CATEGORIES[1]);
    await simulateErrorMessage(page, EXPENSE_TEST_IDS.ERROR_MESSAGE, EXPENSE_ERROR_MESSAGES.SERVER_ERROR);

    await expect(page.getByTestId(EXPENSE_TEST_IDS.ERROR_MESSAGE)).toHaveText(
      EXPENSE_ERROR_MESSAGES.SERVER_ERROR,
    );
    expect(await expensePage.getExpenseRows().count()).toBe(initialCount);
  });
});

export { expect };
