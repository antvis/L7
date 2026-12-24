import { describe, expect, expectTypeOf, it } from 'vitest';
import type {
  ClusterLayerSpec, ColumnLayerSpec, GridLayerSpec, HexagonLayerSpec, PolygonLayerSpec,
} from '../../../src';
import { createLayer, LAYER_TYPES, type LayerConfig } from '../../../src/layer/factory';
import { ArcLayer } from '../../../src/layer/arc';
import { WindLayer } from '../../../src/layer/wind';
import { ColumnLayer } from '../../../src/layer/column';
import { TripsLayer } from '../../../src/layer/trips';
import { ModelLayer } from '../../../src/layer/model';
import { PointCloudLayer } from '../../../src/layer/point-cloud';

import { LineLayer } from '../../../src/layer/line';
import { PolygonLayer } from '../../../src/layer/polygon';
import { S2Layer } from '../../../src/layer/s2';
import { GridLayer } from '../../../src/layer/grid';
import { HexagonLayer } from '../../../src/layer/hexagon';
import { ClusterLayer } from '../../../src/layer/cluster';
import { BitmapLayer } from '../../../src/layer/bitmap';
import { IconLayer } from '../../../src/layer/icon';
import { TextLayer } from '../../../src/layer/text';
import { RasterTileLayer } from '../../../src/layer/raster-tile';
import { CogLayer } from '../../../src/layer/cog';
import { TerrainLayer } from '../../../src/layer/terrain';
import { TerrainTileLayer } from '../../../src/layer/terrain-tile';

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

const polygons = {
  type: 'FeatureCollection',
  features: [{
    geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [0, 2], [0, 0]]] },
  }],
} satisfies Extract<LayerConfig, { type: 'polygon' }>['data'];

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
  it('matches polygon outline types in serializable cluster, column, grid and hexagon specs', () => {
    type OutlineOptions = 'stroke' | 'strokeWidth';
    type PolygonOutline = Pick<PolygonLayerSpec, OutlineOptions>;
    expectTypeOf<Pick<ClusterLayerSpec, OutlineOptions>>().toEqualTypeOf<PolygonOutline>();
    expectTypeOf<Pick<ColumnLayerSpec, OutlineOptions>>().toEqualTypeOf<PolygonOutline>();
    expectTypeOf<Pick<GridLayerSpec, OutlineOptions>>().toEqualTypeOf<PolygonOutline>();
    expectTypeOf<Pick<HexagonLayerSpec, OutlineOptions>>().toEqualTypeOf<PolygonOutline>();
  });

  it.each(['point', 'column'] as const)('%s 拒绝 Polygon 几何', async (type) => {
    await expect(createLayer({
      id: 'wrong-geometry', type,
      data: {
        type: 'FeatureCollection',
        features: [{ geometry: { type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] } }],
      },
    })).rejects.toThrow('Expected Point geometry');
  });

  it('公开唯一 canonical type 清单供 UI / Schema / AI 工具消费', () => {
    expect(LAYER_TYPES).toEqual([
      'point',
      'line',
      'arc',
      'polygon',
      's2',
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

  const xyz = '/tiles/{z}/{x}/{y}.png';
  it.each([
    [{ type: 'line', data: lines }, LineLayer],
    [{ type: 'polygon', data: polygons }, PolygonLayer],
    [{ type: 's2', field: 'token', data: [{ token: '80858004' }] }, S2Layer],
    [{ type: 'grid', data: points }, GridLayer],
    [{ type: 'hexagon', data: points }, HexagonLayer],
    [{ type: 'cluster', data: points }, ClusterLayer],
    [{ type: 'bitmap', image: '/overlay.png', bounds: [0, 0, 2, 2] as [number, number, number, number] }, BitmapLayer],
    [{ type: 'icon', data: points, iconUrl: '/icon.png' }, IconLayer],
    [{ type: 'text', data: points, text: '城市' }, TextLayer],
    [{ type: 'raster-tile', data: xyz }, RasterTileLayer],
    [{ type: 'cog', data: '/raster.tif' }, CogLayer],
    [{ type: 'terrain', data: '/elevation.tif' }, TerrainLayer],
    [{ type: 'terrain-tile', data: xyz }, TerrainTileLayer],
  ] as const)('构建配置中的 %j', async (config, LayerClass) => {
    const layer = await createLayer({ id: 'configured-layer', ...config });
    expect(layer).toBeInstanceOf(LayerClass);
    expect(layer.id).toBe('configured-layer');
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
        features: ([
          [100, 20],
          [102, 20],
          [100, 22],
          [102, 22],
        ] satisfies [number, number][]).map((coordinates) => ({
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
    ).rejects.toThrow('Layer config requires a non-empty id');
    await expect(
      createLayer({ id: 'unknown-layer', type: 'scatter', data: points } as never),
    ).rejects.toThrow('Unsupported layer.type');
  });
});
