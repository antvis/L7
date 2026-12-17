import { describe, expect, it } from 'vitest';
import { decodeMvtTile } from '../../../../src/layer/utils/mvt';
import { makeMvtTile } from '../../fixtures/utils';

describe('decodeMvtTile', () => {
  it('空 PBF 解码为空分组', () => {
    expect(decodeMvtTile(new Uint8Array(), { z: 0, x: 0, y: 0 })).toEqual({
      points: [],
      lines: [],
      polygons: [],
    });
  });

  it('按 source layer 过滤，解码并归一化点线面', () => {
    const bytes = makeMvtTile();
    const tileId = { x: 0, y: 0, z: 0 };
    expect(decodeMvtTile(bytes, tileId, ['missing'])).toEqual({ points: [], lines: [], polygons: [] });

    const groups = decodeMvtTile(bytes, tileId, ['missing', 'districts']);
    expect(groups.points.map(({ geometry }) => geometry.type)).toEqual(['Point', 'Point']);
    expect(groups.lines.map(({ geometry }) => geometry.type)).toEqual(['MultiLineString']);
    expect(groups.polygons.map(({ geometry }) => geometry.type)).toEqual(['MultiPolygon']);
    expect(groups.points[1].properties).toEqual({ id: 1, sourceLayer: 'districts' });
    expect(decodeMvtTile(bytes, tileId)).toEqual(groups);
  });

  it('filters features by source properties and layer before grouping', () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const groups = decodeMvtTile(bytes, { x: 0, y: 0, z: 0 }, undefined, { districts: 'code' },
      (properties, sourceLayer) => sourceLayer === 'districts' && properties.code === 'area-code',
    );
    expect(groups.points).toEqual([]);
    expect(groups.lines).toEqual([]);
    expect(groups.polygons.map(({ id }) => id)).toEqual([JSON.stringify(['districts', 'area-code'])]);
  });

  it('按 source layer 提取属性 ID，缺失属性的要素不使用临时行号', () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const groups = decodeMvtTile(bytes, { x: 0, y: 0, z: 0 }, undefined, { districts: 'code' });
    expect(groups.polygons[0].id).toBe(JSON.stringify(['districts', 'area-code']));
    expect(groups.points[0].id).toBeUndefined();
    expect(groups.lines[0].id).toBeUndefined();
  });

  it('归一化 Point、MultiLineString 与 MultiPolygon 几何', () => {
    const groups = decodeMvtTile(makeMvtTile({ includeOtherTypes: true }), { x: 0, y: 0, z: 0 });
    const byId = (features: typeof groups.points) => new Map(
      features.map((feature) => [feature.properties.id as number, feature]),
    );
    const points = byId(groups.points);
    const lines = byId(groups.lines);
    const polygons = byId(groups.polygons);

    expect(points.get(6)!.geometry).toEqual({ type: 'Point', coordinates: [-178.59375, 84.92832092949962] });
    expect(lines.get(5)!.geometry).toEqual({
      type: 'MultiLineString',
      coordinates: [
        [[-151.875, 81.92318632602198], [-151.875, 75.14077784070429]],
        [[-148.359375, 81.92318632602198], [-148.359375, 75.14077784070429]],
      ],
    });
    expect(polygons.get(4)!.geometry.type).toBe('MultiPolygon');
    expect(polygons.get(4)!.geometry.coordinates).toHaveLength(2);
    // 未归一化分支的要素保持原类型：MultiPoint 拆分、LineString/Polygon 升级。
    expect(points.get(1)!.geometry.type).toBe('Point');
    expect(lines.get(2)!.geometry.type).toBe('MultiLineString');
    expect(polygons.get(3)!.geometry.type).toBe('MultiPolygon');
  });
});
