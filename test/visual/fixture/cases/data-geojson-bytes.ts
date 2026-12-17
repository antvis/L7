import type { FeatureCollection } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.28 };
  const source: FeatureCollection = {
    type: 'FeatureCollection',
    features: [
      {
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [
              [-245, -95],
              [-134, 36],
              [-54, 16],
              [62, 104],
              [233, 78],
            ],
            [
              [-219, -156],
              [-112, -48],
              [-19, -68],
              [103, 12],
              [216, -41],
            ],
          ],
        },
      },
    ],
  };
  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'paths-from-bytes',
        type: 'line',
        data: new TextEncoder().encode(JSON.stringify(source)),
        stroke: '#39588b',
        strokeWidth: 12,
        strokeDasharray: [24, 10],
        strokeLinecap: 'round',
        strokeLinejoin: 'bevel',
        opacity: 0.88,
      },
    ],
  };
}
