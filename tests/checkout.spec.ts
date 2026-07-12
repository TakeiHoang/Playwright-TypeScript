import {
  test,
  InventoryPage,
  CartPage,
  CheckoutInformationPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
} from "../fixtures/pages.fixture";
import { Users } from "../utils/helpers/User";
import { Product } from "../utils/helpers/Product";

test.describe("@e2e Purchase", () => {
  test("Purchase backpack successfully", async ({ loginPage }) => {
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let infoPage: CheckoutInformationPage;
    let overviewPage: CheckoutOverviewPage;
    let completePage: CheckoutCompletePage;

    await test.step("Login", async () => {
      await loginPage.open();
      inventoryPage = await loginPage.login(
        Users.standard.username,
        Users.standard.password,
      );
    });

    await test.step("Add product", async () => {
      await inventoryPage.addProductToCart(Product.Backpack);
    });

    await test.step("Open cart", async () => {
      cartPage = await inventoryPage.header.openCart();
    });

    await test.step("Checkout", async () => {
      infoPage = await cartPage.checkout();
    });

    await test.step("Customer information", async () => {
      overviewPage = await infoPage.fillCustomerInformation(
        "Takei",
        "Hoang",
        "700000",
      );
    });

    await test.step("Finish order", async () => {
      completePage = await overviewPage.finish();
    });

    await test.step("Verify order", async () => {
      await completePage.verifySuccess();
    });
  });
});
