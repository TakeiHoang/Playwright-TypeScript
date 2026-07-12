import { test as base, expect } from "./pages.fixture";

import { InventoryPage } from "../poms/InventoryPage";
import { Users } from "../utils/helpers/User";

type AuthFixtures = {
  inventoryPage: InventoryPage;
};

export const test = base.extend<AuthFixtures>({
  inventoryPage: async ({ loginPage }, use) => {
    await loginPage.open();
    const inventoryPage = await loginPage.login(
      Users.standard.username,
      Users.standard.password,
    );
    await inventoryPage.assertLoaded();
    await use(inventoryPage);
  },
});

export { expect };
