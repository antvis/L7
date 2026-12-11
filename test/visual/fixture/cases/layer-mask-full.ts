import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.16, bearing: 15 };
  const ring: [number, number][] = [
    [-145, -28],
    [-105, 75],
    [30, 120],
    [144, 29],
    [95, -110],
    [-145, -28],
  ];
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'rings',
        type: 'point',
        radius: 7,
        shape: 'diamond',
        fill: (_, i) => (i % 3 ? '#346f91' : '#cb6b85'),
        data: {
          type: 'FeatureCollection',
          features: [51, 94, 145, 204].flatMap((radius, ringIndex) =>
            Array.from({ length: 26 }, (_, i) => {
              const angle = (i * Math.PI) / 13 + ringIndex * 0.11;
              return {
                geometry: {
                  type: 'Point',
                  coordinates: [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8],
                },
              };
            }),
          ),
        },
      },
      {
        id: 'ring-clip',
        type: 'mask',
        visible: true,
        opacity: 0.81,
        zIndex: 6,
        minVisibleZoom: -2,
        maxVisibleZoom: 7,
        targetLayerIds: ['rings'],
        clipMode: 'outside',
        overlayColor: '#34233ba8',
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [ring] } }],
        },
      } satisfies FullLayerConfig<'mask'>,
    ],
  };
}
