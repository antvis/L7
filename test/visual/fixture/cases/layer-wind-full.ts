import { addFrozenWindLayer, type FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [134, 28] as [number, number], zoom: 2.3, bearing: 11 };
  const layer = {
    id: 'pacific-vortex',
    type: 'wind',
    visible: true,
    opacity: 0.85,
    zIndex: 6,
    minVisibleZoom: 0,
    maxVisibleZoom: 10,
    particleCount: 780,
    speedFactor: 15500,
    stroke: '#df6e5d',
    strokeWidth: 3,
    trailLengthPixels: 31,
    u: { field: 'eastward' },
    v: { field: 'northward' },
    data: {
      type: 'FeatureCollection',
      features: [-5, 10, 25, 40, 55].flatMap((lat) =>
        [91, 113, 135, 157, 179].map((lng) => ({
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { eastward: -(lat - 25) * 0.66 + 7, northward: (lng - 135) * 0.48 },
        })),
      ),
    },
  } satisfies FullLayerConfig<'wind'>;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f3e8dc' },
    layers: [],
    async afterAdd(map) {
      await addFrozenWindLayer(map, layer, 12);
    },
  };
}
