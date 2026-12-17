import { booleanPointInPolygon } from '@turf/boolean-point-in-polygon';
import { distance } from '@turf/distance';
import type { PointFeature, PolygonFeature } from '../types';

export function metersBetween(a: number[], b: number[]): number {
  return distance(a, b, { units: 'meters' });
}

function firstAtOrAbove(sorted: PointFeature[], latitude: number): number {
  let start = 0;
  let end = sorted.length;
  while (start < end) {
    const mid = Math.floor((start + end) / 2);
    if (sorted[mid].geometry.coordinates[1] < latitude) start = mid + 1;
    else end = mid;
  }
  return start;
}

export function pointSearch(features: PointFeature[]) {
  const sorted = [...features].sort((a, b) => a.geometry.coordinates[1] - b.geometry.coordinates[1]);
  function candidates(south: number, north: number): PointFeature[] {
    const matches: PointFeature[] = [];
    for (let i = firstAtOrAbove(sorted, south); i < sorted.length && sorted[i].geometry.coordinates[1] <= north; i++) {
      matches.push(sorted[i]);
    }
    return matches;
  }
  return {
    within(polygon: PolygonFeature, includeBoundary: boolean): PointFeature[] {
      const parts = polygon.geometry.type === 'Polygon' ? [polygon.geometry.coordinates] : polygon.geometry.coordinates;
      let west = Infinity;
      let east = -Infinity;
      let south = Infinity;
      let north = -Infinity;
      for (const [outer = []] of parts) {
        for (const [x, y] of outer) {
          west = Math.min(west, x);
          east = Math.max(east, x);
          south = Math.min(south, y);
          north = Math.max(north, y);
        }
      }
      return candidates(south, north).filter((point) => {
        const [x] = point.geometry.coordinates;
        return x >= west && x <= east && booleanPointInPolygon(point, polygon, { ignoreBoundary: !includeBoundary });
      });
    },
    nearby(center: number[], radius: number): PointFeature[] {
      // A conservative latitude band preserves geodesic hits at the poles and antimeridian.
      const span = radius / 110000;
      return candidates(center[1] - span, center[1] + span)
        .filter((point) => metersBetween(center, point.geometry.coordinates) <= radius);
    },
  };
}
