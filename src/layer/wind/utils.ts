import { addMetersToLngLat as offsetMeters } from '@math.gl/geospatial/web-mercator';
import { assert } from '../../utils/assert';

export interface WindField {
  units: 'm/s';
  west: number;
  south: number;
  east: number;
  north: number;
  columns: number;
  rows: number;
  longitudes: number[];
  latitudes: number[];
  u: Float32Array;
  v: Float32Array;
}

export function buildWindField(
  positions: Float32Array,
  u: Float32Array,
  v: Float32Array,
): WindField {
  const longitudes = [...new Set(Array.from({ length: u.length }, (_, i) => positions[i * 2]))].sort(
    (a, b) => a - b,
  );
  const latitudes = [...new Set(Array.from({ length: v.length }, (_, i) => positions[i * 2 + 1]))].sort(
    (a, b) => a - b,
  );
  const longitudeIndex = new Map(longitudes.map((value, index) => [value, index]));
  const latitudeIndex = new Map(latitudes.map((value, index) => [value, index]));
  const gridU = new Float32Array(longitudes.length * latitudes.length).fill(Number.NaN);
  const gridV = new Float32Array(gridU.length).fill(Number.NaN);
  for (let index = 0; index < u.length; index++) {
    const x = longitudeIndex.get(positions[index * 2])!;
    const y = latitudeIndex.get(positions[index * 2 + 1])!;
    gridU[y * longitudes.length + x] = u[index];
    gridV[y * longitudes.length + x] = v[index];
  }
  let hasCompleteCell = false;
  for (let y = 0; y < latitudes.length - 1 && !hasCompleteCell; y++) {
    for (let x = 0; x < longitudes.length - 1; x++) {
      const indexes = [
        y * longitudes.length + x,
        y * longitudes.length + x + 1,
        (y + 1) * longitudes.length + x,
        (y + 1) * longitudes.length + x + 1,
      ];
      if (
        indexes.every(
          (index) => Number.isFinite(gridU[index]) && Number.isFinite(gridV[index]),
        )
      ) {
        hasCompleteCell = true;
        break;
      }
    }
  }
  assert(hasCompleteCell, 'Wind layer requires at least one complete 2x2 grid cell');
  return {
    units: 'm/s',
    west: longitudes[0],
    south: latitudes[0],
    east: longitudes[longitudes.length - 1],
    north: latitudes[latitudes.length - 1],
    columns: longitudes.length,
    rows: latitudes.length,
    longitudes,
    latitudes,
    u: gridU,
    v: gridV,
  };
}

export function sampleWind(field: WindField, longitude: number, latitude: number): [number, number] | null {
  if (
    longitude < field.west ||
    longitude > field.east ||
    latitude < field.south ||
    latitude > field.north
  ) {
    return null;
  }
  const x = findInterval(field.longitudes, longitude);
  const y = findInterval(field.latitudes, latitude);
  if (!x || !y) return null;
  const [x0, tx] = x;
  const [y0, ty] = y;
  const indexes = [
    y0 * field.columns + x0,
    y0 * field.columns + x0 + 1,
    (y0 + 1) * field.columns + x0,
    (y0 + 1) * field.columns + x0 + 1,
  ];
  if (indexes.some((index) => !Number.isFinite(field.u[index]) || !Number.isFinite(field.v[index]))) {
    return null;
  }
  const interpolate = (values: Float32Array): number => {
    const top = values[indexes[0]] * (1 - tx) + values[indexes[1]] * tx;
    const bottom = values[indexes[2]] * (1 - tx) + values[indexes[3]] * tx;
    return top * (1 - ty) + bottom * ty;
  };
  return [interpolate(field.u), interpolate(field.v)];
}

/** Adds east-west / north-south meters in the local tangent plane at the current position. */
export function addMetersToLngLat(
  longitude: number,
  latitude: number,
  eastMeters: number,
  northMeters: number,
): [number, number] {
  const position = offsetMeters([longitude, latitude], [eastMeters, northMeters]);
  return [position[0], position[1]];
}

/** Second-order Runge-Kutta: resamples the wind at the midpoint, then advances the full time step. */
export function advectWind(
  field: WindField,
  longitude: number,
  latitude: number,
  deltaSeconds: number,
  timeScale: number,
): [number, number] | null {
  const first = sampleWind(field, longitude, latitude);
  if (!first) return null;
  const halfStep = addMetersToLngLat(
    longitude,
    latitude,
    first[0] * deltaSeconds * timeScale * 0.5,
    first[1] * deltaSeconds * timeScale * 0.5,
  );
  const middle = sampleWind(field, halfStep[0], halfStep[1]);
  if (!middle) return null;
  return addMetersToLngLat(
    longitude,
    latitude,
    middle[0] * deltaSeconds * timeScale,
    middle[1] * deltaSeconds * timeScale,
  );
}

function findInterval(values: number[], value: number): [number, number] | null {
  if (values.length < 2 || value < values[0] || value > values[values.length - 1]) return null;
  let low = 0;
  let high = values.length - 1;
  while (low + 1 < high) {
    const middle = (low + high) >> 1;
    if (values[middle] <= value) low = middle;
    else high = middle;
  }
  const span = values[low + 1] - values[low];
  return [low, span === 0 ? 0 : (value - values[low]) / span];
}

export function random01(index: number, salt: number): number {
  const value = Math.sin((index + 1) * (12.9898 + salt * 17.23)) * 43758.5453;
  return value - Math.floor(value);
}
