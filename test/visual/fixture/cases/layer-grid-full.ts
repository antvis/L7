import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [12, 46] as [number, number], zoom: 4.15, bearing: -6 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#edf2ec' },
    layers: [
      {
        id: 'weighted-grid',
        type: 'grid',
        visible: true,
        opacity: 0.86,
        zIndex: 3,
        minVisibleZoom: 2,
        maxVisibleZoom: 9,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 220 }, (_, i) => {
            const x = 1 + i / 10;
            return {
              geometry: {
                type: 'Point',
                coordinates: [
                  x + ((i * 17) % 19) / 12,
                  45 + Math.sin(x / 4) * 5 + ((i * 23) % 17) / 8,
                ],
              },
              properties: { weight: 1 + (i % 7) },
            };
          }),
        },
        cellSizeMeters: 140_000,
        pickable: true,
        weight: { field: 'weight' },
        fill: {
          field: 'weightSum',
          scale: { type: 'threshold', domain: [8, 28], range: ['#98c9cd', '#348897', '#be4b5c'] },
        },
        stroke: '#23434d',
        strokeWidth: 1,
      } satisfies FullLayerConfig<'grid'>,
    ],
  };
}
