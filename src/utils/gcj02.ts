const AXIS = 6378245;
const ECCENTRICITY = 0.006693421622965943;

/** Longitude/latitude offset of GCJ-02 relative to WGS-84 (degrees), valid only within mainland China. */
function gcj02Offset(longitude: number, latitude: number): [number, number] {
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
  return [lonOffset * k / Math.cos(rad), latOffset * k * m / (1 - ECCENTRICITY)];
}

/** WGS-84 → GCJ-02 (the datum of AMap/Tencent basemaps). Deterministic forward offset, valid only within mainland China. */
export function wgs84ToGcj02(longitude: number, latitude: number): [number, number] {
  const [dLng, dLat] = gcj02Offset(longitude, latitude);
  return [longitude + dLng, latitude + dLat];
}

/** Approximate inverse of GCJ-02 → WGS-84, valid only within mainland China. */
export function gcj02ToWgs84(longitude: number, latitude: number): [number, number] {
  const [dLng, dLat] = gcj02Offset(longitude, latitude);
  return [longitude - dLng, latitude - dLat];
}
