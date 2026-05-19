import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './tests',
 // Run tests in parallel
 fullyParallel: true,
 // Fail the build on CI if you accidentally left test.only
 forbidOnly: !!process.env.CI,
 // Retry on CI
 retries: process.env.CI ? 2 : 0,
 // Number of workers
 workers: process.env.CI ? 1 : undefined,
 // Reporter
 reporter: [
    ['html'],
    ['allure-playwright']
  ],
 use: {
   // Base URL (optional)
   // baseURL: 'http://localhost:3000',
   // Run browser in headless mode
   headless: false,
   // Screenshot on failure
   screenshot: 'only-on-failure',
   // Record video on failure
   video: 'retain-on-failure',
   // Trace for debugging
   trace: 'on-first-retry',
 },
 // ✅ ONLY CHROMIUM CONFIG
 projects: [
   {
     name: 'chromium',
     use: {
       ...devices['Desktop Chrome'],
     },
   },
 ],
 // Optional: Run local dev server before tests
 // webServer: {
 //   command: 'npm run start',
 //   url: 'http://localhost:3000',
 //   reuseExistingServer: !process.env.CI,
 // },
});