# Expense Tracker — Playwright Automation Framework

A complete end-to-end (E2E) test automation framework for the **Expense Tracker** application. Built with **Playwright**, **TypeScript**, and the **Page Object Model (POM)**.

This project lets you write and run browser tests **before the real frontend is built** — using mock HTML pages that mirror the expected UI. Every test maps to a requirement ID (**TC-001 → TC-050**) so results are traceable to business requirements.

---

## Quick Start

If you just cloned the repo and want to run tests immediately:

```bash
npm install
cp .env.example .env
npm run install:browsers
npm test
npm run allure:open
```

| Step | What happens |
|------|----------------|
| `npm install` | Installs Playwright, Allure, Faker, and TypeScript |
| `cp .env.example .env` | Creates your local environment file |
| `npm run install:browsers` | Downloads Chromium, Firefox, and WebKit |
| `npm test` | Runs 165 tests (excludes Allure demo) and generates Allure report |
| Full suite (`npx playwright test`) | **168** tests (56 specs × 3 browsers) — total shown in Allure |
| `npm run allure:open` | Opens the visual test report in your browser |

> **Requirements:** Node.js 18+, npm 9+, Java 8+ (for Allure reports)

---

## Table of Contents

1. [What Does This Project Do?](#what-does-this-project-do)
2. [Who Is This For?](#who-is-this-for)
3. [Key Concepts](#key-concepts)
4. [How Tests Run (Shift-Left Flow)](#how-tests-run-shift-left-flow)
5. [Project Structure](#project-structure)
6. [Installation & Setup](#installation--setup)
7. [Running Tests](#running-tests)
8. [Viewing Reports](#viewing-reports)
9. [Test Matrix (TC-001 → TC-050)](#test-matrix-tc-001--tc-050)
10. [Tags & Test Suites](#tags--test-suites)
11. [Framework Architecture](#framework-architecture)
12. [Writing Tests — Step by Step](#writing-tests--step-by-step)
13. [Page Objects & Fixtures Reference](#page-objects--fixtures-reference)
14. [Test ID Contract (data-testid)](#test-id-contract-data-testid)
15. [Coding Rules](#coding-rules)
16. [Migrating to the Live Application](#migrating-to-the-live-application)
17. [Troubleshooting & FAQ](#troubleshooting--faq)
18. [Additional Resources](#additional-resources)
19. [License](#license)

---

## What Does This Project Do?

This framework automates testing of an Expense Tracker web app across these areas:

| Area | What gets tested |
|------|------------------|
| **Registration** | Sign-up form, password rules, duplicate email |
| **Login** | Authentication, validation, account lock, session expiry |
| **Dashboard** | Summary widgets, recent transactions, user context |
| **Expense** | Create, edit, delete expenses; amount/date/category validation |
| **Navigation** | Page flows — landing → login → dashboard → expense history |
| **Security** | Unauthorized access, JWT expiry, no credentials in URLs |
| **Error Handling** | Offline errors, server 500 responses |
| **Performance** | Page load and save within 2-second SLA |
| **Compatibility** | Same flows on Chromium, Firefox, and WebKit |

**Numbers at a glance:**

- **50** requirement-mapped test cases (TC-001 → TC-050)
- **56** unique test specs (55 requirement-mapped + 1 Allure demo)
- **168** total test cases in Allure (56 specs × 3 browsers)
- **165** runs via `npm test` (excludes `@intentional-failure` demo)
- **2** report types: Playwright HTML + Allure

---

## Who Is This For?

| Role | How to use this repo |
|------|----------------------|
| **New QA engineer** | Follow [Quick Start](#quick-start), then read [Writing Tests](#writing-tests--step-by-step) |
| **Developer** | Check [Test ID Contract](#test-id-contract-data-testid) to align frontend `data-testid` values |
| **Team lead / reviewer** | Open Allure report after `npm test` to see pass/fail breakdown by module |
| **CI/CD owner** | Use `npm run test:ci` for a staged Chromium-only pipeline |

---

## Key Concepts

If you are new to Playwright or this framework, read these first.

| Term | Meaning in this project |
|------|-------------------------|
| **Shift-left** | Start testing early using mock HTML, before the real app exists |
| **Mock HTML** | Static HTML pages in `mock/html/` that simulate the UI with `data-testid` attributes |
| **Page Object Model (POM)** | Each screen has a class in `pages/` with methods like `login()` or `createExpense()` |
| **Fixture** | Playwright injects ready-to-use objects (page classes, test data) into every test |
| **data-testid** | A stable HTML attribute used to locate elements — never use CSS classes or XPath |
| **TC-XXX tag** | Links a test to requirement TC-001 through TC-050 for traceability |
| **Allure** | A visual HTML report showing test results, steps, screenshots, and attachments |

---

## How Tests Run (Shift-Left Flow)

Instead of opening a live website, each test loads a mock HTML page into the browser:

```
┌──────────────┐     beforeEach()      ┌─────────────────┐
│  Test spec   │ ──────────────────►  │  Mock HTML page  │
│  (.spec.ts)  │   page.setContent()  │  (landing, login,│
└──────┬───────┘                       │   dashboard…)    │
       │                              └────────┬─────────┘
       │ uses                                │
       ▼                                       ▼
┌──────────────┐                       ┌─────────────────┐
│  Page Object │ ◄── getByTestId() ── │  Browser page   │
│  (LoginPage) │                       │  (Playwright)   │
└──────────────┘                       └─────────────────┘
```

**Example — what happens when TC-011 (valid login) runs:**

1. `beforeEach` loads `loginMockHTML` into the browser
2. Test calls `loginPage.login(email, password)` via the fixture
3. `LoginPage` fills `input-email` and `input-password` using `getByTestId()`
4. Test asserts the dashboard heading is visible
5. On failure → screenshot, trace, and video are saved automatically

When the real app is ready, replace `page.setContent(mockHTML)` with `page.goto('/login')`. Page objects and test IDs stay the same.

---

## Project Structure

```
ExpenseTrackerAutomation/
│
├── tests/                          ← Test files (one folder per module)
│   ├── registration/               TC-001 → TC-010
│   ├── login/                      TC-011 → TC-017, TC-043
│   ├── dashboard/                  TC-019 → TC-022
│   ├── expense/                    TC-023 → TC-038 (includes integration)
│   ├── navigation/                 TC-039 → TC-042
│   ├── security/                   TC-018, TC-046, TC-050
│   ├── error-handling/             TC-044, TC-045
│   ├── performance/                TC-048, TC-049
│   ├── compatibility/              TC-047
│   └── reporting/                  Allure screenshot demo (intentional failure)
│
├── pages/                          ← Page Object classes (UI actions)
├── fixtures/                       ← Injects page objects + test data into tests
├── mock/html/                      ← Mock HTML for each screen
├── data/                           ← Static test data (users, expenses, error messages)
├── constants/testCaseIds.ts        ← TC-001 … TC-050 tag constants
├── types/                          ← TypeScript interfaces (User, Expense)
├── utils/                          ← Faker helpers, date/random utilities
├── helpers/                        ← Allure attachments, error simulation
├── docs/
│   ├── PROJECT_DOCUMENTATION.md    ← Technical deep-dive reference
│   └── POC_AND_KT_GUIDE.md         ← Demo script for knowledge transfer
│
├── playwright.config.ts            ← Playwright settings (browsers, timeouts, reporters)
├── global-teardown.ts              ← Auto-generates Allure HTML after every run
├── tsconfig.json                   ← TypeScript compiler settings
├── package.json                    ← npm scripts and dependencies
├── .env.example                    ← Environment variable template
└── .cursor_rules                   ← Project coding conventions
```

---

## Installation & Setup

### Prerequisites

| Tool | Version | Why needed |
|------|---------|------------|
| Node.js | 18+ (20 recommended) | Runs Playwright and TypeScript |
| npm | 9+ | Package manager |
| Java | 8+ | Generates Allure HTML reports |

### Step-by-step setup

```bash
# 1. Clone the repository
git clone <repository-url>
cd ExpenseTrackerAutomation

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Install browser binaries
npm run install:browsers

# 5. Verify TypeScript compiles
npm run typecheck

# 6. Run the full test suite
npm test
```

### Environment variables

Copy `.env.example` to `.env` and adjust if needed:

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_URL` | `about:blank` | App URL. Keep as `about:blank` for mock HTML mode |
| `PLAYWRIGHT_BROWSERS_PATH` | `0` | Installs browsers inside `node_modules` (recommended) |
| `SKIP_ALLURE_GENERATE` | — | Set to `true` to skip auto Allure report generation |
| `CI` | — | Auto-set in CI pipelines; limits workers to 1 |

---

## Running Tests

### Most common commands

| Command | What it does |
|---------|--------------|
| `npm test` | Standard suite (165 runs) + auto Allure report |
| `npx playwright test` | Full suite including Allure demo (**168** runs) |
| `npm run test:smoke` | Critical path tests only (`@smoke` tag) |
| `npm run test:sanity` | Core feature checks (`@sanity` tag) |
| `npm run test:regression` | Full coverage (`@regression` tag) |
| `npm run test:chromium` | Run on Chromium only (faster) |
| `npm run test:headed` | Run with visible browser window |
| `npm run test:ui` | Open Playwright interactive UI |
| `npm run test:debug` | Step-through debugger |

### Run a single test case

```bash
# By requirement ID
npx playwright test --grep @TC-023

# By module tag
npx playwright test --grep @login

# Single browser
npx playwright test --grep @TC-023 --project=chromium
```

### CI pipeline command

Runs smoke → sanity → integration → regression sequentially on Chromium:

```bash
npm run test:ci
```

### Playwright settings (from `playwright.config.ts`)

| Setting | Value | Notes |
|---------|-------|-------|
| Test timeout | 30 seconds | Per test |
| Expect timeout | 5 seconds | Per assertion |
| Retries | 2 | Re-runs failed tests up to 2 times |
| Viewport | 1440 × 900 | Desktop size |
| Screenshot | On failure | Auto-attached to reports |
| Video | On failure | Saved in `test-results/` |
| Trace | On failure | Open with `npx playwright show-trace` |
| Browsers | Chromium, Firefox, WebKit | 3 projects |

---

## Viewing Reports

This framework produces two report types after every test run.

### 1. Allure Report (recommended for teams)

Allure provides a rich visual dashboard with test history, steps, attachments, and environment info.

**How it works:**

```
npm test  →  tests run  →  allure-results/ written  →  global-teardown.ts  →  allure-report/ generated
```

**Commands:**

```bash
npm test                  # Runs tests + auto-generates Allure report
npm run allure:open       # Opens report in browser
npm run allure:clean      # Deletes old report artifacts
npm run allure:generate   # Manually rebuild report from existing results
```

**What you see in Allure:**

- Pass / fail / broken / skipped counts by module
- Step-by-step execution timeline for each test
- Screenshots, traces, and videos on failure
- Environment info (Node version, OS, framework)

### 2. Playwright HTML Report

```bash
npm test
npm run test:report       # Opens playwright-report/index.html
```

### Automatic failure screenshots

When any test fails, the framework automatically:

1. Captures a **full-page screenshot** of the mock HTML state
2. Attaches it as **`mock-html-state`** in Playwright and Allure
3. Saves **trace** and **video** files in `test-results/`

This is handled by `fixtures/baseFixture.ts` — no extra code needed in individual tests.

### Allure screenshot demo (intentional failure)

To verify screenshot attachment works, run the dedicated demo test:

```bash
npm run test:allure:demo
npm run allure:open
```

This test deliberately looks for an element that does not exist:

```typescript
await expect(page.getByTestId('non-existent')).toBeVisible();
```

In Allure, open the failed test → **Attachments** → **`mock-html-state`** to see the landing page screenshot.

> This test is tagged `@intentional-failure` and excluded from `npm test` so the main suite stays green.

### Manual Allure attachments (optional)

Use `allureHelper` in tests to attach custom data:

```typescript
test('example', async ({ loginPage, allureHelper, generateUser }) => {
  const user = generateUser();
  await allureHelper.attachJSON('user-data', { email: user.email });
  await loginPage.login(user.email, user.password);
  await allureHelper.attachScreenshot('post-login');
});
```

---

## Test Matrix (TC-001 → TC-050)

Every test is tagged with `@TC-XXX` for requirement traceability. Constants are defined in `constants/testCaseIds.ts`.

### Registration (TC-001 → TC-010)

| TC | Description |
|----|-------------|
| TC-001 | Valid registration redirects to login |
| TC-002 | Existing email rejected |
| TC-003 | Blank mandatory fields show validation |
| TC-004 | Invalid email format rejected |
| TC-005 | Password shorter than 8 characters rejected |
| TC-006 | Password without uppercase rejected |
| TC-007 | Password without number rejected |
| TC-008 | Password without special character rejected |
| TC-009 | Password mismatch rejected |
| TC-010 | Redirect to login after successful signup |

### Login (TC-011 → TC-017, TC-043)

| TC | Description |
|----|-------------|
| TC-011 | Valid login redirects to dashboard |
| TC-012 | Invalid password shows error |
| TC-013 | Blank email and/or password shows validation |
| TC-014 | Invalid email format rejected |
| TC-015 | Account locked after 5 failed attempts |
| TC-016 | Forgot password shows confirmation |
| TC-017 | Session expiration redirects to login |
| TC-043 | Login page UI elements displayed |

### Dashboard (TC-019 → TC-022)

| TC | Description |
|----|-------------|
| TC-019 | Summary widgets visible |
| TC-020 | Recent transactions limited to 5 rows |
| TC-021 | Only logged-in user's data shown |
| TC-022 | Default current month displayed |

### Expense (TC-023 → TC-035)

| TC | Description |
|----|-------------|
| TC-023 | Create expense successfully |
| TC-024 | Amount of 0 rejected |
| TC-025 | Negative amount rejected |
| TC-026 | Maximum amount (999999.99) accepted |
| TC-027 | Amount above maximum rejected |
| TC-028 | Invalid decimal precision rejected |
| TC-029 | Future date rejected |
| TC-030 | Today's date accepted |
| TC-031 | Blank category rejected |
| TC-032 | Blank description allowed |
| TC-033 | Paginated expense table displayed |
| TC-034 | Edit expense updates row |
| TC-035 | Delete expense removes row |

### Integration (TC-036 → TC-038)

| TC | Description |
|----|-------------|
| TC-036 | Dashboard updates after expense created |
| TC-037 | Dashboard updates after expense edited |
| TC-038 | Dashboard updates after expense deleted |

### Navigation (TC-039 → TC-042)

| TC | Description |
|----|-------------|
| TC-039 | Landing page → Sign In navigates to login |
| TC-040 | New Transaction button opens modal |
| TC-041 | View All navigates to expense history |
| TC-042 | Edit icon opens expense modal |

### Security (TC-018, TC-046, TC-050)

| TC | Description |
|----|-------------|
| TC-018 | Direct dashboard access redirects to login |
| TC-046 | Expired JWT redirects to login |
| TC-050 | No credentials visible in URL |

### Error Handling (TC-044 → TC-045)

| TC | Description |
|----|-------------|
| TC-044 | Offline network error displayed |
| TC-045 | Server 500 error displayed |

### Performance (TC-048 → TC-049)

| TC | Description |
|----|-------------|
| TC-048 | Dashboard loads within 2 seconds |
| TC-049 | Expense save completes within 2 seconds |

### Compatibility (TC-047)

| TC | Description |
|----|-------------|
| TC-047 | Login + expense flow works on all browsers |

---

## Tags & Test Suites

Tests use tags to filter execution. Apply multiple tags per test.

| Tag | Run with | When to use |
|-----|----------|-------------|
| `@smoke` | `npm run test:smoke` | After every build — critical paths |
| `@sanity` | `npm run test:sanity` | After deployment — core features |
| `@integration` | `npm run test:integration` | Cross-module flows |
| `@regression` | `npm run test:regression` | Full release validation |
| `@registration` | `--grep @registration` | Registration module only |
| `@login` | `--grep @login` | Login module only |
| `@dashboard` | `--grep @dashboard` | Dashboard module only |
| `@expense` | `--grep @expense` | Expense module only |
| `@navigation` | `--grep @navigation` | Navigation flows only |
| `@security` | `--grep @security` | Security checks only |
| `@performance` | `--grep @performance` | Performance SLAs only |
| `@TC-001` … `@TC-050` | `--grep @TC-023` | Single requirement |
| `@allure-demo` | `npm run test:allure:demo` | Screenshot attachment demo |
| `@intentional-failure` | Excluded from `npm test` | Expected failure for demo |

---

## Framework Architecture

### Layer diagram

```
 tests/*.spec.ts          ← You write tests here
       │
       ▼
 fixtures/*.ts            ← Injects page objects, Faker data, Allure helper
       │
       ▼
 pages/*.ts               ← UI actions using getByTestId()
       │
       ├── mock/html/     ← Static HTML loaded via setContent()
       ├── data/          ← Predefined users, expenses, error messages
       ├── utils/         ← generateUser(), generateExpense()
       └── helpers/       ← Error simulation, Allure attachments
```

### What each layer does

| Layer | Folder | Responsibility |
|-------|--------|----------------|
| **Tests** | `tests/` | Test scenarios, assertions, tags, and `test.step()` blocks |
| **Fixtures** | `fixtures/` | Provides `loginPage`, `generateUser`, `allureHelper` to every test |
| **Page Objects** | `pages/` | Encapsulates UI locators and actions (`login()`, `createExpense()`) |
| **Mocks** | `mock/html/` | HTML pages with `data-testid` attributes for shift-left testing |
| **Data** | `data/` | Static datasets — valid users, invalid inputs, expected messages |
| **Utils** | `utils/` | Faker wrappers for dynamic test data |
| **Helpers** | `helpers/` | Allure attachments, dialog simulation, error injection |

### How fixtures work

Fixtures eliminate boilerplate. Instead of creating page objects manually:

```typescript
// ❌ Don't do this
const loginPage = new LoginPage(page);

// ✅ Do this — fixture injects it automatically
test('login test', async ({ loginPage }) => {
  await loginPage.login(email, password);
});
```

Always import `test` and `expect` from the **module fixture**, not from `@playwright/test` directly:

```typescript
import { test, expect } from '../../fixtures/loginFixture';  // ✅
import { test, expect } from '@playwright/test';             // ❌
```

---

## Writing Tests — Step by Step

Follow this checklist when adding a new test.

### Step 1 — Pick the right fixture

| Screen | Import from |
|--------|-------------|
| Landing | `fixtures/landingFixture` |
| Registration | `fixtures/registrationFixture` |
| Login | `fixtures/loginFixture` |
| Dashboard | `fixtures/dashboardFixture` |
| Expense | `fixtures/expenseFixture` |

### Step 2 — Create the spec file

```typescript
import { TC } from '../../constants/testCaseIds';
import { test, expect } from '../../fixtures/loginFixture';
import { loginMockHTML } from '../../mock/html/loginMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';

test.describe('Login Module', { tag: ['@regression', '@login'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(loginMockHTML);
  });

  test(
    'TC-011 | Valid login redirects to dashboard',
    { tag: [TC.TC_011, '@smoke'] },
    async ({ loginPage, generateUser, page }) => {
      const user = generateUser();

      await test.step('Submit valid credentials', async () => {
        await loginPage.login(user.email, user.password);
      });

      await test.step('Verify dashboard loaded', async () => {
        await expect(page.getByTestId('text-heading-app')).toBeVisible();
      });
    },
  );
});
```

### Step 3 — Follow naming conventions

```
TC-XXX | <Action> — <expected outcome>
```

Examples:
- `TC-023 | Create expense successfully`
- `TC-012 | Invalid password shows error`

### Step 4 — Use dynamic data, never hardcode

```typescript
const user = generateUser();           // ✅ Random email, password, name
const expense = generateExpense();     // ✅ Random amount, category, date

await loginPage.login('test@test.com', 'Password1!');  // ❌ Hardcoded
```

### Step 5 — Run and verify

```bash
npx playwright test --grep @TC-011 --project=chromium
npm run typecheck
```

---

## Page Objects & Fixtures Reference

### Page objects

| Class | File | Key methods |
|-------|------|-------------|
| `BasePage` | `pages/BasePage.ts` | `clickByTestId`, `fillByTestId`, `getTextByTestId`, `waitForElement` |
| `LandingPage` | `pages/LandingPage.ts` | `clickGetStarted()`, `clickSignIn()` |
| `RegistrationPage` | `pages/RegistrationPage.ts` | `register(user)`, `enterEmail()`, `clickRegister()` |
| `LoginPage` | `pages/LoginPage.ts` | `login(email, pwd)`, `clickForgotPassword()` |
| `DashboardPage` | `pages/DashboardPage.ts` | `verifyDashboardLoaded()`, `clickNewTransaction()`, `clickViewAll()` |
| `ExpensePage` | `pages/ExpensePage.ts` | `createExpense()`, `createFullExpense()`, `editExpense()`, `deleteExpense()` |

### Fixtures

| Import from | Injected objects |
|-------------|------------------|
| `fixtures/landingFixture` | `landingPage`, `generateUser`, `generateExpense`, `allureHelper` |
| `fixtures/registrationFixture` | `registrationPage`, `generateUser`, `generateExpense`, `allureHelper` |
| `fixtures/loginFixture` | `loginPage`, `generateUser`, `generateExpense`, `allureHelper` |
| `fixtures/dashboardFixture` | `dashboardPage`, `generateUser`, `generateExpense`, `allureHelper` |
| `fixtures/expenseFixture` | `expensePage`, `generateUser`, `generateExpense`, `allureHelper` |

---

## Test ID Contract (data-testid)

All element interaction uses **`page.getByTestId()` only**. These IDs must match between mock HTML and the real frontend.

### Landing page

| Test ID | Element |
|---------|---------|
| `text-heading-landing` | Page heading |
| `text-landing-tagline` | Tagline text |
| `btn-get-started` | Get Started button |
| `btn-sign-in` | Sign In button |

### Registration page

| Test ID | Element |
|---------|---------|
| `input-first-name` | First name field |
| `input-last-name` | Last name field |
| `input-email` | Email field |
| `input-password` | Password field |
| `input-confirm-password` | Confirm password field |
| `btn-register` | Register button |
| `msg-error` | Error message |

### Login page

| Test ID | Element |
|---------|---------|
| `input-email` | Email field |
| `input-password` | Password field |
| `btn-login` | Login button |
| `btn-forgot-password` | Forgot password link |
| `msg-error` | Error message |

### Dashboard page

| Test ID | Element |
|---------|---------|
| `text-heading-app` | App heading |
| `text-total-spent` | Total spent value |
| `text-current-month` | Current month label |
| `text-user-context` | Logged-in user name |
| `btn-new-transaction` | New transaction button |
| `btn-view-all` | View all expenses link |
| `table-expenses` | Expense table |
| `text-chart-placeholder` | Chart area |
| `region-recent-transactions` | Recent transactions section |
| `dialog-expense` | Expense modal dialog |
| `btn-edit-expense` | Row edit button |
| `col-date`, `col-description`, `col-category`, `col-amount` | Table column headers |
| `row-expense` | Table row |
| `cell-amount`, `cell-category` | Table cells |

### Expense page

| Test ID | Element |
|---------|---------|
| `input-amount` | Amount field |
| `select-category` | Category dropdown |
| `input-date` | Date field |
| `input-description` | Description field (optional) |
| `btn-save-expense` | Save button |
| `table-expenses` | Expense table |
| `text-pagination` | Pagination label |
| `text-heading-expense-history` | History page heading |
| `btn-back-dashboard` | Back to dashboard button |
| `msg-error` | Error message |
| `dialog-expense` | Expense modal dialog |

### Category dropdown values

`Food`, `Transport`, `Shopping`, `Bills`, `Entertainment`, `Healthcare`, `Other`

---

## Coding Rules

These rules are enforced across the project (see [`.cursor_rules`](.cursor_rules)):

1. Use **only** `page.getByTestId()` to locate elements — no CSS selectors, no XPath
2. Use **only** the approved `data-testid` values listed above
3. Load mock HTML in **`beforeEach`** with `await page.setContent(mockHTML)`
4. Write all code in **TypeScript**
5. Generate test data with **`@faker-js/faker`** — no hardcoded credentials
6. Follow **Page Object Model** — tests call page methods, not raw locators
7. Use **Playwright only** — no Selenium or Cypress
8. All code must run after `npm install` + browser install with no manual fixes

---

## Migrating to the Live Application

When the real Expense Tracker frontend is deployed:

| Step | Action |
|------|--------|
| 1 | Set `BASE_URL=https://your-app-url.com` in `.env` |
| 2 | Replace `page.setContent(mockHTML)` with `page.goto('/path')` in `beforeEach` |
| 3 | Remove `page.evaluate()` simulations where real API responses exist |
| 4 | Keep page objects and `data-testid` values unchanged if the app uses the same contract |

**What stays the same:** page objects, fixtures, test specs, tags, and Allure reporting.

**What changes:** only how the browser loads the page (URL instead of mock HTML).

---

## Troubleshooting & FAQ

### Browser executable not found

```bash
PLAYWRIGHT_BROWSERS_PATH=0 npm run install:browsers
```

Make sure `.env` contains `PLAYWRIGHT_BROWSERS_PATH=0`.

### Allure report not generated

Allure requires Java. Verify and retry:

```bash
java -version
npm run allure:generate
```

To skip auto-generation (e.g. in CI without Java):

```bash
SKIP_ALLURE_GENERATE=true npm test
```

### Tests fail with empty / blank page

Every spec must load mock HTML in `beforeEach`:

```typescript
test.beforeEach(async ({ page }) => {
  await page.setContent(loginMockHTML);
});
```

### Report folders appearing in the project

Folders like `allure-report/`, `playwright-report/`, and `test-results/` are gitignored and regenerated on each run. They are safe to delete:

```bash
npm run allure:clean
```

### How do I run just one test in debug mode?

```bash
npx playwright test --grep @TC-023 --debug --project=chromium
```

### Why does `npm test` exclude one test?

The Allure screenshot demo (`@intentional-failure`) deliberately fails to prove screenshot attachment. Run it separately:

```bash
npm run test:allure:demo
```

### Why does Allure show 168 tests but `npm test` runs 165?

| Command | Count | Reason |
|---------|-------|--------|
| Allure report (full suite) | **168** | 56 specs × 3 browsers |
| `npm test` | **165** | Excludes 1 Allure demo spec × 3 browsers (`@intentional-failure`) |

Run `npx playwright test --list` to see all 168. The extra 3 runs are the intentional-failure screenshot demo on Chromium, Firefox, and WebKit.

### How do I add a new test case ID?

1. Add the constant in `constants/testCaseIds.ts`
2. Tag your test with `{ tag: TC.TC_XXX }`
3. Update this README test matrix

---

## Additional Resources

| Document | Description |
|----------|-------------|
| [docs/PROJECT_DOCUMENTATION.md](docs/PROJECT_DOCUMENTATION.md) | Full technical reference — architecture, TC matrix, fixtures, reporting |
| [docs/POC_AND_KT_GUIDE.md](docs/POC_AND_KT_GUIDE.md) | Step-by-step demo script for knowledge transfer sessions |
| [.cursor_rules](.cursor_rules) | AI and developer coding conventions |
| [.env.example](.env.example) | Environment variable template |
| [Playwright Docs](https://playwright.dev/docs/intro) | Official Playwright documentation |
| [Allure Report Docs](https://allurereport.org/docs/playwright/) | Official Allure + Playwright guide |

---

## License

ISC — see [LICENSE](LICENSE).
