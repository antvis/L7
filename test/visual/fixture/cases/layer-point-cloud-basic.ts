import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [0, 0] as [number, number], zoom: 0.35, pitch: 35, bearing: -18 };
  const positions: number[] = [];
  const colors: number[] = [];
  for (let y = -140; y <= 140; y += 10) {
    for (let x = -190; x <= 190; x += 10) {
      const lift = Math.cos(x / 70) * Math.cos(y / 65) * 75;
      positions.push(x, y, lift);
      colors.push(Math.round(140 + lift), 118, Math.round(170 - lift));
    }
  }
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'point-cloud',
        type: 'point-cloud',
        coordinates: [0, 0],
        data: { positions, colors },
        pointDiameter: 5,
        lod: true,
      },
    ],
  } satisfies VisualCase;
}
