import type { TerrainData } from './cog';

export interface TerrainMesh {
  positions: Float32Array;
  uvs: Float32Array;
}

/** 规则 DEM 网格 → 展开的三角形顶点与贴地纹理 UV。 */
export function buildTerrainMesh(data: TerrainData): TerrainMesh {
  const [west, south, east, north] = data.bounds;
  const positions = new Float32Array((data.width - 1) * (data.height - 1) * 6 * 3);
  const uvs = new Float32Array((data.width - 1) * (data.height - 1) * 6 * 2);
  let positionOffset = 0;
  let uvOffset = 0;
  const write = (x: number, y: number): void => {
    const u = x / (data.width - 1);
    const v = y / (data.height - 1);
    positions[positionOffset++] = west + u * (east - west);
    positions[positionOffset++] = north - v * (north - south);
    positions[positionOffset++] = data.elevations[y * data.width + x];
    uvs[uvOffset++] = u;
    uvs[uvOffset++] = v;
  };
  for (let y = 0; y < data.height - 1; y++) {
    for (let x = 0; x < data.width - 1; x++) {
      write(x, y);
      write(x + 1, y);
      write(x + 1, y + 1);
      write(x, y);
      write(x + 1, y + 1);
      write(x, y + 1);
    }
  }
  return { positions, uvs };
}

/** @deprecated 使用 buildTerrainMesh 获取位置与 UV。 */
export function buildTerrainPositions(data: TerrainData): Float32Array {
  return buildTerrainMesh(data).positions;
}
