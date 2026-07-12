import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { InventoryPage } from "./InventoryPage";
import { CheckoutInformationPage } from "./CheckoutInformationPage";
import { Routes } from "../utils/helpers/Constants";

export class CartPage extends BasePage {
  readonly pageTitle = this.page.locator(".title");
  readonly cartItems = this.page.locator(".cart_item");
  readonly btnContinueShopping = this.page.locator("#continue-shopping");
  readonly btnCheckout = this.page.locator("#checkout");
  async verifyCartPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${Routes.CART}$`));
    await expect(this.pageTitle).toHaveText("Your Cart");
  }

  private product(name: string) {
    return this.page.locator(".cart_item").filter({
      has: this.page.locator(".inventory_item_name", { hasText: name }),
    });
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async removeProduct(name: string): Promise<void> {
    await this.product(name)
      .getByRole("button", {
        name: "Remove",
      })
      .click();
  }

  async continueShopping(): Promise<InventoryPage> {
    await this.btnContinueShopping.click();

    return new InventoryPage(this.page);
  }

  async checkout(): Promise<CheckoutInformationPage> {
    await this.btnCheckout.click();

    return new CheckoutInformationPage(this.page);
  }
}
