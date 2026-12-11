import { createLayer } from '../../../../src/layer';
import { tableFromGeoJSON } from '../../../../src/source';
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

      const layer = await createLayer({
        id: 'band-wind',
        type: 'wind',
        data,
        particleCount: 500,
        strokeWidth: 3,
        stroke: '#6ee7dc',
        trailLengthPixels: 22,
        speedFactor: 8500,
      });
      const build = layer.build.bind(layer);
      const draw = layer.draw.bind(layer);
      const lastFrame = 9;
      let frame = 0;

      // Step through nine evenly spaced renders instead of using wall-clock time.
      layer.build = (context) =>
        build({
          ...context,
          invalidate: () => {
            if (frame < lastFrame) context.invalidate();
          },
        });
      layer.draw = (pass, viewport) => {
        const realNow = performance.now;
        const time = 1000 + 50 * frame++;
        performance.now = () => time;
        try {
          draw(pass, viewport);
        } finally {
          performance.now = realNow;
        }
      };

      await map.addLayer(layer);
      for (let i = 0; i < 120; i++) {
        if (frame >= lastFrame) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The band wind did not reach the chosen render frame');
    },
  };
}
