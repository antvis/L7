import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const ring: [number, number][] = [
    [109, 32],
    [113, 39],
    [121, 40],
    [122, 34],
    [117, 30],
    [109, 32],
  ];
  return {
    camera: { center: [116, 35], zoom: 4.4, bearing: 9 },
    layers: [
      {
        id: 'observations',
        type: 'point',
        fill: '#8670a8',
        radius: (_, i) => 5 + (i % 3),
        opacity: 0.86,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 176 }, (_, i) => ({
            geometry: {
              type: 'Point',
              coordinates: [107 + ((i * 47) % 177) / 10, 29 + ((i * 39) % 133) / 10],
            },
          })),
        },
      },
      {
        id: 'exclusion',
        type: 'mask',
        targetLayerIds: ['observations'],
        clipMode: 'outside',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [ring] } }],
        },
      },
    ],
  };
}
