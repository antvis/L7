import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.32, pitch: 42, bearing: 24 };
  const pattern = document.createElement('canvas');
  pattern.width = pattern.height = 24;
  const ctx = pattern.getContext('2d')!;
  ctx.fillStyle = '#00a595';
  ctx.fillRect(0, 0, 24, 24);
  ctx.fillStyle = '#f9d885';
  ctx.fillRect(0, 0, 12, 12);
  ctx.fillRect(12, 12, 12, 12);
  const buildings: [number, number, number][] = [
    [-128, 62, 85],
    [-24, 72, 126],
    [109, 54, 64],
  ];
  const common = {
    type: 'polygon' as const,
    visible: true,
    opacity: 0.91,
    zIndex: 3,
    minVisibleZoom: -1,
    maxVisibleZoom: 6,
    pickable: true,
    featureId: (_: unknown, i: number) => `parcel-${i}`,
    hover: { fill: '#8bd4ef' as const, stroke: '#ffffff' as const },
    selection: { fill: '#f3bf63' as const, stroke: '#6b421e' as const },
  };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        ...common,
        id: 'buildings',
        extruded: true,
        elevation: { field: 'height' },
        fill: '#629ac8',
        data: {
          type: 'FeatureCollection',
          features: buildings.map(([x, y, height]) => ({
            geometry: {
              type: 'Polygon',
              coordinates: [
                [
                  [x - 29, y - 24],
                  [x + 29, y - 24],
                  [x + 29, y + 24],
                  [x - 29, y + 24],
                  [x - 29, y - 24],
                ],
              ],
            },
            properties: { height },
          })),
        },
      } satisfies FullLayerConfig<
        'polygon',
        'fillPatternUrl' | 'fillPatternSize' | 'stroke' | 'strokeWidth'
      >,
      {
        ...common,
        id: 'patterned-floor',
        extruded: false,
        elevation: 0,
        fill: '#f0c47d',
        stroke: '#243e50',
        strokeWidth: 5,
        fillPatternUrl: pattern.toDataURL(),
        fillPatternSize: [20, 20],
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [-168, -116],
                    [107, -116],
                    [153, -58],
                    [109, -12],
                    [-168, -12],
                    [-168, -116],
                  ],
                  [
                    [-103, -87],
                    [-103, -40],
                    [-33, -40],
                    [-33, -87],
                    [-103, -87],
                  ],
                ],
              },
            },
          ],
        },
      } satisfies FullLayerConfig<'polygon'>,
    ],
  };
}
