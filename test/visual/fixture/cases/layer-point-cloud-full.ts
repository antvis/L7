import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [6.86, 45.83] as [number, number], zoom: 8.75, pitch: 48, bearing: -22 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#183040' },
    layers: [],
    async afterAdd(map) {
      await import('../../../../src/loader/point-cloud');
      await map.addLayer({
        id: 'ply',
        type: 'point-cloud',
        visible: true,
        opacity: 0.83,
        zIndex: 5,
        minVisibleZoom: 6,
        maxVisibleZoom: 16,
        coordinates: [...camera.center, 80],
        pointDiameter: 5,
        lod: true,
        fill: '#ffd675',
        data: new URL('../../../../site/public/example-data/alps-cloud.ply', import.meta.url).href,
      } satisfies FullLayerConfig<'point-cloud'>);
    },
  };
}
