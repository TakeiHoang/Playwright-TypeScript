import { test, expect } from "../fixtures/pages.fixture";
import { Users } from "../utils/helpers/User";
import { Messages } from "../utils/helpers/Constants";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.verifyLoginPage();
  });

  test.describe("@smoke", () => {
    test("Login successfully with standard user", async ({ loginPage }) => {
      const inventoryPage = await loginPage.login(
        Users.standard.username,
        Users.standard.password,
      );
      await inventoryPage.assertLoaded();
    });
  });

  test.describe("@regression", () => {
    test("Locked user cannot login", async ({ loginPage }) => {
      await loginPage.login(Users.locked.username, Users.locked.password);
      await loginPage.verifyError(Messages.LOCKED_USER);
    });

    test("Login with invalid username", async ({ loginPage }) => {
      await loginPage.login("invalid_user", Users.standard.password);
      await loginPage.verifyError(Messages.LOGIN_FAILED);
    });

    test("Login with invalid password", async ({ loginPage }) => {
      await loginPage.login(Users.standard.username, "invalid_password");
      await loginPage.verifyError(Messages.LOGIN_FAILED);
    });

    test("Login with empty username", async ({ loginPage }) => {
      await loginPage.login("", Users.standard.password);
      await expect(loginPage.lblError).toBeVisible();
    });

    test("Login with empty password", async ({ loginPage }) => {
      await loginPage.login(Users.standard.username, "");
      await expect(loginPage.lblError).toBeVisible();
    });
  });
});
