/**
 * Setup Jest for component unit tests.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */

module.exports = {
  displayName: "components",
  testEnvironment: "jsdom",
  testMatch: ["**/test/**/*.test.js"],
  restoreMocks: true,
  maxConcurrency: 5,
  moduleNameMapper: {
    "\\.(png)$": "../../test/mocks/fileMock.js"
  },
  transform: {
    "^.+\\.js$": require.resolve("babel-jest")
  },
  collectCoverage: true,
  collectCoverageFrom: ["components/src/**/*.js"],
  coveragePathIgnorePatterns: [],
  coverageThreshold: {
    "global": {
      "branches": 100,
      "functions": 100,
      "lines": 100,
      "statements": 100
    }
  },
};
