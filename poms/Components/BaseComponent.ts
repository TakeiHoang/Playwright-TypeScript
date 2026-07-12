import { Locator } from "@playwright/test";

export abstract class BaseComponent {
  async scrollTo(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async isDisplayed(locator: Locator) {
    return locator.isVisible();
  }
}
