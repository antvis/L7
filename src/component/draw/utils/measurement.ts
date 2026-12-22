import type { Position } from '../../../source';

const EARTH_RADIUS_METERS = 6_371_008.8;
const SQUARE_METERS_PER_SQUARE_KILOMETER = 1_000_000;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function haversineDistance(start: Position, end: Position): number {
  const startLatitude = toRadians(start[1]);
  const endLatitude = toRadians(end[1]);
  const latitudeDelta = endLatitude - startLatitude;
  const longitudeDelta = toRadians(end[0] - start[0]);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(startLatitude) * Math.cos(endLatitude) * Math.sin(longitudeDelta / 2) ** 2;
  const clampedHaversine = Math.min(1, Math.max(0, haversine));

  return 2 * EARTH_RADIUS_METERS * Math.atan2(Math.sqrt(clampedHaversine), Math.sqrt(1 - clampedHaversine));
}

function normalizeLongitude(degrees: number): number {
  return ((((degrees + 180) % 360) + 360) % 360) - 180;
}

function ringArea(ring: Position[]): number {
  if (ring.length < 3) return 0;

  const first = ring[0];
  const last = ring[ring.length - 1];
  const coordinates = first[0] === last[0] && first[1] === last[1] ? ring.slice(0, -1) : ring;
  if (coordinates.length < 3) return 0;

  let sphericalExcess = 0;
  for (let index = 0; index < coordinates.length; index++) {
    const start = coordinates[index];
    const end = coordinates[(index + 1) % coordinates.length];
    const longitudeDelta = toRadians(normalizeLongitude(end[0] - start[0]));
    sphericalExcess +=
      longitudeDelta * (2 + Math.sin(toRadians(start[1])) + Math.sin(toRadians(end[1])));
  }

  return Math.abs((sphericalExcess * EARTH_RADIUS_METERS ** 2) / 2);
}

/** Returns geodesic segment lengths and their total in meters. */
export function lineDistance(coordinates: Position[]): { segments: number[]; total: number } {
  if (coordinates.length < 2) return { segments: [], total: 0 };

  const segments: number[] = [];
  let total = 0;
  for (let index = 1; index < coordinates.length; index++) {
    const distance = haversineDistance(coordinates[index - 1], coordinates[index]);
    segments.push(distance);
    total += distance;
  }

  return { segments, total };
}

/** Returns spherical polygon area in square meters, excluding holes. */
export function polygonArea(coordinates: Position[][]): number {
  if (coordinates.length === 0) return 0;

  let area = ringArea(coordinates[0]);
  for (let index = 1; index < coordinates.length; index++) {
    area -= ringArea(coordinates[index]);
  }

  return Math.max(0, area);
}

export function formatDistance(meters: number): string {
  return meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${meters.toFixed(2)} m`;
}

export function formatArea(squareMeters: number): string {
  return squareMeters > SQUARE_METERS_PER_SQUARE_KILOMETER
    ? `${(squareMeters / SQUARE_METERS_PER_SQUARE_KILOMETER).toFixed(2)} km²`
    : `${squareMeters.toFixed(2)} m²`;
}
