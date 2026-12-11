import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = {
    center: [120.105, 30.264] as [number, number],
    zoom: 13.6,
    pitch: 43,
    bearing: -18,
  };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e8f0f6' },
    layers: [],
    async afterAdd(map) {
      await import('../../../../src/loader/model');
      const realNow = performance.now;
      performance.now = () => 1000;
      try {
        await map.addLayer({
          id: 'animated-model',
          type: 'model',
          visible: true,
          opacity: 0.88,
          zIndex: 7,
          minVisibleZoom: 9,
          maxVisibleZoom: 18,
          coordinates: [120.105, 30.261, 30],
          scale: [29, 29, 33],
          rotation: [0, 180, 12],
          tint: '#ffd9bd',
          animation: 'Idle',
          data: new URL('../../../../site/public/example-data/ant.glb', import.meta.url).href,
        } satisfies FullLayerConfig<'model'>);
      } finally {
        performance.now = realNow;
      }
      // Keep the clip 480 ms into playback for the capture.
      performance.now = () => 1480;
    },
  };
}
