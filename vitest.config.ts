import { defineConfig } from 'vitest/config';
import { workerLimit } from './scripts/test-suite.mjs';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    globalSetup: './vitest.setup.ts',
    // Enable the LikeC4 dist staleness safeguard for the test suite; production
    // runs of the CLI keep using the shipped dist unconditionally.
    env: {
      XIRANG_LIKEC4_STALE_CHECK: '1',
    },
    // Tests rely on per-file process isolation (e.g., `process.cwd()` assumptions).
    pool: 'forks',
    maxWorkers: workerLimit('native'),
    include: ['test/**/*.test.ts'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'bin/',
        '*.config.ts',
        'build.js',
        'test/**'
      ]
    },
    testTimeout: 30000,
    hookTimeout: 30000,
    teardownTimeout: 3000
  }
});
