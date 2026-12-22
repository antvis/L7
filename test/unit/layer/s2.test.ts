import { describe, expect, it } from 'vitest';
import type { S2LayerSpec } from '../../../src';
import { createLayer } from '../../../src/layer';
import { readPolygons } from '../../../src/layer/utils';
import { parseS2Id, s2CellRing } from '../../../src/layer/utils/s2';
import { getProperties } from '../../../src/utils';

describe('S2 cells', () => {
  it('parses uint64 IDs without rounding and makes string encodings explicit', () => {
    const id = 9260948963425517569n;
    expect(parseS2Id('8085800400000001', 'token')).toBe(id);
    expect(parseS2Id(id.toString(), 'uint64')).toBe(id);
    expect(parseS2Id(id, 'token')).toBe(id);
    expect(parseS2Id(Number(id), 'uint64')).toBeUndefined();
    expect(parseS2Id('1', 'token')).toBe(0x1000000000000000n);
    expect(parseS2Id('1', 'uint64')).toBe(1n);
    expect(parseS2Id(1, 'token')).toBe(1n);
  });

  it.each(['0', '2', 'd', 'not-a-token'])('rejects invalid token %s', (token) => {
    // Face 0's root is 1. Token 2 has an odd level marker; d has an invalid face.
    expect(parseS2Id(token, 'token')).toBeUndefined();
  });

  it('matches reference S2 vertices down to a leaf cell', () => {
    const corners = [
      [-122.36176184523384, 37.79457739301645],
      [-122.36176184523384, 37.79457732030314],
      [-122.3617617587711, 37.7945773468362],
      [-122.3617617587711, 37.79457741954952],
    ];
    const ring = s2CellRing(0x8085800400000001n);
    expect(ring).toHaveLength(5);
    corners.forEach(([lng, lat], index) => {
      expect(ring[index][0]).toBeCloseTo(lng, 12);
      expect(ring[index][1]).toBeCloseTo(lat, 12);
    });
    expect(ring[4]).toEqual(ring[0]);
  });

  it('samples the curved edge of a coarse cell', () => {
    const ring = s2CellRing(0x1000000000000000n);
    expect(ring[0][1]).toBeCloseTo(-35.26438968);
    expect(ring[32]).toEqual([0, -45]);
  });
});

describe('S2 layer configuration', () => {
  it('resolves a callback against the original rows and keeps styling properties', async () => {
    const config = {
      id: 's2', type: 's2', field: 'cell', data: [{ cell: '80858004', value: 42 }],
    } satisfies S2LayerSpec;
    const byColumn = await createLayer(config);
    const byCallback = await createLayer({
      ...config,
      idFormat: 'uint64',
      data: [{ metadata: { cell: '9260948963425517568' }, value: 42 }],
      field: (row) => (row.metadata as { cell: string }).cell,
      fill: { field: 'value', scale: { type: 'linear', range: ['#fff', '#000'] } },
    });
    expect(byCallback.getFeatureId?.(0)).toBe('80858004');
    expect(getProperties(byCallback.data!, 0)?.value).toBe(42);
    expect(readPolygons(byCallback.data!)).toEqual(readPolygons(byColumn.data!));
  });

  it('reports which row has an invalid ID', async () => {
    await expect(createLayer({
      id: 's2', type: 's2', field: 'cell', data: [{ cell: 1n }, { cell: '0' }],
    })).rejects.toThrow('Invalid S2 cell ID at row 1');
  });
});
