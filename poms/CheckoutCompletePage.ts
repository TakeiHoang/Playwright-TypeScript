import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { InventoryPage } from "./InventoryPage";
import { Messages, Routes } from "../utils/helpers/Constants";

export class CheckoutCompletePage extends BasePage {
  readonly lblComplete = this.page.locator(".complete-header");
  readonly btnBackHome = this.page.locator("#back-to-products");

  async verifySuccess() {
    await expect(this.page).toHaveURL(
      new RegExp(`${Routes.CHECKOUT_COMPLETE}$`),
    );
    await expect(this.lblComplete).toHaveText(Messages.ORDER_SUCCESS);
  }

  async backHome(): Promise<InventoryPage> {
    await this.btnBackHome.click();

    return new InventoryPage(this.page);
  }
}
