import type { VisualCase } from './types';

const cities = [
  [108, 35],
  [114, 37],
  [119, 33],
  [111, 29],
  [117, 27],
];

export function createPolygonCase(): VisualCase {
  return {
    camera: { center: [113.5, 32], zoom: 4.2 },
    layers: [{
      id: 'polygon',
      type: 'polygon',
      data: {
        type: 'FeatureCollection',
        features: cities.map(([lng, lat], index) => ({
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [lng - 1.4, lat - 1.2],
              [lng + 1.4, lat - 1.2],
              [lng + 1.4, lat + 1.2],
              [lng - 1.4, lat + 1.2],
              [lng - 1.4, lat - 1.2],
            ]],
          },
          properties: { group: index % 2 },
        })),
      },
      getFillColor: {
        field: 'group',
        scale: { type: 'ordinal', domain: [0, 1], range: ['#5b8ff9', '#e8684a'] },
      },
      opacity: 0.65,
    }],
  };
}
