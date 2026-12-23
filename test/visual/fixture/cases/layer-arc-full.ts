import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [-40, 25] as [number, number], zoom: 1.02, bearing: 10 };
  const routes: [[number, number], [number, number], string][] = [
    [[-74, 40.7], [-9.1, 38.7], '#ffd584'],
    [[-80.2, 25.8], [-15.5, 14.7], '#69e2cd'],
    [[-43.2, -22.9], [18.4, -33.9], '#f07da4'],
    [[-79.4, 43.6], [4.9, 52.4], '#8bafff'],
  ];
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#203847' },
    layers: [
      {
        id: 'atlantic-corridors',
        type: 'arc',
        visible: true,
        opacity: 0.88,
        zIndex: 3,
        minVisibleZoom: 0,
        maxVisibleZoom: 7,
        data: {
          type: 'FeatureCollection',
          features: routes.map(([from, to, color]) => ({
            geometry: { type: 'LineString', coordinates: [from, to] },
            properties: { color },
          })),
        },
        pickable: true,
        featureId: { field: 'color' },
        stroke: { field: 'color' },
        strokeEnd: '#fff3ce',
        strokeWidth: 7,
        glow: { radius: 4, color: '#8de8dc', opacity: 0.35 },
        strokeDasharray: [16, 9],
        strokeLinecap: 'square',
        strokeLinejoin: 'bevel',
        arcHeight: 0.16,
        hover: { stroke: '#ffffff' },
        selection: { stroke: '#ffdf80' },
      } satisfies FullLayerConfig<'arc', 'strokeAnimation' | 'elevationScale' | 'transitions'>,
    ],
  };
}
