import type { VisualCase } from '../types';

const cities: [number, number][] = [
  [116.4, 39.9],
  [121.47, 31.23],
  [113.26, 23.13],
  [104.06, 30.67],
];

export function createCase() {
  const camera = { center: [112, 32] as [number, number], zoom: 3.5 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#edf2f3', interactive: false },
    layers: [
      {
        id: 'line',
        type: 'line',
        data: {
          type: 'FeatureCollection',
          features: cities.map((city, index) => ({
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: [city, cities[(index + 1) % cities.length]],
            },
            properties: { width: index + 1 },
          })),
        },
        strokeWidth: {
          field: 'width',
          scale: { type: 'linear', domain: [1, 4], range: [2, 7] },
        },
        stroke: '#333333',
      },
    ],
  } satisfies VisualCase;
}
