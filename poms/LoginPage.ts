import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { InventoryPage } from "./InventoryPage";
import { Routes } from "../utils/helpers/Constants";

export class LoginPage extends BasePage {
  readonly txtUsername = this.page.locator("#user-name");
  readonly txtPassword = this.page.locator("#password");
  readonly btnLogin = this.page.locator("#login-button");
  readonly lblError = this.page.locator('[data-test="error"]');

  async open(): Promise<void> {
    await this.goto(Routes.LOGIN);
  }

  async login(username: string, password: string): Promise<InventoryPage> {
    await this.txtUsername.fill(username);
    await this.txtPassword.fill(password);
    await this.btnLogin.click();

    return new InventoryPage(this.page);
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.btnLogin).toBeVisible();
  }

  async verifyError(expected: string): Promise<void> {
    await expect(this.lblError).toHaveText(expected);
  }

  async getError(): Promise<string> {
    return (await this.lblError.textContent()) ?? "";
  }
}
