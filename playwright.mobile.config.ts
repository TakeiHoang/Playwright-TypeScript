// Use this config when test for mobile only
import baseConfig from "./playwright.config";
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  ...baseConfig,

  projects: [
    {
      name: "Pixel 7",
      use: {
        ...devices["Pixel 7"],
      },
    },
    {
      name: "iPhone 14",
      use: {
        ...devices["iPhone 14"],
      },
    },
  ],
});
