import type { PopupConfig } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [111, 33] as [number, number], zoom: 4.2 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e8eff1', interactive: false },
    layers: [],
    async afterAdd(map) {
      await map.addLayer({
        id: 'station',
        type: 'point',
        radius: 12,
        fill: '#b43564',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Point', coordinates: camera.center } }],
        },
      });
      await map.addComponent({
        id: 'station-label',
        type: 'popup',
        coordinates: camera.center,
        content: 'Central station',
        visible: true,
        closeButton: false,
        interactive: false,
        offsetX: 16,
        offsetY: -18,
      } satisfies Required<PopupConfig>);
    },
  };
}
