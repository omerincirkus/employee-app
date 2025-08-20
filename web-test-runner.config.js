export default {
  files: 'tests/**/*.test.js',
  nodeResolve: true,
  browserLogs: true,
  concurrency: 1,

  testFramework: {
    path: '@web/test-runner-mocha',
    config: { ui: 'bdd', timeout: 8000 },
  },

  coverageConfig: { include: ['src/**/*.js'] },
  setupFiles: ['tests/setup.js'],
};
