import { build } from 'vite';

const libraries = [
  { entry: 'src/index.ts', name: 'L7', file: 'l7.min.js' },
  { entry: 'src/analysis/index.ts', name: 'L7Analysis', file: 'l7-analysis.min.js' },
];

for (const { entry, name, file } of libraries) {
  await build({
    configFile: false,
    build: {
      target: 'es2020',
      outDir: 'dist',
      emptyOutDir: false,
      minify: 'esbuild',
      lib: {
        entry,
        name,
        formats: ['umd'],
        fileName: () => file,
      },
    },
  });
}
