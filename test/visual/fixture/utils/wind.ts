import type { Map, WindLayerConfig } from '@antv/l7';
import { createLayer } from '../../../../src/layer';
import { waitForVisual } from './wait';

export async function addFrozenWindLayer(
  map: Map,
  config: WindLayerConfig,
  frames: number,
): Promise<void> {
  const layer = await createLayer(config);
  const build = layer.build.bind(layer);
  const draw = layer.draw.bind(layer);
  let frame = 0;

  // Advance the simulation by fixed steps and stop scheduling at the capture frame.
  layer.build = (context) =>
    build({
      ...context,
      invalidate: () => {
        if (frame < frames) context.invalidate();
      },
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

  await map.addLayer(layer, config);
  await waitForVisual('wind particles', () => frame >= frames);
}
