import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const isCI = !!process.env.CI;

const ALLURE_RESULTS_DIR = path.resolve(__dirname, 'allure-results');

/**
 * Suite execution (via npm scripts):
 *   npm run test:smoke       → --grep @smoke
 *   npm run test:sanity      → --grep @sanity
 *   npm run test:integration → --grep @integration
 *   npm run test:regression  → --grep @regression
 *
 * Allure reporting:
 *   npm run test:allure      → run tests + generate Allure HTML report
 *   npm run allure:generate  → generate report from allure-results
 *   npm run allure:open      → open generated Allure report
 *
 * Tag filters: @smoke @sanity @integration @regression (inline on tests)
 */
export default defineConfig({
  testDir: './tests',
  globalTeardown: './global-teardown.ts',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: 2,
  workers: isCI ? 1 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    [
      'allure-playwright',
      {
        resultsDir: ALLURE_RESULTS_DIR,
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          framework: 'Playwright',
          language: 'TypeScript',
          node_version: process.version,
          os_platform: process.platform,
        },
      },
    ],
  ],

  outputDir: 'test-results',

  use: {
    baseURL: process.env.BASE_URL ?? 'about:blank',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
