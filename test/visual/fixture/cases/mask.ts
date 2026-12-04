import type { VisualCase } from './types';

export function createMaskCase(): VisualCase {
  return {
    camera: { center: [116, 40], zoom: 4.5 },
    layers: [{
      id: 'mask',
      type: 'mask',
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
      color: '#00000099',
    }],
  };
}
