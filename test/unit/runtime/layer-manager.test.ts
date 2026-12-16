import { describe, expect, it, vi } from 'vitest';
import type { Layer, LayerContext } from '../../../src/layer';
import { LayerManager } from '../../../src/runtime';

const context = {
  device: {} as LayerContext['device'],
  viewport: {} as LayerContext['viewport'],
  invalidate: vi.fn(),
};

function layerStub(id: string, build: Layer['build'] = vi.fn()): Layer {
  return {
    id,
    visible: true,
    pickable: false,
    build,
    draw: vi.fn(),
    pick: vi.fn(() => null),
    destroy: vi.fn(),
  };
}

function managerStub(invalidate = vi.fn(), beforeDestroy = vi.fn()): LayerManager {
  return new LayerManager({
    ready: async () => {},
    context: () => context,
    invalidate,
    beforeDestroy,
  });
}

describe('LayerManager', () => {
  it('按添加顺序构建，图层就绪后请求渲染', async () => {
    let releaseFirst = (): void => {};
    const first = layerStub('first', vi.fn(() => new Promise<void>((resolve) => { releaseFirst = resolve; })));
    const second = layerStub('second');
    const invalidate = vi.fn();
    const manager = managerStub(invalidate);

    const firstResult = manager.add(first);
    const secondResult = manager.add(second);
    await vi.waitFor(() => expect(first.build).toHaveBeenCalledWith(context, expect.any(AbortSignal)));
    expect(second.build).not.toHaveBeenCalled();
    expect(invalidate).not.toHaveBeenCalled();
    releaseFirst();
    await Promise.all([firstResult, secondResult]);

    expect(second.build).toHaveBeenCalledOnce();
    expect(invalidate).toHaveBeenCalledTimes(2);
  });

  it('只更新显示参数时不重建类式图层', async () => {
    const layer = layerStub('layer');
    const manager = managerStub();
    await manager.add(layer, { zIndex: 1, minVisibleZoom: 2 });
    vi.mocked(layer.build).mockClear();

    const result = await manager.update('layer', { zIndex: 3, minVisibleZoom: 4 });

    expect(result).toBe(layer);
    expect(layer.build).not.toHaveBeenCalled();
    expect(manager.visible(3)).toEqual([]);
    expect(manager.visible(4)).toEqual([layer]);
  });

  it('替换前的通知移除了图层时放弃更新', async () => {
    const beforeDestroy = vi.fn();
    const manager = managerStub(vi.fn(), beforeDestroy);
    await manager.add({ id: 'tiles', type: 'mvt', data: '/tiles/{z}/{x}/{y}.pbf' });
    beforeDestroy.mockImplementationOnce(() => { manager.remove('tiles'); });

    await expect(manager.update('tiles', { data: '/new/{z}/{x}/{y}.pbf' }))
      .rejects.toThrow('Layer removed before update completed');
    expect(manager.get('tiles')).toBeUndefined();
  });

  it('构建失败时销毁候选图层且不加入列表', async () => {
    const error = new Error('build failed');
    const layer = layerStub('layer', () => { throw error; });
    const manager = managerStub();

    await expect(manager.add(layer)).rejects.toBe(error);

    expect(layer.destroy).toHaveBeenCalledTimes(1);
    expect(manager.get('layer')).toBeUndefined();
  });

  it('单层移除时发送通知，批量销毁时直接释放图层', async () => {
    const beforeDestroy = vi.fn();
    const first = layerStub('first');
    const second = layerStub('second');
    const manager = managerStub(vi.fn(), beforeDestroy);
    await manager.add(first);
    await manager.add(second);

    expect(manager.remove('first')).toBe(true);
    manager.destroy();

    expect(beforeDestroy.mock.calls).toEqual([[first]]);
    expect(first.destroy).toHaveBeenCalledTimes(1);
    expect(second.destroy).toHaveBeenCalledTimes(1);
  });

  it('销毁时中止正在构建的图层', async () => {
    let buildSignal: AbortSignal | undefined;
    const layer = layerStub('layer', (_context, signal) => new Promise<void>((_resolve, reject) => {
      buildSignal = signal;
      signal?.addEventListener('abort', () => reject(signal.reason));
    }));
    const manager = managerStub();
    const result = manager.add(layer);
    await vi.waitFor(() => expect(buildSignal).toBeDefined());

    manager.destroy();

    await expect(result).rejects.toBeDefined();
    expect(buildSignal?.aborted).toBe(true);
    expect(layer.destroy).toHaveBeenCalledTimes(1);
  });
});
