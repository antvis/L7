import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [37.1, -2.65] as [number, number], zoom: 8.05, pitch: 49, bearing: 27 };
  const width = 80;
  const height = 72;
  const elevations = Array.from({ length: width * height }, (_, i) => {
    const x = (i % width) / (width - 1) - 0.48;
    const y = Math.floor(i / width) / (height - 1) - 0.48;
    const r = Math.hypot(x, y * 0.83);
    return 4100 * Math.exp(-((r - 0.14) ** 2) * 115) * (1 + Math.sin(x * 16 + y * 9) * 0.12);
  });
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f3e9de' },
    layers: [
      {
        id: 'crater',
        type: 'terrain',
        visible: true,
        opacity: 0.88,
        zIndex: 4,
        minVisibleZoom: 5,
        maxVisibleZoom: 14,
        data: { bounds: [36.34, -3.34, 37.88, -2.0], width, height, elevations },
        elevationScale: 8,
        fill: '#5978ac',
        maxSize: 68,
      } satisfies FullLayerConfig<'terrain', 'image'>,
    ],
  };
}
