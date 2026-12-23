import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.14, bearing: -8 };
  const routeColors = ['#c7476b', '#18817c', '#4a63a7', '#c67b25'] as const;
  const paths: [number, number][][] = [
    [
      [-250, 110],
      [-150, 150],
      [-30, 90],
      [155, 135],
      [240, 45],
    ],
    [
      [-250, 28],
      [-145, -25],
      [-50, 32],
      [80, -15],
      [240, 12],
    ],
    [
      [-200, -95],
      [-100, -163],
      [35, -72],
      [165, -153],
      [240, -80],
    ],
    [
      [-258, -40],
      [-181, -101],
      [-146, 75],
      [-90, 127],
    ],
  ];
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'corridors',
        type: 'line',
        opacity: 0.9,
        visible: true,
        zIndex: 5,
        minVisibleZoom: -1,
        maxVisibleZoom: 4,
        pickable: true,
        featureId: (_, i) => `line-${i}`,
        stroke: (_, i) => routeColors[i],
        strokeEnd: '#f8e5a8',
        data: {
          type: 'FeatureCollection',
          features: paths.map((coordinates, i) => ({
            geometry: { type: 'LineString', coordinates },
            properties: { width: i + 1 },
          })),
        },
        strokeWidth: { field: 'width', scale: { type: 'linear', domain: [1, 4], range: [6, 16] } },
        glow: { radius: 3, color: '#d6f3ee', opacity: 0.3 },
        strokeDasharray: (_, i) => (i % 2 ? [19, 9] : null),
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        hover: { stroke: '#ffffff' },
        selection: { stroke: '#f6cb63' },
      } satisfies FullLayerConfig<'line', 'strokeAnimation' | 'elevationScale' | 'transitions'>,
    ],
  };
}
