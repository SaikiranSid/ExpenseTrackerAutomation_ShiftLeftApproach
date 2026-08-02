import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

/**
 * Generates the Allure HTML report automatically after every Playwright run.
 * Skipped when SKIP_ALLURE_GENERATE=true or when no results exist.
 */
export default async function globalTeardown(): Promise<void> {
  if (process.env.SKIP_ALLURE_GENERATE === 'true') {
    return;
  }

  const resultsDir = path.resolve(__dirname, 'allure-results');
  if (!fs.existsSync(resultsDir) || fs.readdirSync(resultsDir).length === 0) {
    return;
  }

  try {
    execSync('npx allure generate allure-results --clean -o allure-report', {
      cwd: __dirname,
      stdio: 'inherit',
    });
    console.log('\nAllure report generated → allure-report/index.html');
    console.log('Open with: npm run allure:open\n');
  } catch {
    console.warn(
      '\nAllure report generation skipped. Install Java 8+ and run: npm run allure:generate\n',
    );
  }
}
