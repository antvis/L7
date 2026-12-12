import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const focus: [number, number][] = [
    [106, 30],
    [111, 41],
    [124, 35],
    [120, 28],
    [106, 30],
  ];
  const frame: [number, number][] = [
    [103, 28],
    [126, 28],
    [126, 43],
    [103, 43],
    [103, 28],
  ];
  const camera = { center: [115, 35] as [number, number], zoom: 4.25, bearing: -7 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#eef1de', interactive: false },
    layers: [
      {
        id: 'darken-region',
        type: 'mask',
        targetLayerIds: ['spotlight'],
        clipMode: 'inside',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [frame] } }],
        },
      },
      {
        id: 'track',
        type: 'line',
        stroke: '#d47747',
        strokeWidth: 7,
        strokeDasharray: [13, 8],
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'MultiLineString',
                coordinates: [
                  [
                    [101, 33],
                    [110, 37],
                    [116, 33],
                    [126, 36],
                  ],
                  [
                    [112, 26],
                    [118, 31],
                    [114, 39],
                    [117, 44],
                  ],
                ],
              },
            },
          ],
        },
      },
      {
        id: 'spotlight',
        type: 'mask',
        overlayColor: '#263446a8',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [focus] } }],
        },
      },
    ],
  };
}
