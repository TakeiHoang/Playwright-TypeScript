import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CheckoutOverviewPage } from "./CheckoutOverviewPage";
import { Routes } from "../utils/helpers/Constants";

export class CheckoutInformationPage extends BasePage {
  readonly txtFirstName = this.page.locator("#first-name");
  readonly txtLastName = this.page.locator("#last-name");
  readonly txtPostalCode = this.page.locator("#postal-code");
  readonly btnContinue = this.page.locator("#continue");
  readonly btnCancel = this.page.locator("#cancel");
  readonly lblError = this.page.locator('[data-test="error"]');

  async verifyPage(): Promise<void> {
    await expect(this.page).toHaveURL(
      new RegExp(`${Routes.CHECKOUT_INFORMATION}$`),
    );
  }

  async fillCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<CheckoutOverviewPage> {
    await this.txtFirstName.fill(firstName);
    await this.txtLastName.fill(lastName);
    await this.txtPostalCode.fill(postalCode);
    await this.btnContinue.click();

    return new CheckoutOverviewPage(this.page);
  }

  async verifyError(message: string) {
    await expect(this.lblError).toHaveText(message);
  }
}
