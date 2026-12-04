import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadImage } from '../../../../src/layer/utils/image';

class MockImage {
  static latest: MockImage;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  crossOrigin = '';
  src = '';

  constructor() {
    MockImage.latest = this;
  }
}

afterEach(() => vi.unstubAllGlobals());

describe('loadImage', () => {
  it('取消请求时清空图片地址并返回 AbortError', async () => {
    vi.stubGlobal('Image', MockImage);
    const controller = new AbortController();
    const loading = loadImage('https://example.com/icon.png', controller.signal);

    controller.abort();

    await expect(loading).rejects.toMatchObject({ name: 'AbortError' });
    expect(MockImage.latest.src).toBe('');
    expect(MockImage.latest.onload).toBeNull();
    expect(MockImage.latest.onerror).toBeNull();
  });
});
