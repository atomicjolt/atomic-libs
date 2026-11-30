import { defineConfig } from "vitest/config";

// Default dependency handling, as in an app: no `server.deps.inline`, no
// aliases. @atomicjolt packages must load through their published entry
// points, the way Vitest loads any dependency.
//
// One adjustment for the local (workspace) run: Vitest treats linked
// workspace packages as source and compiles them itself, because their real
// path isn't inside node_modules. An installed package is externalized
// (loaded by Node) instead, so mark @atomicjolt packages external to match.
// In the tarball run they're real node_modules installs and this is a no-op.
export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.vitest.ts"],
    server: {
      deps: {
        external: [/@atomicjolt\//, /\/packages\/[^/]+\/(dist|libs)\//],
      },
    },
  },
});
