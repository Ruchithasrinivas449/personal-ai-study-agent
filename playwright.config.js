const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:8000",
    headless: true,
    trace: "retain-on-failure"
  },
  webServer: [
    {
      command: "python static_server.py",
      url: "http://127.0.0.1:8000",
      reuseExistingServer: false,
      timeout: 30_000
    },
    {
      command: "python server.py",
      url: "http://127.0.0.1:8080/api/health",
      reuseExistingServer: false,
      timeout: 30_000,
      env: {
        STUDY_AGENT_DB: "playwright-test.db",
        ALLOWED_ORIGINS: "http://127.0.0.1:8000",
        DEV_AUTH_TOKENS: "1"
      }
    }
  ]
});
