import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [13, 33] as [number, number], zoom: 0.35 };
  const tile = new URL('../world.pbf', import.meta.url).href;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#eff6fa' },
    layers: [
      {
        id: 'mvt',
        type: 'mvt',
        data: { tiles: `${tile}#{z}/{x}/{y}`, maxTileZoom: 0 },
        sourceLayer: ['cities', 'rivers', 'lakes'],
        pickable: true,
        point: { radius: 5, fill: '#bf4939' },
        line: { strokeWidth: 2, stroke: '#167b98' },
        polygon: { fill: '#249d9b' },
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
