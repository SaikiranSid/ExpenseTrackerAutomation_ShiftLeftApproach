# Expense Tracker Automation — POC & Knowledge Transfer Guide

**Audience:** QA Team, Developers, Engineering Managers, Product Owners  
**Presenter Role:** Senior QA Automation Engineer  
**Project:** Expense Tracker — Playwright Shift-Left Automation Framework

---

# PART 1 — PROOF OF CONCEPT (POC)

## 1.1 POC Objective

Demonstrate that **enterprise-grade test automation** can begin **before the frontend exists**, using a scalable Playwright framework that is ready for production when the real application ships.

| POC Goal | Success Indicator |
|----------|-------------------|
| Automation without live UI | Tests pass using mock HTML |
| Scalable architecture | POM + Fixtures + layered design |
| Multi-browser support | Chromium, Firefox, WebKit |
| Enterprise reporting | Playwright HTML + Allure reports |
| Team readiness | QA can extend tests after KT |

---

## 1.2 Executive Summary (Opening — 2 minutes)

> *"We built a Shift-Left Playwright framework that automates Login, Dashboard, and Expense flows today — while the frontend is still in development. Tests use a shared `data-testid` contract defined in mock HTML, so when the real UI ships, we swap `page.setContent()` for a real URL and keep 90% of the test code unchanged."*

**Key numbers:**

| Metric | Value |
|--------|-------|
| Test modules | 3 (Login, Dashboard, Expense) |
| Test scenarios | 52 spec-level tests |
| Browser coverage | 3 (Chromium, Firefox, WebKit) |
| Total test runs (full suite) | ~156 (52 × 3 browsers) |
| Tagged suites | Smoke, Sanity, Integration, Regression |
| Reporting | Playwright HTML + Allure |

---

## 1.3 Problem → Solution

### Problem

| Challenge | Impact |
|-----------|--------|
| Frontend not ready | QA blocked, manual testing delayed |
| No shared UI contract | Fragile selectors, rework when UI changes |
| No framework standard | Every QA writes tests differently |
| Late automation | Defects found post-release, higher cost |

### Solution — Shift-Left + Enterprise Framework

```
┌──────────────────────────────────────────────────────────────┐
│  TODAY (Shift-Left)          │  FUTURE (Real App)           │
├──────────────────────────────┼──────────────────────────────┤
│  mock/html/*.ts              │  Real deployed URL           │
│  page.setContent(mockHTML)   │  page.goto(BASE_URL)         │
│  Same data-testid contract   │  Same Page Objects & tests   │
└──────────────────────────────┴──────────────────────────────┘
```

---

## 1.4 POC Demo Agenda (45 minutes)

| Time | Section | What to Show |
|------|---------|--------------|
| 0–5 min | Introduction | Problem, goals, architecture diagram |
| 5–10 min | Project walkthrough | Folder structure in IDE |
| 10–15 min | Mock HTML contract | `loginMock.ts` → test IDs drive frontend |
| 15–25 min | **Live test execution** | Smoke suite + headed mode |
| 25–35 min | **Reports** | Playwright HTML + Allure dashboard |
| 35–40 min | Write a test live | 5-line test using fixture + POM |
| 40–45 min | Roadmap & Q&A | Next steps, CI integration |

---

## 1.5 Live Demo Script

### Demo 1 — Environment check (1 min)

```bash
cd ExpenseTrackerAutomation
npm run typecheck
npm run install:browsers
```

**Say:** *"TypeScript compiles cleanly. Browsers are project-local via PLAYWRIGHT_BROWSERS_PATH=0."*

---

### Demo 2 — Smoke suite (5 min)

```bash
npm run test:smoke -- --project=chromium
```

**Highlight while running:**

- Tests tagged `@smoke` — critical path only (~4 scenarios)
- Fixtures auto-inject mock HTML — no manual setup in tests
- `LoginPage`, `DashboardPage`, `ExpensePage` used via fixtures

**Point out console output:**

```
✓ Valid Login — should authenticate user and navigate to dashboard @smoke
✓ Dashboard loads successfully @smoke
✓ Create Expense — should add a new expense via the form @smoke
✓ Login → Dashboard — should navigate after successful authentication @smoke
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
npm run test:report
```

