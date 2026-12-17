import type { Feature, MultiPoint } from 'geojson';
import { describe, expect, it, vi } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point, rectangle } from '../fixtures';

function geojsonUrl(data: unknown): string {
  return `data:application/geo+json,${encodeURIComponent(JSON.stringify(data))}`;
}

describe('analysis data input', () => {
  it('accepts the same GeoJSON inline, as UTF-8 bytes, and from a URL', async () => {
    const { data } = input(point(0, 0, { name: 'cafe' }));
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const inline = await analyze({ type: 'buffer', source: { data }, distance: 500 });

    for (const encoded of [bytes, geojsonUrl(data)]) {
      const buffered = await analyze({ type: 'buffer', source: { data: encoded }, distance: 500 });
      expect(buffered).toEqual(inline);
    }
  });

  it('reports a failed HTTP response instead of parsing it as GeoJSON', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 404 }));

    try {
      await expect(analyze({
        type: 'buffer', source: { data: '/stations.geojson' }, distance: 500,
      })).rejects.toThrow('GeoJSON request failed: 404');
    } finally {
      fetch.mockRestore();
    }
  });

  it('requires a feature collection and rejects unsupported geometry collections', async () => {
    await expect(analyze({
      type: 'area', source: { data: geojsonUrl(rectangle(0, 0, 1, 1)) },
    })).rejects.toThrow('Expected a GeoJSON FeatureCollection');

    const collection = input({
      type: 'Feature', properties: {}, geometry: { type: 'GeometryCollection', geometries: [] },
    });
    await expect(analyze({ type: 'area', source: collection })).rejects.toThrow('GeometryCollection is not supported');
  });

  it('skips null geometry, expands MultiPoint, and preserves usable coordinates and attributes', async () => {
    const track: Feature<MultiPoint> = {
      type: 'Feature',
      properties: { name: 'track' },
      geometry: { type: 'MultiPoint', coordinates: [[1, 1, 5], [2, 2, 10]] },
    };
    const anonymous: Feature<MultiPoint> = {
      type: 'Feature',
      properties: null,
      geometry: { type: 'MultiPoint', coordinates: [[3, 3]] },
    };
    const data = {
      type: 'FeatureCollection',
      features: [
        track,
        anonymous,
        { ...point(4, 4, null), id: 'station' },
        { type: 'Feature', properties: {}, geometry: null },
      ],
    };
    const { data: selected } = await analyze({
      type: 'filter-within',
      points: { data: geojsonUrl(data) },
      polygons: input(rectangle(0, 0, 5, 5)),
    });

    expect(selected.features).toEqual([
      { ...point(1, 1, { name: 'track' }), geometry: { type: 'Point', coordinates: [1, 1, 5] } },
      { ...point(2, 2, { name: 'track' }), geometry: { type: 'Point', coordinates: [2, 2, 10] } },
      point(3, 3),
      { ...point(4, 4), id: 'station' },
    ]);
  });
});
