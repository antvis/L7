import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/analysis/index.ts',
    'src/webmcp/index.ts',
    'src/loader/cog.ts',
    'src/loader/model.ts',
    'src/loader/point-cloud.ts',
  ],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: false,
  clean: true,
  target: 'es2020',
});
