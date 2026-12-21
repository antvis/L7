import { build } from 'vite';

const outDir = process.argv[2] ?? 'dist';
const libraries = [
  { entry: 'src/index.ts', name: 'L7', file: 'l7.min.js' },
  { entry: 'src/analysis/index.ts', name: 'L7Analysis', file: 'l7-analysis.min.js' },
  { entry: 'src/loader/cog.ts', name: 'L7LoaderCOG', file: 'l7-loaders-cog.min.js' },
  {
    entry: 'src/loader/model.ts', name: 'L7LoaderModel', file: 'l7-loaders-model.min.js',
    rollupOptions: {
      // Exclude luma.gl core API from the bundle and use the global __lumaCore instead
      // For internal use by L7, using the global __lumaCore instead of bundling it
      // To reduce bundle size of l7.min.js
      external: ['@luma.gl/core/api'],
      output: { globals: { '@luma.gl/core/api': 'L7.__lumaCore' } },
    },
  },
  { entry: 'src/loader/point-cloud.ts', name: 'L7LoaderPointCloud', file: 'l7-loaders-point-cloud.min.js' },
];

for (const { entry, name, file, rollupOptions } of libraries) {
  await build({
    configFile: false,
    build: {
      target: 'es2020',
      outDir,
      emptyOutDir: false,
      minify: 'esbuild',
      rollupOptions,
      lib: {
        entry,
        name,
        formats: ['umd'],
        fileName: () => file,
      },
    },
  });
}
