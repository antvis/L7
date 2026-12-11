import { createLayer } from '../../../../src/layer';
import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [134, 28] as [number, number], zoom: 2.3, bearing: 11 };
  const config = {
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
      const layer = await createLayer(config);
      const build = layer.build.bind(layer);
      const draw = layer.draw.bind(layer);
      const lastFrame = 14;
      let frame = 0;

      // Simulate the vortex at 40 ms intervals and leave the final frame on screen.
      layer.build = (context) =>
        build({
          ...context,
          invalidate: () => {
            if (frame < lastFrame) context.invalidate();
          },
        });
      layer.draw = (pass, viewport) => {
        const realNow = performance.now;
        const time = 1000 + 40 * frame++;
        performance.now = () => time;
        try {
          draw(pass, viewport);
        } finally {
          performance.now = realNow;
        }
      };

      await map.addLayer(layer, config);
      for (let i = 0; i < 120; i++) {
        if (frame >= lastFrame) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The Pacific vortex did not reach the chosen render frame');
    },
  };
}
