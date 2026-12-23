import type { NoneBasemap } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [179, 17] as [number, number], zoom: 3.25, pitch: 24, bearing: 14 };
  const map = {
    type: 'none',
    ...camera,
    backgroundColor: '#e6f0f5',
    wrapLongitude: false,
    interactive: true,
    boxZoom: true,
    dragPan: true,
    dragRotate: false,
    scrollZoom: true,
    doubleClickZoom: false,
    touchZoomRotate: true,
    touchPitch: false,
    keyboard: true,
    cooperativeGestures: true,
  } satisfies Required<NoneBasemap>;
  return {
    camera,
    map,
    layers: [
      {
        id: 'longitude-wrap',
        type: 'point',
        shape: 'diamond',
        radius: 19,
        fill: '#196e85',
        data: {
          type: 'FeatureCollection',
          features: [
            [166, 27],
            [172, 7],
            [181, 20],
            [-179, 32],
          ].map((coordinates) => ({
            geometry: { type: 'Point', coordinates: coordinates as [number, number] },
          })),
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'projection',
        type: 'popup',
        coordinates: [173, 13],
        content: 'Fixed world',
        closeButton: false,
      });
    },
  };
}
