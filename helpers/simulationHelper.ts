import { Page } from '@playwright/test';

export async function simulateErrorMessage(page: Page, testId: string, message: string): Promise<void> {
  await page.evaluate(
    ({ elementTestId, errorMessage }) => {
      const errorElement = document.querySelector(`[data-testid="${elementTestId}"]`);
      if (errorElement) {
        errorElement.textContent = errorMessage;
      }
    },
    { elementTestId: testId, errorMessage: message },
  );
}

export async function openDialog(page: Page, dialogTestId: string): Promise<void> {
  await page.evaluate((testId) => {
    const dialog = document.querySelector(`[data-testid="${testId}"]`);
    if (dialog instanceof HTMLDialogElement) {
      dialog.showModal();
    }
  }, dialogTestId);
}

export async function measurePageLoadMs(page: Page, html: string): Promise<number> {
  const start = Date.now();
  await page.setContent(html);
  await page.waitForLoadState('domcontentloaded');
  return Date.now() - start;
}
