import type { StandaloneBasemap } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const map = {
    type: 'globe',
    center: [-111, 23],
    zoom: -0.24,
    bearing: -26,
    pitch: 21,
    interactive: true,
    boxZoom: true,
    dragPan: true,
    dragRotate: false,
    scrollZoom: true,
    doubleClickZoom: false,
    touchZoomRotate: true,
    touchPitch: false,
    keyboard: true,
    cooperativeGestures: true,
    globeOffset: [0, 0],
    atmosphere: true,
    lighting: { sun: [-35, 18], ambient: 0.08, softness: 0.14 },
  } satisfies Required<Extract<StandaloneBasemap, { type: 'globe' }>>;
  const ring: [number, number][] = [
    [-154, 5],
    [-148, 39],
    [-123, 51],
    [-87, 40],
    [-72, 15],
    [-96, -4],
    [-154, 5],
  ];
  return {
    camera: map,
    map,
    layers: [
      {
        id: 'coverage',
        type: 'polygon',
        fill: '#48b79a',
        opacity: 0.76,
        stroke: '#d2f6eb',
        strokeWidth: 3,
        data: {
          type: 'FeatureCollection',
          features: [{ geometry: { type: 'Polygon', coordinates: [ring] } }],
        },
      },
      {
        id: 'tracking',
        type: 'point',
        fill: '#f6ae66',
        stroke: '#fff5e7',
        strokeWidth: 2,
        shape: 'diamond',
        radius: 12,
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'MultiPoint',
                coordinates: [
                  [-121, 33],
                  [-102, 11],
                  [-88, 32],
                ],
              },
            },
          ],
        },
      },
    ],
  };
}
