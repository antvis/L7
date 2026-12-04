import type { VisualCase } from './types';

export function createTerrainCase(): VisualCase {
  const width = 80;
  const height = 60;
  const elevations: number[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const ny = y / height;
      const peakA = 3600 * Math.exp(-((nx - 0.28) ** 2 * 45 + (ny - 0.38) ** 2 * 55));
      const peakB = 2800 * Math.exp(-((nx - 0.55) ** 2 * 70 + (ny - 0.58) ** 2 * 60));
      const peakC = 2200 * Math.exp(-((nx - 0.76) ** 2 * 90 + (ny - 0.3) ** 2 * 75));
      const ridge = 1500 * Math.exp(-((ny - 0.58 + Math.sin(nx * 9) * 0.08) ** 2) * 55);
      const detail = 140 * (Math.sin(nx * 38) * Math.cos(ny * 31) + 1);
      const envelope = Math.sin(Math.PI * nx) * Math.sin(Math.PI * ny);
      elevations.push((peakA + peakB + peakC + ridge + detail) * envelope);
    }
  }

  return {
    camera: { center: [101.5, 30.45], zoom: 7.45, pitch: 55, bearing: -28 },
    layers: [{
      id: 'terrain',
      type: 'terrain',
      data: { bounds: [100.5, 29.7, 102.5, 31.3], width, height, elevations },
      elevationScale: 10,
      color: '#d8a85d',
    }],
  };
}
