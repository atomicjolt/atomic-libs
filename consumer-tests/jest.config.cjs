// Default dependency handling, as in an app: only the test files are
// transformed (babel-jest); dependencies, including the @atomicjolt packages
// installed from tarballs, are required as published.
module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/tests/**/*.test.{ts,tsx}"],
  setupFilesAfterEnv: ["<rootDir>/tests/setup.jest.ts"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
};
