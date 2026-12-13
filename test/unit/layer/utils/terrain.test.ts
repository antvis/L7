import { describe, expect, it } from 'vitest';
import { buildTerrainMesh } from '../../../../src/layer/utils/terrain';

const data = {
  bounds: [100, 20, 102, 22] as [number, number, number, number],
  width: 2,
  height: 2,
  elevations: [0, 10, 20, 30],
};

describe('buildTerrainMesh', () => {
  it('2x2 DEM 生成两个三角形', () => {
    const { positions, uvs } = buildTerrainMesh(data);
    expect(positions).toHaveLength(18);
    expect(uvs).toHaveLength(12);
    expect(Array.from(uvs.slice(0, 6))).toEqual([0, 0, 1, 0, 1, 1]);
  });
});
