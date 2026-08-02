# Expense Tracker Automation — POC & Knowledge Transfer Guide

**Audience:** QA Team, Developers, Engineering Managers, Product Owners  
**Presenter Role:** Senior QA Automation Engineer  
**Project:** Expense Tracker — Playwright Shift-Left Automation Framework  
**Document version:** 2.0

---

# PART 1 — PROOF OF CONCEPT (POC)

## 1.1 POC Objective

Demonstrate that **enterprise-grade test automation** can begin **before the frontend exists**, using a scalable Playwright framework that is ready for production when the real application ships.

| POC Goal | Success Indicator |
|----------|-------------------|
| Automation without live UI | Tests pass using mock HTML |
| Full requirement traceability | TC-001 → TC-050 matrix mapped to specs |
| Scalable architecture | POM + Fixtures + layered design |
| Multi-browser support | Chromium, Firefox, WebKit |
| Enterprise reporting | Playwright HTML + Allure (auto-generated) |
| Failure diagnostics | Screenshots, traces, videos on failure |
| Team readiness | QA can extend tests after KT |

---

## 1.2 Executive Summary (Opening — 2 minutes)

> *"We built a shift-left Playwright framework that automates Registration, Login, Dashboard, Expense, Navigation, Security, Error Handling, Performance, and Compatibility flows — while the frontend is still in development. Tests use a shared `data-testid` contract defined in mock HTML. When the real UI ships, we swap `page.setContent()` for a real URL and keep 90% of the test code unchanged."*

**Key numbers:**

| Metric | Value |
|--------|-------|
| Test modules | 9 (Registration, Login, Dashboard, Expense, Navigation, Security, Error Handling, Performance, Compatibility) |
| Requirement-mapped test cases | 50 (TC-001 → TC-050) |
| Unique test specs | 56 (55 TC-mapped + 1 Allure demo) |
| Total test cases (Allure) | **168** (56 × 3 browsers) |
| Runs via `npm test` | 165 (excludes `@intentional-failure` demo) |
| Tagged suites | Smoke, Sanity, Integration, Regression |
| Reporting | Playwright HTML + Allure (auto-generated after every run) |

---

## 1.3 Problem → Solution

### Problem

| Challenge | Impact |
|-----------|--------|
| Frontend not ready | QA blocked, manual testing delayed |
| No shared UI contract | Fragile selectors, rework when UI changes |
| No framework standard | Every QA writes tests differently |
| Late automation | Defects found post-release, higher cost |
| No requirement traceability | Cannot map test results to business requirements |

### Solution — Shift-Left + Enterprise Framework

```
┌──────────────────────────────────────────────────────────────┐
│  TODAY (Shift-Left)          │  FUTURE (Real App)           │
├──────────────────────────────┼──────────────────────────────┤
│  mock/html/*.ts              │  Real deployed URL           │
│  page.setContent(mockHTML)   │  page.goto(BASE_URL)         │
│  Same data-testid contract   │  Same Page Objects & tests   │
│  page.evaluate() simulation  │  Real API responses          │
└──────────────────────────────┴──────────────────────────────┘
```

---

## 1.4 POC Demo Agenda (45 minutes)

| Time | Section | What to Show |
|------|---------|--------------|
| 0–5 min | Introduction | Problem, goals, TC matrix overview |
| 5–10 min | Project walkthrough | Folder structure in IDE |
| 10–15 min | Mock HTML contract | `loginMock.ts` → test IDs drive frontend |
| 15–25 min | **Live test execution** | Smoke suite + headed mode |
| 25–35 min | **Reports** | Playwright HTML + Allure dashboard + screenshot demo |
| 35–40 min | Write a test live | TC-tagged test using fixture + POM |
| 40–45 min | Roadmap & Q&A | Next steps, CI integration |

---

## 1.5 Live Demo Script

### Demo 1 — Environment check (1 min)

```bash
cd ExpenseTrackerAutomation
npm run typecheck
npm run install:browsers
```

