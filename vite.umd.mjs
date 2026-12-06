import { build } from 'vite';

await build({
  configFile: false,
  build: {
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: false,
    minify: 'esbuild',
    lib: {
      entry: 'src/index.ts',
      name: 'L7',
      formats: ['umd'],
      fileName: () => 'l7.min.js',
    },
  },
});
