import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.1 };
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'density-front',
        type: 'heatmap',
        visible: true,
        opacity: 0.82,
        zIndex: 4,
        minVisibleZoom: -2,
        maxVisibleZoom: 8,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 190 }, (_, i) => {
            const x = i * 2.75 - 260;
            return {
              geometry: {
                type: 'Point',
                coordinates: [x, Math.cos(x / 71) * 70 + ((i * 23) % 33) - 16],
              },
              properties: { density: 1.2 + (1 + Math.sin(x / 50)) * 3 },
            };
          }),
        },
        radiusPixels: 50,
        intensity: 0.019,
        weight: { field: 'density' },
        colorRamp: ['#11455d00', '#275ea5', '#32af98', '#ffd675', '#c2336c'],
      } satisfies FullLayerConfig<'heatmap'>,
    ],
  };
}
