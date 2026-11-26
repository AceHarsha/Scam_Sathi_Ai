import { defineConfig, devices } from "@playwright/test";

const port = 3481;
export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    channel: process.env.CHROME_CHANNEL || undefined,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 900 } } },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], defaultBrowserType: "chromium" },
    },
  ],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/api/health`,
    env: { GEMINI_API_KEY: "" },
  },
});
