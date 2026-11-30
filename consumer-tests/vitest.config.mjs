import { defineConfig } from "vitest/config";

// Default dependency handling, as in an app: no `server.deps.inline`, no
// aliases. The @atomicjolt packages are installed from tarballs and load
// through their published entry points, like any dependency.
export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.vitest.ts"],
  },
});
