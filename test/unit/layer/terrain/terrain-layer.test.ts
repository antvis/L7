import { describe, expect, it } from 'vitest';
import { TerrainLayer } from '../../../../src/layer/terrain';
import { buildTerrainMesh, buildTerrainPositions } from '../../../../src/layer/utils/terrain';

const data = {
  bounds: [100, 20, 102, 22] as [number, number, number, number],
  width: 2,
  height: 2,
  elevations: [0, 10, 20, 30],
};

describe('TerrainLayer', () => {
  it('2x2 DEM 生成两个三角形', () => {
    expect(buildTerrainPositions(data)).toHaveLength(18);
    expect(buildTerrainMesh(data).uvs).toHaveLength(12);
    expect(Array.from(buildTerrainMesh(data).uvs.slice(0, 6))).toEqual([0, 0, 1, 0, 1, 1]);
  });

  it('支持预解码 DEM 网格', () => {
    const layer = new TerrainLayer({ data, elevationScale: 2 });
    expect(layer.id).toBe('terrain-layer');
    expect(layer.pickable).toBe(false);
  });

  it('支持已解码贴地影像', () => {
    const layer = new TerrainLayer({
      data,
      image: { width: 1, height: 1, pixels: [255, 0, 0, 255] },
    });
    expect(layer.id).toBe('terrain-layer');
  });
});
