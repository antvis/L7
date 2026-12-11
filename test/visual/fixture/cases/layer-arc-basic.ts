import type { VisualCase } from '../types';

const destinations: [number, number, string][] = [
  [-0.13, 51.51, '#f5222d'],
  [37.62, 55.75, '#fa8c16'],
  [55.27, 25.2, '#52c41a'],
  [103.82, 1.35, '#13c2c2'],
  [139.69, 35.68, '#722ed1'],
];

export function createCase() {
  return {
    camera: { center: [72, 38], zoom: 1.25 },
    layers: [
      {
        id: 'arc',
        type: 'arc',
        data: {
          type: 'FeatureCollection',
          features: destinations.map(([lng, lat, color]) => ({
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: [
                [116.4, 39.9],
                [lng, lat],
              ],
            },
            properties: { color },
          })),
        },
        strokeWidth: 4,
        stroke: { field: 'color' },
      },
    ],
  } satisfies VisualCase;
}
