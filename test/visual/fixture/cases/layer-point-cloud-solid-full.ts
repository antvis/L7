import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.42, bearing: 19, pitch: 43 };
  const positions: number[] = [];
  for (let row = 0; row < 27; row++) {
    for (let i = 0; i < 65; i++) {
      const angle = (i / 65) * Math.PI * 2;
      const radius = 125 + 25 * Math.cos((row / 26) * Math.PI * 2);
      positions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        (row - 13) * 7 + Math.sin(angle * 3) * 16,
      );
    }
  }
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'ring-scan',
        type: 'point-cloud',
        visible: true,
        opacity: 0.8,
        zIndex: 4,
        minVisibleZoom: -1,
        maxVisibleZoom: 7,
        coordinates: [0, 0, 15],
        data: { positions },
        fill: '#316687',
        pointDiameter: 5,
        lod: true,
      } satisfies FullLayerConfig<'point-cloud'>,
    ],
  };
}
