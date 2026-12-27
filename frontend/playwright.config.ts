import { defineConfig } from "@playwright/test";

// E2E no Firefox (navegador principal, constitution V) sobre o build servido localmente.
export default defineConfig({
  testDir: "tests/e2e",
  // Capturas de referência; regerar com `npx playwright test -g aparência --update-snapshots=all`.
  snapshotPathTemplate: "{testDir}/baseline/{arg}{ext}",
  outputDir: "test-results",
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  fullyParallel: true,
  workers: 4,
  use: { baseURL: "http://localhost:4173" },
  projects: [{ name: "firefox", use: { browserName: "firefox" } }],
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://localhost:4173",
    reuseExistingServer: false,
  },
});
