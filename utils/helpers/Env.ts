import dotenv from "dotenv";

dotenv.config();

// Get values from .env file to use in page action method or other purpose if needed
export const env = {
  baseUrl: process.env.BASE_URL!,
  username: accountRequired("USERNAME"),
  password: accountRequired("PASSWORD"),

  browser: process.env.BROWSER ?? "chromium",
  device: process.env.DEVICE ?? "desktop",
  runType: process.env.RUN_TYPE ?? "smoke",

  googleWebhook: process.env.GOOGLE_WEBHOOK,
  teamsWebhook: process.env.TEAMS_WEBHOOK,
  slackWebhook: process.env.SLACK_WEBHOOK,
};

function accountRequired(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}