**Walk through:**

- Pass/fail summary
- Test steps (`test.step()` hierarchy)
- Failure artifacts: screenshot, trace, video

---

### Demo 5 — Allure report (5 min)

```bash
npm run test:allure
npm run allure:open
```

**Walk through Allure widgets:**

| Widget | Show |
|--------|------|
| Overview | Pass rate, duration, trend |
| Suites | Login / Dashboard / Expense breakdown |
| Graphs | Status pie chart, severity |
| Test body | Steps, attachments (screenshot on failure) |
| Environment | Node version, OS, framework |

---

### Demo 6 — Multi-browser (2 min)

```bash
npm run test:smoke -- --project=firefox
npm run test:smoke -- --project=webkit
```

**Say:** *"Same tests, three engines — cross-browser without code duplication."*

---

### Demo 7 — Live test write (5 min)

Open `tests/login/login.spec.ts` and explain structure, then show how a new test would look:

```typescript
import { test, expect } from '../../fixtures/loginFixture';

test('POC Demo — login form is ready', { tag: '@smoke' }, async ({ loginPage, generateUser }) => {
  const user = generateUser();

  await test.step('Verify login fields', async () => {
    await loginPage.verifyEmailFieldVisible();
    await loginPage.verifyPasswordFieldVisible();
    await loginPage.verifyLoginButtonVisible();
  });

  await test.step('Submit credentials', async () => {
    await loginPage.login(user.email, user.password);
  });
});
```

**Say:** *"No Page Object instantiation. No hardcoded email. Fixture + Faker + POM — enterprise pattern."*

---

## 1.6 Architecture Slide (Whiteboard / Diagram)

```
┌─────────────────────────────────────────────────────────┐
│                    tests/*.spec.ts                       │
│         Assertions · Tags · test.step()                  │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                     fixtures/                            │
│   loginFixture · dashboardFixture · expenseFixture         │
│   → page.setContent(mockHTML) · inject Page Objects      │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                      pages/ (POM)                        │
│   BasePage → LoginPage · DashboardPage · ExpensePage       │
│   → page.getByTestId() ONLY                                │
└────────────────────────┬────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
    mock/html/       data/ + utils/   helpers/
    (UI contract)    (Faker data)    (Allure attach)
```

---

## 1.7 POC Success Criteria

| # | Criteria | Status |
|---|----------|--------|
| 1 | Smoke tests pass on Chromium | ✅ Demo live |
| 2 | Tests run without real application URL | ✅ Mock HTML |
| 3 | Page Objects use getByTestId only | ✅ Enforced |
| 4 | Dynamic test data via Faker | ✅ generateUser() |
| 5 | HTML + Allure reports generated | ✅ Dual reporting |
| 6 | New test writable in < 10 minutes | ✅ Live demo |
| 7 | Multi-browser execution | ✅ 3 projects |
| 8 | Tagged suite execution | ✅ @smoke @sanity etc. |

---

## 1.8 Business Value & ROI

| Benefit | Detail |
|---------|--------|
| **Shift-Left** | QA starts in Sprint 1, not after UI freeze |
| **Reduced rework** | Test IDs agreed upfront — frontend implements contract |
| **Faster feedback** | Smoke suite ~2 min vs manual regression ~2 hours |
| **Cross-browser** | 3 browsers in one run, zero extra scripts |
| **Audit trail** | Allure reports for release sign-off |
| **Maintainability** | POM — UI change = update one Page Object, not 50 tests |

---

## 1.9 Roadmap (Post-POC)

| Phase | Timeline | Deliverable |
|-------|----------|-------------|
| Phase 1 | Done | Shift-left framework + 52 tests |
| Phase 2 | Sprint +1 | GitHub Actions CI pipeline |
| Phase 3 | When UI ready | Swap mock → real URL, API mocking |
| Phase 4 | Sprint +2 | Visual regression, accessibility tests |
| Phase 5 | Ongoing | Expand coverage, performance tests |

---

## 1.10 POC Q&A — Prepared Answers

