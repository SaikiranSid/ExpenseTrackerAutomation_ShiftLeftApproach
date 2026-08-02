import { Page, TestInfo } from '@playwright/test';

export class AllureHelper {
  constructor(
    private readonly page: Page,
    private readonly testInfo: TestInfo,
  ) {}

  /**
   * Captures a full-page screenshot and attaches it to the test report
   * using Playwright's testInfo.attach() API.
   */
  async attachScreenshot(name = 'screenshot'): Promise<void> {
    const screenshot = await this.page.screenshot({ fullPage: true });

    await this.testInfo.attach(name, {
      body: screenshot,
      contentType: 'image/png',
    });
  }

  async attachJSON(name: string, data: unknown): Promise<void> {
    await this.testInfo.attach(name, {
      body: JSON.stringify(data, null, 2),
      contentType: 'application/json',
    });
  }

  async attachText(name: string, content: string): Promise<void> {
    await this.testInfo.attach(name, {
      body: content,
      contentType: 'text/plain',
    });
  }

  async attachHTML(name: string, html: string): Promise<void> {
    await this.testInfo.attach(name, {
      body: html,
      contentType: 'text/html',
    });
  }
}
