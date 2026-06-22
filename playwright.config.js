// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run test files in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests
  retries: 2,

  // Maximum number of parallel workers
  workers: 1,

  // Reporter
  reporter: 'html',

  // Shared settings
  use: {
    // Uncomment if you use a base URL
    // baseURL: 'https://qasignup.evoice.com',

    // Collect trace only on first retry
    trace: 'on-first-retry',

    // Uncomment if you want screenshots/videos
    // screenshot: 'only-on-failure',
    // video: 'retain-on-failure',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    /*
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
    */
  ],

  // Optional web server
  /*
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  */
});