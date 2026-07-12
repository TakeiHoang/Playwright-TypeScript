import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { Header } from "./Components/Header";
import { Routes } from "../utils/helpers/Constants";

export class InventoryPage extends BasePage {
  readonly header = new Header(this.page);
  readonly pageTitle = this.page.locator(".title");
  readonly inventoryItems = this.page.locator(".inventory_item");
  readonly sortDropdown = this.page.locator(
    '[data-test="product-sort-container"]',
  );

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${Routes.INVENTORY}$`));
    await expect(this.pageTitle).toHaveText("Products");
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async sort(option: "az" | "za" | "lohi" | "hilo") {
    await this.sortDropdown.selectOption(option);
  }

  private product(name: string) {
    return this.page.locator(".inventory_item").filter({
      has: this.page.locator(".inventory_item_name", { hasText: name }),
    });
  }

  async addProductToCart(name: string): Promise<void> {
    await this.product(name)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.product(name).getByRole("button", { name: "Remove" }).click();
  }

  async openProduct(name: string) {
    await this.product(name).locator(".inventory_item_name").click();
  }

  async getProductPrice(name: string) {
    return await this.product(name)
      .locator(".inventory_item_price")
      .textContent();
  }
}
