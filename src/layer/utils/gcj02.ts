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

export const GCJ02_TO_WGS84_GLSL = /* glsl */ `
vec2 gcj02ToWgs84(vec2 p) {
  const float pi = 3.141592653589793;
  const float eccentricity = ${ECCENTRICITY};
  float x = p.x - 105.0;
  float y = p.y - 35.0;
  float wave = (20.0 * sin(6.0 * x * pi) + 20.0 * sin(2.0 * x * pi)) * 2.0 / 3.0;
  float latOffset = -100.0 + 2.0*x + 3.0*y + 0.2*y*y + 0.1*x*y + 0.2*sqrt(abs(x)) + wave
    + (20.0*sin(y*pi) + 40.0*sin(y*pi/3.0)) * 2.0 / 3.0
    + (160.0*sin(y*pi/12.0) + 320.0*sin(y*pi/30.0)) * 2.0 / 3.0;
  float lonOffset = 300.0 + x + 2.0*y + 0.1*x*x + 0.1*x*y + 0.1*sqrt(abs(x)) + wave
    + (20.0*sin(x*pi) + 40.0*sin(x*pi/3.0)) * 2.0 / 3.0
    + (150.0*sin(x*pi/12.0) + 300.0*sin(x*pi/30.0)) * 2.0 / 3.0;
  float rad = radians(p.y);
  float s = sin(rad);
  float m = 1.0 - eccentricity * s * s;
  float k = 180.0 * sqrt(m) / (${AXIS}.0 * pi);
  return p - k * vec2(lonOffset / cos(rad), latOffset * m / (1.0 - eccentricity));
}
`;
