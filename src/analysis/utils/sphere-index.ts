import type { PointFeature } from '../types';
import { metersBetween } from './spatial';

const DEG_TO_RAD = Math.PI / 180;
// Matches @turf/helpers earthRadius so unit-sphere chords align with metersBetween.
const EARTH_RADIUS_M = 6371008.8;
const MAX_GEODESIC_M = Math.PI * EARTH_RADIUS_M;
const LEAF_SIZE = 16;
// Unit-sphere chord tolerance (~6.4 um on Earth) to resolve float64 near-ties via metersBetween.
const CHORD_EPS = 1e-12;
// Fall back to exact scan near the antipode (~200 km from antipode) where haversine 1 - a
// amplifies float64 rounding or can underflow below 0 (NaN).
const ANTIPODE_GUARD_D2 = 3.999;

interface NearestMatch {
  index: number | null;
  distance: number | null;
}

function isGeoCoord(lon: number, lat: number): boolean {
  return lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90;
}

function bruteNearest(features: readonly PointFeature[], coords: number[]): NearestMatch {
  let distance = Infinity;
  let index: number | null = null;
  for (let i = 0; i < features.length; i++) {
    const next = metersBetween(coords, features[i].geometry.coordinates);
    if (next < distance) {
      distance = next;
      index = i;
    }
  }
  return { index, distance: index === null ? null : distance };
}

function bruteNearbyIndices(features: readonly PointFeature[], coords: number[], radius: number): number[] {
  if (!(radius >= 0)) return [];
  const matches: number[] = [];
  for (let i = 0; i < features.length; i++) {
    if (metersBetween(coords, features[i].geometry.coordinates) <= radius) {
      matches.push(i);
    }
  }
  return matches;
}

function swapNode(
  ids: Int32Array,
  xs: Float64Array,
  ys: Float64Array,
  zs: Float64Array,
  i: number,
  j: number,
): void {
  const id = ids[i];
  ids[i] = ids[j];
  ids[j] = id;

  const x = xs[i];
  xs[i] = xs[j];
  xs[j] = x;

  const y = ys[i];
  ys[i] = ys[j];
  ys[j] = y;

  const z = zs[i];
  zs[i] = zs[j];
  zs[j] = z;
}

