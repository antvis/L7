import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const ring: [number, number][] = [
    [110, 38],
    [114, 45],
    [122, 42],
    [121, 36],
    [115, 35],
    [110, 38],
  ];
  const camera = { center: [116, 40] as [number, number], zoom: 4.5 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e9f3ef', interactive: false },
    layers: [
      {
        id: 'survey',
        type: 'point',
        fill: '#148e71',
        shape: 'square',
        radius: 6,
        opacity: 0.88,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 160 }, (_, i) => ({
            geometry: {
              type: 'Point',
              coordinates: [108 + (i % 16) * 1.05, 34.8 + Math.floor(i / 16) * 1.21],
            },
          })),
        },
      },
      {
        id: 'survey-boundary',
        type: 'mask',
        targetLayerIds: ['survey'],
        clipMode: 'inside',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [ring] } }],
        },
      },
    ],
  };
}
