import { describe, expect, it } from 'vitest';
import { createLayer, LAYER_TYPES } from '../../src/layer/factory';
import { LineLayer } from '../../src/layer/line';

const points = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [100, 20] as [number, number] },
      properties: { value: 25 },
    },
  ],
};

const lines = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      geometry: {
        type: 'LineString' as const,
        coordinates: [[100, 20], [110, 30]] as [number, number][],
      },
    },
  ],
};

describe('canonical LayerConfig factory', () => {
  it('公开唯一 canonical type 清单供 UI / Schema / AI 工具消费', () => {
    expect(LAYER_TYPES).toEqual([
      'point',
      'line',
      'arc',
      'polygon',
      'heatmap',
      'grid',
      'hexagon',
      'cluster',
      'bitmap',
      'icon',
      'text',
      'mask',
      'raster-tile',
    ]);
    expect(Object.isFrozen(LAYER_TYPES)).toBe(true);
  });

  it('保留必填 id，并支持 AI field/scale 通道', async () => {
    const layer = await createLayer({
      id: 'ai-points',
      type: 'point',
      data: points,
      pickable: true,
      getRadius: {
        field: 'value',
        scale: { type: 'sqrt', domain: [0, 100], range: [2, 10], clamp: true },
      },
      getFillColor: { value: '#ff0000' },
    });
    expect(layer.id).toBe('ai-points');
    expect(layer.pickable).toBe(true);
  });

  it('arc 是独立 canonical type，并复用大圆 LineLayer 内核', async () => {
    const layer = await createLayer({
      id: 'great-circle-route',
      type: 'arc',
      data: lines,
      getWidth: 2,
    });
    expect(layer).toBeInstanceOf(LineLayer);
    expect(layer.id).toBe('great-circle-route');
  });

  it('polygon / heatmap 使用无歧义 canonical type', async () => {
    const heatmap = await createLayer({
      id: 'density',
      type: 'heatmap',
      data: points,
      getWeight: { field: 'value' },
    });
    expect(heatmap.id).toBe('density');
    expect(heatmap.pickable).toBe(false);
  });

  it('运行时拒绝缺失 id 或未知 type 的 AI/JSON 配置', async () => {
    await expect(
      createLayer({ type: 'point', data: points } as never),
    ).rejects.toThrow('非空 id');
    await expect(
      createLayer({ id: 'unknown-layer', type: 'scatter', data: points } as never),
    ).rejects.toThrow('不支持的 layer.type');
  });

  it('运行时拒绝 canonical type 搭配旧字段，避免配置被静默忽略', async () => {
    await expect(
      createLayer({ id: 'legacy-size', type: 'point', data: points, size: 10 } as never),
    ).rejects.toThrow('getRadius');
    await expect(
      createLayer({ id: 'ambiguous-line', type: 'line', data: lines, curve: 'great-circle' } as never),
    ).rejects.toThrow("type: 'arc'");
  });
});
