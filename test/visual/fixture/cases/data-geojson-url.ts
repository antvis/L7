import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [-31, 14] as [number, number], zoom: 1.35, bearing: 8 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f3f7f9' },
    layers: [
      {
        id: 'stations-from-url',
        type: 'point',
        pickable: true,
        opacity: 0.91,
        shape: 'diamond',
        data: new URL('../data-input.geojson', import.meta.url).href,
        radius: { field: 'value', scale: { type: 'linear', domain: [2, 9], range: [14, 29] } },
        fill: {
          field: 'value',
          scale: { type: 'threshold', domain: [4, 7], range: ['#087f8c', '#e49e3f', '#ac3460'] },
        },
        stroke: '#263645',
        strokeWidth: 2,
      },
    ],
    async afterAdd(map) {
      for (const position of [
        [-58, 49],
        [-25, 52],
      ] as const) {
        const [x, y] = map.project([...position])!;
        if (map.pick([x * devicePixelRatio, y * devicePixelRatio])?.featureId !== 'north') {
          throw new Error(
            'The URL did not render both parts of the MultiPoint with its feature id',
          );
        }
      }
    },
  };
}
