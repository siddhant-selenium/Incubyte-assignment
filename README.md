# ParaBank QA Automation Framework

A **production-ready, interview-ready** end-to-end test automation framework for the
[ParaBank](https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC) demo banking
application, built with **Playwright + TypeScript**, **Cucumber (BDD)** and the
**Page Object Model (POM)**.

The suite automates the core assignment flow — **register a new account → sign in →
read and log the post-login displayed amount** — alongside a layered set of positive,
negative and edge test cases.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Key Features](#key-features)
3. [Project Structure](#project-structure)
4. [Architecture & Design Principles](#architecture--design-principles)
5. [Prerequisites](#prerequisites)
6. [Setup](#setup)
7. [Configuration](#configuration)
8. [Running the Tests](#running-the-tests)
9. [Reports, Logs & Screenshots](#reports-logs--screenshots)
10. [Test Coverage](#test-coverage)
11. [CI/CD](#cicd)

---

## Tech Stack

| Layer            | Technology                                |
| ---------------- | ----------------------------------------- |
| Language         | TypeScript                                |
| Browser driver   | Playwright                                |
| BDD runner       | Cucumber.js (`@cucumber/cucumber`)        |
| Design pattern   | Page Object Model + Custom World fixtures |
| Logging          | Winston                                   |
| Reporting        | multiple-cucumber-html-reporter           |
| Config           | dotenv                                     |
| Quality          | ESLint + Prettier                         |
| CI               | GitHub Actions                            |

---

## Key Features

- **BDD feature files** in plain Gherkin — readable by non-technical stakeholders.
- **Page Object Model** — every page encapsulates its own selectors and actions.
- **Reusable step definitions** with a typed **Custom World** dependency container.
- **No hardcoded waits** — Playwright web-first auto-waiting + explicit visibility waits.
- **Dynamic test data** — each run registers a unique user, so no data collisions.
- **Environment-driven config** — browser, headless, timeouts via `.env`.
- **Structured logging** to console and disk (`logs/execution.log`, `logs/error.log`).
- **Automatic screenshots on failure**, attached to the HTML report.
- **Rich HTML reports** with run metadata.
- **CI pipeline** on GitHub Actions with artifact upload.
- **SOLID / DRY / clean code** throughout.

---

## Project Structure

```
parabank-automation/
├── .github/workflows/ci.yml          # GitHub Actions pipeline
├── features/                         # BDD layer (Gherkin)
│   ├── registration.feature
│   ├── login.feature
│   └── step_definitions/
│       ├── registration.steps.ts
│       └── login.steps.ts
├── src/
│   ├── config/
│   │   └── env.config.ts             # Typed environment configuration
│   ├── fixtures/
│   │   ├── world.ts                  # Custom World (DI container)
│   │   └── hooks.ts                  # Browser lifecycle + screenshots
│   ├── pages/                        # Page Object Model
│   │   ├── base.page.ts              # Abstract base page (shared actions)
│   │   ├── registration.page.ts
│   │   ├── login.page.ts
│   │   └── account-overview.page.ts
│   └── utils/
│       ├── logger.ts                 # Winston logger
│       ├── data-generator.ts         # Unique test-data factory
│       └── report-generator.js       # HTML report builder
├── .env.example                      # Sample environment file
├── cucumber.js                       # Cucumber profile
├── tsconfig.json
├── package.json
└── README.md
```

---

## Architecture & Design Principles

- **Single Responsibility** — pages hold selectors/actions, steps hold orchestration,
  utils hold cross-cutting concerns.
- **Open/Closed & Liskov** — `BasePage` provides shared behaviour; concrete pages extend
  it without modifying it.
- **DRY** — common interactions (`click`, `type`, `getText`, waits) live once in `BasePage`.
- **Dependency Inversion** — steps depend on Page Object abstractions via the World,
  not on raw Playwright calls.
- **Clean code** — intent-revealing names, no magic numbers, secrets masked in logs.

---

## Prerequisites

- **Node.js** ≥ 18 (LTS 20 recommended)
- **npm** ≥ 9
- Internet access to reach the ParaBank demo site

---

## Setup

```bash
# 1. Clone
git clone https://github.com/<your-username>/parabank-automation.git
cd parabank-automation

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install --with-deps

# 4. Create your local environment file
cp .env.example .env
```

---

## Configuration

All runtime settings are controlled through `.env` (see `.env.example`):

| Variable             | Default                              | Description                          |
| -------------------- | ------------------------------------ | ------------------------------------ |
| `BASE_URL`           | ParaBank landing URL                 | Application under test               |
| `BROWSER`            | `chromium`                           | `chromium` \| `firefox` \| `webkit`  |
| `HEADLESS`           | `true`                               | Run headless or headed               |
| `DEFAULT_TIMEOUT`    | `30000`                              | Element/action timeout (ms)          |
| `NAVIGATION_TIMEOUT` | `45000`                              | Page navigation timeout (ms)         |
| `SLOW_MO`            | `0`                                  | Slow-motion delay for debugging (ms) |
| `LOG_LEVEL`          | `info`                               | Winston log level                    |

---

## Running the Tests

```bash
# Run the entire suite (HTML report auto-generated afterwards)
npm test

# Tag-filtered runs
npm run test:smoke          # @smoke
npm run test:regression     # @regression
npm run test:registration   # @registration
npm run test:login          # @login

# Run a single feature
npx cucumber-js features/login.feature

# Headed debugging
HEADLESS=false SLOW_MO=300 npm test
```

> The core assignment scenario lives in `features/login.feature`
> (`Register, sign in and read the post-login displayed amount`). On success it logs the
> displayed amount to the console **and** to `logs/execution.log`.

---

## Reports, Logs & Screenshots

- **HTML report** → `reports/html/index.html` (open in a browser).
- **Raw JSON** → `reports/cucumber-report.json`.
- **Execution logs** → `logs/execution.log`; errors → `logs/error.log`.
- **Failure screenshots** → `screenshots/` (also embedded in the HTML report).

---

## Test Coverage

| Area         | Type     | Scenario                                              |
| ------------ | -------- | ----------------------------------------------------- |
| Registration | Positive | Register a brand-new unique user                      |
| Registration | Negative | Submit empty form → required-field errors             |
| Registration | Negative | Password / confirm-password mismatch                  |
| Registration | Edge     | Duplicate username rejected                           |
| Login        | Positive | Register → login → read & log post-login amount (E2E) |
| Login        | Negative | Invalid password rejected                             |
| Login        | Negative | Unknown / empty credentials (data-driven)             |

A complete, detailed test-case matrix (with steps, data, and expected results) is provided
in **`ParaBank_Test_Cases.xlsx`**.

---

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) runs the full suite on every push / PR to
`main` and `develop`, installs Playwright browsers, executes the BDD tests, and uploads
the HTML report and failure screenshots as build artifacts.

---

## Known Application Defect

The ParaBank registration form accepts whitespace-only values for mandatory fields (e.g., First Name, Last Name, Address). An automated test was designed for this behavior, but it is excluded from the passing regression suite because the failure is caused by the application, not the automation framework.

---

## License

MIT — for educational / assignment purposes.
