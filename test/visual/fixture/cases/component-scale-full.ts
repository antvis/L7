import type { ScaleConfig } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [123, 37] as [number, number], zoom: 4.7, bearing: -10 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#eee9f2', interactive: false },
    layers: [
      {
        id: 'survey-area',
        type: 'polygon',
        fill: '#c8aac9',
        stroke: '#765276',
        strokeWidth: 3,
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [115, 33],
                    [119, 41],
                    [129, 42],
                    [132, 37],
                    [125, 32],
                    [115, 33],
                  ],
                ],
              },
            },
          ],
        },
      },
      {
        id: 'survey-transects',
        type: 'line',
        stroke: '#694772',
        strokeWidth: 4,
        strokeDasharray: [12, 6],
        data: {
          type: 'FeatureCollection',
          features: [
            {
              geometry: {
                type: 'MultiLineString',
                coordinates: [
                  [
                    [117.2, 36],
                    [128.9, 35.5],
                  ],
                  [
                    [118.8, 39],
                    [130, 38.2],
                  ],
                ],
              },
            },
          ],
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'metric',
        type: 'scale',
        visible: true,
        position: 'bottom-left',
        offsetX: 24,
        offsetY: -24,
        maxWidth: 160,
        unit: 'metric',
      } satisfies Required<ScaleConfig>);
      await map.addComponent({
        id: 'imperial',
        type: 'scale',
        visible: true,
        position: 'right-bottom',
        offsetX: -24,
        offsetY: -24,
        maxWidth: 160,
        unit: 'imperial',
      } satisfies Required<ScaleConfig>);
    },
  };
}
