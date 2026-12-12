import type { StandaloneBasemap } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [10, -15] as [number, number], zoom: 0.3, pitch: 20, bearing: 18 };
  const map = {
    type: 'simple',
    ...camera,
    interactive: true,
    dragPan: true,
    dragRotate: false,
    scrollZoom: true,
    doubleClickZoom: false,
    touchZoomRotate: true,
    touchPitch: false,
    cooperativeGestures: false,
  } satisfies Required<Extract<StandaloneBasemap, { type: 'simple' | 'globe' }>>;
  return {
    camera,
    map,
    layers: [
      {
        id: 'plan',
        type: 'polygon',
        stroke: '#16615b',
        strokeWidth: 4,
        fill: '#bbdfd6',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [-220, -140],
                    [210, -140],
                    [210, 130],
                    [-220, 130],
                    [-220, -140],
                  ],
                  [
                    [-55, -45],
                    [-55, 55],
                    [70, 55],
                    [70, -45],
                    [-55, -45],
                  ],
                ],
              },
            },
          ],
        },
      },
      {
        id: 'grid',
        type: 'line',
        stroke: '#16615b',
        strokeWidth: 3,
        strokeDasharray: [12, 6],
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'MultiLineString',
                coordinates: [
                  [
                    [-55, 5],
                    [-215, 5],
                  ],
                  [
                    [70, 5],
                    [205, 5],
                  ],
                  [
                    [6, 55],
                    [6, 125],
                  ],
                  [
                    [6, -45],
                    [6, -135],
                  ],
                ],
              },
            },
          ],
        },
      },
    ],
  };
}
