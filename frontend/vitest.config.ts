/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // <-- enables describe/it/expect
    environment: "jsdom", // for React components
    setupFiles: "./src/test/setupTests.ts", // optional (for mocks, etc.)
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
    include: ["src/**/*.test.{ts,tsx}"],
  },
});