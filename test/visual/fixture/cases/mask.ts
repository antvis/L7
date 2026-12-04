import type { VisualCase } from './types';

export function createMaskCase(mode: 'inside' | 'outside' | 'spotlight' = 'inside'): VisualCase {
  const points = Array.from({ length: 180 }, (_, index) => ({
    type: 'Feature' as const,
    geometry: {
      type: 'Point' as const,
      coordinates: [110 + (index * 37 % 120) / 10, 35 + (index * 53 % 100) / 10],
    },
  }));
  const clipSpotlight: VisualCase['layers'] = mode === 'spotlight' ? [{
    id: 'clip-spotlight',
    type: 'mask',
    targetIds: ['mask'],
    data: {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        geometry: {
          type: 'Polygon',
          coordinates: [[[106.5, 38], [125.5, 38], [125.5, 45.5], [106.5, 45.5], [106.5, 38]]],
        },
      }],
    },
  }] : [];
  return {
    camera: { center: [116, 40], zoom: 4.5 },
    layers: [
      ...clipSpotlight,
      {
        id: 'masked-points',
        type: 'point',
        data: { type: 'FeatureCollection', features: points },
        getRadius: 7,
        getFillColor: '#16a34a',
      },
      {
        id: 'mask',
        type: 'mask',
        ...(mode === 'spotlight' ? {} : { targetIds: ['masked-points'], clipMode: mode }),
        data: {
          type: 'FeatureCollection',
          features: [{
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [[
                [112.5, 42.5],
                [118.5, 44.5],
                [122, 41],
                [120, 36],
                [113, 36],
                [110, 39],
                [112.5, 42.5],
              ]],
            },
          }],
        },
      },
    ],
  };
}
