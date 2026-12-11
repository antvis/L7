import type { ScaleConfig } from '@antv/l7';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  return {
    camera: { center: [123, 37], zoom: 4.7, bearing: -10 },
    layers: [],
    async afterAdd(map) {
      await map.addComponent({
        id: 'metric',
        type: 'scale',
        visible: true,
        position: 'bottom-left',
        offsetX: 24,
        offsetY: -24,
        maxWidth: 160,
        unit: 'metric',
      } satisfies Required<ScaleConfig>);
      await map.addComponent({
        id: 'imperial',
        type: 'scale',
        visible: true,
        position: 'right-bottom',
        offsetX: -24,
        offsetY: -24,
        maxWidth: 160,
        unit: 'imperial',
      } satisfies Required<ScaleConfig>);
    },
  };
}
