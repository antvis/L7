import { booleanPointInPolygon } from '@turf/boolean-point-in-polygon';
import { distance } from '@turf/distance';
import { around, distance as geoDistance } from 'geokdbush';
import KDBush from 'kdbush';
import type { PointFeature, PolygonFeature } from '../types';

const HALF_EARTH_KM = Math.PI * 6371;
// Tolerance in km (~1 mm) to catch float64 ties and near-ties for exact metersBetween resolution.
const TIE_EPS_KM = 1e-6;

function normalizeLon(lon: number): number {
  if (lon >= -180 && lon <= 180) return lon;
  return (((lon + 180) % 360) + 360) % 360 - 180;
}

export function metersBetween(a: number[], b: number[]): number {
  return distance(a, b, { units: 'meters' });
}

export function nearestPointIndex(features: readonly PointFeature[]) {
  const n = features.length;
  if (!n) {
    return {
      nearest(): { index: number | null; distance: number | null } {
        return { index: null, distance: null };
      },
    };
  }

  const index = new KDBush(n);
  for (let i = 0; i < n; i++) {
    const [lon, lat] = features[i].geometry.coordinates;
    index.add(normalizeLon(lon), lat);
  }
  index.finish();

  return {
    nearest(coords: number[]): { index: number | null; distance: number | null } {
      const qLon = normalizeLon(coords[0]);
      const qLat = coords[1];
      const top = around(index, qLon, qLat, 2);
      const first = top[0];

      if (top.length > 1) {
        const [lon0, lat0] = features[first].geometry.coordinates;
        const [lon1, lat1] = features[top[1]].geometry.coordinates;
        const d0 = geoDistance(qLon, qLat, normalizeLon(lon0), lat0);
        const d1 = geoDistance(qLon, qLat, normalizeLon(lon1), lat1);
        if (!(d1 - d0 > TIE_EPS_KM)) {
          const limitKm = d0 + TIE_EPS_KM;
          const candidates = limitKm < HALF_EARTH_KM
            ? around(index, qLon, qLat, Infinity, limitKm)
            : around(index, qLon, qLat);
          let nearestIndex = first;
          let bestMeters = metersBetween(coords, features[first].geometry.coordinates);
          for (let i = 0; i < candidates.length; i++) {
            const candidate = candidates[i];
            if (candidate === first) continue;
            const dist = metersBetween(coords, features[candidate].geometry.coordinates);
            if (dist < bestMeters || (dist === bestMeters && candidate < nearestIndex)) {
              bestMeters = dist;
              nearestIndex = candidate;
            }
          }
          return { index: nearestIndex, distance: bestMeters };
        }
      }

      return { index: first, distance: metersBetween(coords, features[first].geometry.coordinates) };
    },
  };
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
