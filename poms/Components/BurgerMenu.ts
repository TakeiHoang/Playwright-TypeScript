import { Locator, Page } from "@playwright/test";
import { LoginPage } from "../LoginPage";

export class BurgerMenu {
  readonly allItems: Locator;
  readonly about: Locator;
  readonly logout: Locator;
  readonly resetApp: Locator;
  readonly close: Locator;

  constructor(private readonly page: Page) {
    this.allItems = page.locator("#inventory_sidebar_link");
    this.about = page.locator("#about_sidebar_link");
    this.logout = page.locator("#logout_sidebar_link");
    this.resetApp = page.locator("#reset_sidebar_link");
    this.close = page.locator("#react-burger-cross-btn");
  }

  async logoutUser(): Promise<LoginPage> {
    await this.logout.click();

    return new LoginPage(this.page);
  }

  async resetApplication(): Promise<void> {
    await this.resetApp.click();
  }

  async closeMenu(): Promise<void> {
    await this.close.click();
  }
}
