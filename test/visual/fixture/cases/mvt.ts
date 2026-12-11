import { waitForVisual } from '../utils';
import type { VisualCase } from './types';

export function createMvtCase(): VisualCase {
  const camera = { center: [13, 33] as [number, number], zoom: 0.35 };
  const tile = new URL('../../../../site/public/example-data/world.pbf', import.meta.url).href;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#eff6fa' },
    layers: [{
      id: 'mvt', type: 'mvt', data: `${tile}#{z}/{x}/{y}`,
      sourceLayer: ['cities', 'rivers', 'lakes'], maxZoom: 0, pickable: true,
      getPointRadius: 5, getPointColor: '#bf4939',
      getLineWidth: 2, getLineColor: '#167b98', getFillColor: '#249d9b',
    }],
    async afterAdd(map) {
      const paris = map.project([2.373, 48.8647])!;
      await waitForVisual('MVT city', () => map.pick(paris)?.properties?.name === 'Paris');
    },
  };
}
