import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  return {
    camera: { center: [0, 0], zoom: 3 },
    map: {
      getCameraState: () => ({ longitude: 0, latitude: 0, zoom: 3, bearing: 0, pitch: 0 }),
      onCameraChange() {},
      offCameraChange() {},
    },
    layers: [
      {
        id: 'read-only-stations',
        type: 'point',
        fill: '#327275',
        stroke: '#cbe6dc',
        strokeWidth: 3,
        radius: 16,
        shape: 'square',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'MultiPoint',
                coordinates: [
                  [-19, 8],
                  [-10, -4],
                  [-2, 7],
                  [6, -7],
                  [17, 5],
                ],
              },
            },
          ],
        },
      },
    ],
    async afterAdd(map) {
      map.getContainer().style.backgroundColor = '#e9f0f6';
      await map.addComponent({
        id: 'read-only-tools',
        type: 'control',
        position: 'top',
        offsetY: 24,
        buttons: [
          'zoom-in',
          'zoom-out',
          'reset-view',
          { id: 'info', label: 'Info', icon: 'i', onClick() {} },
        ],
      });
    },
  };
}
