import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

export async function startBrowser() {
  const server = await createServer({
    configFile: false,
    logLevel: 'error',
    optimizeDeps: { exclude: ['maplibre-gl'] },
    resolve: {
      alias: {
        '@antv/l7': fileURLToPath(new URL('../../../src/index.ts', import.meta.url)),
      },
    },
    root: fileURLToPath(new URL('../fixture/', import.meta.url)),
    server: { host: '127.0.0.1', port: 0 },
  });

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
        await browser.close();
        await server.close();
      },
    };
  } catch (error) {
    await server.close();
    throw error;
  }
}