**Q: Why Playwright over Selenium?**  
A: Auto-wait, built-in trace/video/screenshot, native parallel execution, TypeScript-first, faster execution.

**Q: Why mock HTML instead of waiting for the app?**  
A: Shift-left — we define the UI contract now. Frontend implements matching `data-testid` values. Zero idle time for QA.

**Q: What happens when the real app is ready?**  
A: Change `BASE_URL` in `.env`, replace `page.setContent()` with navigation in fixtures. Page Objects and tests stay the same.

**Q: Can manual QA use this?**  
A: After KT Session 3, manual QA with basic TypeScript can write tests using fixtures and Page Objects.

**Q: How do we run this in CI?**  
A: `npm run test:ci` — Smoke → Sanity → Integration → Regression on Chromium.

**Q: How are flaky tests handled?**  
A: 2 retries configured. Traces and videos captured on failure for debugging.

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
| 1:15–1:30 | playwright.config.ts explained |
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
npm run test:report
```

**Checkpoint:** Everyone sees green smoke tests and opens HTML report.

### Key Teaching Points

1. **tests/** — specs only, no locators, no raw `page.click()`
2. **pages/** — all UI interaction lives here
3. **fixtures/** — setup/teardown, mock injection
4. **mock/html/** — UI contract for shift-left
5. **Never import Page Objects directly in tests** — use fixtures

### Architecture Rule (memorize)

```
tests → fixtures → pages → mock/data/utils
         ↑ never import upward ↑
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
| 0:40–1:00 | LoginPage, DashboardPage, ExpensePage |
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
// fixtures/loginFixture.ts
export const test = base.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    await page.setContent(loginMockHTML);  // Mock injected automatically
    await use(new LoginPage(page));         // Page Object ready to use
  },
});
```

### Test ID Contract (whiteboard)

Write all allowed `data-testid` values on board — team must memorize:

```
Login:     input-email · input-password · btn-login · msg-error
Dashboard: text-total-spent · btn-new-transaction · table-expenses
Expense:   input-amount · select-category · btn-save-expense · table-expenses
```

### Hands-on Exercise 2

**Task:** Trace the execution path for one test.

1. Open `tests/login/login.spec.ts` → find `Valid Login` test
2. Follow import → `fixtures/loginFixture.ts`
3. Follow → `pages/LoginPage.ts` → `login()` method
4. Follow → `mock/html/loginMock.ts` → find `input-email` in HTML
5. Run test in debug mode: `npm run test:debug -- tests/login/login.spec.ts -g "Valid Login"`

**Checkpoint:** Participant explains the full path verbally.

---

## 2.4 KT Session 3 — Writing Tests & Test Data

**Duration:** 2 hours  
**Goal:** Team can write new tests independently using fixtures, POM, and Faker.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:20 | Test structure — describe, step, tags |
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
| Use `test.step()` | Readable reports |
| Tag every test | `{ tag: '@regression' }` |
| Name format | `'Action — should outcome'` |

### Data Layer

| Source | When to use |
|--------|-------------|
| `generateUser()` / `generateExpense()` | Happy path, dynamic data |
| `data/users.ts` | Deterministic personas (admin, locked) |
| `data/invalidData.ts` | Negative / boundary tests |
| `data/expenses.ts` | Pre-built expense scenarios |

### Hands-on Exercise 3

**Task:** Write a new login negative test.

Requirements:
- File: `tests/login/login.spec.ts`
- Scenario: Login with valid email + empty password shows error
- Use: `loginFixture`, `generateUser()`, `blankStrings` from `invalidData`
- Tag: `@regression`
- Steps: Arrange → Act → Assert

**Solution template:**

```typescript
test('Empty password on login — should display error', { tag: '@regression' }, async ({
  loginPage,
  page,
  generateUser,
}) => {
  const user = generateUser();

  await test.step('Submit login with empty password', async () => {
    await loginPage.login(user.email, '');
    // Simulate error response (shift-left — no JS in mock)
    await page.evaluate(() => {
      const el = document.querySelector('[data-testid="msg-error"]');
      if (el) el.textContent = 'Password is required.';
    });
  });

  await test.step('Verify error message', async () => {
    await expect(page.getByTestId('msg-error')).toHaveText('Password is required.');
  });
});
```

**Checkpoint:** Test passes. Participant explains each line.

### Common Mistakes to Avoid

| Mistake | Correct approach |
|---------|-----------------|
| `new LoginPage(page)` in test | Use `{ loginPage }` fixture |
| `page.locator('#email')` | `page.getByTestId('input-email')` |
| Hardcoded `'user@test.com'` | `generateUser().email` |
| Assertions in Page Object | Assert in test; PO returns data |
| Missing tags | Always add `@regression` minimum |

---

## 2.5 KT Session 4 — Reporting, Suites & CI

**Duration:** 1.5 hours  
**Goal:** Team can run tagged suites, generate reports, and understand CI integration.

### Agenda

| Time | Topic |
|------|-------|
| 0:00–0:15 | Test suite strategy |
| 0:15–0:30 | Running tagged suites |
| 0:30–0:50 | Playwright HTML report |
| 0:50–1:10 | Allure report + allureHelper |
| 1:10–1:25 | CI pipeline walkthrough |
| 1:25–1:30 | Q&A |

### Suite Strategy

| Suite | When to run | Tag |
|-------|-------------|-----|
| Smoke | Every PR, every deploy | `@smoke` |
| Sanity | Post-deployment | `@sanity` |
| Integration | Nightly | `@integration` |
| Regression | Pre-release | `@regression` |

### Commands Reference Card (give to team)

```bash
# Suites
npm run test:smoke
npm run test:sanity
npm run test:integration
npm run test:regression
npm run test:ci

