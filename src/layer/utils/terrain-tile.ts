import type { TerrainMesh } from './terrain';
import { ancestorTile, tileId, type Tile } from './tile';

const DIVISIONS = 32;
const SIDE = DIVISIONS + 3;

function terrainGrid(): { uvs: Float32Array; indices: Uint16Array } {
  const uvs = new Float32Array(SIDE * SIDE * 2);
  const indices = new Uint16Array((SIDE - 1) ** 2 * 6);
  let index = 0;
  for (let row = 0; row < SIDE; row++) {
    for (let column = 0; column < SIDE; column++) {
      const vertex = row * SIDE + column;
      uvs[vertex * 2] = Math.max(0, Math.min(DIVISIONS, column - 1)) / DIVISIONS;
      uvs[vertex * 2 + 1] = Math.max(0, Math.min(DIVISIONS, row - 1)) / DIVISIONS;
      if (row === SIDE - 1 || column === SIDE - 1) continue;
      indices.set([vertex, vertex + 1, vertex + SIDE + 1, vertex, vertex + SIDE + 1, vertex + SIDE], index);
      index += 6;
    }
  }
  return { uvs, indices };
}

const GRID = terrainGrid();

export function terrainTileOrigin({ z, x, y }: Tile): [number, number] {
  const size = 512 / 2 ** z;
  return [x * size, 512 - y * size];
}

/** Translate the projection in double precision before uploading the tile-local matrix. */
export function terrainTileMatrix(matrix: number[], tile: Tile): number[] {
  const [x, y] = terrainTileOrigin(tile);
  const translated = matrix.slice();
  for (let row = 0; row < 4; row++) {
    translated[12 + row] += matrix[row] * x + matrix[4 + row] * y;
  }
  return translated;
}

/** Interpolate the same triangles used by the mesh at a point inside the tile. */
export function terrainHeight(elevations: Float32Array, u: number, v: number): number {
  const x = u * DIVISIONS;
  const y = v * DIVISIONS;
  const column = Math.min(Math.floor(x), DIVISIONS - 1);
  const row = Math.min(Math.floor(y), DIVISIONS - 1);
  const dx = x - column;
  const dy = y - row;
  const index = row * (DIVISIONS + 1) + column;
  const topLeft = elevations[index];
  const bottomRight = elevations[index + DIVISIONS + 2];
  return dx >= dy
    ? (1 - dx) * topLeft + (dx - dy) * elevations[index + 1] + dy * bottomRight
    : (1 - dy) * topLeft + (dy - dx) * elevations[index + DIVISIONS + 1] + dx * bottomRight;
}

/** Read Terrarium heights at mesh vertices, accounting for pixel-center sampling. */
export function sampleTerrarium({ data, width, height }: ImageData): Float32Array {
  const elevations = new Float32Array((DIVISIONS + 1) ** 2);
  const sample = (x: number, y: number): number => {
    const i = (y * width + x) * 4;
    return data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
  };
  for (let row = 0; row <= DIVISIONS; row++) {
    const y = Math.max(0, Math.min(height - 1, row / DIVISIONS * height - 0.5));
    const y0 = Math.floor(y);
    const y1 = Math.min(height - 1, y0 + 1);
    const fy = y - y0;
    for (let column = 0; column <= DIVISIONS; column++) {
      const x = Math.max(0, Math.min(width - 1, column / DIVISIONS * width - 0.5));
      const x0 = Math.floor(x);
      const x1 = Math.min(width - 1, x0 + 1);
      const fx = x - x0;
      const top = sample(x0, y0) * (1 - fx) + sample(x1, y0) * fx;
      const bottom = sample(x0, y1) * (1 - fx) + sample(x1, y1) * fx;
      elevations[row * (DIVISIONS + 1) + column] = top * (1 - fy) + bottom * fy;
    }
  }
  return elevations;
}

/** The outside row duplicates the tile edge at a lower height to cover gaps. */
export function buildTerrainTileMesh(
  tile: Tile, elevations: Float32Array,
): TerrainMesh & { indices: Uint16Array; slopes: Float32Array } {
  const positions = new Float32Array(SIDE * SIDE * 3);
  const slopes = new Float32Array(SIDE * SIDE * 2);
  const tileSize = 512 / 2 ** tile.z;
  const step = tileSize / DIVISIONS;
  const skirt = Math.max(30, 160000 / 2 ** tile.z);
  const heightAt = (x: number, y: number): number => elevations[y * (DIVISIONS + 1) + x];
  for (let row = 0; row < SIDE; row++) {
    const y = Math.max(0, Math.min(DIVISIONS, row - 1));
    const v = y / DIVISIONS;
    const north = Math.max(0, y - 1);
    const south = Math.min(DIVISIONS, y + 1);
    for (let column = 0; column < SIDE; column++) {
      const x = Math.max(0, Math.min(DIVISIONS, column - 1));
      const u = x / DIVISIONS;
      const west = Math.max(0, x - 1);
      const east = Math.min(DIVISIONS, x + 1);
      const vertex = row * SIDE + column;
      const border = row === 0 || column === 0 || row === SIDE - 1 || column === SIDE - 1;
      positions[vertex * 3] = u * tileSize;
      positions[vertex * 3 + 1] = -v * tileSize;
      positions[vertex * 3 + 2] = heightAt(x, y) - (border ? skirt : 0);
      slopes[vertex * 2] = (heightAt(west, y) - heightAt(east, y)) / ((east - west) * step);
      slopes[vertex * 2 + 1] = (heightAt(x, south) - heightAt(x, north)) / ((south - north) * step);
    }
  }
  return { positions, slopes, ...GRID };
}

/** Loaded ancestor for each target tile, coarse tiles first. */
export interface TerrainTileSelection {
  tiles: Tile[];
  /** Ancestors covered by finer selected tiles; draw them as depth-free underlays. */
  underlays: Set<string>;
}

/**
 * Keep every target's finest loaded ancestor so partial detail stays visible while
 * coarser tiles load. Overlapping ancestors are returned coarse-first and must be
 * drawn as underlays beneath their selected descendants.
 */
export function selectTerrainTiles(
  target: Tile[], hasTile: (id: string) => boolean,
): TerrainTileSelection {
  const selected = new Map<string, Tile>();
  for (let tile of target) {
    while (true) {
      if (hasTile(tileId(tile))) {
        selected.set(tileId(tile), tile);
        break;
      }
      if (tile.z === 0) break;
      tile = ancestorTile(tile, tile.z - 1);
    }
  }
  const underlays = new Set<string>();
  for (const tile of selected.values()) {
    for (let z = tile.z - 1; z >= 0; z--) {
      const id = tileId(ancestorTile(tile, z));
      if (selected.has(id)) underlays.add(id);
    }
  }
  return { tiles: [...selected.values()].sort((a, b) => a.z - b.z), underlays };
}
