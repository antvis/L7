import { describe, expect, it } from 'vitest';
import type { S2LayerSpec } from '../../../src';
import { createLayer } from '../../../src/layer';
import { S2Layer } from '../../../src/layer/s2';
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

  it.each(['80858004f', '1.5', '18446744073709551616'])('rejects invalid uint64 string %s', (value) => {
    expect(parseS2Id(value, 'uint64')).toBeUndefined();
  });

  it.each([
    ['1', -45, -1], ['3', 45, -1], ['5', 45, 1],
    ['7', 135, 1], ['9', -135, 1], ['b', -135, -1],
  ] as const)('projects the first corner of cube face %s', (token, longitude, sign) => {
    const ring = s2CellRing(parseS2Id(token, 'token')!);
    expect(ring[0][0]).toBe(longitude);
    expect(ring[0][1]).toBeCloseTo(sign * 35.26438968, 8);
    expect(ring.at(-1)).toEqual(ring[0]);
  });

  it.each([['5', 90], ['b', -90]] as const)('closes polar root cell %s around its pole', (token, latitude) => {
    const ring = s2CellRing(parseS2Id(token, 'token')!);
    const [end, start] = ring.slice(-3, -1);
    expect([end[1], start[1]]).toEqual([latitude, latitude]);
    expect(Math.abs(end[0] - start[0])).toBe(360);
    expect(ring.at(-1)).toEqual(ring[0]);
  });

  it.each([['44', 90], ['a4', -90]] as const)('keeps the incident meridians of pole-touching cell %s', (token, latitude) => {
    const ring = s2CellRing(parseS2Id(token, 'token')!);
    const poles = ring.filter((point) => point[1] === latitude);
    expect(poles).toHaveLength(2);
    expect(Math.abs(poles[0][0] - poles[1][0])).toBe(90);
  });

  it('keeps the center of a non-polar cube face at the equator', () => {
    const ring = s2CellRing(parseS2Id('04', 'token')!);
    expect(ring.filter(([longitude, latitude]) => longitude === 0 && latitude === 0)).toHaveLength(1);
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
  it('uses the default layer ID and preserves an unsigned cell ID for picking', () => {
    const layer = new S2Layer([{ cell: 9260948963425517569n }], { field: 'cell' });
    expect(layer.id).toBe('s2-layer');
    expect(layer.getFeatureId(0)).toBe('8085800400000001');
    expect(getProperties(layer.data, 0)?.cell).toBe('9260948963425517569');
  });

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
