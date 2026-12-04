import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/{unit,visual,issue}/**/*.test.ts'],
  },
});