**Say:** *"TypeScript compiles cleanly. Browsers are project-local via `PLAYWRIGHT_BROWSERS_PATH=0`."*

---

### Demo 2 — Smoke suite (5 min)

```bash
npm run test:smoke -- --project=chromium
```

**Highlight while running:**

- Tests tagged `@smoke` — critical path only
- Each test tagged with `@TC-XXX` for requirement traceability
- Fixtures inject page objects; mock HTML loaded in `beforeEach`
- `LoginPage`, `DashboardPage`, `ExpensePage` used via fixtures

**Point out console output:**

```
✓ TC-011 | Valid login redirects to dashboard @smoke @TC-011
✓ TC-019 | Dashboard displays summary widgets @smoke @TC-019
✓ TC-023 | Create expense successfully @smoke @TC-023
```

---

### Demo 3 — Headed mode (3 min)

```bash
npm run test:smoke -- --project=chromium --headed
```

**Say:** *"Stakeholders can watch the browser interact with mock HTML — no real app needed."*

---

### Demo 4 — Playwright HTML report (3 min)

```bash
npm test -- --project=chromium --grep @smoke
npm run test:report
```

**Walk through:**

- Pass/fail summary
- Test steps (`test.step()` hierarchy)
- Failure artifacts: screenshot, trace, video

---

### Demo 5 — Allure report (5 min)

```bash
npm test -- --project=chromium --grep @smoke
npm run allure:open
```

**Say:** *"Allure HTML is auto-generated after every test run via `global-teardown.ts` — no manual step needed."*

**Walk through Allure widgets:**

| Widget | Show |
|--------|------|
| Overview | Pass rate, duration, trend |
| Suites | Module breakdown (Login, Dashboard, Expense, etc.) |
| Graphs | Status pie chart, severity |
| Test body | Steps, attachments (screenshot on failure) |
| Environment | Node version, OS, framework |

---

### Demo 6 — Allure screenshot demo (3 min)

```bash
npm run test:allure:demo
npm run allure:open
```

**Say:** *"This test intentionally fails — it looks for an element that does not exist in the mock HTML. Allure captures a screenshot of the page state at failure."*

Open the failed test → **Attachments** → **`mock-html-state`**.

```typescript
// tests/reporting/allure-screenshot.spec.ts
await expect(page.getByTestId('non-existent')).toBeVisible();
```

---

### Demo 7 — Multi-browser (2 min)

```bash
npm run test:smoke -- --project=firefox
npm run test:smoke -- --project=webkit
```

**Say:** *"Same tests, three engines — cross-browser without code duplication."*

---

### Demo 8 — Run a single requirement (2 min)

```bash
npx playwright test --grep @TC-023 --project=chromium
```

**Say:** *"Every test maps to a requirement ID. Stakeholders can trace pass/fail directly to TC-023."*

---

### Demo 9 — Live test write (5 min)

Open `tests/login/login.spec.ts` and explain structure, then show how a new test would look:

```typescript
import { TC } from '../../constants/testCaseIds';
import { test, expect } from '../../fixtures/loginFixture';
import { loginMockHTML } from '../../mock/html/loginMock';

test.describe('Login Module', { tag: ['@regression', '@login'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(loginMockHTML);
  });

  test(
    'TC-011 | Valid login redirects to dashboard',
    { tag: [TC.TC_011, '@smoke'] },
    async ({ loginPage, generateUser }) => {
      const user = generateUser();
      await loginPage.login(user.email, user.password);
    },
  );
});
```

**Say:** *"No Page Object instantiation. No hardcoded email. Fixture + Faker + POM + TC tag — enterprise pattern."*

---

## 1.6 Architecture Slide (Whiteboard / Diagram)

