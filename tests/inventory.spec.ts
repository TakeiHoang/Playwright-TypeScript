import { test, expect } from "../fixtures/auth.fixture";
import { Product } from "../utils/helpers/Product";

test.describe("Inventory", () => {
  test.describe("@smoke", () => {
    test("Inventory page loaded", async ({ inventoryPage }) => {
      await inventoryPage.assertLoaded();
    });

    test("Add product to cart", async ({ inventoryPage }) => {
      await inventoryPage.addProductToCart(Product.Backpack);
      expect(await inventoryPage.header.getCartCount()).toBe(1);
    });
  });

  test.describe("@regression", () => {
    test("Sort A-Z", async ({ inventoryPage }) => {
      await inventoryPage.sort("az");
    });

    test("Sort Z-A", async ({ inventoryPage }) => {
      await inventoryPage.sort("za");
    });

    test("Sort Low to High", async ({ inventoryPage }) => {
      await inventoryPage.sort("lohi");
    });

    test("Sort High to Low", async ({ inventoryPage }) => {
      await inventoryPage.sort("hilo");
    });
  });
});
