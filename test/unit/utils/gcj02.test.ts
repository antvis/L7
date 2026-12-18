import { expect, it } from 'vitest';
import { gcj02ToWgs84 } from '../../../src/utils/gcj02';

it('converts GCJ-02 coordinates to WGS84', () => {
  const [longitude, latitude] = gcj02ToWgs84(116.4136, 39.9056);
  expect(longitude).toBeCloseTo(116.40736, 5);
  expect(latitude).toBeCloseTo(39.90420, 5);
});
