import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.19, bearing: -12 };
  const focus: [number, number][] = [
    [-108, -119],
    [-150, 24],
    [-87, 105],
    [72, 116],
    [142, -17],
    [56, -110],
    [-108, -119],
  ];
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'lights',
        type: 'point',
        radius: (_, i) => 6 + (i % 4) * 2,
        fill: '#e4a644',
        stroke: '#172d49',
        strokeWidth: 2,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 81 }, (_, i) => ({
            geometry: {
              type: 'Point',
              coordinates: [((i % 9) - 4) * 56, (Math.floor(i / 9) - 4) * 42 + (i % 3) * 8],
            },
          })),
        },
      },
      {
        id: 'inspection-window',
        type: 'mask',
        visible: true,
        opacity: 0.96,
        zIndex: 5,
        minVisibleZoom: -2,
        maxVisibleZoom: 6,
        overlayColor: '#232844bb',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [focus] } }],
        },
      } satisfies FullLayerConfig<'mask', 'targetLayerIds' | 'clipMode'>,
    ],
  };
}
