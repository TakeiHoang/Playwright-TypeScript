# CI/CD Pipeline

## Trigger

- Pull Request
- Nightly Schedule
- Manual Dispatch

## Workflow

```text
Checkout
Install Dependencies
Install Playwright
Type Check
Lint
Run smoke / regression tests
Generate Allure
Upload Reports
```

## Reports

- Playwright HTML
- Allure

## Secrets

- BASE_URL
- USERNAME
- PASSWORD