export default {
  files: ['tests/**/*.test.js', 'tests/**/*.spec.js'],
  nodeResolve: true,
  browserLogs: true,
  concurrency: 1,
  testFramework: {
    config: { ui: 'bdd', timeout: 8000 },
  },
  coverageConfig: { include: ['src/**/*.js'] },
  setupFiles: ['tests/setup.js'],
};