/**
 * Jest configuration for unit testing the React.js client
 * @author Andrew Jarombek
 * @since 5/16/2019
 */

module.exports = {
    displayName: "client",
    testEnvironment: 'jsdom',
    // Use the CommonJS builds of dependencies instead of their browser builds
    testEnvironmentOptions: { customExportConditions: ['node'] },
    testMatch: ["**/client/**/*.test.js"],
    setupFiles: ["<rootDir>/test/setupGlobals.js"],
    maxConcurrency: 5,
    moduleNameMapper: {
        "\\.(scss|css)$": "jest-css-modules",
        "\\.(png|ttf)$": "../../mocks/fileMock.js",
        // d3-scale is only published as an ES module, so use the CommonJS copy that recharts depends on
        "^d3-scale$": "victory-vendor/d3-scale"
    },
    transform: {
        "^.+\\.js$": require.resolve("babel-jest")
    },
    collectCoverage: true,
    collectCoverageFrom: ["src/client/**/*.js"],
    coveragePathIgnorePatterns: [
        "src/client/index.js"
    ],
    coverageThreshold: {
        "global": {
            "branches": 10,
            "functions": 25,
            "lines": 30,
            "statements": 30
        }
    }
};
