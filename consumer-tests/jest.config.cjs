// Default dependency handling, as in an app: only the test files are
// transformed (babel-jest); dependencies, including @atomicjolt packages, are
// required as published, the way Jest loads any dependency.
//
// One adjustment for the local (workspace) run: linked workspace packages
// resolve to packages/*/dist (not inside node_modules), so Jest's default
// transformIgnorePatterns wouldn't skip them and Babel would compile them,
// hiding problems. Ignore their build output too, to match an install. In the
// tarball run they're real node_modules installs.
module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/tests/**/*.test.{ts,tsx}"],
  setupFilesAfterEnv: ["<rootDir>/tests/setup.jest.ts"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  transformIgnorePatterns: ["/node_modules/", "/packages/[^/]+/(dist|libs)/"],
};
