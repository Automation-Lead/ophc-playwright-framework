const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './src/tests',
 //workers: 1,
  // Increase test timeout
  timeout: 120000,

  expect: {
    timeout: 15000
  },

  retries: 1,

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

    actionTimeout: 15000,

    navigationTimeout: 60000,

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
    },

    {
      name: 'firefox',

      use: {
        browserName: 'firefox',

        viewport: {
          width: 1920,
          height: 1080
        }
      }
    }
  ]
});