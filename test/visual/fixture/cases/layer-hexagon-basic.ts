import type { VisualCase } from '../types';

export function createCase() {
  const centers = [
    [102.7, 26.3, 70, 1.45],
    [107.6, 29.1, 150, 1.8],
    [111.4, 29.8, 115, 1.35],
    [116.4, 30.6, 90, 1.25],
    [121.1, 29.9, 95, 1.55],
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
        properties: { weight: 1 + (index % 3) },
      };
    }),
  );

  const camera = { center: [112, 30] as [number, number], zoom: 4.05, bearing: -9 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f0e7eb', interactive: false },
    layers: [
      {
        id: 'hexagon',
        type: 'hexagon',
        data: { type: 'FeatureCollection', features },
        radiusMeters: 90_000,
        fill: {
          field: 'count',
          scale: {
            type: 'sqrt',
            domain: [0, 40],
            range: ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'],
            clamp: true,
          },
          fallback: '#ffffb2',
        },
        opacity: 0.9,
      },
    ],
  } satisfies VisualCase;
}
