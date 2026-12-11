import type { VisualCase } from '../types';

export function createCase() {
  const centers = [
    [103.9, 36.1, 80, 1.05],
    [108.2, 38.6, 135, 1.65],
    [110.5, 31.4, 95, 1.55],
    [118.8, 36.0, 105, 1.65],
    [119.4, 27.1, 70, 1.25],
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

  return {
    camera: { center: [113, 32], zoom: 3.7 },
    layers: [
      {
        id: 'grid',
        type: 'grid',
        data: { type: 'FeatureCollection', features },
        cellSizeMeters: 100_000,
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
