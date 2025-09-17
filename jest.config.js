module.exports = {
  preset: 'ts-jest', // Use ts-jest for TypeScript support
  testEnvironment: 'node', // Use Node.js environment
  setupFiles: ['<rootDir>/jest.setup.ts'], // Setup file to configure environment variables. Run jest.setup.ts before tests
  testMatch: ['**/tests/**/*.test.ts'], // Match test files in the tests directory
  // not sure if coverage will be required, but just in case... not know if time to implement it. It should be recollecting the code done for build the API
  collectCoverage: true, // Enable coverage collection
  coverageDirectory: 'coverage', // Output directory for coverage reports
  coverageReporters: ['text', 'lcov'], // Coverage report formats

  reporters: [
    'default',
    ["./node_modules/jest-html-reporter", {
      "pageTitle": "SOP Technical API Test Report",
      "outputPath": "reports/test-report.html",
      "includeFailureMsg": true,
      "includeConsoleLog": true
    }]
  ]
};
