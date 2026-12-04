import type { VisualCase } from './types';

export function createTextCase(): VisualCase {
  const cities = [
    [116.4, 39.9, 'Beijing'],
    [121.47, 31.23, 'Shanghai'],
    [113.26, 23.13, 'Guangzhou'],
    [104.06, 30.67, 'Chengdu'],
    [114.3, 30.6, 'Wuhan'],
    [108.9, 34.3, 'Xian'],
  ];

  return {
    camera: { center: [113, 32], zoom: 3.7 },
    layers: [{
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
      getText: { field: 'name', fallback: '' },
      getSize: 18,
      getColor: '#0f766e',
      fontWeight: '700',
    }],
  };
}
