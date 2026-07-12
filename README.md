# Playwright TypeScript Automation Framework

A scalable UI automation framework built with **Playwright + TypeScript** following **Page Object Model (POM)**, **Fixtures**, **GitHub Actions CI**, and **Allure Reporting**.

> Designed as a production-ready automation framework for web application testing.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Playwright | UI Automation |
| TypeScript | Programming Language |
| Playwright Test | Test Runner |
| Page Object Model | Test Architecture |
| Fixtures | Dependency Injection |
| GitHub Actions | CI/CD |
| Allure Report | Test Reporting |
| ESLint | Code Quality |
| Prettier | Code Formatting |

---

# Project Structure

```text
.
├── docs/
├── tests/
├── poms/
├── fixtures/
├── utils/
├── config/
├── .github/
├── playwright.config.ts
└── README.md
```

---

# Documentation

All project documentation is available in the **docs** folder.

| Document | Description |
|----------|-------------|
| [Architecture](./document/architecture.md) | Framework architecture and design principles |
| [Test Strategy](./document/test-strategy.md) | Testing approach and automation scope |
| [Test Plan](./document/test-plan.md) | Test objectives, environments and execution plan |
| [Automation Coverage](./document/automation-coverage.md) | Automated test coverage matrix |
| [CI/CD](./document/ci-cd.md) | GitHub Actions pipeline documentation |
| [Test Cases](./document/test-cases/) | Manual and automated test cases by feature |

---

# Installation

Clone repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# Running Tests

Run all tests

```bash
npm test
```

Run smoke tests

```bash
npm run test:smoke
```

Run regression tests

```bash
npm run test:regression
```

Run E2E tests

```bash
npm run test:e2e
```

Run desktop tests

```bash
npm run test:desktop
```

Run mobile tests

```bash
npm run test:mobile
```

---

# Reports

Open Playwright HTML Report

```bash
npm run report
```

Generate Allure Report

```bash
npm run allure:generate
```

Open Allure Report

```bash
npm run allure:open
```

---

# Test Tags

| Tag | Description |
|------|-------------|
| @smoke | Critical business flows |
| @regression | Full regression suite |
| @e2e | End-to-End scenarios |

---

# CI/CD

GitHub Actions automatically runs:

- Pull Request
  - Smoke Tests

- Nightly
  - Regression Tests

Artifacts uploaded:

- Playwright Report
- Allure Report

---

# Framework Architecture

```
Tests
    │
    ▼
Fixtures
    │
    ▼
Page Objects
    │
    ▼
Components
    │
    ▼
Playwright
```

---

# Design Principles

- Page Object Model (POM)
- Reusable Components
- Clean Fixtures
- Strong TypeScript Typing
- Environment-based Configuration
- CI/CD Ready
- Scalable Folder Structure

---

# Screenshots



---

# Future Improvements
- API Automation
- Visual Testing
- Docker Support
- Slack / Teams Notifications
- Azure DevOps Pipeline
- Cross-browser Matrix Execution

---

# Author
**Takei Hoang (Hoang Vo)**