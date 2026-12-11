import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [12.45, 41.91] as [number, number], zoom: 10.6, bearing: 15 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#263041' },
    layers: [
      {
        id: 'loop-trips',
        type: 'trips',
        visible: true,
        opacity: 0.87,
        zIndex: 5,
        minVisibleZoom: 8,
        maxVisibleZoom: 18,
        data: {
          type: 'FeatureCollection',
          features: [0.06, 0.12, 0.18].map((radius, i) => ({
            geometry: {
              type: 'LineString',
              coordinates: Array.from({ length: 13 }, (_, j) => {
                const angle = (j * Math.PI) / 6 + i * 0.52;
                return [12.45 + Math.cos(angle) * radius, 41.91 + Math.sin(angle) * radius * 0.52];
              }),
            },
            properties: {
              times: Array.from({ length: 13 }, (_, j) => j * 7),
              color: ['#64dec9', '#ffa978', '#9bb7ff'][i],
            },
          })),
        },
        pickable: true,
        timestamps: { field: 'times' },
        stroke: { field: 'color' },
        strokeWidth: (_, i) => 7 + 3 * i,
        speed: 2,
        currentTime: 55,
        trailDuration: 37,
      } satisfies FullLayerConfig<'trips'>,
    ],
  };
}
