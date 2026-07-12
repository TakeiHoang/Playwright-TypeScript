import { test as base, expect } from "@playwright/test";

import { LoginPage } from "../poms/LoginPage";
import { InventoryPage } from "../poms/InventoryPage";
import { CartPage } from "../poms/CartPage";
import { CheckoutInformationPage } from "../poms/CheckoutInformationPage";
import { CheckoutOverviewPage } from "../poms/CheckoutOverviewPage";
import { CheckoutCompletePage } from "../poms/CheckoutCompletePage";

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

export { expect };
export {
  LoginPage,
  InventoryPage,
  CartPage,
  CheckoutInformationPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
};
