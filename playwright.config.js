const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Your test files are here
  testDir: './src/tests',

  // Maximum time for one test
  timeout: 60000,

  // Assertion timeout
  expect: {
    timeout: 10000
  },

  // Retry failed test one time
  retries: 1,

  // Two reports:
  // 1. Built-in Playwright HTML report
  // 2. Allure raw result files
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'reports/playwright-html',
        open: 'never'
      }
    ],
    [
      'allure-playwright',
      {
        outputFolder: 'reports/allure-results',
        detail: true,
        suiteTitle: true
      }
    ]
  ],

  use: {
    headless: false,
    viewport: null,

    // Automatically attach these when a test fails
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: {
          args: ['--start-maximized']
        }
      }
    }
  ]
});