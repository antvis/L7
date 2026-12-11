import type { ControlConfig } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [104, 39] as [number, number], zoom: 4, bearing: 15 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#dce8f2', interactive: false },
    layers: [
      {
        id: 'route-preview',
        type: 'line',
        stroke: '#317399',
        strokeWidth: 9,
        strokeLinejoin: 'round',
        strokeLinecap: 'round',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'LineString',
                coordinates: [
                  [94, 34],
                  [99, 41],
                  [104, 37],
                  [111, 42],
                  [114, 38],
                ],
              },
            },
          ],
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'toolbar',
        type: 'control',
        visible: true,
        position: 'right-top',
        offsetX: -24,
        offsetY: 30,
        buttons: [
          ['zoom-in', 'zoom-out'],
          [
            'reset-view',
            {
              id: 'north',
              label: 'Face north',
              icon: 'N',
              onClick: ({ map }) => map.setBearing(0),
            },
          ],
        ],
      } satisfies Required<ControlConfig>);
    },
  };
}
