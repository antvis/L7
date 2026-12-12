import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadImage } from '../../../../src/layer/utils/image';
import { MockImage } from '../../fixtures';

afterEach(() => vi.unstubAllGlobals());

describe('loadImage', () => {
  it('已取消的请求不设置远程图片地址', async () => {
    vi.stubGlobal('Image', MockImage);
    await expect(loadImage('/icon.png', AbortSignal.abort())).rejects.toMatchObject({ name: 'AbortError' });
    expect(MockImage.latest.src).toBe('');
    expect(MockImage.latest.crossOrigin).toBe('');
  });

  it('加载失败时清除回调并保留失败地址', async () => {
    vi.stubGlobal('Image', MockImage);
    const loading = loadImage('/invalid.png');
    const image = MockImage.latest;
    image.onerror?.();
    await expect(loading).rejects.toThrow('/invalid.png');
    expect(image.onload).toBeNull();
    expect(image.onerror).toBeNull();
  });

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
