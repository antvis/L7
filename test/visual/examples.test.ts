import { type AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { visualCaseNames } from './fixture/cases';
import { setupScreenshotMatcher } from './utils';

setupScreenshotMatcher();

describe.sequential('visual regression', () => {
  let browser: Browser;
  let page: Page;
  let server: ViteDevServer;
  let baseUrl: string;

  beforeAll(async () => {
    const root = fileURLToPath(new URL('./fixture/', import.meta.url));
    server = await createServer({
      configFile: false,
      logLevel: 'error',
      optimizeDeps: { exclude: ['maplibre-gl'] },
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

  test.each(visualCaseNames)('renders the %s case', async (name) => {
    await page.goto(`${baseUrl}/?case=${name}`);
    const example = page.locator(
      'main [data-basemap-ready="true"][data-visual-ready="true"]',
    );
    await example.waitFor();
    const actual = await example.screenshot({ animations: 'disabled' });
    const isPointCloud = name === 'point-cloud' || name === 'point-cloud-lod';

    expect(actual).toMatchScreenshot(`${name}.png`, {
      maxDiffPixelRatio: isPointCloud ? 0.01 : 0.001,
    });
  }, 30_000);
});
