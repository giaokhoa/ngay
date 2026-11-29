import { defineConfig } from 'vitest/config';

/**
 * Some independent source oracles enumerate 365 real calendar days across all
 * 73 original-book Q11 sections. CI runners can execute those cases more
 * slowly than local machines when test files run concurrently. This limit is
 * per test, not a blanket skip of the expensive date/source assertions.
 */
export default defineConfig({
  test: {
    testTimeout: 15_000,
  },
});
