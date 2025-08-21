import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: process.env.BASE_URL || 'http://localhost:3000' },
  webServer: {
    command: process.env.E2E_CMD || 'npm run dev',
    url: process.env.BASE_URL || 'http://localhost:3000',
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
  },
});
