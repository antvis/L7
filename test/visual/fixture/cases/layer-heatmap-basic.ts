import type { VisualCase } from '../types';

export function createCase() {
  const centers = [
    [116.4, 39.9],
    [121.47, 31.23],
    [113.26, 23.13],
    [104.06, 30.67],
    [108.9, 34.3],
  ];
  const features = centers.flatMap(([lng, lat], centerIndex) =>
    Array.from({ length: 80 }, (_, index) => {
      const angle = index * 2.4 + centerIndex;
      const radius = 1.4 * Math.sqrt((index + 1) / 80);
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [lng + Math.cos(angle) * radius, lat + Math.sin(angle) * radius] satisfies [
            number,
            number,
          ],
        },
        properties: { weight: 1 + (index % 10) },
      };
    }),
  );

  const camera = { center: [113, 32] as [number, number], zoom: 3.7 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f3ede8', interactive: false },
    layers: [
      {
        id: 'heatmap',
        type: 'heatmap',
        data: { type: 'FeatureCollection', features },
        radiusPixels: 32,
        intensity: 0.025,
        weight: { field: 'weight', fallback: 1 },
      },
    ],
  } satisfies VisualCase;
}
