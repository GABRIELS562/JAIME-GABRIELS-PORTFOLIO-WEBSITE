import { defineConfig } from '@playwright/test'
import { content } from './src/content.ts'

/** Tests a deployed site. SITE_URL overrides the public address. */
export default defineConfig({
  testDir: 'e2e',
  testMatch: 'smoke.spec.ts',
  retries: 3, // a new version takes a moment to reach every location
  reporter: 'list',
  use: { baseURL: process.env.SITE_URL || content.site.url },
})
