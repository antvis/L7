import type { TerrainData } from './cog';

/** 规则 DEM 网格 → 展开的三角形顶点 [lng, lat, elevation]。 */
export function buildTerrainPositions(data: TerrainData): Float32Array {
  const [west, south, east, north] = data.bounds;
  const positions = new Float32Array((data.width - 1) * (data.height - 1) * 6 * 3);
  let offset = 0;
  const write = (x: number, y: number): void => {
    positions[offset++] = west + (x / (data.width - 1)) * (east - west);
    positions[offset++] = north - (y / (data.height - 1)) * (north - south);
    positions[offset++] = data.elevations[y * data.width + x];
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
  return positions;
}
