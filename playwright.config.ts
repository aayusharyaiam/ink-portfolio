import { defineConfig } from "@playwright/test";

// Tests run against the static export: run `npm run build` first.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 45_000,
  use: { baseURL: "http://localhost:4173", channel: "chrome", viewport: { width: 1440, height: 900 } },
  webServer: { command: "python3 -m http.server 4173 --directory out", port: 4173, stderr: "ignore" },
});
