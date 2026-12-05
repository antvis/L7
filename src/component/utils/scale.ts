import type { Viewport } from '../../engine';
import type { ScaleUnit } from '../scale';

export function measureScale(viewport: Viewport, maxWidth: number, unit: ScaleUnit): { width: number; label: string } | null {
  const { width, height, dpr, projection } = viewport;
  const sampleWidth = Math.min(maxWidth / 10, width / dpr / 4);
  if (!(sampleWidth > 0) || !Number.isFinite(sampleWidth)) return null;
  const a = viewport.unproject([width / 2, height / 2]);
  const b = viewport.unproject([width / 2 + sampleWidth * dpr, height / 2]);
  if (![...a, ...b].every(Number.isFinite)) return null;

  let meters: number;
  if (projection === 'simple') {
    meters = Math.hypot(b[0] - a[0], b[1] - a[1]);
  } else {
    const radians = Math.PI / 180;
    const lat1 = a[1] * radians;
    const lat2 = b[1] * radians;
    const sinLat = Math.sin((lat2 - lat1) / 2);
    const sinLon = Math.sin((b[0] - a[0]) * radians / 2);
    const h = sinLat ** 2 + Math.cos(lat1) * Math.cos(lat2) * sinLon ** 2;
    meters = 2 * 6371008.8 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
  }
  const maxMeters = meters * maxWidth / sampleWidth;
  if (!(maxMeters > 0) || !Number.isFinite(maxMeters)) return null;
  const factor = unit === 'imperial' ? (maxMeters >= 1609.344 ? 1609.344 : 0.3048) : (maxMeters >= 1000 ? 1000 : 1);
  const suffix = unit === 'imperial' ? (factor === 1609.344 ? 'mi' : 'ft') : (factor === 1000 ? 'km' : 'm');
  const value = maxMeters / factor;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const rounded = (normalized >= 5 ? 5 : normalized >= 2 ? 2 : 1) * magnitude;
  return { width: maxWidth * rounded / value, label: `${Number(rounded.toPrecision(10))} ${suffix}` };
}
