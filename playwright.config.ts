import { defineConfig } from '@playwright/test'

const PORT = 4173

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  // Tests run against the built site, never the dev server.
  webServer: {
    command: 'npm run preview',
    port: PORT,
    reuseExistingServer: false,
  },
})
