import { Locator, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected locator(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  async clickByTestId(testId: string): Promise<void> {
    await this.locator(testId).click();
  }

  async fillByTestId(testId: string, value: string): Promise<void> {
    await this.locator(testId).fill(value);
  }

  async clearByTestId(testId: string): Promise<void> {
    await this.locator(testId).clear();
  }

  async getTextByTestId(testId: string): Promise<string> {
    return (await this.locator(testId).textContent()) ?? '';
  }

  async isVisible(testId: string): Promise<boolean> {
    return this.locator(testId).isVisible();
  }

  async waitForElement(testId: string): Promise<Locator> {
    const element = this.locator(testId);
    await element.waitFor({ state: 'visible' });
    return element;
  }
}
