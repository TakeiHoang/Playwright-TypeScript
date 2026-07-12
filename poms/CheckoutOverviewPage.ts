import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CheckoutCompletePage } from "./CheckoutCompletePage";
import { Routes } from "../utils/helpers/Constants";

export class CheckoutOverviewPage extends BasePage {
  readonly btnFinish = this.page.locator("#finish");
  readonly btnCancel = this.page.locator("#cancel");
  readonly lblPayment = this.page.locator('[data-test="payment-info-value"]');
  readonly lblShipping = this.page.locator('[data-test="shipping-info-value"]');
  readonly lblTotal = this.page.locator(".summary_total_label");

  async verifyPage() {
    await expect(this.page).toHaveURL(
      new RegExp(`${Routes.CHECKOUT_OVERVIEW}$`),
    );
  }

  async finish(): Promise<CheckoutCompletePage> {
    await this.btnFinish.click();

    return new CheckoutCompletePage(this.page);
  }
}
