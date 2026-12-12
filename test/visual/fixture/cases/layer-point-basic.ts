import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [113, 36] as [number, number], zoom: 4.5 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#16283b' },
    layers: [
      {
        id: 'point',
        type: 'point',
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 28 }, (_, index) => ({
            geometry: {
              type: 'Point',
              coordinates: [102 + ((index * 61) % 220) / 10, 28 + ((index * 47) % 160) / 10],
            },
            properties: { size: index % 8, group: index % 3 },
          })),
        },
        radius: { field: 'size', scale: { type: 'linear', domain: [0, 7], range: [5, 19] } },
        fill: {
          field: 'group',
          scale: { type: 'ordinal', domain: [0, 1, 2], range: ['#50d5c9', '#ffd166', '#f6879c'] },
        },
        strokeWidth: 2,
        stroke: '#f4f9ff',
      },
    ],
  } satisfies VisualCase;
}
