import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [6.85, 45.83] as [number, number], zoom: 8.7, pitch: 48, bearing: -22 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#dceaf2' },
    layers: [],
    async afterAdd(map) {
      await import('../../../../src/loader/cog');
      await map.addLayer({
        id: 'dem',
        type: 'terrain',
        visible: true,
        opacity: 0.92,
        zIndex: 5,
        minVisibleZoom: 5,
        maxVisibleZoom: 15,
        maxSize: 96,
        elevationScale: 7,
        fill: '#b4dec6',
        data: new URL('../../../../site/public/example-data/alps-dem.tif', import.meta.url).href,
        image: new URL('../../../../site/public/example-data/alps-relief.png', import.meta.url)
          .href,
      } satisfies FullLayerConfig<'terrain'>);
    },
  };
}
