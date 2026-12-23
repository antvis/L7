import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.2 };
  const names: [number, number, string][] = [
    [-215, 96, 'West terminal'],
    [-140, 10, 'Lower platform'],
    [-42, 100, 'Central depot'],
    [3, 88, 'Central north'],
    [103, 14, 'East terminal'],
    [-5, -106, 'South platform'],
  ];
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'station-labels',
        type: 'text',
        visible: true,
        opacity: 0.88,
        zIndex: 6,
        minVisibleZoom: -1,
        maxVisibleZoom: 8,
        data: {
          type: 'FeatureCollection',
          features: names.map(([x, y, name]) => ({
            geometry: { type: 'Point', coordinates: [x, y] },
            properties: { name },
          })),
        },
        pickable: true,
        fontFamily: 'monospace',
        fontSize: 22,
        fontWeight: 'bold',
        fill: '#194c62',
        haloColor: '#fbf0ce',
        background: {
          color: '#f9edcfdd',
          padding: [6, 3],
          borderRadius: 4,
          borderColor: '#194c62',
          borderWidth: 1,
        },
        anchor: [0.25, 0.7],
        offset: [12, -5],
        wrapWidth: 100,
        lineHeight: 1.4,
        placement: 'point',
        collision: true,
        collisionGroup: 'stations',
        anchorCandidates: [
          [1, 0],
          [0, 1],
        ],
        collisionPriority: (_, i) => i,
        text: { field: 'name', fallback: 'Unnamed' },
      } satisfies FullLayerConfig<'text'>,
    ],
  };
}
