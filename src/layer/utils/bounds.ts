/** Raw 2D coordinate bounding box: [minX, minY, maxX, maxY]. */
export type Bounds = [number, number, number, number];

type Coordinate = readonly [number, number, ...number[]];
export type CoordinateTree = readonly Coordinate[] | readonly CoordinateTree[];

function extendBounds(bounds: Bounds, coordinates: CoordinateTree): void {
  for (let i = 0; i < coordinates.length; i++) {
    const item = coordinates[i];
    if (item.length === 0) continue;
    if (typeof item[0] === 'number') {
      const x = item[0];
      const y = (item as Coordinate)[1];
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      if (x < bounds[0]) bounds[0] = x;
      if (y < bounds[1]) bounds[1] = y;
      if (x > bounds[2]) bounds[2] = x;
      if (y > bounds[3]) bounds[3] = y;
    } else {
      extendBounds(bounds, item as CoordinateTree);
    }
  }
}

/** Computes the raw [minX, minY, maxX, maxY] extent of nested 2D/3D coordinates, or null when empty. */
export function coordinateBounds(coordinates: CoordinateTree): Bounds | null {
  const bounds: Bounds = [Infinity, Infinity, -Infinity, -Infinity];
  extendBounds(bounds, coordinates);
  return bounds[0] <= bounds[2] ? bounds : null;
}
