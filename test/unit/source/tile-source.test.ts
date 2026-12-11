import { setImmediate } from 'node:timers/promises';
import { describe, expect, it, vi } from 'vitest';
import { TileSource } from '../../../src/source';

describe('TileSource', () => {
  it('合并同一瓦片的并发请求并在完成后请求渲染', async () => {
    const invalidate = vi.fn();
    const load = vi.fn(async (id: string) => id);
    const source = new TileSource({ maxCacheSize: 2, load, invalidate });

    source.ensure('tile');
    source.ensure('tile');

    await vi.waitFor(() => expect(invalidate).toHaveBeenCalledTimes(1));
    expect(load).toHaveBeenCalledTimes(1);
    expect(source.get('tile')).toBe('tile');
  });

  it('取消不可见请求且不会让旧请求覆盖新请求', async () => {
    const pending: Array<{
      signal: AbortSignal;
      resolve(value: string): void;
    }> = [];
    const load = vi.fn((_id: string, signal: AbortSignal) => new Promise<string>((resolve) => {
      pending.push({ signal, resolve });
    }));
    const invalidate = vi.fn();
    const source = new TileSource({ maxCacheSize: 2, cancelInvisibleRequests: true, load, invalidate });

    source.setVisible(['tile']);
    source.ensure('tile');
    source.setVisible([]);
    expect(pending[0].signal.aborted).toBe(true);

    source.setVisible(['tile']);
    source.ensure('tile');
    pending[0].resolve('old');
    await setImmediate();
    source.ensure('tile');

    expect(load).toHaveBeenCalledTimes(2);
    expect(source.has('tile')).toBe(false);
    pending[1].resolve('new');
    await vi.waitFor(() => expect(source.has('tile')).toBe(true));
    expect(source.get('tile')).toBe('new');
    expect(invalidate).toHaveBeenCalledTimes(1);
  });

  it('限制并发并在瓦片失败后通知调用方补充请求', async () => {
    const invalidate = vi.fn();
    const load = vi.fn(async (id: string) => {
      if (id === 'failed') throw new Error('unavailable');
      return id;
    });
    const source = new TileSource({ maxCacheSize: 2, maxConcurrentRequests: 1, load, invalidate });

    source.ensure('failed');
    source.ensure('next');
    expect(load).toHaveBeenCalledTimes(1);
    await setImmediate();
    expect(invalidate).toHaveBeenCalledTimes(1);

    source.ensure('next');
    await setImmediate();
    expect(source.has('next')).toBe(true);
    expect(invalidate).toHaveBeenCalledTimes(2);
  });

  it('保留可见瓦片，按最近使用顺序淘汰其余瓦片', async () => {
    const source = new TileSource({
      maxCacheSize: 2,
      load: async (id) => id,
      invalidate: vi.fn(),
    });

    const ids = ['a', 'b', 'c'];
    source.setVisible(ids);
    for (const id of ids) source.ensure(id);
    await vi.waitFor(() => expect(source.has('c')).toBe(true));
    source.get('a');
    source.setVisible(['b']);

    expect(source.has('a')).toBe(true);
    expect(source.has('b')).toBe(true);
    expect(source.has('c')).toBe(false);
  });

  it('清空时中止请求并移除缓存', async () => {
    let signal: AbortSignal | undefined;
    const source = new TileSource({
      maxCacheSize: 2,
      load: (id, nextSignal) => {
        if (id === 'cached') return Promise.resolve(id);
        signal = nextSignal;
        return new Promise<string>(() => {});
      },
      invalidate: vi.fn(),
    });
    source.ensure('cached');
    await vi.waitFor(() => expect(source.has('cached')).toBe(true));
    source.ensure('pending');

    source.clear();

    expect(signal?.aborted).toBe(true);
    expect(source.has('cached')).toBe(false);
  });
});