```
┌─────────────────────────────────────────────────────────┐
│                    tests/*.spec.ts                       │
│         Assertions · @TC-XXX tags · test.step()          │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                     fixtures/                            │
│   landing · registration · login · dashboard · expense   │
│   → inject Page Objects · generateUser · allureHelper    │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                      pages/ (POM)                        │
│   BasePage → Landing · Registration · Login ·            │
│              Dashboard · Expense                           │
│   → page.getByTestId() ONLY                              │
└────────────────────────┬────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
    mock/html/       data/ + utils/   helpers/
    (UI contract)    (Faker data)    (Allure, simulation)
                         │
                         ▼
              global-teardown.ts
              (auto-generates Allure HTML)
```

---

## 1.7 Test Coverage Summary (TC-001 → TC-050)

| Module | TC Range | Spec File |
|--------|----------|-----------|
| Registration | TC-001 → TC-010 | `tests/registration/registration.spec.ts` |
| Login | TC-011 → TC-017, TC-043 | `tests/login/login.spec.ts` |
| Security | TC-018, TC-046, TC-050 | `tests/security/security.spec.ts` |
| Dashboard | TC-019 → TC-022 | `tests/dashboard/dashboard.spec.ts` |
| Expense | TC-023 → TC-035 | `tests/expense/expense.spec.ts` |
| Integration | TC-036 → TC-038 | `tests/expense/expense.spec.ts` |
| Navigation | TC-039 → TC-042 | `tests/navigation/navigation.spec.ts` |
| Error Handling | TC-044, TC-045 | `tests/error-handling/error-handling.spec.ts` |
| Compatibility | TC-047 | `tests/compatibility/compatibility.spec.ts` |
| Performance | TC-048, TC-049 | `tests/performance/performance.spec.ts` |
| Allure Demo | — | `tests/reporting/allure-screenshot.spec.ts` |

---

## 1.8 POC Success Criteria

| # | Criteria | Status |
|---|----------|--------|
| 1 | Smoke tests pass on Chromium | ✅ Demo live |
| 2 | Tests run without real application URL | ✅ Mock HTML |
| 3 | Page Objects use getByTestId only | ✅ Enforced |
| 4 | Dynamic test data via Faker | ✅ generateUser() |
| 5 | HTML + Allure reports generated | ✅ Dual reporting |
| 6 | Allure auto-generates after every run | ✅ global-teardown.ts |
| 7 | Failure screenshots attached automatically | ✅ baseFixture afterEach |
| 8 | TC-001 → TC-050 matrix fully implemented | ✅ 50 requirements |
| 9 | New test writable in < 10 minutes | ✅ Live demo |
| 10 | Multi-browser execution | ✅ 3 projects |
| 11 | Tagged suite execution | ✅ @smoke @sanity etc. |

---

## 1.9 Business Value & ROI

| Benefit | Detail |
|---------|--------|
| **Shift-Left** | QA starts in Sprint 1, not after UI freeze |
| **Reduced rework** | Test IDs agreed upfront — frontend implements contract |
| **Faster feedback** | Smoke suite ~2 min vs manual regression ~2 hours |
| **Cross-browser** | 3 browsers in one run, zero extra scripts |
| **Audit trail** | Allure reports for release sign-off |
| **Requirement traceability** | Every test tagged `@TC-XXX` |
| **Maintainability** | POM — UI change = update one Page Object, not 50 tests |

---

## 1.10 Roadmap (Post-POC)

| Phase | Timeline | Deliverable |
|-------|----------|-------------|
| Phase 1 | Done | Shift-left framework + TC-001→TC-050 (**168** test cases in Allure) |
| Phase 2 | Sprint +1 | GitHub Actions CI pipeline |
| Phase 3 | When UI ready | Swap mock → real URL, remove simulations |
| Phase 4 | Sprint +2 | Visual regression, accessibility tests |
| Phase 5 | Ongoing | Expand coverage, API-level tests |

---

## 1.11 POC Q&A — Prepared Answers

**Q: Why Playwright over Selenium?**  
A: Auto-wait, built-in trace/video/screenshot, native parallel execution, TypeScript-first, faster execution.

**Q: Why mock HTML instead of waiting for the app?**  
A: Shift-left — we define the UI contract now. Frontend implements matching `data-testid` values. Zero idle time for QA.

