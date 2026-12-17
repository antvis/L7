import { describe, expect, it } from 'vitest';
import { buildTerrainTileMesh, sampleTerrarium, selectTerrainTiles, terrainHeight } from '../../../../src/layer/utils/terrain-tile';
import { tileId } from '../../../../src/layer/utils/tile';

describe('terrain tiles', () => {
  it('decodes Terrarium meters and aligns the mesh midpoint with the imagery row', () => {
    const elevations = sampleTerrarium({
      width: 2,
      height: 2,
      colorSpace: 'srgb',
      data: new Uint8ClampedArray([
        127, 255, 128, 255, 128, 1, 0, 255,
        128, 2, 0, 255, 128, 3, 0, 255,
      ]),
    });
    expect(elevations[0]).toBe(-0.5);
    expect(elevations.at(-1)).toBe(3);
    const mesh = buildTerrainTileMesh({ z: 2, x: 1, y: 0 }, elevations);
    const center = 17 * 35 + 17;
    expect(Array.from(mesh.uvs.slice(center * 2, center * 2 + 2))).toEqual([0.5, 0.5]);
    expect(Array.from(mesh.positions.slice(center * 3, center * 3 + 2))).toEqual([64, -64]);
    expect(mesh.positions[center * 3 + 2]).toBe(1.375);
    expect(terrainHeight(elevations, 0.5, 0.5)).toBe(1.375);
    expect(mesh.positions[2]).toBeLessThan(elevations[0]);
  });

  it('keeps loaded detail visible while a parent covers the remaining target, including wrapped worlds', () => {
    const targets = [{ z: 2, x: -2, y: 0 }, { z: 2, x: -1, y: 0 }, { z: 2, x: 0, y: 0 }];
    const loaded = new Set(['1/-1/0', '2/-2/0', '2/0/0']);
    const selected = () => selectTerrainTiles(targets, (id) => loaded.has(id));
    expect(selected().tiles.map(tileId)).toEqual(['1/-1/0', '2/-2/0', '2/0/0']);
    expect([...selected().underlays]).toEqual(['1/-1/0']);
    loaded.add('2/-1/0');
    expect(selected().tiles.map(tileId)).toEqual(['2/-2/0', '2/-1/0', '2/0/0']);
    expect(selected().underlays.size).toBe(0);
  });
});
