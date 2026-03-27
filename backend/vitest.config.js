import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,              // Enable global test APIs (describe, test, expect, etc.)
    environment: 'node',        // Use Node.js environment for backend tests
    setupFiles: ['./vitest.setup.js'], // Load environment variables before tests
    coverage: {
      reporter: ['text', 'json', 'html'],
      all: true,
      include: [
        'controllers/**/*.js',
        'services/**/*.js',
        'repositories/**/*.js',
        'routes/**/*.js',
        'handlers/**/*.js',
        'factories/**/*.js',
        'middleware/**/*.js',
        'errors/**/*.js',
      ],
      exclude: [
        'node_modules/',
        'vitest.config.js',
        'vitest.setup.js',
        '**/*.test.js',
        'scripts/',
      ],
    },
    testTimeout: 10000,
  },
})