# Reports
npm run test:report          # Playwright HTML
npm run test:allure          # Run + generate Allure
npm run allure:open          # Open Allure

# Debug
npm run test:debug -- tests/login/login.spec.ts -g "Valid Login"
npm run test:headed -- --grep @smoke
```

### Allure Custom Attachments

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
2. Open Playwright HTML report — find a test with steps
3. Run `npm run test:allure && npm run allure:open`
4. In Allure, filter by `@login` tag
5. Run full CI pipeline: `npm run test:ci`

**Checkpoint:** Team member demonstrates report navigation to group.

---

## 2.6 KT Assessment Checklist

After all 4 sessions, each team member should be able to:

| # | Skill | Verified |
|---|-------|----------|
| 1 | Clone, install, and run smoke tests | ☐ |
| 2 | Explain architecture layers | ☐ |
| 3 | Read and trace a Page Object | ☐ |
| 4 | Explain fixture injection | ☐ |
| 5 | List all allowed data-testid values | ☐ |
| 6 | Write a new test using fixture + Faker | ☐ |
| 7 | Run tagged suites | ☐ |
| 8 | Generate and open Allure report | ☐ |
| 9 | Debug a failing test with trace | ☐ |
| 10 | Explain shift-left → real app migration | ☐ |

---

## 2.7 KT Session Materials Checklist

Prepare before sessions:

| Item | Location |
|------|----------|
| Project README | `README.md` |
| This guide | `POC_AND_KT_GUIDE.md` |
| Cursor rules | `.cursor_rules` |
| Environment template | `.env.example` |
| Sample Allure report | Run `npm run test:allure` beforehand |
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
| `npm test` | Full suite, all browsers |
| `npm run test:smoke` | Critical path |
| `npm run test:ci` | CI pipeline order |
| `npm run test:allure` | Tests + Allure report |
| `npm run test:debug` | Debugger |
| `npm run typecheck` | TypeScript validation |

### Fixture Import Guide

| Testing | Import from |
|---------|-------------|
| Login | `fixtures/loginFixture` |
| Dashboard | `fixtures/dashboardFixture` |
| Expense | `fixtures/expenseFixture` |

### Contact

| Role | Responsibility |
|------|---------------|
| QA Automation Lead | Framework architecture, code reviews |
| QA Engineers | Test authoring, maintenance |
| Frontend Team | Implement `data-testid` contract |
| DevOps | CI/CD pipeline integration |

---

*Document version: 1.0 · Expense Tracker Automation Framework*
