# SauceDemo Automation Test Cases

This document contains the functional test cases for automating the **SauceDemo** application using **Playwright with TypeScript**.

## Project Information

| Item               | Value                           |
| ------------------ | ------------------------------- |
| Application        | https://www.saucedemo.com       |
| Automation Tool    | Playwright                      |
| Language           | TypeScript                      |
| Framework Pattern  | Page Object Model (POM)         |
| Test Runner        | Playwright Test                 |
| Supported Browsers | Chromium, Firefox, WebKit, Edge |

---

# Test Data

| Username                | Password     | Description           |
| ----------------------- | ------------ | --------------------- |
| standard_user           | secret_sauce | Standard user         |
| locked_out_user         | secret_sauce | Locked user           |
| problem_user            | secret_sauce | Problem user          |
| performance_glitch_user | secret_sauce | Performance test user |
| error_user              | secret_sauce | Error simulation user |
| visual_user             | secret_sauce | Visual testing user   |

---

# Login

| ID     | Test Case                       | Expected Result                      | Priority |
| ------ | ------------------------------- | ------------------------------------ | -------- |
| TC-001 | Login with valid credentials    | User is redirected to Inventory page | High     |
| TC-002 | Login with locked user          | Error message is displayed           | High     |
| TC-003 | Login with invalid username     | Error message is displayed           | High     |
| TC-004 | Login with invalid password     | Error message is displayed           | High     |
| TC-005 | Login with empty username       | Validation message is displayed      | High     |
| TC-006 | Login with empty password       | Validation message is displayed      | High     |
| TC-007 | Login with both fields empty    | Validation message is displayed      | High     |
| TC-008 | Password field masks user input | Password remains hidden              | Medium   |
| TC-009 | Login using Enter key           | Login succeeds                       | Low      |
| TC-010 | Logout successfully             | User returns to Login page           | High     |

---

# Inventory

| ID     | Test Case                                  | Expected Result             | Priority |
| ------ | ------------------------------------------ | --------------------------- | -------- |
| TC-011 | Verify inventory page loads                | Product list is displayed   | High     |
| TC-012 | Verify each product displays an image      | All products have images    | Medium   |
| TC-013 | Verify each product displays a name        | Product name is visible     | High     |
| TC-014 | Verify each product displays a description | Description is visible      | Medium   |
| TC-015 | Verify each product displays a price       | Price is visible            | High     |
| TC-016 | Open product details                       | Product details page opens  | High     |
| TC-017 | Return from product details                | Inventory page is displayed | Medium   |

---

# Product Sorting

| ID     | Test Case                                        | Expected Result                                   | Priority |
| ------ | ------------------------------------------------ | ------------------------------------------------- | -------- |
| TC-018 | Sort by Name (A → Z)                             | Products are sorted alphabetically                | High     |
| TC-019 | Sort by Name (Z → A)                             | Products are sorted in reverse alphabetical order | High     |
| TC-020 | Sort by Price (Low → High)                       | Products are sorted by ascending price            | High     |
| TC-021 | Sort by Price (High → Low)                       | Products are sorted by descending price           | High     |
| TC-022 | Verify selected sorting remains after navigation | Sorting option is preserved                       | Medium   |

---

# Shopping Cart

| ID     | Test Case                             | Expected Result                      | Priority |
| ------ | ------------------------------------- | ------------------------------------ | -------- |
| TC-023 | Add one product to cart               | Cart badge displays "1"              | High     |
| TC-024 | Remove product from inventory         | Product is removed from cart         | High     |
| TC-025 | Add multiple products                 | Cart badge displays correct quantity | High     |
| TC-026 | Remove multiple products              | Cart badge updates correctly         | High     |
| TC-027 | Remove product from Cart page         | Product is removed successfully      | High     |
| TC-028 | Continue Shopping from Cart           | User returns to Inventory page       | Medium   |
| TC-029 | Verify cart persists while navigating | Cart contents remain unchanged       | High     |
| TC-030 | Remove all products                   | Cart badge disappears                | Medium   |

---

# Product Details

| ID     | Test Case                        | Expected Result                                 | Priority |
| ------ | -------------------------------- | ----------------------------------------------- | -------- |
| TC-031 | Open product details page        | Product details are displayed                   | High     |
| TC-032 | Verify product information       | Name, description, image, and price are correct | High     |
| TC-033 | Add product from details page    | Product is added to cart                        | High     |
| TC-034 | Remove product from details page | Product is removed from cart                    | Medium   |

---

# Checkout

| ID     | Test Case                                | Expected Result                      | Priority |
| ------ | ---------------------------------------- | ------------------------------------ | -------- |
| TC-035 | Checkout with valid customer information | Checkout completes successfully      | High     |
| TC-036 | Checkout with empty First Name           | Validation message is displayed      | High     |
| TC-037 | Checkout with empty Last Name            | Validation message is displayed      | High     |
| TC-038 | Checkout with empty Postal Code          | Validation message is displayed      | High     |
| TC-039 | Checkout with all fields empty           | Validation message is displayed      | High     |
| TC-040 | Cancel checkout                          | User returns to Cart page            | Medium   |
| TC-041 | Verify checkout overview                 | Order summary is displayed           | High     |
| TC-042 | Verify subtotal calculation              | Subtotal is correct                  | High     |
| TC-043 | Verify tax calculation                   | Tax is displayed correctly           | Medium   |
| TC-044 | Verify total calculation                 | Total amount is correct              | High     |
| TC-045 | Complete checkout                        | Order confirmation page is displayed | High     |
| TC-046 | Return to inventory after checkout       | Inventory page is displayed          | Medium   |

