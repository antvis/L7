import { build } from 'vite';

const outDir = process.argv[2] ?? 'dist';
// Exclude luma.gl API from the bundle and use the global __lumaXXX instead, to avoid multiple instances
// For internal use by L7, using the global __lumaXXX instead of bundling it
// To reduce bundle size of l7.min.js
const modelGlobals = {
  '@luma.gl/core/api': 'L7.__lumaCore',
  '@luma.gl/shaders/glsl': 'L7.__lumaGlsl',
  '@luma.gl/shaders/wgsl': 'L7.__lumaWgsl',
};
const libraries = [
  { entry: 'src/index.ts', name: 'L7', file: 'l7.min.js' },
  { entry: 'src/analysis/index.ts', name: 'L7Analysis', file: 'l7-analysis.min.js' },
  { entry: 'src/loader/cog.ts', name: 'L7LoaderCOG', file: 'l7-loaders-cog.min.js' },
  {
    entry: 'src/loader/model.ts', name: 'L7LoaderModel', file: 'l7-loaders-model.min.js',
    rollupOptions: {
      external: Object.keys(modelGlobals),
      output: { globals: modelGlobals },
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
