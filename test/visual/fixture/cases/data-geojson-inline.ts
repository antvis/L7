import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.12, bearing: -8 };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'inline-parcel',
        type: 'polygon',
        fill: '#4da895',
        opacity: 0.84,
        stroke: '#155957',
        strokeWidth: 5,
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [-240, -111],
                    [174, -137],
                    [228, 78],
                    [27, 137],
                    [-200, 105],
                    [-240, -111],
                  ],
                  [
                    [-110, -53],
                    [-96, 57],
                    [64, 55],
                    [58, -68],
                    [-110, -53],
                  ],
                ],
              },
            },
          ],
        },
      },
    ],
  };
}
