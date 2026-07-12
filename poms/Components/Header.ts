import { Locator, Page } from "@playwright/test";
import { BurgerMenu } from "./BurgerMenu";
import { CartPage } from "../CartPage";

export class Header {
  readonly logo: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;

  constructor(private readonly page: Page) {
    this.logo = page.locator(".app_logo");
    this.cartButton = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.menuButton = page.locator("#react-burger-menu-btn");
  }

  async openCart(): Promise<CartPage> {
    await this.cartButton.click();

    return new CartPage(this.page);
  }

  async openMenu(): Promise<BurgerMenu> {
    await this.menuButton.click();

    return new BurgerMenu(this.page);
  }

  async getCartCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;

    return Number(await this.cartBadge.textContent());
  }
}
