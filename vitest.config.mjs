import { defineConfig } from "vitest/config";

const config = defineConfig({ test: { include: ["tests/unit/**/*.test.ts"] } });

export default config;
