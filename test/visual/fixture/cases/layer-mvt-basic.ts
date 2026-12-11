import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [13, 33] as [number, number], zoom: 0.35 };
  const tile = new URL('../../../../site/public/example-data/world.pbf', import.meta.url).href;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#eff6fa' },
    layers: [
      {
        id: 'mvt',
        type: 'mvt',
        data: `${tile}#{z}/{x}/{y}`,
        sourceLayer: ['cities', 'rivers', 'lakes'],
        maxTileZoom: 0,
        pickable: true,
        pointRadius: 5,
        pointFill: '#bf4939',
        lineStrokeWidth: 2,
        lineStroke: '#167b98',
        polygonFill: '#249d9b',
      },
    ],
    async afterAdd(map) {
      const paris = map.project([2.373, 48.8647])!;
      for (let frame = 0; frame < 120; frame++) {
        if (map.pick(paris)?.properties?.name === 'Paris') return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('Paris was not rendered by the world vector tile');
    },
  } satisfies VisualCase;
}
