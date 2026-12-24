import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [-104, 37] as [number, number], zoom: 3.8 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#fff1df' },
    layers: [
      {
        id: 'weighted-hexes',
        type: 'hexagon',
        visible: true,
        opacity: 0.83,
        zIndex: 6,
        minVisibleZoom: 1,
        maxVisibleZoom: 9,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 400 }, (_, i) => {
            const angle = i * 2.4;
            const distance = 8 * Math.sqrt((i + 1) / 400);
            return {
              geometry: {
                type: 'Point',
                coordinates: [
                  -104 + 1.4 * Math.cos(angle) * distance,
                  37 + Math.sin(angle) * distance,
                ],
              },
              properties: { weight: 2 + (i % 11) },
            };
          }),
        },
        radius: 130_000,
        pickable: true,
        weight: { field: 'weight' },
        fill: {
          field: 'weightSum',
          scale: { type: 'quantize', domain: [2, 70], range: ['#aadac7', '#40a890', '#215313'] },
        },
        stroke: '#284f49',
        strokeWidth: 1,
      } satisfies FullLayerConfig<'hexagon'>,
    ],
  };
}
