import { booleanPointInPolygon } from '@turf/boolean-point-in-polygon';
import type { AnalysisFeature, AnalysisOptions, PolygonFeature, Position } from '../types';
import { polygons, readPair, result } from '../utils';

/** Sorted fractions of the segment at which it meets a mask edge. */
function cutsAlong([ax, ay]: Position, [bx, by]: Position, rings: Position[][]): number[] {
  const dx = bx - ax;
  const dy = by - ay;
  const west = Math.min(ax, bx);
  const east = Math.max(ax, bx);
  const south = Math.min(ay, by);
  const north = Math.max(ay, by);
  const cuts: number[] = [];

  for (const ring of rings) {
    for (let index = 1; index < ring.length; index++) {
      const p = ring[index - 1];
      const q = ring[index];
      const px = p[0];
      const py = p[1];
      const qx = q[0];
      const qy = q[1];
      if ((px < west && qx < west) || (px > east && qx > east) ||
          (py < south && qy < south) || (py > north && qy > north)) continue;

      // An edge along the segment needs no cut of its own: the edges next to it meet the segment at its ends.
      const cross = dx * (qy - py) - dy * (qx - px);
      if (cross === 0) continue;

      const cut = ((px - ax) * (qy - py) - (py - ay) * (qx - px)) / cross;
      const edge = ((px - ax) * dy - (py - ay) * dx) / cross;
      // Tolerate rounding where the line passes through a mask vertex. An extra cut does no harm.
      if (Math.abs(cut - 0.5) <= 0.5 + 1e-9 && Math.abs(edge - 0.5) <= 0.5 + 1e-9) {
        cuts.push(Math.max(0, Math.min(1, cut)));
      }
    }
  }

  return cuts.sort((a, b) => a - b);
}

function clippedLine(
  geometry: Extract<AnalysisFeature['geometry'], { type: 'LineString' | 'MultiLineString' }>,
  mask: PolygonFeature['geometry'],
) {
  const paths = geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates;
  const rings = mask.type === 'Polygon' ? mask.coordinates : mask.coordinates.flat();

  return paths.flatMap((path) => {
    const parts: Position[][] = [];
    let inside: boolean | undefined;
    let joined = false;

    for (let index = 1; index < path.length; index++) {
      const [ax, ay] = path[index - 1];
      const [bx, by] = path[index];
      if (ax === bx && ay === by) continue;

      const at = (t: number): Position => (t === 1 ? [bx, by] : [ax + (bx - ax) * t, ay + (by - ay) * t]);
      const add = (start: number, end: number) => {
        if (end - start < 1e-12) return;
        // The line stays on one side of the boundary until the next cut, so one midpoint is enough.
        inside ??= booleanPointInPolygon(at((start + end) / 2), mask);
        if (inside) {
          if (!joined) parts.push([at(start)]);
          parts[parts.length - 1].push(at(end));
        }
        joined = inside;
      };

      let start = 0;
      for (const cut of cutsAlong([ax, ay], [bx, by], rings)) {
        add(start, cut);
        start = cut;
        inside = undefined;
      }
      add(start, 1);
    }

    return parts;
  });
}

/**
 * Clip points, lines, or polygons to a polygon mask, keeping source attributes.
 *
 * @example
 * await clip({
 *   source: { data: roads },
 *   mask: { data: cityBoundary },
 * });
 */
export async function clip(options: AnalysisOptions<'clip'>) {
  const [source, mask] = await readPair(options.source, options.mask);
  const maskPolygons = polygons(mask);
  const { intersectPolygons, mergedPolygons, polygonGeometry } = await import('../utils/overlay');
  const merged = mergedPolygons(maskPolygons);
  if (!merged.length) return result([]);

  const maskGeometry = polygonGeometry(merged);

  const features = source.flatMap((feature): AnalysisFeature[] => {
    const { geometry } = feature;

    switch (geometry.type) {
      case 'Point':
        return booleanPointInPolygon(geometry, maskGeometry) ? [feature] : [];

      case 'LineString':
      case 'MultiLineString': {
        const paths = clippedLine(geometry, maskGeometry);
        if (!paths.length) return [];

        return [{ ...feature, geometry: { type: 'MultiLineString', coordinates: paths } }];
      }

      case 'Polygon':
      case 'MultiPolygon': {
        const coordinates = intersectPolygons(geometry.coordinates, merged);
        return coordinates.length ? [{ ...feature, geometry: polygonGeometry(coordinates) }] : [];
      }
    }
  });

  return result(features);
}
