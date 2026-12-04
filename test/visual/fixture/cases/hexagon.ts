import type { VisualCase } from './types';

export function createHexagonCase(): VisualCase {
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
          coordinates: [lng + Math.cos(angle) * radius, lat + Math.sin(angle) * radius],
        },
        properties: { weight: 1 + index % 3 },
      };
    }),
  );

  return {
    camera: { center: [113, 32], zoom: 3.7 },
    layers: [{
      id: 'hexagon',
      type: 'hexagon',
      data: { type: 'FeatureCollection', features },
      radiusMeters: 90_000,
      getFillColor: {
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
    }],
  };
}
