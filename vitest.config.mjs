import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['src/main/db/**', 'src/shared/**'],
      // 80% branch threshold lands when core modules have real
      // coverage (testing-strategy.md); premature gating would fail
      // on day one.
    },
  },
});
