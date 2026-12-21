import { expect, it } from 'vitest';
import { gcj02ToWgs84, wgs84ToGcj02 } from '../../../src/utils/gcj02';

it('converts GCJ-02 coordinates to WGS84', () => {
  const [longitude, latitude] = gcj02ToWgs84(116.4136, 39.9056);
  expect(longitude).toBeCloseTo(116.40736, 5);
  expect(latitude).toBeCloseTo(39.90420, 5);
});

it('converts WGS84 coordinates to GCJ-02 and back within tolerance', () => {
  const [longitude, latitude] = wgs84ToGcj02(116.40736, 39.9042);
  expect(longitude).toBeGreaterThan(116.40736);
  expect(latitude).toBeGreaterThan(39.9042);
  expect(longitude).toBeCloseTo(116.4136, 4);
  expect(latitude).toBeCloseTo(39.9056, 4);

  const [backLng, backLat] = gcj02ToWgs84(longitude, latitude);
  expect(backLng).toBeCloseTo(116.40736, 4);
  expect(backLat).toBeCloseTo(39.9042, 4);
});
