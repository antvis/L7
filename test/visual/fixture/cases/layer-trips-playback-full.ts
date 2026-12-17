import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.24, bearing: -12 };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [],
    async afterAdd(map) {
      const realNow = performance.now;
      performance.now = () => 1000;
      try {
        await map.addLayer({
          id: 'commuter-playback',
          type: 'trips',
          visible: true,
          opacity: 0.83,
          zIndex: 4,
          minVisibleZoom: -2,
          maxVisibleZoom: 6,
          data: {
            type: 'FeatureCollection',
            features: [-100, 0, 100].map((y, i) => ({
              geometry: {
                type: 'LineString',
                coordinates: [
                  [-244, y - 30],
                  [-136, y],
                  [-32, y - 35],
                  [77, y + 20],
                  [221, y],
                ],
              },
              properties: {
                timestamps: [0, 10, 21, 33, 49],
                color: ['#0b887a', '#b2355d', '#3c64a1'][i],
              },
            })),
          },
          speed: 1.6,
          trailDuration: 23,
          stroke: { field: 'color' },
          strokeWidth: 14,
          timestamps: { field: 'timestamps' },
          pickable: true,
        } satisfies FullLayerConfig<'trips', 'currentTime'>);
      } finally {
        performance.now = realNow;
      }
      // Capture automatic playback after 18 seconds, with the configured speed applied.
      performance.now = () => 19_000;
    },
  };
}
