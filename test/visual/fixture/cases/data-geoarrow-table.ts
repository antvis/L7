import { tableFromGeoJSON } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.24, pitch: 37, bearing: 16 };
  const data = tableFromGeoJSON({
    type: 'FeatureCollection',
    features: Array.from({ length: 8 }, (_, i) => ({
      geometry: { type: 'Point', coordinates: [((i % 4) - 1.5) * 86, (i < 4 ? -1 : 1) * 58] },
      properties: { height: 25 + i * 12, color: i < 4 ? '#e1a14d' : '#479c88' },
    })),
  });
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'columns-from-arrow',
        type: 'column',
        data,
        heightMeters: { field: 'height' },
        halfWidthMeters: 24,
        fill: { field: 'color' },
        opacity: 0.89,
      },
    ],
  };
}
