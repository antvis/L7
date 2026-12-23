import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0, bearing: -10 };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'sensors',
        type: 'point',
        opacity: 0.84,
        visible: true,
        zIndex: 4,
        minVisibleZoom: -1,
        maxVisibleZoom: 6,
        data: {
          type: 'FeatureCollection',
          features: Array.from({ length: 25 }, (_, i) => {
            const angle = i * 0.61;
            const distance = 20 + i * 8;
            return {
              geometry: {
                type: 'Point',
                coordinates: [Math.cos(angle) * distance, Math.sin(angle) * distance],
              },
              properties: { level: i % 5, group: i % 3 },
            };
          }),
        },
        pickable: true,
        featureId: (_, index) => `sensor-${index}`,
        shape: 'diamond',
        radius: { field: 'level', scale: { type: 'linear', domain: [0, 4], range: [7, 20] } },
        fill: {
          field: 'group',
          scale: { type: 'ordinal', domain: [0, 1, 2], range: ['#bb3a61', '#0d806e', '#f2b64b'] },
        },
        stroke: '#263c52',
        strokeWidth: 3,
        glow: { radius: 5, color: '#69d8c4', opacity: 0.32 },
        pulse: { duration: 1_000_000, radiusScale: 1 },
        hover: { fill: '#ffffff', stroke: '#263c52' },
        selection: { fill: '#ffd56f', stroke: '#5e3b20' },
      } satisfies FullLayerConfig<'point'>,
    ],
  };
}
