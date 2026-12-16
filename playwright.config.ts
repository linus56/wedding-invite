import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  // The opening animation takes a while, and the tests share one computer.
  timeout: 60_000,
  use: { baseURL: 'http://localhost:4173' },
  // A phone-sized screen, run in the Edge browser already installed on this machine.
  projects: [{ name: 'phone', use: { ...devices['Pixel 7'], channel: 'msedge' } }],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
  },
})
