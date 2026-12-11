import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [130.57, 47.01] as [number, number], zoom: 10.35, bearing: 12 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#c7dfe3' },
    layers: [],
    async afterAdd(map) {
      await import('../../../../src/loader/cog');
      await map.addLayer({
        id: 'landsat-ndvi',
        type: 'cog',
        visible: true,
        opacity: 0.86,
        zIndex: 4,
        minVisibleZoom: 6,
        maxVisibleZoom: 17,
        maxSize: 180,
        bounds: [130.4036, 46.9081, 130.7415, 47.1045],
        data: new URL(
          '../../../../site/public/example-data/landsat-8-vegetation.tif',
          import.meta.url,
        ).href,
        analysis: { operation: 'normalizedDifference', bands: [2, 1], domain: [0, 0.5] },
      } satisfies FullLayerConfig<'cog'>);
    },
  };
}