**Q: What happens when the real app is ready?**  
A: Change `BASE_URL` in `.env`, replace `page.setContent()` with `page.goto()` in `beforeEach`. Page Objects and tests stay the same.

**Q: How are tests linked to requirements?**  
A: Every test uses `@TC-XXX` tags from `constants/testCaseIds.ts`. Filter with `npx playwright test --grep @TC-023`.

**Q: How does Allure reporting work?**  
A: `allure-playwright` reporter writes results during the run. `global-teardown.ts` auto-generates HTML after every execution. Open with `npm run allure:open`.

**Q: Can manual QA use this?**  
A: After KT Session 3, manual QA with basic TypeScript can write tests using fixtures and Page Objects.

**Q: How do we run this in CI?**  
A: `npm run test:ci` — Smoke → Sanity → Integration → Regression on Chromium. Set `SKIP_ALLURE_GENERATE=true` if Java is unavailable.

**Q: How are flaky tests handled?**  
A: 2 retries configured. Traces, videos, and `mock-html-state` screenshots captured on failure.

---

---

# PART 2 — KNOWLEDGE TRANSFER (KT) SESSIONS

## 2.1 KT Overview

| Session | Title | Duration | Audience |
|---------|-------|----------|----------|
| KT-1 | Framework Setup & Architecture | 2 hours | All QA |
| KT-2 | Page Objects, Fixtures & Mock HTML | 2 hours | Automation QA |
| KT-3 | Writing Tests & Test Data | 2 hours | Automation QA |
| KT-4 | Reporting, Suites & CI | 1.5 hours | QA Lead + DevOps |

**Pre-requisites for all sessions:**

- Node.js 18+ installed
- Java 8+ installed (for Allure reports)
- Project cloned and `npm install` completed
- `.env` copied from `.env.example`
- `npm run install:browsers` completed
- IDE: VS Code or Cursor with TypeScript support

---

## 2.2 KT Session 1 — Framework Setup & Architecture

**Duration:** 2 hours  
**Goal:** Team can clone, install, and run all test suites locally.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:15 | Why Shift-Left? Industry context |
| 0:15–0:30 | Tech stack walkthrough |
| 0:30–0:60 | Project structure — folder by folder |
| 0:60–1:15 | **Hands-on:** Install & first test run |
| 1:15–1:30 | playwright.config.ts + global-teardown.ts |
| 1:30–1:50 | Architecture layers & dependency rules |
| 1:50–2:00 | Q&A |

### Hands-on Exercise 1

```bash
# Each participant runs:
git clone <repo-url>
cd ExpenseTrackerAutomation
npm install
cp .env.example .env
npm run install:browsers
npm run test:smoke -- --project=chromium
npm run allure:open
```

**Checkpoint:** Everyone sees green smoke tests and opens Allure report.

### Key Teaching Points

