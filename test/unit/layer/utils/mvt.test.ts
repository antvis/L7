import { PbfWriter } from 'pbf';
import { describe, expect, it } from 'vitest';
import { decodeMvtTile, selectMvtFeatures } from '../../../../src/layer/utils/mvt';
import { makeMvtTile } from '../../fixtures/utils';

describe('decodeMvtTile', () => {
  it('decodes an empty PBF without source layers', () => {
    expect(decodeMvtTile(new Uint8Array(), { z: 0, x: 0, y: 0 }).size).toBe(0);
  });

  it('按 source layer 过滤，解码并归一化点线面', () => {
    const bytes = makeMvtTile();
    const tileId = { x: 0, y: 0, z: 0 };
    const decoded = decodeMvtTile(bytes, tileId);
    expect(selectMvtFeatures(decoded, ['missing'])).toEqual({ points: [], lines: [], polygons: [] });

    const groups = selectMvtFeatures(decoded, ['missing', 'districts']);
    expect(groups.points.map(({ geometry }) => geometry.type)).toEqual(['MultiPoint']);
    expect(groups.lines.map(({ geometry }) => geometry.type)).toEqual(['LineString']);
    expect(groups.polygons.map(({ geometry }) => geometry.type)).toEqual(['Polygon']);
    expect(groups.points[0].properties).toEqual({ id: 1, sourceLayer: 'districts' });
    expect(selectMvtFeatures(decoded)).toEqual(groups);
  });

  it('filters features by source properties and layer before grouping', () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const decoded = decodeMvtTile(bytes, { x: 0, y: 0, z: 0 }, { districts: 'code' });
    const groups = selectMvtFeatures(decoded, undefined,
      (properties, sourceLayer) => sourceLayer === 'districts' && properties.code === 'area-code' && !('id' in properties),
    );
    expect(groups.points).toEqual([]);
    expect(groups.lines).toEqual([]);
    expect(groups.polygons.map(({ id }) => id)).toEqual([JSON.stringify(['districts', 'area-code'])]);
  });

  it('keeps raw properties for filtering without letting them overwrite feature metadata', () => {
    const writer = new PbfWriter();
    writer.writeMessage(3, (_, layer) => {
      layer.writeStringField(1, 'roads');
      layer.writeStringField(3, 'sourceLayer');
      layer.writeStringField(3, 'id');
      layer.writeMessage(4, (_, value) => value.writeStringField(1, 'custom-layer'), undefined);
      layer.writeMessage(4, (_, value) => value.writeStringField(1, 'custom-id'), undefined);
      layer.writeMessage(2, (_, feature) => {
        feature.writeVarintField(1, 1);
        feature.writePackedVarint(2, [0, 0, 1, 1]);
        feature.writeVarintField(3, 1);
        feature.writePackedVarint(4, [9, 200, 200]);
      }, undefined);
    }, undefined);
    const tile = decodeMvtTile(writer.finish(), { z: 0, x: 0, y: 0 }, 'id');
    const groups = selectMvtFeatures(tile, ['roads'], (properties) =>
      properties.id === 'custom-id' && properties.sourceLayer === 'custom-layer');

    expect(groups.points[0]?.id).toBe(JSON.stringify(['roads', 'custom-id']));
    expect(groups.points[0]?.properties).toEqual({ sourceLayer: 'roads', id: 1 });
  });

  it('按 source layer 提取属性 ID，缺失属性的要素不使用临时行号', () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const groups = selectMvtFeatures(decodeMvtTile(bytes, { x: 0, y: 0, z: 0 }, { districts: 'code' }));
    expect(groups.polygons[0].id).toBe(JSON.stringify(['districts', 'area-code']));
    expect(groups.points[0].id).toBeUndefined();
    expect(groups.lines[0].id).toBeUndefined();
  });

  it('scopes raw IDs to one tile and promoted IDs to the source layer', () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const raw = [0, 1].map((x) => selectMvtFeatures(decodeMvtTile(bytes, { x, y: 0, z: 1 })).polygons[0].id);
    expect(raw[0]).toBeDefined();
    expect(raw[1]).toBeDefined();
    expect(raw[0]).not.toBe(raw[1]);

    const promoted = [0, 1].map((x) => selectMvtFeatures(decodeMvtTile(bytes, { x, y: 0, z: 1 }, 'code')).polygons[0].id);
    expect(promoted[0]).toBeDefined();
    expect(promoted[0]).toBe(promoted[1]);
  });

  it('preserves Point, MultiLineString and MultiPolygon geometry', () => {
    const groups = selectMvtFeatures(decodeMvtTile(makeMvtTile({ includeOtherTypes: true }), { x: 0, y: 0, z: 0 }));
    const byId = (features: typeof groups.points) => new Map(
      features.map((feature) => [feature.properties?.id as number, feature]),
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
    expect(points.get(1)!.geometry.type).toBe('MultiPoint');
    expect(lines.get(2)!.geometry.type).toBe('LineString');
    expect(polygons.get(3)!.geometry.type).toBe('Polygon');
  });
});
