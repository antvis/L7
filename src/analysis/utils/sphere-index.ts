import type { PointFeature } from '../types';
import { metersBetween } from './spatial';

const DEG_TO_RAD = Math.PI / 180;
const LEAF_SIZE = 16;
// Unit-sphere chord tolerance (~6.4 um on Earth) to resolve float64 near-ties via metersBetween.
const CHORD_EPS = 1e-12;

interface NearestMatch {
  index: number | null;
  distance: number | null;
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
 * Build a flat 3D unit-sphere KD-Tree over point features for exact geodesic nearest queries.
 */
export function spherePointIndex(features: readonly PointFeature[]) {
  const n = features.length;
  if (!n) {
    return {
      nearest(): NearestMatch {
        return { index: null, distance: null };
      },
    };
  }

  const ids = new Int32Array(n);
  const xs = new Float64Array(n);
  const ys = new Float64Array(n);
  const zs = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const [rawLon, rawLat] = features[i].geometry.coordinates;
    const lon = (rawLon % 360) * DEG_TO_RAD;
    const lat = (rawLat % 360) * DEG_TO_RAD;
    const cosLat = Math.cos(lat);
    ids[i] = i;
    xs[i] = cosLat * Math.cos(lon);
    ys[i] = cosLat * Math.sin(lon);
    zs[i] = Math.sin(lat);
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

  return {
    nearest(coords: number[]): NearestMatch {
      const lon = (coords[0] % 360) * DEG_TO_RAD;
      const lat = (coords[1] % 360) * DEG_TO_RAD;
      const cosLat = Math.cos(lat);
      qx = cosLat * Math.cos(lon);
      qy = cosLat * Math.sin(lon);
      qz = Math.sin(lat);

      bestIndex = -1;
      bestDist2 = Infinity;
      limit2 = Infinity;
      candidateIds.length = 0;

      search(0, n - 1, 0);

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
  };
}
