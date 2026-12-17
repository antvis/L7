import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [15, 25] as [number, number], zoom: -0.14, bearing: 15 };
  const routes: [number, number][][] = [
    [
      [-70, 22],
      [14, 48],
    ],
    [
      [14, 48],
      [68, 18],
    ],
    [
      [14, 48],
      [28, -28],
    ],
  ];
  const stations: [number, number][] = [
    [-70, 22],
    [14, 48],
    [68, 18],
    [28, -28],
    [-165, -25],
  ];
  return {
    camera,
    map: { ...camera, type: 'globe' },
    layers: [
      {
        id: 'routes',
        type: 'arc',
        strokeWidth: 3,
        stroke: '#f28c28',
        data: {
          type: 'FeatureCollection',
          features: routes.map((coordinates) => ({
            geometry: { type: 'LineString', coordinates },
          })),
        },
      },
      {
        id: 'stations',
        type: 'point',
        radius: 7,
        fill: '#6b295f',
        strokeWidth: 2,
        stroke: '#ffffff',
        data: {
          type: 'FeatureCollection',
          features: stations.map((coordinates) => ({
            geometry: { type: 'Point', coordinates },
          })),
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'front',
        type: 'popup',
        coordinates: [14, 48],
        content: 'Hub',
        offsetY: -10,
      });
      await map.addComponent({
        id: 'back',
        type: 'popup',
        coordinates: [-165, -25],
        content: 'Hidden hub',
      });
    },
  };
}
