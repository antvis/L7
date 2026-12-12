import { describe, expect, it } from 'vitest';
import { createLayer, LAYER_TYPES } from '../../../src/layer/factory';
import { ArcLayer } from '../../../src/layer/arc';
import { WindLayer } from '../../../src/layer/wind';
import { ColumnLayer } from '../../../src/layer/column';
import { TripsLayer } from '../../../src/layer/trips';
import { ModelLayer } from '../../../src/layer/model';
import { PointCloudLayer } from '../../../src/layer/point-cloud';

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
  it.each(['point', 'column'] as const)('%s 拒绝 Polygon 几何', async (type) => {
    await expect(createLayer({
      id: 'wrong-geometry', type,
      data: {
        type: 'FeatureCollection',
        features: [{ geometry: { type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] } }],
      },
    })).rejects.toThrow('需要 Point 几何');
  });

  it('公开唯一 canonical type 清单供 UI / Schema / AI 工具消费', () => {
    expect(LAYER_TYPES).toEqual([
      'point',
      'line',
      'arc',
      'polygon',
      'heatmap',
      'wind',
      'grid',
      'hexagon',
      'cluster',
      'bitmap',
      'icon',
      'text',
      'mask',
      'raster-tile',
      'mvt',
      'cog',
      'trips',
      'column',
      'terrain',
      'terrain-tile',
      'model',
      'point-cloud',
    ]);
    expect(Object.isFrozen(LAYER_TYPES)).toBe(true);
  });

  it('保留必填 id，并支持 AI field/scale 通道', async () => {
    const layer = await createLayer({
      id: 'ai-points',
      type: 'point',
      data: points,
      pickable: true,
      radius: {
        field: 'value',
        scale: { type: 'sqrt', domain: [0, 100], range: [2, 10], clamp: true },
      },
      fill: { value: '#ff0000' },
    });
    expect(layer.id).toBe('ai-points');
    expect(layer.pickable).toBe(true);
  });

  it('arc 使用独立 ArcLayer', async () => {
    const layer = await createLayer({
      id: 'great-circle-route',
      type: 'arc',
      data: lines,
      strokeWidth: 2,
    });
    expect(layer).toBeInstanceOf(ArcLayer);
    expect(layer.id).toBe('great-circle-route');
  });

  it('wind 使用 Point 数据中的 u/v 分量', async () => {
    const layer = await createLayer({
      id: 'wind-field',
      type: 'wind',
      data: {
        type: 'FeatureCollection',
        features: [
          [100, 20],
          [102, 20],
          [100, 22],
          [102, 22],
        ].map((coordinates) => ({
          type: 'Feature' as const,
          geometry: { type: 'Point' as const, coordinates },
          properties: { u: 4, v: 2 },
        })),
      },
    });
    expect(layer).toBeInstanceOf(WindLayer);
  });

  it('polygon / heatmap 使用无歧义 canonical type', async () => {
    const heatmap = await createLayer({
      id: 'density',
      type: 'heatmap',
      data: points,
      weight: { field: 'value' },
    });
    expect(heatmap.id).toBe('density');
    expect(heatmap.pickable).toBe(false);
  });

  it('动态与 3D 配置创建对应图层', async () => {
    const trips = await createLayer({
      id: 'trips',
      type: 'trips',
      data: {
        type: 'FeatureCollection',
        features: [
          {
            geometry: { type: 'LineString', coordinates: [[100, 20], [110, 30]] },
            properties: { timestamps: [0, 1] },
          },
        ],
      },
    });
    const column = await createLayer({
      id: 'columns',
      type: 'column',
      data: points,
      elevation: { field: 'value' },
      radius: 50,
    });
    expect(trips).toBeInstanceOf(TripsLayer);
    expect(column).toBeInstanceOf(ColumnLayer);
  });

  it('model 创建地图锚定模型图层', async () => {
    const layer = await createLayer({
      id: 'landmark',
      type: 'model',
      data: { primitives: [{ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] }] },
      coordinates: [121.5, 31.2],
      scale: 100,
    });
    expect(layer).toBeInstanceOf(ModelLayer);
  });

  it('point-cloud 创建单 buffer 点云图层', async () => {
    const layer = await createLayer({
      id: 'lidar',
      type: 'point-cloud',
      data: { positions: [0, 0, 0, 1, 2, 3] },
      coordinates: [121.5, 31.2],
    });
    expect(layer).toBeInstanceOf(PointCloudLayer);
    expect(layer.id).toBe('lidar');
  });

  it('运行时拒绝缺失 id 或未知 type 的 AI/JSON 配置', async () => {
    await expect(
      createLayer({ type: 'point', data: points } as never),
    ).rejects.toThrow('非空 id');
    await expect(
      createLayer({ id: 'unknown-layer', type: 'scatter', data: points } as never),
    ).rejects.toThrow('不支持的 layer.type');
  });
});