---

# Navigation Menu

| ID     | Test Case                   | Expected Result                      | Priority |
| ------ | --------------------------- | ------------------------------------ | -------- |
| TC-047 | Open navigation menu        | Menu opens successfully              | Medium   |
| TC-048 | Close navigation menu       | Menu closes successfully             | Medium   |
| TC-049 | Reset application state     | Cart and application state are reset | Medium   |
| TC-050 | Open About page             | External About page opens            | Low      |
| TC-051 | Logout from navigation menu | User is logged out                   | High     |

---

# Footer

| ID     | Test Case                 | Expected Result                    | Priority |
| ------ | ------------------------- | ---------------------------------- | -------- |
| TC-052 | Verify Twitter link       | Link opens successfully            | Low      |
| TC-053 | Verify Facebook link      | Link opens successfully            | Low      |
| TC-054 | Verify LinkedIn link      | Link opens successfully            | Low      |
| TC-055 | Verify footer information | Footer text is displayed correctly | Low      |

---

# Session & Navigation

| ID     | Test Case                         | Expected Result                  | Priority |
| ------ | --------------------------------- | -------------------------------- | -------- |
| TC-056 | Refresh page after login          | User session remains active      | Medium   |
| TC-057 | Browser Back navigation           | Application behaves correctly    | Medium   |
| TC-058 | Access Inventory URL after logout | User is redirected to Login page | High     |
| TC-059 | Access Cart URL without login     | User is redirected to Login page | High     |
| TC-060 | Access Checkout URL without login | User is redirected to Login page | High     |

---

# UI Validation

| ID     | Test Case                   | Expected Result                               | Priority |
| ------ | --------------------------- | --------------------------------------------- | -------- |
| TC-061 | Verify application logo     | Logo is displayed                             | Low      |
| TC-062 | Verify shopping cart icon   | Cart icon is visible                          | Low      |
| TC-063 | Verify navigation menu icon | Menu icon is visible                          | Low      |
| TC-064 | Verify product card layout  | Product cards are aligned correctly           | Low      |
| TC-065 | Verify responsive layout    | UI adapts correctly to different screen sizes | Low      |

---

# Negative Scenarios

| ID     | Test Case                                      | Expected Result                                  | Priority |
| ------ | ---------------------------------------------- | ------------------------------------------------ | -------- |
| TC-066 | Attempt to add the same product multiple times | Application handles duplicate addition correctly | Medium   |
| TC-067 | Attempt checkout with an empty cart            | Application behavior is verified                 | Medium   |
| TC-068 | Refresh browser during checkout                | Checkout state is maintained appropriately       | Medium   |
| TC-069 | Logout during checkout                         | User is logged out successfully                  | Medium   |
| TC-070 | Access Checkout Complete page directly         | Unauthorized access is prevented                 | Medium   |

---

# End-to-End Scenarios

| ID     | Test Case                                                                      | Expected Result                               | Priority |
| ------ | ------------------------------------------------------------------------------ | --------------------------------------------- | -------- |
| TC-071 | Login → Sort by Price (Low to High) → Add cheapest product → Checkout → Logout | Purchase completes successfully               | High     |
| TC-072 | Login → Add multiple products → Remove one → Checkout                          | Remaining products are purchased successfully | High     |
| TC-073 | Login → View product details → Add to cart → Continue shopping → Checkout      | End-to-end purchase succeeds                  | High     |
| TC-074 | Login → Add all products → Reset App State                                     | Cart is emptied successfully                  | Medium   |
| TC-075 | Complete full purchase workflow                                                | Entire application flow works without errors  | High     |

---

# Recommended Test Tags

| Tag           | Purpose                |
| ------------- | ---------------------- |
| `@smoke`      | Critical functionality |
| `@regression` | Full regression suite  |
| `@login`      | Login module           |
| `@inventory`  | Inventory module       |
| `@cart`       | Shopping cart          |
| `@checkout`   | Checkout flow          |
| `@e2e`        | End-to-end scenarios   |
| `@negative`   | Negative test cases    |

---

# Execution Order (Recommended)

1. Login
2. Inventory
3. Product Sorting
4. Shopping Cart
5. Product Details
6. Checkout
7. Navigation Menu
8. Session Validation
9. UI Validation
10. End-to-End Scenarios

---

# Notes

- All test cases are designed to be **independent** and should not rely on the execution of previous tests.
- Use Playwright fixtures to handle common setup and teardown.
- Follow the Page Object Model (POM) pattern to improve maintainability.
- Execute tests across Chromium, Firefox, and WebKit.
- Capture screenshots, videos, and traces on test failure.
- Use tags (`@smoke`, `@regression`, etc.) to organize and selectively execute test suites.
