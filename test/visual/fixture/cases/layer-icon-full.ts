import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0, bearing: 12 };
  const atlas = document.createElement('canvas');
  atlas.width = 96;
  atlas.height = 48;
  const ctx = atlas.getContext('2d')!;
  ctx.fillStyle = '#25a3a0';
  ctx.fillRect(5, 5, 38, 38);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(11, 20, 26, 8);
  ctx.fillStyle = '#e37c62';
  ctx.beginPath();
  ctx.moveTo(72, 4);
  ctx.lineTo(93, 39);
  ctx.lineTo(51, 39);
  ctx.closePath();
  ctx.fill();
  const points: [number, number][] = [
    [-210, 44],
    [-132, 12],
    [-35, 72],
    [-16, 66],
    [63, -12],
    [165, 45],
    [112, -83],
  ];
  return {
    camera,
    map: { ...camera, type: 'simple' },
    layers: [
      {
        id: 'station-symbols',
        type: 'icon',
        visible: true,
        opacity: 0.93,
        zIndex: 5,
        minVisibleZoom: -1,
        maxVisibleZoom: 5,
        data: {
          type: 'FeatureCollection',
          features: points.map((coordinates, i) => ({
            geometry: { type: 'Point', coordinates },
            properties: { kind: i % 2 ? 'triangle' : 'station' },
          })),
        },
        iconAtlasUrl: atlas.toDataURL(),
        iconKey: { field: 'kind' },
        iconMapping: {
          station: { x: 0, y: 0, width: 48, height: 48 },
          triangle: { x: 48, y: 0, width: 48, height: 48 },
        },
        pickable: true,
        height: 52,
        tint: '#ffe4ae',
        rotation: (_, i) => 18 * (i - 2),
        anchor: [0.34, 0.7],
        offset: [5, -10],
        collision: true,
        collisionGroup: 'stations',
        collisionPriority: (_, i) => i,
      } satisfies FullLayerConfig<'icon', 'iconUrl'>,
    ],
  };
}
