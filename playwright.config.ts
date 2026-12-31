import { defineConfig } from "@playwright/test";
import { fields } from "./src/lib/content";

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3100",
    channel: "chrome",
    // A returning visitor, so the welcome form and the clips stays out of the way. welcome.spec.ts starts empty.
    storageState: { cookies: [], origins: [{ origin: "http://localhost:3100", localStorage: [{ name: "game:name", value: "Tester" }, ...fields.flatMap((field) => field.subFields.map((sub) => ({ name: `game:clip:${field.slug}/${sub.slug}`, value: "seen" })))] }] },
  },
  webServer: { command: "npm run start", url: "http://localhost:3100", reuseExistingServer: false, env: { SUPABASE_URL: "", SUPABASE_SECRET_KEY: "" } },
});