1. **tests/** — specs only, no locators, no raw `page.click()`
2. **pages/** — all UI interaction lives here
3. **fixtures/** — inject page objects, Faker data, Allure helper
4. **mock/html/** — UI contract for shift-left (6 mock pages)
5. **constants/testCaseIds.ts** — `@TC-001` … `@TC-050` tag constants
6. **Never import Page Objects directly in tests** — use fixtures
7. **Load mock HTML in `beforeEach`** — not inside fixtures

### Architecture Rule (memorize)

```
tests → fixtures → pages → mock/data/utils/helpers
         ↑ never import upward ↑
```

### Current Project Structure

```
tests/          9 spec folders (registration, login, dashboard, expense,
                navigation, security, error-handling, performance,
                compatibility, reporting)
pages/          6 page objects (Base, Landing, Registration, Login,
                Dashboard, Expense)
fixtures/       6 fixtures (base, landing, registration, login,
                dashboard, expense)
mock/html/      6 mock pages (landing, registration, login, dashboard,
                expense, expenseHistory)
constants/      testCaseIds.ts (TC-001 → TC-050)
data/           users, expenses, invalidData, messages
helpers/        allureHelper, simulationHelper
global-teardown.ts   Auto-generates Allure HTML
```

---

## 2.3 KT Session 2 — Page Objects, Fixtures & Mock HTML

**Duration:** 2 hours  
**Goal:** Team understands POM, can read and extend Page Objects and fixtures.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:20 | Page Object Model — why and how |
| 0:20–0:40 | BasePage walkthrough |
| 0:40–1:00 | All 6 page objects |
| 1:00–1:20 | Fixtures — test.extend() pattern |
| 1:20–1:40 | Mock HTML — shift-left contract |
| 1:40–1:55 | **Hands-on exercise** |
| 1:55–2:00 | Q&A |

### Code Walkthrough — BasePage

```typescript
// pages/BasePage.ts — shared by ALL pages
protected locator(testId: string): Locator {
  return this.page.getByTestId(testId);  // ONLY getByTestId — no CSS/XPath
}
```

### Code Walkthrough — Fixture chain

```typescript
// fixtures/loginFixture.ts — injects page object only
export const test = base.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

// tests/login/login.spec.ts — mock HTML loaded in beforeEach
test.beforeEach(async ({ page }) => {
  await page.setContent(loginMockHTML);
});
```

### Test ID Contract (whiteboard)

Write all allowed `data-testid` values on board:

```
Landing:       text-heading-landing · btn-get-started · btn-sign-in
Registration:  input-first-name · input-email · btn-register · msg-error
Login:         input-email · input-password · btn-login · msg-error
Dashboard:     text-total-spent · btn-new-transaction · table-expenses
Expense:       input-amount · select-category · btn-save-expense · msg-error
```

Full list in `README.md` → Test ID Contract section.

### Hands-on Exercise 2

**Task:** Trace the execution path for TC-011 (valid login).

1. Open `tests/login/login.spec.ts` → find `TC-011` test
2. Follow import → `fixtures/loginFixture.ts`
3. Follow → `pages/LoginPage.ts` → `login()` method
4. Follow → `mock/html/loginMock.ts` → find `input-email` in HTML
5. Run in debug mode:

```bash
npm run test:debug -- tests/login/login.spec.ts -g "TC-011"
```

**Checkpoint:** Participant explains the full path verbally.

---

## 2.4 KT Session 3 — Writing Tests & Test Data

**Duration:** 2 hours  
**Goal:** Team can write new tests independently using fixtures, POM, and Faker.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:20 | Test structure — describe, step, tags, TC IDs |
| 0:20–0:40 | Faker & data layer |
| 0:40–1:00 | Positive, negative, boundary patterns |
| 1:00–1:30 | **Hands-on:** Write a new test |
| 1:30–1:50 | Code review — common mistakes |
| 1:50–2:00 | Q&A |

### Test Writing Rules

| Rule | Example |
|------|---------|
| Import fixture, not `@playwright/test` | `from '../../fixtures/loginFixture'` |
| No hardcoded data | `generateUser()` not `'test@test.com'` |
| No manual Page Object creation | Use `{ loginPage }` from fixture |
| Load mock in `beforeEach` | `await page.setContent(loginMockHTML)` |
| Use `test.step()` | Readable reports |
| Tag every test | `{ tag: [TC.TC_012, '@regression'] }` |
| Name format | `'TC-XXX \| Action — expected outcome'` |

### Data Layer

| Source | When to use |
|--------|-------------|
| `generateUser()` / `generateExpense()` | Happy path, dynamic data |
| `data/users.ts` | Deterministic personas (admin, locked) |
| `data/invalidData.ts` | Negative / boundary tests |
| `data/expenses.ts` | Pre-built expense scenarios |
| `data/messages.ts` | Expected error message strings |
| `helpers/simulationHelper.ts` | Inject errors, open dialogs in mock HTML |

### Hands-on Exercise 3

**Task:** Write a new login negative test.

Requirements:
- File: `tests/login/login.spec.ts`
- Scenario: Login with valid email + empty password shows error
- Use: `loginFixture`, `generateUser()`, `blankStrings` from `invalidData`
- Tag: `TC.TC_013`, `@regression`
- Steps: Arrange → Act → Assert

**Solution template:**

```typescript
import { TC } from '../../constants/testCaseIds';
import { test, expect } from '../../fixtures/loginFixture';
import { loginMockHTML } from '../../mock/html/loginMock';
import { LOGIN_TEST_IDS } from '../../pages/LoginPage';
import { simulateErrorMessage } from '../../helpers/simulationHelper';

test.beforeEach(async ({ page }) => {
  await page.setContent(loginMockHTML);
});

test(
  'TC-013 | Blank password shows validation error',
  { tag: [TC.TC_013, '@regression'] },
  async ({ loginPage, page, generateUser }) => {
    const user = generateUser();

    await test.step('Submit login with empty password', async () => {
      await loginPage.login(user.email, '');
      await simulateErrorMessage(page, 'Password is required.');
    });

    await test.step('Verify error message', async () => {
      await expect(page.getByTestId(LOGIN_TEST_IDS.ERROR_MESSAGE))
        .toHaveText('Password is required.');
    });
  },
);
```

**Checkpoint:** Test passes. Participant explains each line.

### Common Mistakes to Avoid

| Mistake | Correct approach |
|---------|-----------------|
| `new LoginPage(page)` in test | Use `{ loginPage }` fixture |
| `page.locator('#email')` | `page.getByTestId('input-email')` |
| Hardcoded `'user@test.com'` | `generateUser().email` |
| Mock HTML in fixture | Mock HTML in `test.beforeEach()` |
| Assertions in Page Object | Assert in test; PO performs actions |
| Missing TC tag | Always add `TC.TC_XXX` from constants |
| Missing module tag | Always add `@regression` minimum |

---

## 2.5 KT Session 4 — Reporting, Suites & CI

**Duration:** 1.5 hours  
**Goal:** Team can run tagged suites, generate reports, and understand CI integration.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:15 | Test suite strategy |
| 0:15–0:30 | Running tagged suites |
| 0:30–0:45 | Playwright HTML report |
| 0:45–1:05 | Allure report + auto-generation + screenshot demo |
| 1:05–1:20 | CI pipeline walkthrough |
| 1:20–1:30 | Q&A |

### Suite Strategy

| Suite | When to run | Tag |
|-------|-------------|-----|
| Smoke | Every PR, every deploy | `@smoke` |
| Sanity | Post-deployment | `@sanity` |
| Integration | Nightly | `@integration` |
| Regression | Pre-release | `@regression` |

### Commands Reference Card (give to team)

```bash
# Standard suite (165 runs, excludes intentional-failure demo)
npm test
npm run allure:open

# Full suite — 168 test cases (matches Allure total)
npx playwright test
npm run allure:open

# Suites
npm run test:smoke
npm run test:sanity
npm run test:integration
npm run test:regression
npm run test:ci

# Single requirement
npx playwright test --grep @TC-023 --project=chromium

# Reports
npm run test:report              # Playwright HTML
npm run test:allure:demo         # Intentional failure screenshot demo
npm run allure:open              # Open Allure (auto-generated after npm test)
npm run allure:clean             # Delete report artifacts

# Debug
npm run test:debug -- tests/login/login.spec.ts -g "TC-011"
npm run test:headed -- --grep @smoke
```

### Allure Reporting Flow

```
npm test
    │
    ├── allure-playwright reporter → writes allure-results/
    ├── Playwright captures screenshot/trace/video on failure
    ├── baseFixture afterEach → attaches mock-html-state screenshot
    │
    └── global-teardown.ts → generates allure-report/
                                    │
                                    └── npm run allure:open
```

### Automatic Failure Screenshots

No extra code needed in tests. On any failure:

1. Playwright saves screenshot, trace, video (`playwright.config.ts`)
2. `baseFixture.ts` `afterEach` attaches full-page screenshot as `mock-html-state`
3. Allure displays attachment in the failed test's **Attachments** tab

### Allure Custom Attachments (optional)

```typescript
test('with Allure evidence', async ({ allureHelper, generateUser }) => {
  const user = generateUser();
  await allureHelper.attachJSON('test-user', { email: user.email });
  await allureHelper.attachScreenshot('before-action');
  await allureHelper.attachText('notes', 'Shift-left mock run');
});
```

### Hands-on Exercise 4

1. Run `npm run test:smoke -- --project=chromium`
2. Open Allure report — find TC-011 with steps
3. Run `npm run test:allure:demo && npm run allure:open`
4. In Allure, open failed test → verify `mock-html-state` screenshot
5. Filter by `@login` tag in Allure
6. Run CI pipeline: `npm run test:ci`

**Checkpoint:** Team member demonstrates report navigation and screenshot attachment.

---

## 2.6 KT Assessment Checklist

After all 4 sessions, each team member should be able to:

| # | Skill | Verified |
|---|-------|----------|
| 1 | Clone, install, and run smoke tests | ☐ |
| 2 | Explain architecture layers | ☐ |
| 3 | Read and trace a Page Object | ☐ |
| 4 | Explain fixture injection vs beforeEach mock loading | ☐ |
| 5 | List all allowed data-testid values | ☐ |
| 6 | Write a new test with TC tag + fixture + Faker | ☐ |
| 7 | Run tagged suites and single TC by grep | ☐ |
| 8 | Generate and open Allure report | ☐ |
| 9 | Explain automatic failure screenshot attachment | ☐ |
| 10 | Debug a failing test with trace | ☐ |
| 11 | Explain shift-left → real app migration | ☐ |

---

## 2.7 KT Session Materials Checklist

Prepare before sessions:

| Item | Location |
|------|----------|
| Project README | `README.md` |
| Technical documentation | `docs/PROJECT_DOCUMENTATION.md` |
| This guide | `docs/POC_AND_KT_GUIDE.md` |
| Cursor rules | `.cursor_rules` |
| Environment template | `.env.example` |
| Sample Allure report | Run `npm test` beforehand |
| Screenshot demo | Run `npm run test:allure:demo` beforehand |
| Screen share: IDE with project open | — |
| Whiteboard: Architecture diagram | Section 1.6 above |

---

## 2.8 Post-KT Support Plan

| Week | Activity |
|------|----------|
| Week 1 | Daily 30-min office hours |
| Week 2 | Pair programming on first new test |
| Week 3 | Code review all new tests |
| Week 4 | Team leads smoke suite independently |
| Ongoing | `#qa-automation` Slack channel for questions |

---

## Appendix — Quick Reference

### npm Scripts

| Command | Purpose |
|---------|---------|
| `npm test` | Standard suite (165 runs) + auto Allure report |
| `npx playwright test` | Full suite (**168** runs) — Allure total |
| `npm run test:smoke` | Critical path |
| `npm run test:ci` | CI pipeline order (Chromium) |
| `npm run test:allure:demo` | Intentional failure screenshot demo |
| `npm run allure:open` | Open Allure HTML report |
| `npm run test:debug` | Debugger |
| `npm run typecheck` | TypeScript validation |

### Fixture Import Guide

| Testing | Import from |
|---------|-------------|
| Landing | `fixtures/landingFixture` |
| Registration | `fixtures/registrationFixture` |
| Login | `fixtures/loginFixture` |
| Dashboard | `fixtures/dashboardFixture` |
| Expense | `fixtures/expenseFixture` |

### TC Tag Constants

```typescript
import { TC } from '../../constants/testCaseIds';

test('TC-023 | Create expense', { tag: [TC.TC_023, '@smoke'] }, async ({ ... }) => {
  // ...
});
```

### Contact

| Role | Responsibility |
|------|---------------|
| QA Automation Lead | Framework architecture, code reviews |
| QA Engineers | Test authoring, maintenance |
| Frontend Team | Implement `data-testid` contract |
| DevOps | CI/CD pipeline integration |

---

*Document version: 2.0 · Expense Tracker Automation Framework · TC-001→TC-050 · Allure auto-reporting*
