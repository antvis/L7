import { mkdtemp, rm } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

export async function startBrowser() {
  // Vitest workers can start Vite concurrently from the same fixture root.
  const cacheDir = await mkdtemp(join(tmpdir(), 'l7-test-vite-'));
  const removeCache = () => rm(cacheDir, { recursive: true, force: true });
  const server = await createServer({
    configFile: false,
    cacheDir,
    logLevel: 'error',
    optimizeDeps: { exclude: ['maplibre-gl'] },
    resolve: {
      alias: {
        '@antv/l7': fileURLToPath(new URL('../../../src/index.ts', import.meta.url)),
      },
    },
    root: fileURLToPath(new URL('../fixture/', import.meta.url)),
    server: { host: '127.0.0.1', port: 0 },
  }).catch(async (error: unknown) => {
    await removeCache();
    throw error;
  });

  async function closeServer() {
    try {
      await server.close();
    } finally {
      await removeCache();
    }
  }

  try {
    await server.listen();
    const { port } = server.httpServer!.address() as AddressInfo;
    const browser = await chromium.launch({
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    return {
      browser,
      baseUrl: `http://127.0.0.1:${port}`,
      async close() {
        try {
          await browser.close();
        } finally {
          await closeServer();
        }
      },
    };
  } catch (error) {
    await closeServer();
    throw error;
  }
}
