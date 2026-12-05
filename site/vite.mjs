import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { build as bundle } from 'esbuild';
import { build, createServer, preview } from 'vite';
import { codeToHtml } from 'shiki';
import { generateDocumentation } from './utils/documentation.mjs';
import { generateExamples } from './utils/example-pages.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const l7Entry = resolve(root, 'node_modules/@antv/l7/src/index.ts');
const host = '127.0.0.1';
const pages = ['', 'blog/'];
const docs = generateDocumentation(root);
const examples = generateExamples(root);
const input = ['', 'zh/'].flatMap((locale) =>
  pages.map((page) => resolve(root, `${locale}${page}index.html`)),
);

const engineId = 'virtual:l7-example-engine';
const enginePlugin = {
  name: 'l7-example-engine',
  resolveId(id) {
    if (id === engineId) return '\0' + id;
  },
  async load(id) {
    if (id !== '\0' + engineId) return;
    const { outputFiles } = await bundle({
      entryPoints: [l7Entry],
      bundle: true,
      minify: true,
      write: false,
      format: 'esm',
      target: 'es2022',
      loader: { '.wasm': 'dataurl' },
      logLevel: 'error',
    });
    return 'export const engineSource = ' + JSON.stringify(outputFiles[0].text);
  },
};

const quickstartId = 'virtual:l7-home-quickstart';
const quickstartPath = resolve(root, 'content/home-quickstart.ts');
const quickstartPlugin = {
  name: 'l7-home-quickstart',
  resolveId(id) {
    if (id === quickstartId) return '\0' + id;
  },
  async load(id) {
    if (id !== '\0' + quickstartId) return;
    this.addWatchFile(quickstartPath);
    const code = await readFile(quickstartPath, 'utf8');
    const html = await codeToHtml(code.trimEnd(), {
      lang: 'typescript',
      theme: 'github-dark',
      transformers: [{ pre(node) { delete node.properties.style; } }],
    });
    return 'export const quickstartHtml = ' + JSON.stringify(html);
  },
};

const config = {
  root,
  appType: 'mpa',
  plugins: [docs.plugin, examples.plugin, enginePlugin, quickstartPlugin],
  server: { host },
  preview: { host },
  resolve: { alias: { '@antv/l7': l7Entry } },
  build: { rollupOptions: { input: [...input, ...docs.input, ...examples.input] } },
};

switch (process.argv[2]) {
  case 'dev': {
    const server = await createServer(config);
    await server.listen();
    server.printUrls();
    break;
  }
  case 'build':
    await build(config);
    break;
  case 'preview':
    (await preview(config)).printUrls();
    break;
}
