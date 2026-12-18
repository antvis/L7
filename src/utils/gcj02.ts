const AXIS = 6378245;
const ECCENTRICITY = 0.006693421622965943;

/** Approximate inverse of the GCJ-02 offset for raster sampling in China. */
export function gcj02ToWgs84(longitude: number, latitude: number): [number, number] {
  const x = longitude - 105;
  const y = latitude - 35;
  const wave = (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
  const latOffset = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x)) + wave
    + (20 * Math.sin(y * Math.PI) + 40 * Math.sin(y * Math.PI / 3)) * 2 / 3
    + (160 * Math.sin(y * Math.PI / 12) + 320 * Math.sin(y * Math.PI / 30)) * 2 / 3;
  const lonOffset = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x)) + wave
    + (20 * Math.sin(x * Math.PI) + 40 * Math.sin(x * Math.PI / 3)) * 2 / 3
    + (150 * Math.sin(x * Math.PI / 12) + 300 * Math.sin(x * Math.PI / 30)) * 2 / 3;
  const rad = latitude * Math.PI / 180;
  const m = 1 - ECCENTRICITY * Math.sin(rad) ** 2;
  const k = 180 * Math.sqrt(m) / (AXIS * Math.PI);
  return [longitude - lonOffset * k / Math.cos(rad), latitude - latOffset * k * m / (1 - ECCENTRICITY)];
}
