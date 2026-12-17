import type { VisualCase } from '../types';

export function createCase() {
  const cities: [number, number, string][] = [
    [116.4, 39.9, 'Beijing'],
    [121.47, 31.23, 'Shanghai'],
    [113.26, 23.13, 'Guangzhou'],
    [104.06, 30.67, 'Chengdu'],
    [114.3, 30.6, 'Wuhan'],
    [108.9, 34.3, 'Xian'],
  ];

  const camera = { center: [113, 32] as [number, number], zoom: 3.7 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#dfead4', interactive: false },
    layers: [
      {
        id: 'text',
        type: 'text',
        data: {
          type: 'FeatureCollection',
          features: cities.map(([lng, lat, name]) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [lng, lat] },
            properties: { name },
          })),
        },
        text: { field: 'name', fallback: '' },
        fontSize: 22,
        fill: '#0f766e',
        fontWeight: '700',
      },
    ],
  } satisfies VisualCase;
}
