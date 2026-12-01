// Set up the way we tell Jest apps to: most @atomicjolt packages ship only
// ESM, which Jest's CommonJS runtime can't require, so babel-jest compiles
// them along with the test files. So does jose (ESM-only, used by lti-server).
// Other dependencies are required as published.
module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/tests/**/*.test.{ts,tsx}"],
  setupFilesAfterEnv: ["<rootDir>/tests/setup.jest.ts"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  transformIgnorePatterns: ["/node_modules/(?!(@atomicjolt|jose)/)"],
};
