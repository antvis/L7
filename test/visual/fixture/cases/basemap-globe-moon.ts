import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: -0.2 };
  return {
    camera,
    map: {
      ...camera,
      type: 'globe',
      atmosphere: { color: '#9aa0a6', thickness: 0.03, opacity: 0.4 },
      // 固定直射点保证快照确定性；直射经度 90° 时晨昏线纵贯月面。
      lighting: { sun: [90, 0], ambient: 0.06, softness: 0.12 },
    },
    layers: [
      {
        id: 'moon',
        type: 'bitmap',
        // NASA LRO LROC WAC global mosaic (public domain), same as the site demo.
        image: 'https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_poles_1k.jpg',
        bounds: [-180, -90, 180, 90],
      },
    ],
  };
}
