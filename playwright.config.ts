import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 10 : 5,

  reporter: [
    ["html", { open: "never", outputFolder: 'playwright-report' }],
    ["list"],
    ["allure-playwright"]
  ],

  use: {
    baseURL: process.env.BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 10000,
  },
});
