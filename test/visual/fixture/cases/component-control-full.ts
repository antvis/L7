import type { ControlConfig } from '@antv/l7';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  return {
    camera: { center: [104, 39], zoom: 4, bearing: 15 },
    layers: [],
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
