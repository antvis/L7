import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { build as bundle } from 'esbuild';
import { build, createServer, preview } from 'vite';
import { codeToHtml } from 'shiki';
import { generateBlog } from './utils/blog.mjs';
import { generateDocumentation } from './utils/documentation.mjs';
import { generateExamples } from './utils/example-pages.mjs';
import { localExampleRunner } from './utils/local-example-runner.mjs';
import { generateSiteSeo } from './utils/seo.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const localL7Source = fileURLToPath(new URL('../src/', import.meta.url));
const l7Source = resolve(root, 'node_modules/@antv/l7/src');
const host = '127.0.0.1';
const { values: args } = parseArgs({ args: process.argv.slice(3), options: { port: { type: 'string' } } });
const port = args.port === undefined ? undefined : Number(args.port);
const docs = generateDocumentation(root);
const examples = generateExamples(root);
const blog = generateBlog(root);
const mapPaths = ['/maps/jiangshan/', '/maps/sushi/'];
const seo = generateSiteSeo(root, [...docs.paths, ...examples.paths, ...blog.paths, ...mapPaths]);

const analyticsId = 'G-VNKSY21YXT';
const analyticsPlugin = {
  name: 'l7-google-analytics',
  apply: 'build',
  transformIndexHtml() {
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
const analysisId = 'virtual:l7-example-analysis';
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
    const analysis = server.moduleGraph.getModuleById('\0' + analysisId);
    if (analysis) server.moduleGraph.invalidateModule(analysis);
    server.ws.send({ type: 'full-reload' });
    return [];
  },
  resolveId(id) {
    if (id === engineId || id === analysisId) return '\0' + id;
  },
  async load(id) {
    const analysis = id === '\0' + analysisId;
    if (!analysis && id !== '\0' + engineId) return;
    const { outputFiles } = await bundle({
      entryPoints: [resolve(localL7Source, analysis ? 'analysis/index.ts' : 'index.ts')],
      inject: analysis ? [] : ['cog', 'model', 'point-cloud'].map((name) => resolve(localL7Source, `loader/${name}.ts`)),
      bundle: true,
      minify: true,
      write: false,
      format: 'esm',
      target: 'es2022',
      nodePaths: [resolve(root, 'node_modules')],
      loader: { '.wasm': 'dataurl' },
      logLevel: 'error',
    });
    return 'export const engineSource = ' + JSON.stringify(outputFiles[0].text);
  },
};

const quickstartId = 'virtual:l7-home-quickstart';
const quickstartPath = resolve(root, 'content/home-quickstart.ts');
const renderQuickstart = async () => {
  const code = await readFile(quickstartPath, 'utf8');
  return codeToHtml(code.trimEnd(), {
    lang: 'typescript',
    theme: 'github-dark',
    transformers: [{ pre(node) { delete node.properties.style; } }],
  });
};
const quickstartPlugin = {
  name: 'l7-home-quickstart',
  resolveId(id) {
    if (id === quickstartId) return '\0' + id;
  },
  async load(id) {
    if (id !== '\0' + quickstartId) return;
    this.addWatchFile(quickstartPath);
    return 'export const quickstartHtml = ' + JSON.stringify(await renderQuickstart());
  },
};

async function bundleHome() {
  const quickstartHtml = await renderQuickstart();
  const { outputFiles } = await bundle({
    entryPoints: [resolve(root, 'utils/home-ssr.ts')],
    bundle: true,
    format: 'esm',
    target: 'es2022',
    write: false,
    plugins: [
      {
        name: 'l7-home-ssr-quickstart',
        setup(build) {
          build.onResolve({ filter: /^virtual:l7-home-quickstart$/ }, () => ({ path: quickstartId, namespace: 'l7-quickstart' }));
          build.onLoad({ filter: /.*/, namespace: 'l7-quickstart' }, () => ({
            contents: 'export const quickstartHtml = ' + JSON.stringify(quickstartHtml),
            loader: 'js',
          }));
        },
      },
    ],
    logLevel: 'error',
  });
  return import(
    'data:text/javascript;base64,' + Buffer.from(outputFiles[0].text).toString('base64')
  );
}

const homePages = new Map([
  [resolve(root, 'index.html'), 'en'],
  [resolve(root, 'zh/index.html'), 'zh'],
]);
let builtHome;
const homeSsrPlugin = {
  name: 'l7-home-ssr',
  async transformIndexHtml(html, { filename, server }) {
    const locale = homePages.get(resolve(filename));
    if (!locale) return html;
    const { renderHome } = await (server ? bundleHome() : (builtHome ??= bundleHome()));
    return html.replace('<div id="site"></div>', () => `<div id="site">${renderHome(locale)}</div>`);
  },
};

const config = {
  root,
  appType: 'mpa',
  plugins: [docs.plugin, examples.plugin, blog.plugin, seo.plugin, analyticsPlugin, enginePlugin, quickstartPlugin, homeSsrPlugin, localExampleRunner(root, host)],
  server: { host, port },
  preview: { host, port },
  resolve: { alias: {
    '@antv/l7/analysis': resolve(l7Source, 'analysis/index.ts'),
    '@antv/l7': resolve(l7Source, 'index.ts'),
  } },
  build: { rollupOptions: { input: [...seo.input, ...docs.input, ...examples.input, ...blog.input, ...mapPaths.map((path) => resolve(root, `.${path}index.html`))] } },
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
