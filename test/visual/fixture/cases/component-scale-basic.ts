import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0 };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'floor-plan',
        type: 'polygon',
        fill: '#d8e9ee',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [-220, -130],
                    [220, -130],
                    [220, 125],
                    [0, 125],
                    [0, 45],
                    [-220, 45],
                    [-220, -130],
                  ],
                ],
              },
            },
          ],
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'metric',
        type: 'scale',
        position: 'bottom-left',
        offsetX: 16,
        offsetY: -16,
      });
      await map.addComponent({
        id: 'imperial',
        type: 'scale',
        position: 'right-bottom',
        offsetX: -16,
        offsetY: -16,
        unit: 'imperial',
        maxWidth: 140,
      });
    },
  };
}
