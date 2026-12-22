import type { Position } from '../../source';

export type S2IdFormat = 'token' | 'uint64';

/** S2 Cell IDs store a face, Hilbert path and a level marker at an even bit. */
export function parseS2Id(value: unknown, format: S2IdFormat): bigint | undefined {
  let id: bigint;
  if (typeof value === 'string') {
    if (format === 'token') {
      if (!/^[\da-f]{1,16}$/i.test(value)) return undefined;
      id = BigInt(`0x${value.padEnd(16, '0')}`);
    } else {
      if (!/^\d{1,20}$/.test(value)) return undefined;
      id = BigInt(value);
    }
  } else if (typeof value === 'bigint') {
    id = value;
  } else if (typeof value === 'number' && Number.isSafeInteger(value)) {
    id = BigInt(value);
  } else {
    return undefined;
  }
  if (id > 0n && (id >> 61n) < 6n && ((id & -id) & 0x1555555555555555n) !== 0n) return id;
}

export function s2Token(id: bigint): string {
  return id.toString(16).padStart(16, '0').replace(/0+$/, '');
}

// S2's Hilbert orientations and quadratic projection:
// https://s2geometry.io/devguide/s2cell_hierarchy.html
const POS_TO_IJ = [[0, 1, 3, 2], [0, 2, 3, 1], [3, 2, 0, 1], [3, 1, 0, 2]];
const POS_TO_ORIENTATION = [1, 0, 0, 3];
const TO_DEGREES = 180 / Math.PI;

function stToUv(s: number): number {
  return s >= 0.5 ? (4 * s * s - 1) / 3 : (1 - 4 * (1 - s) ** 2) / 3;
}

function facePoint(face: number, u: number, v: number): [number, number, number] {
  switch (face) {
    case 0: return [1, u, v];
    case 1: return [-u, 1, v];
    case 2: return [-u, -v, 1];
    case 3: return [-1, -v, -u];
    case 4: return [v, -1, -u];
    default: return [v, u, -1];
  }
}

/** A closed ring sampled along the cell's great-circle edges, in WGS84 lng/lat. */
export function s2CellRing(id: bigint): Position[] {
  const face = Number(id >> 61n);
  const marker = id & -id;
  let orientation = face & 1;
  let i = 0;
  let j = 0;
  let size = 1;
  for (let shift = 59n; shift > 0n && (1n << shift) > marker; shift -= 2n) {
    const position = Number((id >> shift) & 3n);
    const ij = POS_TO_IJ[orientation][position];
    orientation ^= POS_TO_ORIENTATION[position];
    i = i * 2 + (ij >> 1);
    j = j * 2 + (ij & 1);
    size *= 2;
  }
  const u0 = stToUv(i / size);
  const v0 = stToUv(j / size);
  const u1 = stToUv((i + 1) / size);
  const v1 = stToUv((j + 1) / size);
  const corners = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const steps = Math.max(1, 64 / size);
  const ring: Position[] = [];
  const append = (u: number, v: number, alongU = u, alongV = v) => {
    const [x, y, z] = facePoint(face, u, v);
    // At a pole, use the edge's limiting longitude instead of atan2(0, 0).
    const [lngX, lngY] = x === 0 && y === 0 ? facePoint(face, alongU, alongV) : [x, y];
    let lng = Math.atan2(lngY, lngX) * TO_DEGREES;
    const previous = ring[ring.length - 1]?.[0] ?? lng;
    lng += 360 * Math.round((previous - lng) / 360);
    ring.push([lng, Math.atan2(z, Math.hypot(x, y)) * TO_DEGREES]);
  };

  for (let edge = 0; edge < 4; edge++) {
    const [u, v] = corners[edge];
    const [nextU, nextV] = corners[(edge + 1) % 4];
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      append(u + (nextU - u) * t, v + (nextV - v) * t, nextU, nextV);
    }
    if (nextU === 0 && nextV === 0 && (face === 2 || face === 5)) append(0, 0, u, v);
  }

  const [firstLng, firstLat] = ring[0];
  const turn = Math.round((ring[ring.length - 1][0] - firstLng) / 360);
  // Only the two polar root cells enclose a pole rather than touching it at a corner.
  if (turn) {
    const pole = face === 2 ? 90 : -90;
    const endLng = firstLng + 360 * turn;
    ring.push([endLng, firstLat], [endLng, pole], [firstLng, pole]);
  }
  ring.push(ring[0]);
  return ring;
}
