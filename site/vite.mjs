import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { build as bundle } from 'esbuild';
import { build, createServer, preview } from 'vite';
import { codeToHtml } from 'shiki';
import { generateDocumentation } from './utils/documentation.mjs';
import { generateExamples } from './utils/example-pages.mjs';
import { localExampleRunner } from './utils/local-example-runner.mjs';
import { generateSiteSeo } from './utils/seo.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const localL7Source = fileURLToPath(new URL('../src/', import.meta.url));
const l7Source = resolve(root, 'node_modules/@antv/l7/src');
const l7Entries = {
  '@antv/l7': resolve(localL7Source, 'index.ts'),
  '@antv/l7/loaders/cog': resolve(localL7Source, 'loader/cog.ts'),
  '@antv/l7/loaders/model': resolve(localL7Source, 'loader/model.ts'),
  '@antv/l7/loaders/point-cloud': resolve(localL7Source, 'loader/point-cloud.ts'),
};
const host = '127.0.0.1';
const proxy = {
  '^/mca/(?:map$|data/[a-zA-Z0-9_]+\\.(?:json|geojson)$|images/map/\\d{6}\\.png$|getInfo\\?code=\\d{6}&type=1$)': {
    target: 'http://xzqh.mca.gov.cn',
    changeOrigin: true,
    rewrite: (path) => path.slice(4),
    proxyTimeout: 12_000,
    configure(server) {
      server.on('proxyReq', (request) => {
        for (const name of request.getHeaderNames()) {
          if (!['host', 'accept', 'connection'].includes(name)) request.removeHeader(name);
        }
      });
      server.on('proxyRes', (response) => {
        delete response.headers['set-cookie'];
        // Demo previews run in a sandboxed iframe with an opaque origin.
        response.headers['access-control-allow-origin'] = '*';
      });
    },
  },
};
const { values: args } = parseArgs({ args: process.argv.slice(3), options: { port: { type: 'string' } } });
const port = args.port === undefined ? undefined : Number(args.port);
const docs = generateDocumentation(root);
const examples = generateExamples(root);
const seo = generateSiteSeo(root, [...docs.paths, ...examples.paths]);

const analyticsId = 'G-VNKSY21YXT';
const analyticsPlugin = {
  name: 'l7-google-analytics',
  apply: 'build',
  transformIndexHtml(_html, { path }) {
    if (path.endsWith('/examples/preview/index.html')) return;
    return [
      {
        tag: 'script',
        attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${analyticsId}` },
        injectTo: 'head',
      },
      {
        tag: 'script',
        children: `window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', '${analyticsId}');`,
        injectTo: 'head',
      },
    ];
  },
};

const engineId = 'virtual:l7-example-engine';
const enginePlugin = {
  name: 'l7-example-engine',
  configureServer(server) {
    server.watcher.add(localL7Source);
  },
  handleHotUpdate({ file, server }) {
    if (!file.startsWith(localL7Source)) return;
    const engine = server.moduleGraph.getModuleById('\0' + engineId);
    if (!engine) return;
    server.moduleGraph.invalidateModule(engine);
    server.ws.send({ type: 'full-reload' });
    return [];
  },
  resolveId(id) {
    if (id === engineId) return '\0' + id;
  },
  async load(id) {
    if (id !== '\0' + engineId) return;
    const sources = {};
    for (const [name, entry] of Object.entries(l7Entries)) {
      const { outputFiles } = await bundle({
        entryPoints: [entry],
        bundle: true,
        minify: true,
        write: false,
        format: 'esm',
        target: 'es2022',
        nodePaths: [resolve(root, 'node_modules')],
        loader: { '.wasm': 'dataurl' },
        logLevel: 'error',
      });
      sources[name] = outputFiles[0].text;
    }
    return 'export const engineSources = ' + JSON.stringify(sources);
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
  plugins: [docs.plugin, examples.plugin, seo.plugin, analyticsPlugin, enginePlugin, quickstartPlugin, localExampleRunner(root, host)],
  server: { host, port, proxy },
  preview: { host, port, proxy },
  resolve: { alias: { '@antv/l7': resolve(l7Source, 'index.ts') } },
  build: { rollupOptions: { input: [...seo.input, ...docs.input, ...examples.input] } },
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
