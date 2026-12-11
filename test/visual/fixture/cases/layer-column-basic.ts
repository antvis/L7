import type { VisualCase } from '../types';

export function createCase() {
  const columns: [number, number, number, number, string][] = [
    [119.55, 31.05, 12_000, 5_000, '#ff4d4f'],
    [119.75, 31.18, 18_000, 6_000, '#fa8c16'],
    [119.95, 31.1, 24_000, 7_000, '#fadb14'],
    [120.15, 31.25, 20_000, 6_000, '#52c41a'],
    [119.65, 31.38, 15_000, 5_000, '#13c2c2'],
    [119.9, 31.42, 26_000, 7_000, '#1677ff'],
    [120.2, 31.42, 14_000, 5_000, '#722ed1'],
  ];

  const camera = { center: [119.9, 31.22] as [number, number], zoom: 8.1, pitch: 50, bearing: -20 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e7efed', interactive: false },
    layers: [
      {
        id: 'column',
        type: 'column',
        data: {
          type: 'FeatureCollection',
          features: columns.map(([lng, lat, height, radius, color]) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [lng, lat] },
            properties: { height, radius, color },
          })),
        },
        heightMeters: { field: 'height' },
        halfWidthMeters: { field: 'radius' },
        fill: { field: 'color' },
      },
    ],
  } satisfies VisualCase;
}
