import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: -0.2 };
  return {
    camera,
    map: {
      ...camera,
      type: 'globe',
      atmosphere: { color: '#9aa0a6', thickness: 0.03, opacity: 0.4 },
    },
    layers: [
      {
        id: 'moon',
        type: 'bitmap',
        image: new URL('../moon-lroc.jpg', import.meta.url).href,
        bounds: [-180, -90, 180, 90],
      },
    ],
  };
}
