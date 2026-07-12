# Framework Architecture

## Overview

This project follows a layered architecture based on the **Page Object Model (POM)** and **Playwright Fixtures** to ensure scalability, maintainability, and code reusability.

```text
                    +----------------------+
                    |      Test Cases      |
                    |  (Smoke/Regression)  |
                    +----------+-----------+
                               |
                               |
                    +----------------------+
                    |      Fixtures        |
                    | Dependency Injection |
                    +----------+-----------+
                               |
                               |
                    +----------------------+
                    |    Page Objects      |
                    | Business Workflows   |
                    +----------+-----------+
                               |
                               |
                    +----------------------+
                    |      Components      |
                    | Shared UI Elements   |
                    +----------+-----------+
                               |
                               |
                    +----------------------+
                    |      Base Layer      |
                    | BasePage / Component |
                    +----------+-----------+
                               |
                               |
                    +----------------------+
                    |      Playwright      |
                    | Browser Automation   |
                    +----------------------+
```

---

# Folder Structure

```text
.
├── docs/
│   ├── architecture.md
│   ├── test-plan.md
│   ├── test-strategy.md
│   ├── automation-coverage.md
│   └── test-cases/
│
├── tests/
│   ├── ui/
│
├── poms/
│   ├── components/
│
├── fixtures/
│
├── utils/
│
├── config/
│
├── README.md
│
└── .github/
```

---

# Architecture Layers

## 1. Test Layer

Location

```text
tests/
```

Responsibilities

- Contains all automated test scenarios.
- Organizes tests by feature.
- Uses fixtures instead of directly creating page objects.
- Focuses on business workflows rather than UI implementation.

Example

```ts
test('Complete checkout successfully', async ({ loginPage }) => {
    ...
});
```

---

## 2. Fixture Layer

Location

```text
fixtures/
```

Responsibilities

- Creates and injects page objects.
- Shares common setup and teardown logic.
- Provides authenticated fixtures when required.
- Reduces duplicated initialization code.

Example

```ts
test('Smoke Test', async ({ inventoryPage }) => {

});
```

instead of

```ts
const inventoryPage = new InventoryPage(page);
```

---

## 3. Page Object Layer

Location

```text
poms/
```

Responsibilities

- Represents a complete application page.
- Encapsulates business actions.
- Contains assertions related to the page.
- Never contains test logic.

Example

```ts
await inventoryPage.addProductToCart(product);
```

---

## 4. Component Layer

Location

```text
poms/Components/
```

Responsibilities

- Represents reusable UI components.
- Shared between multiple pages.
- Avoids duplicated locators and actions.

Examples

- Header
- Footer
- Sidebar
- Navigation Menu

---

## 5. Base Layer

Location

```text
poms/BasePage.ts
```

Responsibilities

- Provides common functionality.
- Wraps frequently used Playwright actions.
- Implements reusable assertions.
- Keeps page and component classes clean.

Examples

- click()
- fill()
- waitForVisible()
- expectVisible()

---

## 6. Utility Layer

Location

```text
utils/
```

Responsibilities

- Helper functions.
- Environment configuration.
- Data generation.
- API helpers.
- Common utilities.

Examples

- Random user generator
- Date formatter
- Environment reader

---

# Design Principles

This framework follows the following engineering principles.

## Single Responsibility Principle

Each class has one responsibility.

- Test → validates business flow
- Page → performs page actions
- Component → manages reusable UI
- Fixture → prepares test dependencies

---

## Separation of Concerns

Business logic is separated from UI interactions.

Tests should describe user behavior instead of implementation details.

Example

Good

```ts
await checkoutPage.completeCheckout();
```

Avoid

```ts
await page.locator('#first-name').fill(...);
await page.locator('#continue').click();
```

---

## Reusability

Reusable elements are extracted into components and base classes to minimize duplicated code.

---

## Scalability

The framework is designed to support future enhancements such as

- API Automation
- Mobile Testing
- Cross-browser Testing
- Parallel Execution
- CI/CD Pipelines
- Visual Testing

without major structural changes.

---

# Test Execution Flow

```text
Developer

Execute Test

Fixture Initialization

Create Page Objects

Perform Business Actions

Assertions

Generate Reports

GitHub Actions Artifact
```

---

# Reporting

Supported reports

- Playwright HTML Report
- Allure Report

Artifacts are automatically uploaded during GitHub Actions execution.

---

# Future Enhancements

The current architecture is designed to support the following improvements.

- API Automation Framework
- Docker Execution
- Slack / Microsoft Teams Notifications
- Cross-browser Matrix Execution
- Performance Testing Integration
- Visual Regression Testing
- Azure DevOps / Jenkins Pipelines

---

# Architecture Summary

| Layer | Responsibility |
|--------|----------------|
| Tests | Execute business scenarios |
| Fixtures | Dependency injection and setup |
| Page Objects | Business actions |
| Components | Shared UI elements |
| Base Layer | Common Playwright functionality |
| Utilities | Shared helper functions |
| GitHub Actions | Continuous Integration |
| Reports | HTML & Allure Reporting |