function partitionToMedian(
  ids: Int32Array,
  xs: Float64Array,
  ys: Float64Array,
  zs: Float64Array,
  target: number,
  lo: number,
  hi: number,
  axisCoords: Float64Array,
): void {
  let start = lo;
  let end = hi;
  while (start < end) {
    const center = (start + end) >>> 1;
    const a = axisCoords[start];
    const b = axisCoords[center];
    const c = axisCoords[end];
    const pivot = a < b
      ? (b < c ? b : (a < c ? c : a))
      : (a < c ? a : (b < c ? c : b));

    let lt = start;
    let i = start;
    let gt = end;
    while (i <= gt) {
      const value = axisCoords[i];
      if (value < pivot) {
        if (i !== lt) swapNode(ids, xs, ys, zs, lt, i);
        lt++;
        i++;
      } else if (value > pivot) {
        swapNode(ids, xs, ys, zs, i, gt);
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      end = lt - 1;
    } else if (target > gt) {
      start = gt + 1;
    } else {
      return;
    }
  }
}

function buildTree(
  ids: Int32Array,
  xs: Float64Array,
  ys: Float64Array,
  zs: Float64Array,
  left: number,
  right: number,
  axis: number,
): void {
  if (right - left <= LEAF_SIZE) return;
  const mid = (left + right) >>> 1;
  const axisCoords = axis === 0 ? xs : axis === 1 ? ys : zs;
  partitionToMedian(ids, xs, ys, zs, mid, left, right, axisCoords);
  const nextAxis = axis === 2 ? 0 : axis + 1;
  buildTree(ids, xs, ys, zs, left, mid - 1, nextAxis);
  buildTree(ids, xs, ys, zs, mid + 1, right, nextAxis);
}

/**
 * Build a flat 3D unit-sphere KD-Tree over point features for exact geodesic nearest and radius queries.
 */
export function spherePointIndex(features: readonly PointFeature[]) {
  const n = features.length;
  if (!n) {
    return {
      nearest(): NearestMatch {
        return { index: null, distance: null };
      },
      nearby(): PointFeature[] {
        return [];
      },
      nearbyIndices(): number[] {
        return [];
      },
    };
  }

  const ids = new Int32Array(n);
  const xs = new Float64Array(n);
  const ys = new Float64Array(n);
  const zs = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const [lon, lat] = features[i].geometry.coordinates;
    if (!isGeoCoord(lon, lat)) {
      return {
        nearest(coords: number[]): NearestMatch {
          return bruteNearest(features, coords);
        },
        nearby(coords: number[], radius: number): PointFeature[] {
          return bruteNearbyIndices(features, coords, radius).map((index) => features[index]);
        },
        nearbyIndices(coords: number[], radius: number): number[] {
          return bruteNearbyIndices(features, coords, radius);
        },
      };
    }
    const lonRad = lon * DEG_TO_RAD;
    const latRad = lat * DEG_TO_RAD;
    const cosLat = Math.cos(latRad);
    ids[i] = i;
    xs[i] = cosLat * Math.cos(lonRad);
    ys[i] = cosLat * Math.sin(lonRad);
    zs[i] = Math.sin(latRad);
  }

  buildTree(ids, xs, ys, zs, 0, n - 1, 0);

  // Reusable per-query scratch state to avoid allocations across queries.
  let qx = 0;
  let qy = 0;
  let qz = 0;
  let bestIndex = -1;
  let bestDist2 = Infinity;
  let limit2 = Infinity;
  const candidateIds: number[] = [];
  let qCoords: number[] = [];
  let qRadius = 0;
  let nearbyIds: number[] = [];

  function consider(pos: number, d2: number): void {
    const origIndex = ids[pos];
    if (d2 < bestDist2) {
      const bound = Math.sqrt(d2) + CHORD_EPS;
      const nextLimit2 = bound * bound;
      if (bestDist2 <= nextLimit2) {
        candidateIds.push(bestIndex);
      } else {
        candidateIds.length = 0;
      }
      bestDist2 = d2;
      bestIndex = origIndex;
      limit2 = nextLimit2;
      return;
    }

    if (d2 === bestDist2) {
      const a = features[origIndex].geometry.coordinates;
      const b = features[bestIndex].geometry.coordinates;
      if (a[0] === b[0] && a[1] === b[1]) {
        if (origIndex < bestIndex) bestIndex = origIndex;
        return;
      }
    }

    candidateIds.push(origIndex);
  }

  function search(left: number, right: number, axis: number): void {
    if (right - left <= LEAF_SIZE) {
      for (let i = left; i <= right; i++) {
        const dx = qx - xs[i];
        const dy = qy - ys[i];
        const dz = qz - zs[i];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 <= limit2) consider(i, d2);
      }
      return;
    }

    const mid = (left + right) >>> 1;
    const dx = qx - xs[mid];
    const dy = qy - ys[mid];
    const dz = qz - zs[mid];
    const d2 = dx * dx + dy * dy + dz * dz;
    if (d2 <= limit2) consider(mid, d2);

    const diff = axis === 0 ? dx : axis === 1 ? dy : dz;
    const nextAxis = axis === 2 ? 0 : axis + 1;
    if (diff <= 0) {
      search(left, mid - 1, nextAxis);
      if (diff * diff <= limit2) search(mid + 1, right, nextAxis);
    } else {
      search(mid + 1, right, nextAxis);
      if (diff * diff <= limit2) search(left, mid - 1, nextAxis);
    }
  }

  function searchNearby(left: number, right: number, axis: number): void {
    if (right - left <= LEAF_SIZE) {
      for (let i = left; i <= right; i++) {
        const dx = qx - xs[i];
        const dy = qy - ys[i];
        const dz = qz - zs[i];
        if (dx * dx + dy * dy + dz * dz <= limit2) {
          const origIndex = ids[i];
          if (metersBetween(qCoords, features[origIndex].geometry.coordinates) <= qRadius) {
            nearbyIds.push(origIndex);
          }
        }
      }
      return;
    }

    const mid = (left + right) >>> 1;
    const dx = qx - xs[mid];
    const dy = qy - ys[mid];
    const dz = qz - zs[mid];
    if (dx * dx + dy * dy + dz * dz <= limit2) {
      const origIndex = ids[mid];
      if (metersBetween(qCoords, features[origIndex].geometry.coordinates) <= qRadius) {
        nearbyIds.push(origIndex);
      }
    }

    const diff = axis === 0 ? dx : axis === 1 ? dy : dz;
    const nextAxis = axis === 2 ? 0 : axis + 1;
    if (diff <= 0 || diff * diff <= limit2) searchNearby(left, mid - 1, nextAxis);
    if (diff >= 0 || diff * diff <= limit2) searchNearby(mid + 1, right, nextAxis);
  }

  function nearbyIndices(coords: number[], radius: number): number[] {
    if (!(radius >= 0)) return [];
    const [qLon, qLat] = coords;
    if (!isGeoCoord(qLon, qLat) || radius >= MAX_GEODESIC_M) {
      return bruteNearbyIndices(features, coords, radius);
    }

    const bound = 2 * Math.sin(radius / (2 * EARTH_RADIUS_M)) + CHORD_EPS;
    const searchLimit2 = bound * bound;
    if (searchLimit2 >= ANTIPODE_GUARD_D2) {
      return bruteNearbyIndices(features, coords, radius);
    }

    const lonRad = qLon * DEG_TO_RAD;
    const latRad = qLat * DEG_TO_RAD;
    const cosLat = Math.cos(latRad);
    qx = cosLat * Math.cos(lonRad);
    qy = cosLat * Math.sin(lonRad);
    qz = Math.sin(latRad);

    limit2 = searchLimit2;
    qCoords = coords;
    qRadius = radius;
    nearbyIds = [];

    searchNearby(0, n - 1, 0);

    const matches = nearbyIds;
    nearbyIds = [];
    qCoords = [];
    return matches;
  }

  return {
    nearest(coords: number[]): NearestMatch {
      const [qLon, qLat] = coords;
      if (!isGeoCoord(qLon, qLat)) return bruteNearest(features, coords);

      const lonRad = qLon * DEG_TO_RAD;
      const latRad = qLat * DEG_TO_RAD;
      const cosLat = Math.cos(latRad);
      qx = cosLat * Math.cos(lonRad);
      qy = cosLat * Math.sin(lonRad);
      qz = Math.sin(latRad);

      bestIndex = -1;
      bestDist2 = Infinity;
      limit2 = Infinity;
      candidateIds.length = 0;

      search(0, n - 1, 0);

      if (bestDist2 >= ANTIPODE_GUARD_D2) {
        return bruteNearest(features, coords);
      }

      let nearestIndex = bestIndex;
      let bestMeters = metersBetween(coords, features[bestIndex].geometry.coordinates);
      for (let i = 0; i < candidateIds.length; i++) {
        const candidate = candidateIds[i];
        const dist = metersBetween(coords, features[candidate].geometry.coordinates);
        if (dist < bestMeters || (dist === bestMeters && candidate < nearestIndex)) {
          bestMeters = dist;
          nearestIndex = candidate;
        }
      }

      return { index: nearestIndex, distance: bestMeters };
    },

    nearby(coords: number[], radius: number): PointFeature[] {
      return nearbyIndices(coords, radius).map((index) => features[index]);
    },

    nearbyIndices,
  };
}
