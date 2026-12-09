import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { expect } from 'vitest';

export interface ScreenshotOptions {
  maxDiffPixelRatio?: number;
  threshold?: number;
}

declare module 'vitest' {
  interface Assertion<T> {
    toMatchScreenshot(name: string, options?: ScreenshotOptions): T extends Buffer ? void : never;
  }
}

const baselineDirectory = resolve('test/visual/screenshots');
const resultDirectory = resolve('test-results/visual');

function writeResult(name: string, suffix: string, image: Buffer): string {
  mkdirSync(resultDirectory, { recursive: true });
  const path = resolve(resultDirectory, `${name.replace(/\.png$/, '')}-${suffix}.png`);
  writeFileSync(path, image);
  return path;
}

export function setupScreenshotMatcher(): void {
  expect.extend({
    toMatchScreenshot(received: Buffer, name: string, options: ScreenshotOptions = {}) {
      const baselinePath = resolve(baselineDirectory, name);
      mkdirSync(baselineDirectory, { recursive: true });

      // CI saves every screenshot here for VisualCI, which shows the ones that changed.
      if (process.env.VISUALCI_SCREENSHOTS) {
        mkdirSync(process.env.VISUALCI_SCREENSHOTS, { recursive: true });
        writeFileSync(resolve(process.env.VISUALCI_SCREENSHOTS, name), received);
      }

      if (process.env.UPDATE_SCREENSHOTS === '1') {
        writeFileSync(baselinePath, received);
        return {
          pass: true,
          message: () => `expected ${name} not to match its updated baseline`,
        };
      }

      if (!existsSync(baselinePath)) {
        writeFileSync(baselinePath, received);
        return {
          pass: false,
          message: () => `Screenshot baseline created at ${baselinePath}; review it and rerun the test`,
        };
      }

      const actual = PNG.sync.read(received);
      const expected = PNG.sync.read(readFileSync(baselinePath));

      if (actual.width !== expected.width || actual.height !== expected.height) {
        const actualPath = writeResult(name, 'actual', received);
        return {
          pass: false,
          message: () =>
            `Screenshot ${name} has size ${actual.width}x${actual.height}, expected ${expected.width}x${expected.height}\nActual: ${actualPath}`,
        };
      }

      const diff = new PNG({ width: actual.width, height: actual.height });
      const diffPixels = pixelmatch(actual.data, expected.data, diff.data, actual.width, actual.height, {
        threshold: options.threshold ?? 0.1,
      });
      const diffRatio = diffPixels / (actual.width * actual.height);
      const pass = diffRatio <= (options.maxDiffPixelRatio ?? 0);

      if (pass) {
        return {
          pass: true,
          message: () => `expected ${name} not to match its baseline`,
        };
      }

      const actualPath = writeResult(name, 'actual', received);
      const diffPath = writeResult(name, 'diff', PNG.sync.write(diff));
      return {
        pass: false,
        message: () =>
          `Screenshot ${name} differs from its baseline by ${diffPixels} pixels (${diffRatio.toFixed(6)})\nActual: ${actualPath}\nDiff: ${diffPath}`,
      };
    },
  });
}
