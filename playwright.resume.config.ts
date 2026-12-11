import { randomUUID } from 'node:crypto'

import { defineConfig, devices } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3210'

import { resumeE2eCapFile } from './tests/resume-e2e/cap-file'

// Le processus Next et les workers Playwright partagent ce fichier, propre à ce lancement.
process.env.RESUME_E2E_RUN_ID ??= randomUUID()

export default defineConfig({
  testDir: './tests/resume-e2e',
  globalSetup: './tests/resume-e2e/setup.ts',
  outputDir: './test-results/resume-e2e',
  workers: 1,
  timeout: 60_000,
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    javaScriptEnabled: false,
  },
  webServer: {
    command: 'node_modules/.bin/next dev -H 127.0.0.1 -p 3210',
    url: `${baseURL}/fr/contact`,
    reuseExistingServer: false,
    env: {
      SITE_URL: baseURL,
      RESUME_DAILY_CAP_FILE: resumeE2eCapFile(),
      // Une valeur vide explicite empêche Next de les charger depuis un .env local.
      MAILJET_API_KEY: '',
      MAILJET_SECRET_KEY: '',
    },
  },
})
