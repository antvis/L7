import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.55, pitch: 45, bearing: 31 };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'building-towers',
        type: 'column',
        shape: 'square',
        visible: true,
        opacity: 0.87,
        zIndex: 6,
        minVisibleZoom: -1,
        maxVisibleZoom: 6,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 12 }, (_, i) => ({
            geometry: {
              type: 'Point',
              coordinates: [((i % 4) - 1.5) * 73, (Math.floor(i / 4) - 1) * 78],
            },
            properties: { height: 27 + i * 7, group: i % 3 },
          })),
        },
        pickable: true,
        elevation: { field: 'height' },
        radius: (_, i) => 12 + (i % 4) * 4,
        fill: {
          field: 'group',
          scale: { type: 'ordinal', domain: [0, 1, 2], range: ['#d8844e', '#29998e', '#6161a5'] },
        },
        stroke: '#eeeeff',
        strokeWidth: 1.5,
      } satisfies FullLayerConfig<'column', 'elevationScale' | 'transitions'>,
    ],
  };
}
