import { test } from 'vitest';
import { visualCaseNames } from './fixture/cases';
import { startBrowser } from './utils';

/**
 * DO NOT add new visual tests here.
 * This test is only for rendering all visual examples and capturing screenshots from `test/visual/fixture/cases`.
 */
test('renders all visual examples', async () => {
  const { browser, baseUrl, close } = await startBrowser();
  try {
    const page = await browser.newPage({
      deviceScaleFactor: 1,
      viewport: { width: 800, height: 600 },
    });
    const example = page.locator('main [data-basemap-ready="true"][data-visual-ready="true"]');

    for (const name of visualCaseNames) {
      await page.goto(`${baseUrl}/?case=${name}`);
      await example.waitFor();
      if (process.env.CAPTURE_SCREENSHOTS === '1') {
        await example.screenshot({
          animations: 'disabled',
          path: `test-results/visual/screenshots/${name}.png`,
        });
      }
    }
  } finally {
    await close();
  }
}, 120_000);
