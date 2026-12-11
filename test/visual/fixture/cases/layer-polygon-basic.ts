import type { VisualCase } from '../types';

const cities = [
  [108, 35],
  [114, 37],
  [119, 33],
  [111, 29],
  [117, 27],
];

export function createCase() {
  const camera = { center: [113.5, 32] as [number, number], zoom: 4.2, pitch: 48, bearing: -18 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e8eee1', interactive: false },
    layers: [
      {
        id: 'polygon',
        type: 'polygon',
        data: {
          type: 'FeatureCollection',
          features: cities.map(([lng, lat], index) => ({
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [
                [
                  [lng - 1.4, lat - 1.2],
                  [lng + 1.4, lat - 1.2],
                  [lng + 1.4, lat + 1.2],
                  [lng - 1.4, lat + 1.2],
                  [lng - 1.4, lat - 1.2],
                ],
              ],
            },
            properties: { group: index % 2, elevation: 80_000 + index * 35_000 },
          })),
        },
        fill: {
          field: 'group',
          scale: { type: 'ordinal', domain: [0, 1], range: ['#5b8ff9', '#e8684a'] },
        },
        heightMeters: { field: 'elevation' },
        extruded: true,
        opacity: 0.82,
      },
    ],
  } satisfies VisualCase;
}
