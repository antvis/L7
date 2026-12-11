import type { VisualCase } from '../types';

export function createCase() {
  const routes: [number, number][][] = [
    [
      [121.34, 31.2],
      [121.39, 31.22],
      [121.43, 31.24],
      [121.47, 31.24],
      [121.51, 31.23],
      [121.57, 31.21],
      [121.64, 31.19],
    ],
    [
      [121.41, 31.13],
      [121.43, 31.17],
      [121.45, 31.2],
      [121.48, 31.23],
      [121.5, 31.27],
      [121.52, 31.31],
      [121.54, 31.35],
    ],
    [
      [121.32, 31.3],
      [121.37, 31.29],
      [121.41, 31.27],
      [121.45, 31.25],
      [121.49, 31.22],
      [121.53, 31.18],
      [121.58, 31.15],
    ],
    [
      [121.38, 31.36],
      [121.41, 31.32],
      [121.44, 31.29],
      [121.47, 31.26],
      [121.5, 31.23],
      [121.55, 31.22],
      [121.6, 31.24],
    ],
  ];
  const colors = ['#00bcd4', '#e11d8a', '#f59e0b', '#16a34a'];

  const camera = { center: [121.49, 31.24] as [number, number], zoom: 10.6 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f3efdc', interactive: false },
    layers: [
      {
        id: 'trips',
        type: 'trips',
        data: {
          type: 'FeatureCollection',
          features: routes.map((coordinates, index) => ({
            type: 'Feature',
            geometry: { type: 'LineString', coordinates },
            properties: {
              timestamps: coordinates.map((_, pointIndex) => pointIndex * 10),
              color: colors[index],
            },
          })),
        },
        stroke: { field: 'color' },
        strokeWidth: 8,
        trailDuration: 38,
        currentTime: 45,
      },
    ],
  } satisfies VisualCase;
}
