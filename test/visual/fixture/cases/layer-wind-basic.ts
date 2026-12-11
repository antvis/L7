import { tableFromGeoJSON } from '../../../../src/source';
import { addFrozenWindLayer } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 1 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#142d44' },
    layers: [],
    async afterAdd(map) {
      const data = tableFromGeoJSON({
        type: 'FeatureCollection',
        features: [-50, 0, 50].flatMap((latitude) =>
          [-105, 0, 105].map((longitude) => ({
            geometry: { type: 'Point', coordinates: [longitude, latitude] },
            properties: { u: 18, v: longitude / 7 },
          })),
        ),
      });
      await addFrozenWindLayer(
        map,
        {
          id: 'band-wind',
          type: 'wind',
          data,
          particleCount: 500,
          strokeWidth: 3,
          stroke: '#6ee7dc',
          trailLengthPixels: 22,
          speedFactor: 8500,
        },
        9,
      );
    },
  };
}
