import { WindLayer } from '../../../../src/layer/wind';
import { tableFromGeoJSON } from '../../../../src/source';
import { waitForVisual } from '../utils';
import type { VisualCase } from './types';

export function createWindCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 1 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#142d44' },
    layers: [],
    async afterAdd(map) {
      const data = tableFromGeoJSON({
        type: 'FeatureCollection',
        features: [-50, 0, 50].flatMap((latitude) => [-105, 0, 105].map((longitude) => ({
          geometry: { type: 'Point', coordinates: [longitude, latitude] },
          properties: { u: 18, v: longitude / 7 },
        }))),
      });
      const layer = new WindLayer(data, {
        id: 'wind', particleCount: 500, strokeWidth: 3, stroke: '#6ee7dc', trailLengthPixels: 22,
      });

      // Advance the simulation by fixed steps and stop scheduling at the capture frame.
      const build = layer.build.bind(layer);
      const draw = layer.draw.bind(layer);
      const frames = 9;
      let frame = 0;
      layer.build = (context) => build({
        ...context,
        invalidate: () => { if (frame < frames) context.invalidate(); },
      });
      layer.draw = (pass, viewport) => {
        const now = performance.now;
        const time = 1000 + 50 * frame++;
        performance.now = () => time;
        try {
          draw(pass, viewport);
        } finally {
          performance.now = now;
        }
      };
      await map.addLayer(layer);
      await waitForVisual('wind particles', () => frame >= frames);
    },
  };
}
