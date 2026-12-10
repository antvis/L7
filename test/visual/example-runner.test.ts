import { readFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { createServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { createExampleDocument, getAMapRunnerUrl } from '../../site/utils/example-frame';
import { localExampleRunner } from '../../site/utils/local-example-runner.mjs';

const site = 'https://l7.antv.vision';
const runner = (await getAMapRunnerUrl(site))!;

describe('AMap example runner', () => {
  let browser: Browser;
  let runnerHtml: string;

  beforeAll(async () => {
    runnerHtml = await readFile(new URL('../../site/public/example-runner.html', import.meta.url), 'utf8');
    browser = await chromium.launch();
  });

  afterAll(async () => {
    await browser?.close();
  });

  async function openRunner(page: Page, editorOrigin: string, runnerUrl: URL) {
    const editor = `${editorOrigin}/example-editor-test`;
    await page.route(editor, (route) => route.fulfill({
      contentType: 'text/html',
      body: `<iframe sandbox="allow-scripts allow-same-origin" src="${runnerUrl.href}"></iframe>`,
    }));
    await page.route(runnerUrl.href, (route) => route.fulfill({ contentType: 'text/html', body: runnerHtml }));
    await page.goto(editor);
  }

  test('runs edited AMap code on a separate origin with same-origin access to SDK child frames', async () => {
    const page = await browser.newPage();
    try {
      await page.route('https://webapi.amap.com/maps?**', (route) => route.fulfill({
        contentType: 'text/javascript',
        body: `window.AMap = { Map(container) {
          const child = document.createElement('iframe');
          container.append(child);
          child.contentWindow.onresize = () => {};
          container.dataset.basemap = 'ready';
        } };`,
      }));
      await openRunner(page, site, runner);
      const html = createExampleDocument(`
        AMap.Map(document.getElementById('map'));
        document.body.dataset.editorIsolated = String(frameElement === null);
      `, {}, 1, { background: '#fff', requiresAMap: true, locale: 'en' });
      await page.evaluate(({ html, origin }) => {
        document.querySelector('iframe')!.contentWindow!.postMessage({ type: 'l7-example-run', run: 1, html }, origin);
      }, { html, origin: runner.origin });

      const frame = page.frameLocator('iframe');
      await frame.locator('#map[data-basemap="ready"]').waitFor({ timeout: 3000 });
      expect(await frame.locator('body').getAttribute('data-editor-isolated')).toBe('true');
      expect(await frame.locator('body').evaluate(() => location.origin)).toBe(runner.origin);
      expect(runner.origin).not.toBe(site);
    } finally {
      await page.close();
    }
  });

  test('keeps the local AMap hostname and serves the runner on a different port', async () => {
    const host = '127.0.0.1';
    const server = await createServer({
      configFile: false,
      root: fileURLToPath(new URL('./fixture/', import.meta.url)),
      server: { host, port: 0 },
      plugins: [localExampleRunner(fileURLToPath(new URL('../../site/', import.meta.url)), host)],
    });
    try {
      await server.listen();
      const editor = `http://${host}:${(server.httpServer!.address() as AddressInfo).port}`;
      const localRunner = (await getAMapRunnerUrl(editor))!;
      expect(localRunner.hostname).toBe(host);
      expect(localRunner.origin).not.toBe(editor);
      const response = await fetch(localRunner);
      expect(response.ok).toBe(true);
      expect(await response.text()).toContain(`<meta name="l7-editor-origin" content="${editor}">`);
      expect((await fetch(localRunner.origin)).status).toBe(404);
    } finally {
      await server.close();
    }
  });

  test.each([
    ['wrong editor origin', 'https://unrelated.example', runner],
    ['canonical site origin', runner.origin, new URL(runner.pathname, site)],
  ] as const)('does not run edited HTML on %s', async (_name, editorOrigin, runnerUrl) => {
    const page = await browser.newPage();
    try {
      await openRunner(page, editorOrigin, runnerUrl);
      const frame = page.frameLocator('iframe').locator('html');
      await frame.evaluate(() => {
        addEventListener('message', ({ data }) => {
          if (data === 'end-of-test') document.documentElement.dataset.received = 'true';
        });
      });
      await page.evaluate((origin) => {
        const target = document.querySelector('iframe')!.contentWindow!;
        target.postMessage({ type: 'l7-example-run', run: 1, html: '<p id="edited">Edited</p>' }, origin);
        target.postMessage('end-of-test', origin);
      }, runnerUrl.origin);
      await expect.poll(() => frame.getAttribute('data-received')).toBe('true');
      expect(await frame.locator('#edited').count()).toBe(0);
    } finally {
      await page.close();
    }
  });
});
