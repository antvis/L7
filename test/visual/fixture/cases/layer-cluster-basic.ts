import type { VisualCase } from '../types';

export function createCase() {
  const centers = [
    [116.4, 39.9, 120, 1.4],
    [121.47, 31.23, 110, 1.2],
    [113.26, 23.13, 90, 1],
    [104.06, 30.67, 80, 1.1],
    [108.9, 34.3, 70, 1],
  ];
  const features = centers.flatMap(([lng, lat, count, spread], centerIndex) =>
    Array.from({ length: count }, (_, index) => {
      const angle = index * 2.4 + centerIndex;
      const radius = spread * Math.sqrt((index + 1) / count);
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [lng + Math.cos(angle) * radius, lat + Math.sin(angle) * radius] satisfies [
            number,
            number,
          ],
        },
        properties: {},
      };
    }),
  );

  const camera = { center: [112, 34] as [number, number], zoom: 3.8 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f5eddf', interactive: false },
    layers: [
      {
        id: 'cluster',
        type: 'cluster',
        data: { type: 'FeatureCollection', features },
        clusterRadiusPixels: 45,
        radius: {
          field: 'pointCount',
          scale: { type: 'sqrt', domain: [1, 120], range: [8, 30], clamp: true },
          fallback: 8,
        },
        fill: {
          field: 'pointCount',
          scale: {
            type: 'sqrt',
            domain: [1, 120],
            range: ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'],
            clamp: true,
          },
          fallback: '#ffffb2',
        },
        opacity: 0.95,
      },
    ],
  } satisfies VisualCase;
}
