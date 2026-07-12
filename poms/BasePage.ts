// pages/BasePage.ts

import { Page } from "@playwright/test";
import { env } from "../utils/helpers/Env";

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = ""): Promise<void> {
    await this.page.goto(`${env.baseUrl}${path}`);
  }

  async waitForPageLoaded(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  getCurrentUrl(): string {
    return this.page.url();
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }
}
