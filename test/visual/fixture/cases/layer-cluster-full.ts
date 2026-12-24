import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [8, 55] as [number, number], zoom: 4.4 };
  const centers = [
    [1, 52, 23],
    [4, 57, 58],
    [8, 52, 104],
    [14, 55, 75],
    [16, 59, 31],
  ];
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e9f0f6' },
    layers: [
      {
        id: 'station-clusters',
        type: 'cluster',
        visible: true,
        opacity: 0.84,
        zIndex: 3,
        minVisibleZoom: 2,
        maxVisibleZoom: 12,
        data: {
          type: 'FeatureCollection',
          features: centers.flatMap(([lng, lat, count]) =>
            Array.from({ length: count }, (_, i) => ({
              geometry: {
                type: 'Point',
                coordinates: [
                  lng + Math.cos(i * 2.4) * (i / count),
                  lat + Math.sin(i * 2.4) * (i / count) * 0.7,
                ],
              },
            })),
          ),
        },
        pickable: true,
        clusterRadius: 24,
        maxClusterZoom: 9,
        minPoints: 8,
        radius: {
          field: 'pointCount',
          scale: { type: 'sqrt', domain: [1, 105], range: [5, 42], clamp: true },
          fallback: 5,
        },
        fill: {
          field: 'pointCount',
          scale: { type: 'threshold', domain: [30, 70], range: ['#28608b', '#448c6a', '#b44c63'] },
          fallback: '#d8a145',
        },
        stroke: '#143849',
        strokeWidth: { field: 'pointCount', scale: { type: 'threshold', domain: [50], range: [1, 2] }, fallback: 1 },
      } satisfies FullLayerConfig<'cluster'>,
    ],
  };
}
