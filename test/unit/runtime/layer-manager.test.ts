import { describe, expect, it, vi } from 'vitest';
import { NullDevice } from '@luma.gl/core/test-utils';
import { CartesianViewport, WebMercatorViewport } from '../../../src/engine';
import type { Layer, LayerContext } from '../../../src/layer';
import { LayerManager } from '../../../src/runtime';
import type { TileLoader } from '../../../src/source';
import { makeMvtTile } from '../fixtures/utils';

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

  it('配置式图层只从配置读取显示参数', async () => {
    const manager = managerStub();
    const config = {
      id: 'tiles', type: 'mvt', data: { tiles: '/tiles/{z}/{x}/{y}.pbf' },
      zIndex: 2, minVisibleZoom: 4, maxVisibleZoom: 6,
    } as const;
    const custom = layerStub('custom');
    await expect(manager.add(config, { minVisibleZoom: 0 }))
      .rejects.toThrow('Set display options directly on the layer config');

    const tiles = await manager.add(config);
    await manager.add(custom, { zIndex: 1 });

    expect(manager.visible(3)).toEqual([custom]);
    expect(manager.visible(4)).toEqual([custom, tiles]);
    expect(manager.visible(6)).toEqual([custom, tiles]);
    expect(manager.visible(7)).toEqual([custom]);
  });

  it.each(['loaded', 'in-flight'])('keeps a %s MVT tile when updating a drawing layer', async (state) => {
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidate = vi.fn();
    const manager = new LayerManager({ ready: async () => {}, context: () => ({ device, viewport, invalidate }), invalidate });
    let finish!: () => void;
    const load = vi.fn<TileLoader<Uint8Array>>(() => new Promise((resolve) => {
      finish = () => resolve(makeMvtTile());
    }));
    const pass = device.beginRenderPass({});
    try {
      const layer = await manager.add({ id: 'roads', type: 'mvt', data: { tiles: load }, pickable: true });
      invalidate.mockClear();
      layer.draw(pass, viewport);
      if (state === 'loaded') {
        finish();
        await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      }

      const restyled = await manager.update('roads', { line: { stroke: '#eeeeee', strokeWidth: 4 } });
      expect(load.mock.calls[0][1].aborted).toBe(false);
      if (state === 'in-flight') {
        invalidate.mockClear();
        finish();
        await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      }
      restyled.draw(pass, viewport);
      expect(restyled.pick([225, 200], viewport)).not.toBeNull();
      expect(load).toHaveBeenCalledOnce();
    } finally {
      pass.end();
      manager.destroy();
      device.destroy();
    }
  });

  it('柱高更新从当前帧继续，拾取跟随过渡后的高度', async () => {
    const device = new NullDevice({});
    const viewport = new CartesianViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 60 }, 400, 300, 1);
    const invalidate = vi.fn();
    const manager = new LayerManager({
      ready: async () => {},
      context: () => ({ device, viewport, invalidate }),
      invalidate,
    });
    const pass = device.beginRenderPass({});
    const now = vi.spyOn(performance, 'now').mockReturnValue(0);
    const low = viewport.project([0, 0], 30);
    const high = viewport.project([0, 0], 70);
    try {
      let layer = await manager.add({
        id: 'columns', type: 'column', radius: 4, elevation: 100,
        data: { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] } }] },
        transitions: { elevationScale: { from: 0, duration: 1000 } },
      });
      layer.draw(pass, viewport);
      expect(layer.pick(low, viewport)).toBeNull();
      now.mockReturnValue(500);
      layer.draw(pass, viewport);
      expect(layer.pick(low, viewport)).toBe(0);
      expect(layer.pick(high, viewport)).toBeNull();

      expect(await manager.update('columns', { elevationScale: 2 })).toBe(layer);
      layer.draw(pass, viewport);
      expect(layer.pick(low, viewport)).toBe(0);
      expect(layer.pick(high, viewport)).toBeNull();
      layer = await manager.update('columns', { fill: '#ff0000' });
      now.mockReturnValue(1500);
      invalidate.mockClear();
      layer.draw(pass, viewport);
      expect(layer.pick(high, viewport)).toBe(0);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      now.mockRestore();
      pass.end();
      manager.destroy();
      device.destroy();
    }
  });

  it('替换前的通知移除了图层时放弃更新', async () => {
    const beforeDestroy = vi.fn();
    const manager = managerStub(vi.fn(), beforeDestroy);
    await manager.add({ id: 'tiles', type: 'mvt', data: { tiles: '/tiles/{z}/{x}/{y}.pbf' } });
    beforeDestroy.mockImplementationOnce(() => { manager.remove('tiles'); });

    await expect(manager.update('tiles', { data: { tiles: '/new/{z}/{x}/{y}.pbf' } }))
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
