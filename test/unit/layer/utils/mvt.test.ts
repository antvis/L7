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
});
