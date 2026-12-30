import {defineConfig, devices} from '@playwright/test';

const port = 5199;

/* Runs the docs examples against the built package, so `pnpm build` first. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://localhost:${port}/e2e/index.html`,
    contextOptions: {reducedMotion: 'reduce'},
  },
  projects: [
    // Desktop Chrome gives sandboxed and cross-site iframes their own process, and such a frame can take a drag.
    {name: 'chromium', use: {...devices['Desktop Chrome'], launchOptions: {args: ['--site-per-process']}}},
    {name: 'firefox', use: devices['Desktop Firefox']},
    {name: 'webkit', use: devices['Desktop Safari']},
  ],
  webServer: {
    command: `pnpm vite --port ${port} --strictPort`,
    port,
    reuseExistingServer: !process.env.CI,
  },
});
