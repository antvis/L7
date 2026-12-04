import { type AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { chromium, type Browser, type Page } from 'playwright';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { setupScreenshotMatcher } from './utils';

setupScreenshotMatcher();

const visualCases = [
  { name: 'line', hash: '#/line' },
  { name: 'polygon', hash: '#/polygon' },
  { name: 'arc', hash: '#/arc' },
  { name: 'heatmap', hash: '#/heatmap' },
  { name: 'grid', hash: '#/grid' },
  { name: 'hexagon', hash: '#/hexagon' },
  { name: 'cluster', hash: '#/cluster' },
  { name: 'bitmap', hash: '#/bitmap' },
  { name: 'icon', hash: '#/icon' },
  { name: 'text', hash: '#/text' },
  { name: 'mask', hash: '#/mask' },
  { name: 'cog', hash: '#/cog' },
  { name: 'trips', hash: '#/trips' },
  { name: 'column', hash: '#/column' },
  { name: 'terrain', hash: '#/terrain' },
] as const;

describe.sequential('example visual regression', () => {
  let browser: Browser;
  let page: Page;
  let server: ViteDevServer;
  let baseUrl: string;

  beforeAll(async () => {
    const root = fileURLToPath(new URL('../../examples/', import.meta.url));
    server = await createServer({
      configFile: false,
      logLevel: 'error',
      optimizeDeps: { exclude: ['maplibre-gl'] },
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          '@antv/l7': fileURLToPath(new URL('../../src/index.ts', import.meta.url)),
        },
      },
      root,
      server: { host: '127.0.0.1', port: 0 },
    });
    await server.listen();
    const address = server.httpServer!.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;

    browser = await chromium.launch({
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    page = await browser.newPage({
      deviceScaleFactor: 1,
      viewport: { width: 800, height: 600 },
    });
  }, 30_000);

  afterAll(async () => {
    await page?.close();
    await browser?.close();
    await server?.close();
  });

  test.each(visualCases)('renders the $name example', async ({ name, hash }) => {
    await page.goto(`${baseUrl}/?visual-test=1&case=${name}${hash}`);
    const example = page.locator(
      'main [data-basemap-ready="true"][data-visual-ready="true"]',
    );
    await example.waitFor();
    const actual = await example.screenshot({ animations: 'disabled' });

    expect(actual).toMatchScreenshot(`${name}.png`, {
      maxDiffPixelRatio: 0.001,
    });
  }, 30_000);
});
